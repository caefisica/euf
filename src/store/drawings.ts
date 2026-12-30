// The working on each question's sheet, kept on this device in IndexedDB.

import type { InkStroke } from "@risinghq/ui/solid/ink";

import type { Drawing } from "../practice/progress-file.ts";
import { databaseNamed, settled } from "./database.ts";
import { warnUnsaved } from "./unsaved.ts";

/** Drawings from before they had a date are the strokes alone. */
type Saved = InkStroke[] | { strokes: InkStroke[]; at?: number };

const SHEETS = "sheets";

const database = databaseNamed("euf", [SHEETS]);

/** An unreadable store gives an empty sheet: the question matters more. */
export async function loadDrawing(sheet: string): Promise<InkStroke[]> {
  try {
    const saved = await database.read((change) => settled(change.objectStore(SHEETS).get(sheet)));
    return saved ? drawingOf(sheet, saved as Saved).strokes : [];
  } catch {
    return [];
  }
}

export async function saveDrawing(sheet: string, strokes: InkStroke[]): Promise<void> {
  try {
    await database.write((change) => {
      if (strokes.length) put(change, { sheet, strokes, at: Date.now() });
      else change.objectStore(SHEETS).delete(sheet);
    });
  } catch (error) {
    console.warn("The drawing was not saved", error);
    warnUnsaved();
  }
}

export const allDrawings = (): Promise<Drawing[]> =>
  database.read(async (change) => {
    const store = change.objectStore(SHEETS);
    const [sheets, saved] = await Promise.all([
      settled(store.getAllKeys()),
      settled(store.getAll()),
    ]);
    return sheets.map((sheet, index) => drawingOf(String(sheet), saved[index] as Saved));
  });

/**
 * Adds drawings from elsewhere. On a sheet that has one here, only a newer one
 * takes its place. Returns how many it added, or undefined when it saved none.
 */
export async function addDrawings(added: Drawing[]): Promise<number | undefined> {
  try {
    return await database.write(async (change) => {
      const store = change.objectStore(SHEETS);
      const here = await Promise.all(added.map(({ sheet }) => settled(store.get(sheet))));
      const wanted = added.filter((drawing, index) => {
        const saved = here[index] as Saved | undefined;
        return !saved || isNewer(drawing, drawingOf(drawing.sheet, saved));
      });

      for (const drawing of wanted) put(change, drawing);
      return wanted.length;
    });
  } catch (error) {
    console.warn("The drawings were not added", error);
    return undefined;
  }
}

/** Without both dates nobody knows which is newer, and what is here stays. */
const isNewer = (drawing: Drawing, here: Drawing): boolean =>
  drawing.at !== undefined && here.at !== undefined && drawing.at > here.at;

const put = (change: IDBTransaction, { sheet, strokes, at }: Drawing) =>
  change.objectStore(SHEETS).put({ strokes, at } satisfies Saved, sheet);

const drawingOf = (sheet: string, saved: Saved): Drawing =>
  Array.isArray(saved) ? { sheet, strokes: saved } : { sheet, ...saved };
