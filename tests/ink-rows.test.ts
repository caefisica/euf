import { expect, test } from "vitest";

import type { Box } from "../src/ink/ink-blocks.ts";
import { rowsOf } from "../src/ink/ink-rows.ts";

/** A letter 20 units tall. Three of them make a word. */
const letter = (left: number, top: number): Box => ({
  left,
  top,
  right: left + 15,
  bottom: top + 20,
});
const word = (left: number, top: number) => [0, 20, 40].map((shift) => letter(left + shift, top));

const first = word(0, 0);
const second = word(0, 50);

test("rows are read from top to bottom, in whatever order they were written", () => {
  expect(rowsOf([...second, ...first])).toEqual([first, second]);
});

test("a fraction is one row, with what is over and under its bar", () => {
  const bar = { left: 0, top: 30, right: 60, bottom: 32 };
  const under = word(0, 42);
  const [row, ...others] = rowsOf([...first, bar, ...under]);
  expect(others).toEqual([]);
  expect(new Set(row)).toEqual(new Set([...first, bar, ...under]));
});

test("what is far to the right comes after the whole column at the left", () => {
  const aside = word(300, 20);
  expect(rowsOf([...first, ...aside, ...second])).toEqual([first, second, aside]);
});
