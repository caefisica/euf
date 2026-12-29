import { createMemo, createRoot } from "solid-js";

import { latestAttempts, type Attempt } from "../practice/progress.ts";
import { plainAttempt } from "../sync/protocol.ts";
import { savedSignal } from "./saved.ts";

/** `synced` marks what the server is known to have. Without the mark, it is sent again. */
type SavedAttempt = Attempt & { synced?: true };

const [attempts, updateAttempts, readAttempts] = savedSignal<SavedAttempt[]>("euf:attempts", []);

/** Attempts that their account still lacks, by its address, while someone else has the device. */
const [, updateParked, readParked] = savedSignal<Record<string, Attempt[]>>("euf:parked", {});

export { attempts };

export const latest = createRoot(() => createMemo(() => latestAttempts(attempts())));

export const recordAttempt = (attempt: Attempt) => recordAttempts([attempt]);

export function recordAttempts(added: Attempt[]): void {
  updateAttempts((saved) => joined(saved, added));
  // Asks the browser not to clear the progress when the device runs low on space.
  void navigator.storage?.persist?.();
}

export const unsyncedAttempts = (): Attempt[] => readAttempts().filter(({ synced }) => !synced);

/** Merges attempts that the server has. Returns false when they could not be saved. */
export function mergeSynced(known: readonly Attempt[]): boolean {
  if (!known.length) return true;
  const marked = known.map((attempt): SavedAttempt => ({ ...attempt, synced: true }));
  return updateAttempts((saved) => joined(saved, marked));
}

/** For a server that has none of them yet. */
export function forgetSynced(): void {
  updateAttempts((saved) => saved.map(plainAttempt));
}

/**
 * Takes every attempt off the device, and keeps apart what the account lacks.
 * Returns false when there was no room for that, and then nothing moves.
 */
export function parkAttempts(email: string): boolean {
  const left = unsyncedAttempts();
  const isParked =
    !left.length ||
    updateParked((parked) => ({ ...parked, [email]: joined(parked[email] ?? [], left) }));
  if (isParked) updateAttempts(() => []);
  return isParked;
}

/** Brings back what `parkAttempts` kept for this account. */
export function unparkAttempts(email: string): void {
  const own = readParked()[email];
  if (!own || !updateAttempts((saved) => joined(saved, own))) return;
  updateParked((parked) =>
    Object.fromEntries(Object.entries(parked).filter(([address]) => address !== email)),
  );
}

/** Each attempt once, in the order they were made: a mock can be handed in days later. */
function joined(saved: SavedAttempt[], added: SavedAttempt[]): SavedAttempt[] {
  const merged = new Map([...saved, ...added].map((attempt) => [identity(attempt), attempt]));
  return [...merged.values()].toSorted((a, b) => a.at - b.at);
}

const identity = ({ question, right, at }: Attempt) => `${at} ${question} ${right}`;
