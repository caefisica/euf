// The typed rows of each sheet, kept on this device in IndexedDB beside the drawings.

import { databaseNamed, settled } from "./database.ts";
import { warnUnsaved } from "./unsaved.ts";

/** The LaTeX of each row, by the key of its strokes. It is empty for a drawing. */
export type Transcript = ReadonlyMap<string, string>;

const TRANSCRIPTS = "transcripts";

const database = databaseNamed("euf-transcripts", [TRANSCRIPTS]);

/** An unreadable store gives an empty transcript: the handwriting is still there. */
export async function loadTranscript(sheet: string): Promise<Transcript> {
  try {
    const saved = await database.read((change) =>
      settled(change.objectStore(TRANSCRIPTS).get(sheet)),
    );
    return (saved as Transcript | undefined) ?? new Map();
  } catch {
    return new Map();
  }
}

export async function saveTranscript(sheet: string, transcript: Transcript): Promise<void> {
  try {
    await database.write((change) => {
      change.objectStore(TRANSCRIPTS).put(transcript, sheet);
    });
  } catch (error) {
    console.warn("The typed rows were not saved", error);
    warnUnsaved();
  }
}
