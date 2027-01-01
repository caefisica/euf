// The rows of a sheet, each with a key that changes when its strokes do.

import type { InkStroke } from "@risinghq/ui/ink";

import { lineOf, type InkLine } from "../ink/ink-line.ts";
import { rowsOf } from "../ink/ink-rows.ts";

export type WrittenRow = {
  key: string;
  lines: InkLine[];
  left: number;
  top: number;
  width: number;
  height: number;
};

export function writtenRows(strokes: InkStroke[]): WrittenRow[] {
  const written = strokes.map((stroke) => ({ ...lineOf(stroke), stroke }));
  return rowsOf(written).map((row) => {
    const left = Math.min(...row.map((line) => line.left));
    const top = Math.min(...row.map((line) => line.top));
    return {
      key: keyOf(row.map(({ stroke }) => stroke)),
      lines: row,
      left,
      top,
      width: Math.max(...row.map((line) => line.right)) - left,
      height: Math.max(...row.map((line) => line.bottom)) - top,
    };
  });
}

/** Two numbers of 32 bits: no two rows of one sheet share both by chance. */
function keyOf(strokes: InkStroke[]): string {
  let [one, other] = [0x811c9dc5, 0x1000193];
  for (const sign of JSON.stringify(strokes)) {
    const code = sign.charCodeAt(0);
    one = Math.imul(one ^ code, 0x01000193);
    other = Math.imul(other ^ code, 0x5bd1e995);
  }
  return [one, other].map((part) => (part >>> 0).toString(36)).join("-");
}
