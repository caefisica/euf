// The progress log of this device, in IndexedDB. Pages read it from memory, and
// every change shows there at once and is saved behind.

import { createMemo, createRoot, createSignal } from "solid-js";

import { idOf, parseRecord, type ProgressRecord } from "../practice/records.ts";
import { databaseNamed, settled } from "./database.ts";
import { readOldProgress } from "./old-progress.ts";
import { warnUnsaved } from "./unsaved.ts";

/** `syncedIn` is the epoch of the server's practice that is known to have the record. */
export type Entry = { record: ProgressRecord; syncedIn?: string };

const RECORDS = "records";
/** Records that their account still lacks, by its address, while someone else has the device. */
const PARKED = "parked";

/** A browser that never answers must not keep the site from opening. */
const PATIENCE = 2000;

const database = databaseNamed("euf-log", [RECORDS, PARKED]);
/** Tells the other tabs that what is saved changed. */
const tabs = new BroadcastChannel("euf-log");
// oxlint-disable-next-line unicorn/require-post-message-target-origin -- A channel takes no origin.
const tellTabs = () => tabs.postMessage("changed");

let entries = new Map<string, Entry>();
/** Entries that the browser has not saved yet, or refused to. */
const unsaved = new Map<string, Entry>();

/** The entries that pages see, from old to new. */
const [shown, setShown] = createSignal<readonly Entry[]>([]);

/** Every record on this device, from old to new. */
export const records = createRoot(() => createMemo(() => shown().map(({ record }) => record)));

/** How many records the server lacks, for an effect to follow. */
export const countUnsynced = (epoch?: string) =>
  shown().filter((entry) => !isSynced(entry, epoch)).length;

/** Loads the log. Call it once, before the first render, which waits for it. */
export async function openLog(): Promise<void> {
  tabs.addEventListener("message", () => void reload().catch(() => undefined));
  const patience = new Promise((resolve) => setTimeout(resolve, PATIENCE));
  await Promise.race([load(), patience]);
}

async function load(): Promise<void> {
  const old = readOldProgress();
  hold(old.entries);
  try {
    await reload();
  } catch {
    // Without a database the log lives until the page closes, and saving says so.
  }

  if (!old.isEmpty && (await save()) && (await park(old.parked))) old.remove();
}

/** Adds what was done on this device. Returns false when it could not be saved. */
export function addRecords(added: ProgressRecord[]): Promise<boolean> {
  hold(added.filter((record) => !entries.has(idOf(record))).map((record) => ({ record })));
  // Asks the browser not to clear the progress when the device runs low on space.
  void navigator.storage?.persist?.();
  return save();
}

export const unsyncedRecords = (epoch?: string): ProgressRecord[] =>
  [...entries.values()].filter((entry) => !isSynced(entry, epoch)).map(({ record }) => record);

/** Joins records that the server has. Returns false when they could not be saved. */
export function mergeSynced(known: ProgressRecord[], epoch: string): Promise<boolean> {
  hold(
    known
      .filter((record) => entries.get(idOf(record))?.syncedIn !== epoch)
      .map((record) => ({ record, syncedIn: epoch })),
  );
  return save();
}

/**
 * Takes every record off the device, and keeps apart what the account lacks.
 * Returns false when the browser refused, and then nothing moves.
 */
export async function parkRecords(email: string, epoch?: string): Promise<boolean> {
  try {
    await database.write(async (change) => {
      const saved = (await settled(change.objectStore(RECORDS).getAll())) as Entry[];
      const left = [...saved, ...unsaved.values()].filter((entry) => !isSynced(entry, epoch));

      for (const { record } of left) putParked(change, email, record);
      change.objectStore(RECORDS).clear();
    });
  } catch {
    if (entries.size) warnUnsaved();
    return !entries.size;
  }

  entries = new Map();
  unsaved.clear();
  publish();
  tellTabs();
  return true;
}

/** Brings back what `parkRecords` kept for this account. */
export async function unparkRecords(email: string): Promise<void> {
  try {
    await database.write(async (change) => {
      const own = IDBKeyRange.bound([email], [email, []]);
      const parked = (await settled(change.objectStore(PARKED).getAll(own))) as ProgressRecord[];

      for (const record of parked) change.objectStore(RECORDS).put({ record }, idOf(record));
      change.objectStore(PARKED).delete(own);
    });
    await reload();
    tellTabs();
  } catch (error) {
    console.warn("The answers kept for this account stay apart", error);
  }
}

async function park(parked: Record<string, ProgressRecord[]>): Promise<boolean> {
  try {
    await database.write((change) => {
      for (const [email, left] of Object.entries(parked)) {
        for (const record of left) putParked(change, email, record);
      }
    });
    return true;
  } catch {
    return false;
  }
}

const putParked = (change: IDBTransaction, email: string, record: ProgressRecord) =>
  change.objectStore(PARKED).put(record, [email, idOf(record)]);

/** Shows the entries, and leaves them to be saved. */
function hold(added: Entry[]): void {
  if (!added.length) return;
  for (const entry of added) {
    const id = idOf(entry.record);
    entries.set(id, entry);
    unsaved.set(id, entry);
  }
  publish();
}

/** Saves everything that is not. What the browser refuses is tried again with the next change. */
async function save(): Promise<boolean> {
  const held = [...unsaved];
  if (!held.length) return true;
  try {
    await database.write((change) => {
      for (const [id, entry] of held) change.objectStore(RECORDS).put(entry, id);
    });
  } catch (error) {
    console.warn("The progress was not saved", error);
    warnUnsaved();
    return false;
  }

  for (const [id, entry] of held) if (unsaved.get(id) === entry) unsaved.delete(id);
  tellTabs();
  return true;
}

/** Reads what is saved now, which another tab may have changed, with what is still unsaved here. */
async function reload(): Promise<void> {
  const saved = await database.read((change) => settled(change.objectStore(RECORDS).getAll()));
  const known = (saved as Entry[]).flatMap(({ record: value, syncedIn }) => {
    const record = parseRecord(value);
    return record ? [{ record, syncedIn }] : [];
  });

  entries = new Map(known.map((entry) => [idOf(entry.record), entry]));
  for (const [id, entry] of unsaved) {
    // An old copy of an answer does not know that the server has it.
    if (entry.syncedIn || !entries.get(id)?.syncedIn) entries.set(id, entry);
    else unsaved.delete(id);
  }
  publish();
}

/** A mock exam can be handed in days later, so the last record added is not always the newest. */
function publish(): void {
  setShown([...entries.values()].toSorted((a, b) => a.record.at - b.record.at));
}

function isSynced({ syncedIn }: Entry, epoch?: string): boolean {
  return syncedIn !== undefined && syncedIn === epoch;
}
