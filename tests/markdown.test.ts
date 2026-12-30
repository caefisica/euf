import { expect, test } from "vitest";
import { markdownRenderer } from "../build/markdown.ts";

const render = markdownRenderer("");

test("statements on one line each become a list", () => {
  const html = render("I. First.\nII. Second.\n\nIII. Third.\n\nWhich are correct?");
  expect(html).toContain('<ol type="I"><li>First.</li><li>Second.</li><li>Third.</li></ol>');
  expect(html).toContain("<p>Which are correct?</p>");
});

test("a statement after a formula on its own line keeps its number", () => {
  const html = render("I. The potential is\n\n$$V=0$$\n\nII. Second.\n\nIII. Third.");
  expect(html).toContain('<ol type="I"><li>The potential is</li></ol>');
  expect(html).toContain("<p>II. Second.</p>");
  expect(html).toContain("<p>III. Third.</p>");
});
