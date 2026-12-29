// What a device and the server say to each other, in the body of
// `POST /api/records`. The session cookie says whose practice it is.

import { isCount, isObject, parseRecords, type ProgressRecord } from "../practice/records.ts";

export const SYNC_PATH = "/api/records";

/** The most records that a device sends at once. */
export const MAX_BATCH = 500;
/** The longest body that the server reads. It holds a full batch of the longest answers. */
export const MAX_BYTES = 128 * 1024;
/** The most records that the server answers with at once. */
export const MAX_PAGE = 1000;
/** The most records that one practice holds. */
export const MAX_RECORDS = 100_000;

/** Room in a body for what goes with the records. */
const ENVELOPE = 1024;

export type SyncRequest = {
  /** The `epoch` and `after` of the last answer, if there was one. */
  epoch?: string;
  after: number;
  records: ProgressRecord[];
};

export type SyncAnswer = {
  /** Names one life of the practice. It changes when a deleted one starts again. */
  epoch: string;
  /** How far into the practice this device has read. */
  after: number;
  more: boolean;
  records: ProgressRecord[];
};

export type SyncError = "invalid" | "signed-out" | "full" | "busy" | "unavailable";

/** The first of these records, as many as fit in one request. A record is all ASCII. */
export function nextBatch(records: ProgressRecord[]): ProgressRecord[] {
  let room = MAX_BYTES - ENVELOPE;
  const first = records.slice(0, MAX_BATCH);
  const end = first.findIndex((record) => {
    room -= JSON.stringify(record).length + 1;
    return room < 0;
  });
  return end === -1 ? first : first.slice(0, end);
}

export function parseRequest(value: unknown): SyncRequest | undefined {
  if (!isObject(value)) return undefined;
  const { epoch, after } = value;

  if (!isCount(after) || (epoch !== undefined && !isEpoch(epoch))) return undefined;
  const records = parseRecords(value["records"]);
  if (!records || records.length > MAX_BATCH) return undefined;

  return { epoch, after, records };
}

export function parseAnswer(value: unknown): SyncAnswer | undefined {
  if (!isObject(value)) return undefined;
  const { epoch, after, more } = value;

  if (!isEpoch(epoch) || !isCount(after) || typeof more !== "boolean") return undefined;
  const records = parseRecords(value["records"]);
  return records && { epoch, after, more, records };
}

const isEpoch = (value: unknown): value is string =>
  typeof value === "string" && /^[0-9a-f-]{36}$/.test(value);
