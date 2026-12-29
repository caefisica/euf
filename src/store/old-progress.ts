// Answers lived in localStorage before the log. A tab that was open before the
// update still writes there, so every start looks again.

import { isObject, parseRecord, type ProgressRecord } from "../practice/records.ts";
import type { Entry } from "./log.ts";

const ATTEMPTS = "euf:attempts";
const PARKED = "euf:parked";
const ACCOUNT = "euf:account";

type OldProgress = {
  isEmpty: boolean;
  entries: Entry[];
  /** By the address of the account that lacks them. */
  parked: Record<string, ProgressRecord[]>;
  /** Deletes what was read, unless an old tab has changed it since. */
  remove: () => void;
};

export function readOldProgress(): OldProgress {
  const texts = [ATTEMPTS, PARKED].map((key) => [key, textOf(key)] as const);
  const account = parsed(textOf(ACCOUNT));
  const epoch = isObject(account) ? account["epoch"] : undefined;
  const syncedIn = typeof epoch === "string" ? epoch : undefined;

  return {
    isEmpty: texts.every(([, text]) => text === null),
    entries: listed(parsed(texts[0]![1])).flatMap((saved) =>
      answersIn([saved]).map((record) =>
        isObject(saved) && saved["synced"] === true && syncedIn ? { record, syncedIn } : { record },
      ),
    ),
    parked: parkedIn(parsed(texts[1]![1])),
    remove: () => {
      for (const [key, text] of texts) {
        if (text !== null && textOf(key) === text) localStorage.removeItem(key);
      }
    },
  };
}

function parkedIn(value: unknown): Record<string, ProgressRecord[]> {
  if (!isObject(value)) return {};
  const accounts = Object.entries(value);
  return Object.fromEntries(accounts.map(([email, saved]) => [email, answersIn(listed(saved))]));
}

const answersIn = (saved: unknown[]): ProgressRecord[] =>
  saved
    .map((attempt) => parseRecord(isObject(attempt) && { ...attempt, kind: "answer" }))
    .filter((record) => record !== undefined);

const listed = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

function textOf(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parsed(text: string | null): unknown {
  try {
    return text === null ? undefined : JSON.parse(text);
  } catch {
    return undefined;
  }
}
