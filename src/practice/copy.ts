// The file that carries someone's progress to another browser, or to another
// address of the site: JSON inside gzip.

import type { InkStroke } from "@risinghq/ui/solid/ink";

import { isObject, isTime, parseRecords, type ProgressRecord } from "./records.ts";

/** The working on one sheet. `at` is when it last changed, which old drawings do not say. */
export type Drawing = { sheet: string; strokes: InkStroke[]; at?: number };

export type Copy = { records: ProgressRecord[]; drawings: Drawing[] };

const FORMAT = "euf-copy";
/** Raise it when an older site could no longer read the file. */
const VERSION = 1;

const COLORS: ReadonlySet<unknown> = new Set(["ink", "blue", "red"]);
const MAX_SHEET_NAME = 64;

export function packCopy({ records, drawings }: Copy): Promise<Blob> {
  const text = JSON.stringify({ format: FORMAT, version: VERSION, records, drawings });
  const packed = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Response(packed).blob();
}

/** What a file carries, or undefined when it is not a whole copy that this site can read. */
export async function unpackCopy(file: Blob): Promise<Copy | undefined> {
  try {
    const unpacked = file.stream().pipeThrough(new DecompressionStream("gzip"));
    return parseCopy(await new Response(unpacked).json());
  } catch {
    return undefined;
  }
}

function parseCopy(value: unknown): Copy | undefined {
  if (!isObject(value) || value["format"] !== FORMAT || value["version"] !== VERSION) {
    return undefined;
  }
  const { drawings } = value;
  const records = parseRecords(value["records"]);
  if (!records || !Array.isArray(drawings) || !drawings.every(isDrawing)) return undefined;
  return { records, drawings };
}

function isDrawing(value: unknown): value is Drawing {
  if (!isObject(value)) return false;
  const { sheet, strokes, at } = value;

  if (typeof sheet !== "string" || !sheet || sheet.length > MAX_SHEET_NAME) return false;
  if (at !== undefined && !isTime(at)) return false;
  return Array.isArray(strokes) && strokes.length > 0 && strokes.every(isStroke);
}

function isStroke(value: unknown): value is InkStroke {
  if (!isObject(value) || !COLORS.has(value["color"])) return false;
  const { points, zoom } = value;

  if (zoom !== undefined && !(Number.isFinite(zoom) && Number(zoom) > 0)) return false;
  return Array.isArray(points) && points.length > 0 && points.every(isPoint);
}

const isPoint = (value: unknown): boolean =>
  Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
