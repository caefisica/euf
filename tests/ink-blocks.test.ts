import { expect, test } from "vitest";

import { blocksOf, letterHeight, type Box } from "../src/sheet-file/ink-blocks.ts";

/** A line of writing 20 units tall. */
const line = (left: number, top: number, right: number): Box => ({
  left,
  top,
  right,
  bottom: top + 20,
});

const tall = (height: number): Box => ({ left: 0, top: 0, right: 1, bottom: height });

test("working that fits the page stays as it was written", () => {
  const working = [line(0, 0, 100), line(200, 0, 300)];
  expect(blocksOf(working, 20, 300)).toEqual([working]);
});

test("what was written at the right goes under what is at the left", () => {
  const [first, second, aside] = [line(0, 0, 200), line(0, 50, 180), line(300, 20, 400)];
  expect(blocksOf([first, aside, second], 20, 250)).toEqual([[first, second], [aside]]);
});

test("a note beside one line comes after it when another line is long", () => {
  const [long, short, aside] = [line(0, 0, 400), line(0, 50, 100), line(300, 50, 380)];
  expect(blocksOf([long, short, aside], 20, 250)).toEqual([[long], [short], [aside]]);
});

test("a wide fraction is not cut at its bar", () => {
  const bar = { left: 0, top: 26, right: 400, bottom: 28 };
  const fraction = [line(0, 0, 400), bar, line(0, 34, 400)];
  expect(blocksOf(fraction, 20, 250)).toEqual([fraction]);
});

test("the height of a letter does not come from its dots or from a drawing", () => {
  expect(letterHeight([2, 3, 30, 30, 30, 32, 32, 600].map(tall))).toBe(32);
});
