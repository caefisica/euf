import { createMemo, createRoot } from "solid-js";

import { QUESTIONS } from "../content/papers.ts";
import { latestAttempts, tally, type Attempt } from "../practice/progress.ts";
import { answerRecord } from "../practice/records.ts";
import { addRecords, records } from "./log.ts";

/** Every answer on this device, from old to new. */
export const attempts = createRoot(() =>
  createMemo(() => records().filter((record) => record.kind === "answer")),
);

export const latest = createRoot(() => createMemo(() => latestAttempts(attempts())));

/** How the reader stands in all the questions. */
export const standing = createRoot(() => createMemo(() => tally(QUESTIONS, latest())));

export const isNewReader = () => standing().unseen === QUESTIONS.length;

export const recordAttempt = (attempt: Attempt) => addRecords([answerRecord(attempt)]);
