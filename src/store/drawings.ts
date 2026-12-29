// The working on each question's sheet, kept on this device in IndexedDB.

import type { InkStroke } from "@risinghq/ui/solid/ink";

import { databaseNamed, settled } from "./database.ts";
import { warnUnsaved } from "./unsaved.ts";

const SHEETS = "sheets";

const database = databaseNamed("euf", [SHEETS]);

/** An unreadable store gives an empty sheet: the question matters more. */
export async function loadDrawing(question: string): Promise<InkStroke[]> {
  try {
    const saved = await database.read((change) =>
      settled(change.objectStore(SHEETS).get(question)),
    );
    return (saved as InkStroke[] | undefined) ?? [];
  } catch {
    return [];
  }
}

export async function saveDrawing(question: string, strokes: InkStroke[]): Promise<void> {
  try {
    await database.write((change) => {
      const store = change.objectStore(SHEETS);
      if (strokes.length) store.put(strokes, question);
      else store.delete(question);
    });
  } catch (error) {
    console.warn("The drawing was not saved", error);
    warnUnsaved();
  }
}
