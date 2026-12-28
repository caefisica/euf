import { expect, test } from "vitest";

import { toMathML } from "../build/math.ts";

test.each([
  ["a letter", "P\\dd V", "P\\,\\dd V"],
  ["a Greek letter", "\\mu\\dd N", "\\mu\\,\\dd N"],
  ["a bracket", "f(z)\\dd z", "f(z)\\,\\dd z"],
  ["a fraction", "\\frac{1}{x}\\dd x", "\\frac{1}{x}\\,\\dd x"],
])("a differential keeps its distance from %s", (_, touching, spaced) => {
  expect(toMathML(touching)).toBe(toMathML(spaced));
});

test.each([
  ["that starts a fraction", "\\frac{\\dd y}{\\dd x}"],
  ["after an operator", "\\vec F\\cdot\\dd\\vec r"],
  ["at the start of a line", "\\displaystyle{}\\dd U"],
])("a differential %s gets no extra space", (_, tex) => {
  expect(toMathML(tex)).not.toContain("<mspace width");
});

test("a leaning letter leaves room for the next one, but not for its own exponent", () => {
  expect(toMathML("Mm")).toContain("--lean:0.102em");
  expect(toMathML("M^2")).not.toContain("--lean");
});
