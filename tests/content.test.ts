import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, expect, test } from "vitest";

import { compilePaper } from "../build/content.ts";

const QUESTION = `---
title: Una caída
topics: [newton]
paper: false
---
# pt
Uma pedra cai de $h$.

- [x] $gt$
- [ ] $2gt$
- [ ] $3gt$
- [ ] $4gt$
- [ ] $5gt$

# es
Una piedra cae de $h$.

# pistas
1. Primera.
2. Segunda.

# solución
Es $gt$.
`;

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "euf-"));
  mkdirSync(join(root, "p", "figures"), { recursive: true });
  const paper = { title: "Prueba", source: "https://example.com", questions: ["mc1a"] };
  writeFileSync(join(root, "p", "paper.json"), JSON.stringify(paper));
});

afterEach(() => rmSync(root, { recursive: true }));

const compile = (source: string) => {
  writeFileSync(join(root, "p", "mc1a.md"), source);
  return compilePaper(root, "p");
};

test("a question becomes HTML, and the translation shares options that are formulas", () => {
  const { paper, bodies } = compile(QUESTION);
  const { text, hints, solution } = bodies["mc1a"]!;

  expect(paper.questions[0]).toMatchObject({ id: "p/mc1a", number: 1, area: "mecanica" });
  expect(text.es.statement).toContain("Una piedra cae");
  expect(text.es.options).toEqual(text.pt.options);
  expect(text.pt.options).toHaveLength(5);
  expect(hints).toHaveLength(2);
  expect(solution).toContain("<math");
});

test.each([
  [
    "an official answer that is not first",
    ["- [x] $gt$\n- [ ] $2gt$", "- [ ] $2gt$\n- [x] $gt$"],
    /official answer/,
  ],
  ["a missing option", ["- [ ] $5gt$\n", ""], /4 options/],
  ["an unknown topic", ["newton", "magia"], /no topic magia/],
  ["no solution", ["# solución\nEs $gt$.\n", ""], /solución/],
  ["a formula that does not parse", ["Es $gt$", "Es $\\frac{1$"], /mc1a\.md/],
])("refuses %s", (_, [from, to], message) => {
  expect(() => compile(QUESTION.replace(from!, to!))).toThrow(message);
});

test("a formula stays on the line of the bracket, punctuation or suffix that touches it", () => {
  const sentence = "cae de $h$, en el $i$-ésimo piso ($i>1$).";
  const { bodies } = compile(QUESTION.replace("cae de $h$.", sentence));
  const { statement } = bodies["mc1a"]!.text.es;

  expect(statement).toMatch(/piso <span class="tied">\(<math.*?<\/math>\)\.<\/span>/s);
  expect(statement).toMatch(/<span class="tied"><math.*?<\/math>,<\/span> en el/s);
  expect(statement).toMatch(/<\/math>-ésimo<\/span> piso/);
});

const compileWithVideo = (starts: Record<string, number>) => {
  const video = { id: "abcdefghijk", channel: "Canal", subjects: ["mc"], starts };
  writeFileSync(join(root, "p", "videos.json"), JSON.stringify([video]));
  return compile(QUESTION);
};

test("a question links to its solution on YouTube, and an unknown question is refused", () => {
  const { paper, bodies } = compileWithVideo({ mc1: 253 });

  expect(paper.videos).toMatchObject([{ area: "mecanica", channel: "Canal" }]);
  expect(bodies["mc1a"]!.videos).toEqual([
    {
      channel: "Canal",
      detail: "desde 4:13",
      href: "https://www.youtube.com/watch?v=abcdefghijk&t=253s",
    },
  ]);
  expect(() => compileWithVideo({ mc9: 1 })).toThrow("the paper has no question mc9");
});

test("a drawing is lettered and its ids belong to it", () => {
  const drawing =
    '<svg viewBox="0 0 90 40"><defs><marker id="tip"/></defs><path marker-end="url(#tip)"/><text x="1">*F*_1</text></svg>';
  writeFileSync(join(root, "p", "figures", "caja.svg"), drawing);
  const { bodies } = compile(QUESTION.replace("Uma pedra", "![Uma caixa](caja.svg)\n\nUma pedra"));
  const { statement, figures } = bodies["mc1a"]!.text.pt;

  expect(figures).toMatch(/^<span class="figure".*id="copy-caja-tip".*url\(#copy-caja-tip\)/);
  expect(statement).toContain('aria-label="Uma caixa"');
  expect(statement).toContain('id="caja-tip"');
  expect(statement).toContain("url(#caja-tip)");
  expect(statement).toContain("𝐹");
});
