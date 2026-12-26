import { expect, test } from "vitest";

import { formatCode, parseCode, randomCode } from "../src/sync/code.ts";

test("a code survives being shown and typed again", () => {
  const code = randomCode();
  expect(parseCode(formatCode(code))).toBe(code);
  expect(randomCode()).not.toBe(code);
});

test.each([
  ["lower case and spaces", " abcd efgh jkmn ", "ABCDEFGHJKMN"],
  ["letters that look like digits", "oO0i-Il1L-2345", "00011111".concat("2345")],
  ["a dash that the phone changed", "ABCD–EFGH—JKMN", "ABCDEFGHJKMN"],
])("accepts %s", (_, typed, code) => {
  expect(parseCode(typed)).toBe(code);
});

test.each([
  ["a missing letter", "ABCD-EFGH-JKM"],
  ["a letter too many", "ABCD-EFGH-JKMNP"],
  ["a letter that no code has", "ABCD-EFGH-JKMU"],
])("refuses %s", (_, typed) => {
  expect(parseCode(typed)).toBeUndefined();
});
