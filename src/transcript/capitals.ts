// A hand writes x and X the same. When the readers differ only in that, the
// letters of the question and of the settled rows say which one it is.

import { isSameFormula } from "../math/same-formula.ts";
import type { Transcript } from "../store/transcripts.ts";

/** The letters whose capital has the same shape. In others, a and A, the reader has to see. */
const ALIKE = /^[ckopsuvwxyz]$/i;
/** A command, such as "\psi", or one letter. */
const WORD = /\\[a-zA-Z]+|[a-zA-Z]/g;
/** A letter for a quantity. A unit has an attribute, because it is upright. */
const QUANTITY = /<mi>([a-zA-Z])<\/mi>/g;

/** The quantities that some HTML with formulas names. */
export const lettersOfHtml = (html: string): string[] =>
  Array.from(html.matchAll(QUANTITY), ([, letter]) => letter!);

const lettersOf = (tex: string): string[] =>
  (tex.match(WORD) ?? []).filter((word) => word.length === 1);

/** Settles the rows in doubt whose only difference is a capital that the known letters decide. */
export function settleCapitals(rows: Transcript, questionLetters: string[]): Transcript {
  const settledRows = [...rows.values()].filter(({ isSure }) => isSure);
  const known = new Set([...questionLetters, ...settledRows.flatMap(({ tex }) => lettersOf(tex))]);

  return new Map(
    Array.from(rows, ([key, row]) => {
      const tex = row.isSure || !row.other ? undefined : agreed(row.tex, row.other, known);
      return [key, tex === undefined ? row : { tex, isSure: true }];
    }),
  );
}

/** What both readings say with the known capitals, or undefined if they still differ. */
function agreed(one: string, other: string, known: Set<string>): string | undefined {
  const tex = withKnown(one, lettersOf(other), known);
  return isSameFormula(tex, withKnown(other, lettersOf(one), known)) ? tex : undefined;
}

/** Changes only a letter that the other reading has, in the same place, with the other capital. */
function withKnown(tex: string, others: string[], known: Set<string>): string {
  let place = 0;
  return tex.replaceAll(WORD, (word) => {
    if (word.length > 1) return word;
    const other = others[place++];
    const isDoubt =
      other !== undefined && other !== word && swapped(word) === other && ALIKE.test(word);
    return isDoubt && known.has(other) && !known.has(word) ? other : word;
  });
}

const swapped = (letter: string): string =>
  letter === letter.toLowerCase() ? letter.toUpperCase() : letter.toLowerCase();
