import { createMemo, createRoot } from "solid-js";

import { latestAttempts, type Attempt } from "../practice/progress.ts";
import { plainAttempt } from "../sync/protocol.ts";
import { savedSignal } from "./saved.ts";

/** `synced` marks what the server is known to have. Without the mark, it is sent again. */
type SavedAttempt = Attempt & { synced?: true };

const [attempts, updateAttempts, readAttempts] = savedSignal<SavedAttempt[]>("euf:attempts", []);

export { attempts };

export const latest = createRoot(() => createMemo(() => latestAttempts(attempts())));

export const recordAttempt = (attempt: Attempt) => recordAttempts([attempt]);

export function recordAttempts(added: Attempt[]): void {
  updateAttempts((saved) => [...saved, ...added]);
  // Asks the browser not to clear the progress when the device runs low on space.
  void navigator.storage?.persist?.();
}

export const unsyncedAttempts = (): Attempt[] => readAttempts().filter(({ synced }) => !synced);

/** Merges attempts that the server has. Returns false when they could not be saved. */
export function mergeSynced(known: readonly Attempt[]): boolean {
  if (!known.length) return true;
  return updateAttempts((saved) => {
    const merged = new Map(saved.map((attempt) => [identity(attempt), attempt]));
    for (const attempt of known) merged.set(identity(attempt), { ...attempt, synced: true });
    return [...merged.values()].toSorted((a, b) => a.at - b.at);
  });
}

/** For a server that has none of them yet. */
export function forgetSynced(): void {
  updateAttempts((saved) => saved.map(plainAttempt));
}

/** Takes from this device what the server has. */
export function dropSynced(): void {
  updateAttempts((saved) => saved.filter(({ synced }) => !synced));
}

const identity = ({ question, right, at }: Attempt) => `${at} ${question} ${right}`;
