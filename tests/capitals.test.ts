import { expect, test } from "vitest";

import type { ReadRow } from "../src/sync/reading.ts";
import { lettersOfHtml, settleCapitals } from "../src/transcript/capitals.ts";

const doubt = (tex: string, other: string): ReadRow => ({ tex, other, isSure: false });

const settle = (row: ReadRow, html: string, others: ReadRow[] = []) => {
  const rows = new Map([row, ...others].map((each, index) => [String(index), each]));
  return settleCapitals(rows, lettersOfHtml(html)).get("0");
};

test("the letters of the question settle a capital", () => {
  const html = "<mi>x</mi><mi>V</mi>";
  const row = doubt("X_1 = v + \\psi", "x_{1} = V + \\psi");
  expect(settle(row, html)).toEqual({ tex: "x_1 = V + \\psi", isSure: true });
});

test("so do those of a row that is settled", () => {
  const settled = { tex: "x = 2", isSure: true };
  expect(settle(doubt("X = 3", "x = 3"), "", [settled])).toEqual({ tex: "x = 3", isSure: true });
});

test.each([
  ["both capitals are known", doubt("v = 2", "V = 2"), "<mi>v</mi><mi>V</mi>"],
  ["neither is known", doubt("v = 2", "V = 2"), "<mi>x</mi>"],
  ["only a unit has the letter", doubt("v = 2", "V = 2"), '<mi mathvariant="normal">V</mi>'],
  ["the two letters have different shapes", doubt("a = 2", "A = 2"), "<mi>a</mi>"],
  ["something else differs too", doubt("x = 2", "X = 3"), "<mi>x</mi>"],
])("the student still chooses when %s", (_, row, html) => {
  expect(settle(row, html)).toEqual(row);
});
