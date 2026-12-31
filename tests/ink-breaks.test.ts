import { expect, test } from "vitest";

import { bandsOf, bandsThatFit } from "../src/sheet-file/ink-breaks.ts";

/** Lines of writing 20 units tall, each at its top. */
const linesAt = (...tops: number[]) => bandsOf(tops.map((top) => ({ top, bottom: top + 20 })));

test("a page ends between two lines of writing, not inside a fraction", () => {
  // The third and fourth lines are a fraction: 4 units apart, and 30 from the rest.
  const bands = linesAt(0, 60, 110, 134, 184);
  expect(bandsThatFit(bands, 130)).toBe(2);
});

test("what overlaps stays on one page, and all goes on a page with room", () => {
  const bands = linesAt(0, 10, 50);
  expect(bands).toEqual([
    { top: 0, bottom: 30 },
    { top: 50, bottom: 70 },
  ]);
  expect(bandsThatFit(bands, 70)).toBe(2);
  expect(bandsThatFit(bands, 25)).toBe(0);
});
