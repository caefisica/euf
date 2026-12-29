// The working on each question's sheet, kept on this device in IndexedDB.

import type { InkStroke } from "@risinghq/ui/solid/ink";

import { warnUnsaved } from "./unsaved.ts";

const SHEETS = "sheets";

let opened: Promise<IDBDatabase> | undefined;

function database(): Promise<IDBDatabase> {
  opened ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("euf", 1);
    request.addEventListener("upgradeneeded", () => request.result.createObjectStore(SHEETS));
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });
  return opened;
}

/** An unreadable store gives an empty sheet: the question matters more. */
export async function loadDrawing(question: string): Promise<InkStroke[]> {
  try {
    const store = (await database()).transaction(SHEETS).objectStore(SHEETS);
    return ((await settled(store.get(question))) as InkStroke[] | undefined) ?? [];
  } catch {
    return [];
  }
}

export async function saveDrawing(question: string, strokes: InkStroke[]): Promise<void> {
  try {
    const change = (await database()).transaction(SHEETS, "readwrite");
    const store = change.objectStore(SHEETS);
    if (strokes.length) store.put(strokes, question);
    else store.delete(question);
    const saved = completed(change);
    // Closing the page would drop a change that is still open.
    change.commit();
    await saved;
  } catch (error) {
    console.warn("The drawing was not saved", error);
    warnUnsaved();
  }
}

/** A full disk can still abort a change after its requests succeed. */
const completed = (change: IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    change.addEventListener("complete", () => resolve());
    change.addEventListener("abort", () => reject(change.error));
  });

const settled = (request: IDBRequest) =>
  new Promise<unknown>((resolve, reject) => {
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });
