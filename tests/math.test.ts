import { readFileSync } from "node:fs";

import { chromium } from "playwright";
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

test("the exponents of a tall and a short letter are at the same height", async () => {
  const font = readFileSync("src/fonts/newcm-math-book.woff2", "base64");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(`
    <style>
      @font-face { font-family: M; src: url(data:font/woff2;base64,${font}) }
      math { font: 100px M }
    </style>
    ${toMathML("\\sqrt{M^2m^2}")}`);
  const tops = await page.evaluate(async () => {
    await document.fonts.load("100px M");
    return [...document.querySelectorAll("mn")].map((mn) => mn.getBoundingClientRect().top);
  });
  await browser.close();
  expect(tops).toHaveLength(2);
  expect(tops[0]).toBeCloseTo(tops[1]!, 0);
});
