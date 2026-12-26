// Shares the progress between the devices that hold one pairing code. The
// attempts on the device stay the source of truth, and a sync only adds to them.

import { createEffect, createRoot, createSignal } from "solid-js";

import { formatCode, parseCode, randomCode } from "../sync/code.ts";
import {
  isAttempt,
  MAX_ATTEMPTS,
  MAX_BATCH,
  parseAnswer,
  plainAttempt,
  SYNC_PATH,
  type SyncAnswer,
  type SyncError,
  type SyncRequest,
} from "../sync/protocol.ts";
import { attempts, forgetSynced, mergeSynced, unsyncedAttempts } from "./attempts.ts";
import { savedSignal } from "./saved.ts";

export type SyncFailure =
  /** The practice holds as many attempts as the server takes. */
  | "full"
  /** Too many requests from this network. A later sync may pass. */
  | "busy"
  /** This device has no room to save what came. */
  | "storage"
  | "unavailable";

/** `syncedAt` is when this device last matched the server, in milliseconds. */
export type SyncState =
  | { kind: "off" }
  | { kind: "syncing"; syncedAt?: number }
  | { kind: "synced"; syncedAt: number }
  | { kind: "offline"; syncedAt?: number }
  | { kind: "failed"; reason: SyncFailure; syncedAt?: number };

export type JoinResult =
  | "joined"
  /** Not a code: a letter is missing or wrong. */
  | "invalid"
  /** No practice has this code. */
  | "unknown"
  | "offline"
  | "failed";

type Pairing = { code: string; epoch?: string; after: number; syncedAt?: number };

type Activity = "idle" | "syncing" | "offline" | SyncFailure;

const ANSWER_DELAY = 2000;
const PATIENCE = 15_000;
/** One sync at a time in all the tabs, so that they do not send the same attempts. */
const LOCK = "euf:sync";
/** Enough to send a full practice and read it whole. */
const MAX_ROUNDS = (2 * MAX_ATTEMPTS) / MAX_BATCH;

const [pairing, updatePairing, readPairing] = savedSignal<Pairing | null>("euf:pairing", null);
const [activity, setActivity] = createSignal<Activity>("idle");

export function syncState(): SyncState {
  const paired = pairing();
  if (!paired) return { kind: "off" };

  const { syncedAt } = paired;
  const now = activity();
  if (now === "syncing" || now === "offline") return { kind: now, syncedAt };
  if (now !== "idle") return { kind: "failed", reason: now, syncedAt };
  return syncedAt === undefined ? { kind: "syncing" } : { kind: "synced", syncedAt };
}

/** The code to type on the other device, in groups, or undefined when sync is off. */
export function pairingCode(): string | undefined {
  const paired = pairing();
  return paired ? formatCode(paired.code) : undefined;
}

/** Turns sync on with a new code. It works offline: the server hears of it later. */
export function createPairing(): void {
  if (!readPairing()) pairWith(randomCode());
}

/** Adds this device to the practice of a code, once the server says that it exists. */
export async function joinPairing(typed: string): Promise<JoinResult> {
  const code = parseCode(typed);
  if (!code) return "invalid";
  if (readPairing()?.code === code) return "joined";

  const answer = await exchange({ code, create: false, after: 0, attempts: [] });
  if (answer === "unknown" || answer === "offline") return answer;
  if (typeof answer === "string") return "failed";

  pairWith(code);
  return "joined";
}

/** Turns sync off here. The progress stays, on this device and on the others. */
export function leavePairing(): void {
  updatePairing(() => null);
  forgetSynced();
}

/** Keeps the device in sync while the page is open. Call it once. */
export function startSync(): void {
  createRoot(() => {
    createEffect(
      () => (pairing() ? attempts().filter(({ synced }) => !synced).length : 0),
      (unsynced) => {
        if (!unsynced) return undefined;
        const timer = setTimeout(syncNow, ANSWER_DELAY);
        return () => clearTimeout(timer);
      },
    );
  });
  addEventListener("online", syncNow);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") syncNow();
  });
  syncNow();
}

function pairWith(code: string): void {
  forgetSynced();
  if (updatePairing(() => ({ code, after: 0 }))) syncNow();
  else setActivity("storage");
}

function syncNow(): void {
  if (readPairing()) void navigator.locks.request(LOCK, sync);
}

async function sync(): Promise<void> {
  setActivity("syncing");
  setActivity(await catchUp());
}

/** Trades attempts until neither side lacks any. */
async function catchUp(roundsLeft = MAX_ROUNDS): Promise<Activity> {
  if (!roundsLeft) return "unavailable";
  const outcome = await trade();
  return outcome === "unfinished" ? catchUp(roundsLeft - 1) : outcome;
}

async function trade(): Promise<Activity | "unfinished"> {
  const paired = readPairing();
  if (!paired) return "idle";

  const { code, epoch, after } = paired;
  const sent = unsyncedAttempts().filter(isAttempt).slice(0, MAX_BATCH).map(plainAttempt);
  const answer = await exchange({ code, create: !epoch, epoch, after, attempts: sent });

  // The reader may have left or changed practice during the exchange.
  if (readPairing()?.code !== code) return "unfinished";

  if (answer === "unknown") {
    forgetSynced();
    updatePairing(() => ({ code, after: 0 }));
    return "unfinished";
  }
  if (typeof answer === "string") return answer === "invalid" ? "unavailable" : answer;

  if (answer.epoch !== epoch) forgetSynced();
  // The place read so far moves only once what came before it is saved.
  if (!mergeSynced([...sent, ...answer.attempts])) return "storage";

  const done = !answer.more && !unsyncedAttempts().some(isAttempt);
  updatePairing(() => ({
    code,
    epoch: answer.epoch,
    after: answer.after,
    syncedAt: done ? Date.now() : paired.syncedAt,
  }));
  return done ? "idle" : "unfinished";
}

async function exchange(request: SyncRequest): Promise<SyncAnswer | SyncError | "offline"> {
  let response: Response;
  let text: string;
  try {
    response = await fetch(SYNC_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(PATIENCE),
    });
    text = await response.text();
  } catch {
    return "offline";
  }

  if (response.status === 404) return isUnknown(text) ? "unknown" : "unavailable";
  if (response.status === 409) return "full";
  if (response.status === 429) return "busy";
  if (!response.ok) return "unavailable";
  return parseAnswer(parseJson(text)) ?? "unavailable";
}

/** Tells a practice that is not there from a server that has no sync. */
const isUnknown = (text: string) =>
  (parseJson(text) as { error?: string } | undefined)?.error === "unknown";

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
