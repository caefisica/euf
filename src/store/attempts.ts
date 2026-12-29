import { createMemo, createRoot } from "solid-js";

import { latestAttempts, type Attempt } from "../practice/progress.ts";
import { addRecords, records } from "./log.ts";

/** Every answer on this device, from old to new. */
export const attempts = records;

export const latest = createRoot(() => createMemo(() => latestAttempts(attempts())));

export const recordAttempt = (attempt: Attempt) => recordAttempts([attempt]);

export const recordAttempts = (added: Attempt[]) =>
  addRecords(added.map((attempt) => ({ kind: "answer", ...attempt })));
