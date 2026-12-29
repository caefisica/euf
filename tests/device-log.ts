// Reads what a browser saved, apart from the code of the app that saved it.
import type { Page } from "playwright";

import type { ProgressRecord } from "../src/practice/records.ts";

type Database = { name: string; store: string };

/** What a store of the browser holds, or nothing when the app has not made it yet. */
const valuesIn = (page: Page, wanted: Database): Promise<unknown[]> =>
  page.evaluate(async ({ name, store }) => {
    const databases = await indexedDB.databases();
    if (!databases.some((database) => database.name === name)) return [];

    // oxlint-disable-next-line unicorn/consistent-function-scoping -- It runs in the browser.
    const settled = <T>(request: IDBRequest<T>) =>
      new Promise<T>((resolve, reject) => {
        request.addEventListener("success", () => resolve(request.result));
        request.addEventListener("error", () => reject(request.error));
      });
    const database = await settled(indexedDB.open(name));
    const values = await settled(database.transaction(store).objectStore(store).getAll());
    database.close();
    return values;
  }, wanted);

export async function savedRecords(page: Page): Promise<ProgressRecord[]> {
  const entries = await valuesIn(page, { name: "euf-log", store: "records" });
  return (entries as { record: ProgressRecord }[])
    .map(({ record }) => record)
    .toSorted((a, b) => a.at - b.at);
}

export const savedAnswers = async (page: Page) =>
  (await savedRecords(page)).filter((record) => record.kind === "answer");

export const savedDrawings = async (page: Page) =>
  (await valuesIn(page, { name: "euf", store: "sheets" })).length;
