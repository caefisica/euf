import { createMemo, createRoot } from "solid-js";

import { latestAttempts, type Attempt } from "../practice/progress.ts";
import { answerRecord } from "../practice/records.ts";
import { addRecords, records } from "./log.ts";

/** Every answer on this device, from old to new. */
export const attempts = createRoot(() =>
  createMemo(() => records().filter((record) => record.kind === "answer")),
);

export const latest = createRoot(() => createMemo(() => latestAttempts(attempts())));

export const recordAttempt = (attempt: Attempt) => addRecords([answerRecord(attempt)]);
