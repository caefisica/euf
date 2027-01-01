// The written problems left half done, on this device only. The finished ones are in the log.

import { untrack } from "solid-js";

import { savedSignal } from "./saved.ts";

export type UnfinishedProblem = {
  /** Whether each part so far came out. */
  marks: boolean[];
  /** The places of the parts whose hint was read. */
  hintedParts: number[];
  seconds: number;
};

const [saved, update] = savedSignal<Record<string, UnfinishedProblem>>("euf:unfinished", {});

export const unfinishedProblem = (problem: string): UnfinishedProblem | undefined =>
  untrack(saved)[problem];

export const keepUnfinished = (problem: string, state: UnfinishedProblem) =>
  update((all) => ({ ...all, [problem]: state }));

export const forgetUnfinished = (problem: string) =>
  update((all) => Object.fromEntries(Object.entries(all).filter(([id]) => id !== problem)));
