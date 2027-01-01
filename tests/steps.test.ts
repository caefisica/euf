import { expect, test } from "vitest";

import { checkLines, type LineCheck } from "../src/steps/check.ts";

const { raw } = String;
const Z = raw`Z = 1 + e^{-\beta\varepsilon} + e^{-2\beta\varepsilon}`;
const MEAN = raw`U = \frac{\varepsilon e^{-\beta\varepsilon} + 2\varepsilon e^{-2\beta\varepsilon}}{Z}`;
const WRITTEN_OUT = raw`= \frac{\epsilon (e^{-\beta\epsilon} + 2e^{-2\beta\epsilon})}{1 + e^{-\beta\epsilon} + e^{-2\beta\epsilon}}`;

test.each<[name: string, lines: string[], wanted: LineCheck["state"][]]>([
  [
    "an equation that is solved",
    ["2x + 3 = 7", "2x = 4", "x = 2"],
    ["start", "follows", "follows"],
  ],
  [
    "a root that is taken",
    [raw`\frac{1}{2} m v^2 = m g h`, raw`v = \sqrt{2gh}`],
    ["start", "follows"],
  ],
  [
    "both roots of an equation",
    ["x^2 + x - 6 = 0", "x = 2", "x = -3"],
    ["start", "follows", "follows"],
  ],
  [
    "a letter that an earlier line defines, in its other shape",
    [Z, MEAN, WRITTEN_OUT],
    ["start", "unsure", "follows"],
  ],
  [
    "a sum, which numbers cannot decide",
    [Z, raw`U = \frac{1}{Z} \sum_{s} E_s e^{-\beta E_s}`],
    ["start", "unsure"],
  ],
  [
    "what comes after a mistake",
    ["2x + 3 = 7", "2x = 10", "x = 5"],
    ["start", "breaks", "unchecked"],
  ],
])("checks %s", (_, lines, wanted) => {
  expect(checkLines(lines).map(({ state }) => state)).toEqual(wanted);
});

test.each<[mistake: string, lines: string[], hint: object]>([
  ["a sign", ["W = -p(V_2 - V_1)", "= p V_2 - p V_1"], { kind: "sign" }],
  ["a factor", ["F = 2 m a", "F = 6 m a"], { kind: "factor", factor: 3 }],
  ["a term", ["y = (x+1)^2", "= x^2 + 2x"], { kind: "term", difference: expect.closeTo(-1) }],
  ["a value that does not fit", ["x^2 + x - 6 = 0", "x = 3"], { kind: "unknown", name: "x" }],
  ["another formula", ["y = (a+b)^2", "= a^2 + b^2"], { kind: "example" }],
])("the hint for %s says what went wrong", (_, lines, hint) => {
  expect(checkLines(lines).at(-1)).toMatchObject({ state: "breaks", hint });
});
