// Saves everything that this browser holds to a file, and adds a file to it.

import { today } from "../practice/days.ts";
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

  // The page shows new answers at once, and then looks for the drawings.
  const drawings = await addDrawings(copy.drawings);
  if (drawings === undefined) return "storage";

  const known = new Set(records().map(idOf));
  const added = copy.records.filter((record) => !known.has(idOf(record)));
  if (!(await addRecords(added))) return "storage";

  const mocks = added.filter(({ kind }) => kind === "mock").length;
  return { answers: added.length - mocks, mocks, drawings };
}
