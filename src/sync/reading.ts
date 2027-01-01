// What a page and the server say to each other to turn handwriting into LaTeX.
// The picture is read and forgotten: the server keeps only how many it read.

import { isObject } from "../practice/records.ts";
import type { SyncError } from "./protocol.ts";

export const READ_PATH = "/api/read-rows";

/** The most of a sheet that goes in one picture. */
export const MAX_ROWS = 20;
/** The longest side of a picture, in dots. */
export const MAX_SIDE = 1600;
/** The longest body that the server reads. A full picture of writing is a third of it. */
export const MAX_READING_BYTES = 1024 * 1024;
/** How many pictures one account can have read in a day. */
export const DAILY_PICTURES = 20;
/** The same for an account with fewer answers than `SEASONED_ANSWERS`, which costs nothing to make. */
export const NEW_ACCOUNT_PICTURES = 3;
export const SEASONED_ANSWERS = 10;

/** The longest LaTeX of a row. */
const MAX_FORMULA = 1000;

/** A PNG in base64, with its rows numbered from 1. */
export type ReadingRequest = { picture: string; rows: number };

/** One row in LaTeX, empty for a drawing. It is sure when two readers saw the same. */
export type ReadRow = {
  tex: string;
  isSure: boolean;
  /** What the second reader saw, if it saw something else. */
  other?: string;
};
export type ReadingAnswer = { rows: ReadRow[] };

/** Why there are no pictures left today: for the account, for a new one, for its network or for all. */
export type ReadingLimit = "spent" | "new-account" | "network-spent" | "site-spent";
export type ReadingError = SyncError | ReadingLimit | "blocked";

export function parseReading(value: unknown): ReadingRequest | undefined {
  if (!isObject(value)) return undefined;
  const { picture, rows } = value;

  if (typeof picture !== "string" || !isSmallPng(picture)) return undefined;
  if (!Number.isInteger(rows) || (rows as number) < 1 || (rows as number) > MAX_ROWS) {
    return undefined;
  }
  return { picture, rows: rows as number };
}

export function parseRows(value: unknown, count: number): ReadRow[] | undefined {
  const rows = isObject(value) ? value["rows"] : undefined;
  return Array.isArray(rows) && rows.length === count && rows.every(isReadRow) ? rows : undefined;
}

const isReadRow = (value: unknown): value is ReadRow =>
  isObject(value) &&
  isFormula(value["tex"]) &&
  typeof value["isSure"] === "boolean" &&
  (value["other"] === undefined || isFormula(value["other"]));

export const isFormula = (value: unknown): value is string =>
  typeof value === "string" && value.length <= MAX_FORMULA;

/** The signature of a PNG and the start of its first part, which holds its size. */
const PNG_START = "\u0089PNG\r\n\u001A\n\0\0\0\rIHDR";
/** The base64 of the signature, that start, the width and the height. */
const HEADER_LENGTH = 32;

function isSmallPng(picture: string): boolean {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(picture) || picture.length % 4) return false;
  if (picture.length < HEADER_LENGTH) return false;

  const header = atob(picture.slice(0, HEADER_LENGTH));
  const numberAt = (place: number) =>
    [0, 1, 2, 3].reduce((total, index) => total * 256 + header.charCodeAt(place + index), 0);
  const sides = [numberAt(PNG_START.length), numberAt(PNG_START.length + 4)];
  return header.startsWith(PNG_START) && sides.every((side) => side > 0 && side <= MAX_SIDE);
}
