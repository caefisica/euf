// The entries of the progress log. A record is only ever added, never changed, so
// joining the logs of two devices, two tabs or a file gives the same in any order.

import type { Attempt } from "./progress.ts";

export type AnswerRecord = Attempt & { kind: "answer" };

/** A mock exam that was handed in. Options and seconds go by question id. */
export type MockRecord = {
  kind: "mock";
  /** When it was handed in, in milliseconds since the epoch. */
  at: number;
  startedAt: number;
  paper: string;
  answers: Record<string, number>;
  seconds: Record<string, number>;
  /** The questions that the reader marked to come back to. */
  marked: string[];
};

export type ProgressRecord = AnswerRecord | MockRecord;

export const answerRecord = (attempt: Attempt): AnswerRecord => ({ kind: "answer", ...attempt });

const PAPER = /^[a-z0-9-]{1,16}$/;
const QUESTION = /^[a-z0-9-]{1,16}\/[a-z0-9-]{1,8}$/;
const YEAR_2100 = Date.UTC(2100);
const OPTIONS = 5;
/** Far more questions than a paper has, so that a record stays small. */
const MAX_QUESTIONS = 100;
/** A part for each letter. */
const MAX_PARTS = 26;

/**
 * Names a record by what it says, so that two devices that saved the same answer
 * before records existed agree on its name.
 */
export function idOf(record: ProgressRecord): string {
  if (record.kind === "mock") return `mock ${record.startedAt} ${record.paper}`;
  return `answer ${record.at} ${record.question} ${record.right}`;
}

/** The record without any other field that came with it, or undefined if it is not one. */
export function parseRecord(value: unknown): ProgressRecord | undefined {
  if (!isObject(value)) return undefined;
  switch (value["kind"]) {
    case "answer":
      return parseAnswer(value);
    case "mock":
      return parseMock(value);
    default:
      return undefined;
  }
}

function parseAnswer(value: Record<string, unknown>): AnswerRecord | undefined {
  const { question, right, at, hints, seconds, option, values, parts } = value;

  if (!isQuestion(question)) return undefined;
  if (typeof right !== "boolean" || !isTime(at)) return undefined;
  if (!isOptionalCount(hints) || !isOptionalCount(seconds)) return undefined;
  if (!isOptionalOption(option) || !isOptionalCount(values)) return undefined;
  if (parts !== undefined && !isPartList(parts)) return undefined;

  return {
    kind: "answer",
    question,
    right,
    at,
    ...(hints !== undefined && { hints }),
    ...(seconds !== undefined && { seconds }),
    ...(option !== undefined && { option }),
    ...(values !== undefined && { values }),
    ...(parts !== undefined && { parts: [...parts] }),
  };
}

function parseMock(value: Record<string, unknown>): MockRecord | undefined {
  const { at, startedAt, paper, marked } = value;
  const answers = countsByQuestion(value["answers"]);
  const seconds = countsByQuestion(value["seconds"]);

  if (!isTime(at) || !isTime(startedAt) || startedAt > at) return undefined;
  if (typeof paper !== "string" || !PAPER.test(paper)) return undefined;
  if (!answers || Object.values(answers).some((option) => option >= OPTIONS)) return undefined;
  if (!seconds || !isQuestionList(marked)) return undefined;

  return { kind: "mock", at, startedAt, paper, answers, seconds, marked };
}

/** A copy of a count for each question, or undefined if it is anything else. */
function countsByQuestion(value: unknown): Record<string, number> | undefined {
  if (!isObject(value)) return undefined;
  const entries = Object.entries(value);
  if (entries.length > MAX_QUESTIONS) return undefined;

  const counts = entries.filter(
    (entry): entry is [string, number] => isQuestion(entry[0]) && isCount(entry[1]),
  );
  return counts.length === entries.length ? Object.fromEntries(counts) : undefined;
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

const isQuestion = (value: unknown): value is string =>
  typeof value === "string" && QUESTION.test(value);

const isQuestionList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.length <= MAX_QUESTIONS && value.every(isQuestion);

export const isTime = (value: unknown): value is number => isCount(value) && value < YEAR_2100;

const isPartList = (value: unknown): value is boolean[] =>
  Array.isArray(value) &&
  value.length <= MAX_PARTS &&
  value.every((part) => typeof part === "boolean");

const isOptionalCount = (value: unknown): value is number | undefined =>
  value === undefined || isCount(value);

const isOptionalOption = (value: unknown): value is number | null | undefined =>
  value === null || (isOptionalCount(value) && (value ?? 0) < OPTIONS);
