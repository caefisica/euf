import type { InkStroke } from "@risinghq/ui/ink";
import { createMemo, createSignal, untrack } from "solid-js";

import { checkLines } from "../steps/check.ts";
import { saveTranscript, type Transcript } from "../store/transcripts.ts";
import type { CheckedLine } from "./check-words.ts";
import { readRows, type ReadFailure } from "./read-rows.ts";
import { writtenRows, type WrittenRow } from "./written-rows.ts";

/** A row of the sheet. Without `tex` nobody has read it, and a drawing has an empty one. */
export type TypedRow = { row: WrittenRow; tex: string | undefined; number: number | undefined };

type TranscriptOptions = {
  sheet: string;
  saved: Transcript;
  strokes: () => InkStroke[];
};

/** The typed rows of one sheet, which follow what is written on it. */
export function createTranscript({ sheet, saved, strokes }: TranscriptOptions) {
  const [typed, setTyped] = createSignal(saved);
  const [failure, setFailure] = createSignal<ReadFailure>();
  const [isReading, setReading] = createSignal(false);

  const written = createMemo(() => writtenRows(strokes()));
  const rows = createMemo(() => numbered(written(), typed()));
  const unread = () => rows().filter(({ tex }) => tex === undefined);
  const lines = createMemo(() => rows().filter(({ number }) => number !== undefined));
  /** It goes as soon as a line changes, because it is about the earlier ones. */
  const [checked, setChecked] = createSignal<CheckedLine[] | undefined>(() => {
    lines();
    return undefined;
  });

  const keep = (changes: [key: string, tex: string][]) => {
    const next = new Map([...untrack(typed), ...changes]);
    setTyped(next);
    void saveTranscript(sheet, next);
  };

  return {
    rows,
    unread,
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
    correct: (row: WrittenRow, tex: string) => keep([[row.key, tex]]),
    check: () => {
      const checks = checkLines(lines().map(({ tex }) => tex!));
      setChecked(lines().map(({ number }, index) => ({ number: number!, check: checks[index]! })));
    },
  };
}

/** Only the rows with a formula have a number. */
function numbered(rows: WrittenRow[], typed: Transcript): TypedRow[] {
  let count = 0;
  return rows.map((row) => {
    const tex = typed.get(row.key);
    return { row, tex, number: tex ? ++count : undefined };
  });
}
