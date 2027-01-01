// Which strokes of a sheet make up each row of writing, in the order to read them.

import { cutAt, letterHeight, type Box } from "./ink-blocks.ts";

/** Rows this far apart sideways, in letters, are two columns or a note at the side. */
const GUTTER = 4;
/** The least room between two rows, in letters. Inside a formula there is less. */
const LEADING = 0.35;
/** Nothing in a row is flatter than this, in letters, but the bar of a fraction. */
const FLAT = 0.3;

export function rowsOf<Stroke extends Box>(strokes: Stroke[]): Stroke[][] {
  if (!strokes.length) return [];
  const letter = letterHeight(strokes);
  return joinFractions(split(strokes, letter), letter);
}

function split<Stroke extends Box>(strokes: Stroke[], letter: number): Stroke[][] {
  const halves =
    cutAt(strokes, "left", "right", letter * GUTTER) ??
    cutAt(strokes, "top", "bottom", letter * LEADING);
  return halves ? halves.flatMap((half) => split(half, letter)) : [strokes];
}

/** A bar alone in its row belongs with what is over it and what is under it. */
function joinFractions<Stroke extends Box>(rows: Stroke[][], letter: number): Stroke[][] {
  const joined: Stroke[][] = [];
  let underBar = false;
  for (const row of rows) {
    const isBar = heightOf(row) < letter * FLAT;
    const above = joined.at(-1);
    if (above && (isBar || underBar)) above.push(...row);
    else joined.push([...row]);
    underBar = isBar;
  }
  return joined;
}

const heightOf = (strokes: Box[]): number =>
  Math.max(...strokes.map(({ bottom }) => bottom)) - Math.min(...strokes.map(({ top }) => top));
