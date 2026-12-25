import { expect, test } from "vitest";

import { shuffledOrder } from "../src/practice/shuffle.ts";

test("one seed gives one order that holds every option", () => {
  const order = shuffledOrder(5, "2025-1/mc1a#0");
  expect(shuffledOrder(5, "2025-1/mc1a#0")).toEqual(order);
  expect(order.toSorted()).toEqual([0, 1, 2, 3, 4]);
});

test("the official answer lands in each place about as often", () => {
  const places = [0, 0, 0, 0, 0];
  for (let visit = 0; visit < 5000; visit++) {
    places[shuffledOrder(5, `2025-1/mc1a#${visit}`).indexOf(0)]! += 1;
  }
  for (const times of places) expect(Math.abs(times - 1000)).toBeLessThan(150);
});
