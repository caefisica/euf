// Asks the server what rows of handwriting say.

import {
  parseRows,
  READ_PATH,
  type ReadingError,
  type ReadingRequest,
  type ReadRow,
} from "../sync/reading.ts";
import { textField } from "../sync/sign-in.ts";
import { picturesOf, type RowsPicture } from "./rows-picture.ts";
import type { WrittenRow } from "./written-rows.ts";

const REFUSALS = [
  "signed-out",
  "blocked",
  "spent",
  "new-account",
  "network-spent",
  "site-spent",
  "busy",
] as const satisfies ReadingError[];

export type ReadFailure = (typeof REFUSALS)[number] | "offline" | "unavailable";

/** What was read, by the key of each row, and why the rest was not. */
export type ReadRows = { read: [key: string, row: ReadRow][]; failure: ReadFailure | undefined };

const PATIENCE = 75_000;

/** Reads a long sheet as several pictures. Those that were read count even if one fails. */
export async function readRows(rows: WrittenRow[]): Promise<ReadRows> {
  const answers = await Promise.all(picturesOf(rows).map(readPicture));
  return {
    read: answers.flatMap((answer) => (typeof answer === "string" ? [] : answer)),
    failure: answers.find((answer) => typeof answer === "string"),
  };
}

async function readPicture({
  rows,
  picture,
}: RowsPicture): Promise<ReadRows["read"] | ReadFailure> {
  const wanted: ReadingRequest = { picture, rows: rows.length };
  let response: Response;
  try {
    response = await fetch(READ_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(wanted),
      signal: AbortSignal.timeout(PATIENCE),
    });
  } catch (error) {
    return error instanceof DOMException && error.name === "TimeoutError"
      ? "unavailable"
      : "offline";
  }

  const body = await jsonOf(response);
  if (!response.ok) return failureOf(textField(body, "error"));
  const read = parseRows(body, rows.length);
  return read ? rows.map(({ key }, index) => [key, read[index]!]) : "unavailable";
}

const jsonOf = (response: Response): Promise<unknown> => response.json().catch(() => undefined);

const failureOf = (error: string | undefined): ReadFailure =>
  REFUSALS.find((refusal) => refusal === error) ?? "unavailable";
