import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, expect, test } from "vitest";

import { compilePaper } from "../build/content.ts";
import { compileWrittenPaper } from "../build/problems.ts";
import { family } from "../build/values.ts";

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

# errores
1. Uno.
2. Dos.
3. Tres.
4. Cuatro.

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
  const { text, hints, solution } = bodies["mc1a"]![0]!;

  expect(paper.questions[0]).toMatchObject({ id: "p/mc1a", number: 1, area: "mecanica" });
  expect(text.es.statement).toContain("Una piedra cae");
  expect(text.es.options).toEqual(text.original.options);
  expect(text.original.options).toHaveLength(5);
  expect(hints).toHaveLength(2);
  expect(solution).toContain("<math");
});

test("a question can have its original in English", () => {
  const { paper, bodies } = compile(
    QUESTION.replace("# pt\nUma pedra cai de", "# en\nA stone falls from"),
  );

  expect(paper.questions[0]!.originalLanguage).toBe("en");
  expect(bodies["mc1a"]![0]!.text.original.statement).toContain("A stone falls");
});

test.each([
  [
    "an official answer that is not first",
    ["- [x] $gt$\n- [ ] $2gt$", "- [ ] $2gt$\n- [x] $gt$"],
    /official answer/,
  ],
  ["a missing option", ["- [ ] $5gt$\n", ""], /4 options/],
  ["an unknown topic", ["newton", "magia"], /no topic magia/],
  ["a wrong option without its reason", ["4. Cuatro.\n", ""], /explains 3 wrong options/],
  ["no solution", ["# solución\nEs $gt$.\n", ""], /solución/],
  ["a formula that does not parse", ["Es $gt$", "Es $\\frac{1$"], /mc1a\.md/],
  ["a display formula with text on its line", ["Es $gt$", "$$gt$$ Es"], /not on its own line/],
])("refuses %s", (_, [from, to], message) => {
  expect(() => compile(QUESTION.replace(from!, () => to!))).toThrow(message);
});

const PROBLEM = `---
title: Un péndulo
topics: [lagrange]
---
# pt
Um pêndulo de comprimento $l$.

(a) Escreva a Lagrangiana.

(b) Ache a frequência.

# es
Un péndulo de longitud $l$.

(a) Escribe la lagrangiana.

(b) Halla la frecuencia.

# pistas
(a) Usa el ángulo.

(b) El ángulo es pequeño.

# resultados
(a) $L=T-V$

(b) $\\omega=\\sqrt{g/l}$

# solución
(a) Restamos las energías.

**(i)** Primero la cinética.

(b) Linealizamos.
`;

const compileProblem = (source: string) => {
  writeFileSync(join(root, "p", "mc1a.md"), source);
  return compileWrittenPaper(root, "p");
};

test("a written problem keeps what each part has together", () => {
  const { paper, bodies } = compileProblem(PROBLEM);
  const { text, hints, results, solutions } = bodies["mc1a"]!;

  expect(paper.questions[0]).toMatchObject({ id: "p/mc1a", area: "mecanica", parts: 2 });
  expect(text.es.statement).toContain("Un péndulo");
  expect(text.es.statement).not.toContain("lagrangiana");
  expect(text.es.parts[1]).toContain("Halla la frecuencia");
  expect(hints[1]).toContain("pequeño");
  expect(results).toHaveLength(2);
  expect(solutions[0]).toContain("Primero la cinética");
});

test.each([
  ["a translation without a part", ["(b) Halla la frecuencia.\n", ""], /"# es" has 1 parts, not 2/],
  ["a part without its result", ["(a) $L=T-V$\n", ""], /order b/],
  ["parts out of order", ["(b) Linealizamos", "(c) Linealizamos"], /order ac/],
])("refuses a written problem with %s", (_, [from, to], message) => {
  expect(() => compileProblem(PROBLEM.replace(from!, () => to!))).toThrow(message);
});

test("a formula stays on the line of the word, bracket or punctuation that touches it", () => {
  const sentence = "cae de $h$, con iones Na$^+$ en el $i$-ésimo piso ($i>1$).";
  const { bodies } = compile(QUESTION.replace("cae de $h$.", sentence));
  const { statement } = bodies["mc1a"]![0]!.text.es;

  expect(statement).toMatch(/piso <span class="tied">\(<math.*?<\/math>\)\.<\/span>/s);
  expect(statement).toMatch(/<span class="tied"><math.*?<\/math>,<\/span> con/s);
  expect(statement).toMatch(/iones <span class="tied">Na<math.*?<\/math><\/span> en el/s);
  expect(statement).toMatch(/<\/math>-ésimo<\/span> piso/);
});

test("a long formula in a sentence can break where it says, but not before its comma", () => {
  const { bodies } = compile(QUESTION.replace("cae de $h$.", "cae de $a\\allowbreak+b$, y para."));
  const { statement } = bodies["mc1a"]![0]!.text.es;

  expect(statement).toMatch(/<\/math><\/span><wbr><span class="tied"><math.*?<\/math>,<\/span> y/s);
});

const compileWithVideo = (starts: Record<string, number>) => {
  const video = { id: "abcdefghijk", channel: "Canal", subjects: ["mc"], starts };
  writeFileSync(join(root, "p", "videos.json"), JSON.stringify([video]));
  return compile(QUESTION);
};

test("a question links to its solution on YouTube, and an unknown question is refused", () => {
  const { paper, bodies } = compileWithVideo({ mc1: 253 });

  expect(paper.videos).toMatchObject([{ area: "mecanica", channel: "Canal" }]);
  expect(bodies["mc1a"]![0]!.videos).toEqual([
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
  const { statement, figures } = bodies["mc1a"]![0]!.text.original;

  expect(figures).toMatch(/^<span class="figure".*id="copy-caja-tip".*url\(#copy-caja-tip\)/);
  expect(statement).toContain('aria-label="Uma caixa"');
  expect(statement).toContain('id="caja-tip"');
  expect(statement).toContain("url(#caja-tip)");
  expect(statement).toContain("𝐹");
});

const NUMERIC = QUESTION.replaceAll("de $h$", "de 5 m")
  .replace("- [x] $gt$", "- [x] 10 m/s.")
  .replace("# pistas\n1. Primera.", "# pistas\n1. Son 5 m.");

type Fall = { height: number; speed: number };

const fall = ({ height, speed }: Fall) => ({
  pt: [`${height} m`],
  hints: [`${height} m`],
  answer: `${speed} m/s`,
  mistakes: [1, 2, 3, 4].map((extra): [string, string] => [
    `${speed + extra} m/s`,
    `suma ${extra}`,
  ]),
  solution: `Llega a ${speed} m/s.`,
});

const compileWithValues = (printed: Fall, others: Fall[], write = fall, id = "p/mc1a") => {
  writeFileSync(join(root, "p", "mc1a.md"), NUMERIC);
  return compilePaper(root, "p", [family({ question: id, printed, others, write })]);
};

test("a question is asked again with other values, and says why each wrong option is wrong", () => {
  const { paper, bodies } = compileWithValues({ height: 5, speed: 10 }, [
    { height: 20, speed: 20 },
  ]);
  const [printed, other] = bodies["mc1a"]!;

  expect(paper.questions[0]!.otherValues).toBe(1);
  expect(printed!.text.es.statement).toContain("cae de 5 m");
  expect(other!.text.es.statement).toContain("cae de 20 m");
  expect(other!.text.original.statement).toContain("cai de 20 m");
  expect(other!.hints[0]).toContain("Son 20 m");
  expect(other!.text.es.options[0]).toContain("20 m/s");
  expect(other!.solution).toContain("Llega a 20 m/s");
  expect(other!.reasons[2]).toContain("Suma 3");
});

test.each([
  ["whose official answer it does not reach", { height: 5, speed: 11 }, fall, /answer is 11 m\/s/],
  ["that does not state the value", { height: 6, speed: 10 }, fall, /does not say "6 m"/],
  [
    "with a repeated option",
    { height: 5, speed: 10 },
    (values: Fall) => ({
      ...fall(values),
      answer: "10 m/s",
      mistakes: fall(values).mistakes.map(() => fall(values).mistakes[0]!),
    }),
    /five different options/,
  ],
])("refuses other values for a question %s", (_, printed, write, message) => {
  expect(() => compileWithValues(printed, [printed], write)).toThrow(message);
});

test("refuses other values for a question that the paper does not have", () => {
  const values = { height: 5, speed: 10 };
  expect(() => compileWithValues(values, [values], fall, "p/mc9a")).toThrow(/no question p\/mc9a/);
});
