import { expect, test } from "vitest";

import { isSameFormula } from "../src/math/same-formula.ts";

test.each([
  ["braces around one symbol", "x^{2} + y_{\\alpha}", "x^2+y_\\alpha"],
  ["commands for the size of brackets", "\\left( \\dfrac{1}{2} \\right)", "(\\frac{1}{2})"],
  ["two shapes of one letter", "\\varepsilon_0", "\\epsilon_{0}"],
  ["a function with and without its command", "2 sin(x)", "2\\sin(x)"],
  ["the bars of a norm", "\\|A\\| = \\lVert A \\rVert", "||A|| = ||A||"],
  ["fonts", "\\vec{F} = \\mathrm{d}p", "\\vec F = d p"],
])("%s make no difference", (_, one, other) => {
  expect(isSameFormula(one, other)).toBe(true);
});

test.each([
  ["a product and a decimal point", "0 \\cdot 1", "0.1"],
  ["an exponent of two figures", "x^{23}", "x^2 3"],
  ["capitals", "v = 2", "V = 2"],
  ["signs", "a - b", "a + b"],
])("%s make a difference", (_, one, other) => {
  expect(isSameFormula(one, other)).toBe(false);
});
