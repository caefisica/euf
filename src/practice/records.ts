// The entries of the progress log. A record is only ever added, never changed, so
// joining the logs of two devices, two tabs or a file gives the same in any order.

import type { Attempt } from "./progress.ts";

export type AnswerRecord = Attempt & { kind: "answer" };

export type ProgressRecord = AnswerRecord;

const QUESTION = /^[a-z0-9-]{1,16}\/[a-z0-9-]{1,8}$/;
const YEAR_2100 = Date.UTC(2100);

/**
 * Names a record by what it says, so that two devices that saved the same answer
 * before records existed agree on its name.
 */
export const idOf = ({ kind, at, question, right }: ProgressRecord) =>
  `${kind} ${at} ${question} ${right}`;

/** The record without any other field that came with it, or undefined if it is not one. */
export function parseRecord(value: unknown): ProgressRecord | undefined {
  if (!isObject(value) || value["kind"] !== "answer") return undefined;
  const { question, right, at, hints, seconds } = value;

  if (typeof question !== "string" || !QUESTION.test(question)) return undefined;
  if (typeof right !== "boolean" || !isTime(at)) return undefined;
  if (!isOptionalCount(hints) || !isOptionalCount(seconds)) return undefined;

  return {
    kind: "answer",
    question,
    right,
    at,
    ...(hints !== undefined && { hints }),
    ...(seconds !== undefined && { seconds }),
  };
}

/** Every record of a list, or undefined when any of them is not one. */
export function parseRecords(value: unknown): ProgressRecord[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const records = value.map(parseRecord).filter((record) => record !== undefined);
  return records.length === value.length ? records : undefined;
}

export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export const isCount = (value: unknown): value is number =>
  Number.isSafeInteger(value) && Number(value) >= 0;

const isTime = (value: unknown): value is number => isCount(value) && value < YEAR_2100;

const isOptionalCount = (value: unknown): value is number | undefined =>
  value === undefined || isCount(value);
