import { expect, test } from "vitest";

import { chainLinks } from "../build/chain.ts";

test.each([
  ["one relation", "E=mc^2", ["E=mc^2"]],
  ["a chain", "a=b=c\\approx d", ["a=b", "=c", "\\approx d"]],
  ["a deduction", "a=b\\Rightarrow c=d", ["a=b", "\\Rightarrow c=d"]],
  ["a list", "a=1,\\quad b=2", ["a=1,\\quad ", "b=2"]],
  ["signs inside brackets", "x=\\left(a=b=c\\right)", ["x=\\left(a=b=c\\right)"]],
  ["signs inside a sum", "Z=\\sum_{n=0}^{N=9}n=45", ["Z=\\sum_{n=0}^{N=9}n", "=45"]],
])("breaks %s", (_, tex, links) => {
  expect(chainLinks(tex)).toEqual(links);
});
