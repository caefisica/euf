// Saves everything that this browser holds to a file, and adds a file to it.

import { packCopy, unpackCopy } from "../practice/progress-file.ts";
import { idOf } from "../practice/records.ts";
import { addDrawings, allDrawings } from "./drawings.ts";
import { addRecords, records } from "./log.ts";

/** How much a file added. What the browser already had does not count. */
export type Loaded = { answers: number; mocks: number; drawings: number };

export type CopyFailure =
  /** Nothing has been done here yet. */
  | "empty"
  /** The file is not a copy, or it is damaged. */
  | "unreadable"
  /** The browser would not read or save. */
  | "storage";

/** The file to download, with its name. */
export async function makeCopy(): Promise<File | CopyFailure> {
  try {
    const copy = { records: records(), drawings: await allDrawings() };
    if (!copy.records.length && !copy.drawings.length) return "empty";
    return new File([await packCopy(copy)], `progreso-${today()}.euf`);
  } catch (error) {
    console.warn("The copy was not made", error);
    return "storage";
  }
}

/** Adds what the file has and this browser lacks. Loading it again changes nothing. */
export async function loadCopy(file: Blob): Promise<Loaded | CopyFailure> {
  const copy = await unpackCopy(file);
  if (!copy) return "unreadable";

  const known = new Set(records().map(idOf));
  const added = copy.records.filter((record) => !known.has(idOf(record)));
  if (!(await addRecords(added))) return "storage";
  const drawings = await addDrawings(copy.drawings);
  if (drawings === undefined) return "storage";

  const mocks = added.filter(({ kind }) => kind === "mock").length;
  return { answers: added.length - mocks, mocks, drawings };
}

/** The date where the reader is, as in 2026-12-29. */
function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${String(now.getDate()).padStart(2, "0")}`;
}
