// What a device and the server say to each other, in the body of
// `POST /api/sync`. The code never goes in the address, which logs keep.

import type { Attempt } from "../practice/progress.ts";
import { isCode } from "./code.ts";

export const SYNC_PATH = "/api/sync";

/** The most attempts that a device sends at once. */
export const MAX_BATCH = 500;
/** The most attempts that the server answers with at once. */
export const MAX_PAGE = 1000;
/** The most attempts that one practice holds. */
export const MAX_ATTEMPTS = 20_000;

export type SyncRequest = {
  code: string;
  /** Starts the practice when the server does not have it. */
  create: boolean;
  /** The `epoch` and `after` of the last answer, if there was one. */
  epoch?: string;
  after: number;
  attempts: Attempt[];
};

export type SyncAnswer = {
  /** Names one life of the practice. It changes when an expired one starts again. */
  epoch: string;
  /** How far into the practice this device has read. */
  after: number;
  more: boolean;
  attempts: Attempt[];
};

export type SyncError = "invalid" | "unknown" | "full" | "busy" | "unavailable";

const QUESTION = /^[a-z0-9-]{1,16}\/[a-z0-9-]{1,8}$/;
const YEAR_2100 = Date.UTC(2100);

export function parseRequest(value: unknown): SyncRequest | undefined {
  if (!isRecord(value)) return undefined;
  const { code, create, epoch, after, attempts } = value;

  if (!isCode(code) || typeof create !== "boolean" || !isCount(after)) return undefined;
  if (epoch !== undefined && !isEpoch(epoch)) return undefined;
  if (!Array.isArray(attempts) || attempts.length > MAX_BATCH) return undefined;
  if (!attempts.every(isAttempt)) return undefined;

  return { code, create, epoch, after, attempts: attempts.map(plainAttempt) };
}

export function parseAnswer(value: unknown): SyncAnswer | undefined {
  if (!isRecord(value)) return undefined;
  const { epoch, after, more, attempts } = value;

  if (!isEpoch(epoch) || !isCount(after) || typeof more !== "boolean") return undefined;
  if (!Array.isArray(attempts) || !attempts.every(isAttempt)) return undefined;

  return { epoch, after, more, attempts: attempts.map(plainAttempt) };
}

export function isAttempt(value: unknown): value is Attempt {
  if (!isRecord(value)) return false;
  const { question, right, at, hints, seconds } = value;
  return (
    typeof question === "string" &&
    QUESTION.test(question) &&
    typeof right === "boolean" &&
    isCount(at) &&
    at < YEAR_2100 &&
    (hints === undefined || isCount(hints)) &&
    (seconds === undefined || isCount(seconds))
  );
}

/** The attempt without any other field that came with it. */
export const plainAttempt = ({ question, right, at, hints, seconds }: Attempt): Attempt => ({
  question,
  right,
  at,
  ...(hints !== undefined && { hints }),
  ...(seconds !== undefined && { seconds }),
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isCount = (value: unknown): value is number =>
  Number.isSafeInteger(value) && Number(value) >= 0;

const isEpoch = (value: unknown): value is string =>
  typeof value === "string" && /^[0-9a-f-]{36}$/.test(value);
