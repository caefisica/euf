// Shares the progress between the devices where someone signed in to the same
// account. The attempts on the device stay the source of truth, and a sync only
// adds to them.

import { createEffect, createRoot, createSignal } from "solid-js";

import {
  isAttempt,
  MAX_ATTEMPTS,
  MAX_BATCH,
  parseAnswer,
  plainAttempt,
  SYNC_PATH,
  type SyncError,
  type SyncRequest,
} from "../sync/protocol.ts";
import {
  DELETE_PATH,
  FINISH_PATH,
  SIGN_IN_PATH,
  SIGN_OUT_PATH,
  textField,
  type FinishRequest,
  type Provider,
  type SignInRequest,
} from "../sync/sign-in.ts";
import {
  attempts,
  forgetSynced,
  mergeSynced,
  parkAttempts,
  unparkAttempts,
  unsyncedAttempts,
} from "./attempts.ts";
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
  /** `ended` when it was the server that ended the session. */
  | { kind: "off"; ended: boolean }
  | { kind: "syncing"; syncedAt?: number }
  | { kind: "synced"; syncedAt: number }
  | { kind: "offline"; syncedAt?: number }
  | { kind: "failed"; reason: SyncFailure; syncedAt?: number };

/** What a request to sign in or out came to. */
export type AccountResult = "done" | "refused" | "busy" | "offline" | "unavailable";

/** The session itself is in a cookie that scripts cannot read. */
type Account = { email: string; epoch?: string; after: number; syncedAt?: number };

type Activity = "idle" | "syncing" | "offline" | SyncFailure;

type Answer = { error?: undefined; body: unknown } | { error: SyncError | "offline" };

const ANSWER_DELAY = 2000;
const PATIENCE = 15_000;
/** One sync at a time in all the tabs, so that they do not send the same attempts. */
const LOCK = "euf:sync";
/** Enough to send a full practice and read it whole. */
const MAX_ROUNDS = (2 * MAX_ATTEMPTS) / MAX_BATCH;

const ERRORS: Record<number, SyncError> = { 401: "signed-out", 409: "full", 429: "busy" };

const [account, updateAccount, readAccount] = savedSignal<Account | null>("euf:account", null);
/** The account whose progress stayed on the device after its session ended by itself. */
const [owner, updateOwner, readOwner] = savedSignal<string | null>("euf:owner", null);
const [activity, setActivity] = createSignal<Activity>("idle");

export function syncState(): SyncState {
  const current = account();
  const now = activity();
  if (!current) return { kind: "off", ended: owner() !== null };

  const { syncedAt } = current;
  if (now === "syncing" || now === "offline") return { kind: now, syncedAt };
  if (now !== "idle") return { kind: "failed", reason: now, syncedAt };
  return syncedAt === undefined ? { kind: "syncing" } : { kind: "synced", syncedAt };
}

/** The address of the account, or undefined when nobody signed in here. */
export const accountEmail = (): string | undefined => account()?.email;

/** Leaves the site for the provider's page, unless the server cannot be asked. */
export async function startSignIn(provider: Provider): Promise<AccountResult> {
  const wanted: SignInRequest = { provider };
  const answer = await post(SIGN_IN_PATH, wanted);
  if (answer.error) return resultOf(answer.error);

  const url = textField(answer.body, "url");
  if (!url) return "unavailable";
  location.assign(url);
  return "done";
}

/** Ends what `startSignIn` began, with what the provider put in the address. */
export async function finishSignIn(wanted: FinishRequest): Promise<AccountResult> {
  const answer = await post(FINISH_PATH, wanted);
  if (answer.error) return resultOf(answer.error);

  const email = textField(answer.body, "email");
  if (!email) return "unavailable";
  if (!takeOver(email)) return "unavailable";
  if (updateAccount(() => ({ email, after: 0 }))) syncNow();
  else setActivity("storage");
  return "done";
}

/**
 * Leaves on the device only what this account may have: its own attempts, and
 * those made before anyone signed in. Returns false when there is no room.
 */
function takeOver(email: string): boolean {
  const previous = readAccount()?.email ?? readOwner();
  if (previous && previous !== email && !parkAttempts(previous)) return false;

  updateOwner(() => null);
  forgetSynced();
  unparkAttempts(email);
  return true;
}

/**
 * Sends what is left, and then takes the progress off this device: someone else
 * may use it next. What could not be sent waits for the account to come back.
 */
export const signOut = (): Promise<AccountResult> =>
  navigator.locks.request(LOCK, async () => {
    const email = readAccount()?.email;
    setActivity("syncing");
    const synced = await catchUp();
    const answer = await post(SIGN_OUT_PATH, {});
    if (answer.error) {
      setActivity(synced);
      return resultOf(answer.error);
    }

    const isClear = !email || parkAttempts(email);
    forgetAccount();
    updateOwner(() => (isClear ? null : email));
    return "done";
  });

/** Deletes what the server has. The progress on this device stays. */
export const deleteAccount = (): Promise<AccountResult> =>
  navigator.locks.request(LOCK, async () => {
    const answer = await post(DELETE_PATH, {});
    if (answer.error) return resultOf(answer.error);

    forgetAccount();
    return "done";
  });

/** Keeps the device in sync while the page is open. Call it once. */
export function startSync(): void {
  createRoot(() => {
    createEffect(
      () => (account() ? attempts().filter(({ synced }) => !synced).length : 0),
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

function syncNow(): void {
  if (readAccount()) void navigator.locks.request(LOCK, sync);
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
  const current = readAccount();
  if (!current) return "idle";

  const { email, epoch, after } = current;
  const sent = unsyncedAttempts().filter(isAttempt).slice(0, MAX_BATCH).map(plainAttempt);
  const request: SyncRequest = { epoch, after, attempts: sent };
  const reply = await post(SYNC_PATH, request);

  // The reader may have signed in to another account during the exchange.
  if (readAccount()?.email !== email) return "unfinished";

  if (reply.error === "signed-out") {
    updateOwner(() => email);
    forgetAccount();
    return "idle";
  }
  if (reply.error) return reply.error === "invalid" ? "unavailable" : reply.error;

  const answer = parseAnswer(reply.body);
  if (!answer) return "unavailable";
  if (answer.epoch !== epoch) forgetSynced();
  // The place read so far moves only once what came before it is saved.
  if (!mergeSynced([...sent, ...answer.attempts])) return "storage";

  const done = !answer.more && !unsyncedAttempts().some(isAttempt);
  updateAccount(() => ({
    email,
    epoch: answer.epoch,
    after: answer.after,
    syncedAt: done ? Date.now() : current.syncedAt,
  }));
  return done ? "idle" : "unfinished";
}

function forgetAccount(): void {
  updateAccount(() => null);
  forgetSynced();
  setActivity("idle");
}

async function post(path: string, body: object): Promise<Answer> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(PATIENCE),
    });
    const text = await response.text();
    if (!response.ok) return { error: ERRORS[response.status] ?? "unavailable" };
    return { body: parseJson(text) };
  } catch {
    return { error: "offline" };
  }
}

function resultOf(error: SyncError | "offline"): AccountResult {
  if (error === "signed-out") return "refused";
  return error === "busy" || error === "offline" ? error : "unavailable";
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
