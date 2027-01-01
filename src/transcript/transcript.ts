import type { InkStroke } from "@risinghq/ui/ink";
import { createMemo, createSignal, untrack } from "solid-js";

import { checkLines } from "../steps/check.ts";
import { saveTranscript, type Transcript } from "../store/transcripts.ts";
import type { ReadRow } from "../sync/reading.ts";
import { settleCapitals } from "./capitals.ts";
import type { CheckedLine } from "./check-words.ts";
import { readRows, type ReadFailure, type ReadRows } from "./read-rows.ts";
import { writtenRows, type WrittenRow } from "./written-rows.ts";

/** A row of the sheet. Without `read` nobody has read it. */
export type TypedRow = {
  row: WrittenRow;
  read: ReadRow | undefined;
  /** Its place among the formulas. A drawing has none. */
  number: number | undefined;
};

type TranscriptOptions = {
  sheet: string;
  saved: Transcript;
  /** The letters that the question uses. */
  letters: () => string[];
  strokes: () => InkStroke[];
};

/** The typed rows of one sheet, which follow what is written on it. */
export function createTranscript({ sheet, saved, letters, strokes }: TranscriptOptions) {
  const [typed, setTyped] = createSignal(saved);
  const [failure, setFailure] = createSignal<ReadFailure>();
  const [isReading, setReading] = createSignal(false);

  const written = createMemo(() => writtenRows(strokes()));
  const rows = createMemo(() => numbered(written(), typed()));
  const unread = () => rows().filter(({ read }) => !read);
  const doubtful = () => rows().filter(({ read }) => read && !read.isSure);
  const lines = createMemo(() => rows().filter(({ number }) => number !== undefined));
  /** It goes as soon as a line changes, because it is about the earlier ones. */
  const [checked, setChecked] = createSignal<CheckedLine[] | undefined>(() => {
    lines();
    return undefined;
  });

  const keep = (changes: ReadRows["read"]) => {
    const next = settleCapitals(new Map([...untrack(typed), ...changes]), untrack(letters));
    setTyped(next);
    void saveTranscript(sheet, next);
  };

  return {
    rows,
    unread,
    doubtful,
    lines,
    checked,
    failure,
    isReading,
    read: async () => {
      const wanted = unread().map(({ row }) => row);
      setFailure(undefined);
      setReading(true);
      const answer = await readRows(wanted);

      setReading(false);
      setFailure(answer.failure);
      if (answer.read.length) keep(answer.read);
    },
    correct: (row: WrittenRow, tex: string) => keep([[row.key, { tex, isSure: true }]]),
    check: () => {
      const checks = checkLines(lines().map(({ read }) => read!.tex));
      setChecked(lines().map(({ number }, index) => ({ number: number!, check: checks[index]! })));
    },
  };
}

/** Only the rows with a formula have a number. */
function numbered(rows: WrittenRow[], typed: Transcript): TypedRow[] {
  let count = 0;
  return rows.map((row) => {
    const read = typed.get(row.key);
    return { row, read, number: read?.tex || read?.other ? ++count : undefined };
  });
}
