// What the panel says about a check of the steps.

import type { Hint, LineCheck } from "../steps/check.ts";

/** What is left to do before the steps can be checked. */
export function doubtWords(doubts: number): string | undefined {
  if (!doubts) return undefined;
  return `Para revisar los pasos, elige qué dice ${doubts === 1 ? "la línea marcada" : `cada una de las ${doubts} líneas marcadas`}.`;
}

/** A sentence, with a formula inside it when it needs one. */
export type HintWords = { before: string; tex?: string; after?: string };

/** A line of the panel, by the number it shows, and how it came out. */
export type CheckedLine = { number: number; check: LineCheck };

/** What the whole check came to. A line that breaks has its own hint beside it. */
export function checkSummary(lines: CheckedLine[]): string {
  const broken = lines.find(({ check }) => check.state === "breaks");
  if (broken) return `La línea ${broken.number} no sale de las anteriores.`;

  const count = (wanted: LineCheck["state"]) =>
    lines.filter(({ check }) => check.state === wanted).length;
  if (!count("follows")) return "No pude revisar estos pasos.";
  const unsure = count("unsure");
  if (!unsure) return "Cada línea sale de las anteriores.";
  return `No encontré errores. ${unsure === 1 ? "Una línea quedó" : `${unsure} líneas quedaron`} sin revisar.`;
}

export function hintWords(hint: Hint): HintWords {
  switch (hint.kind) {
    case "sign":
      return { before: "Sale con el signo contrario." };
    case "factor":
      return { before: factorWords(hint.factor) };
    case "term": {
      const more = hint.difference > 0 ? "más" : "menos";
      return { before: `Da ${rounded(Math.abs(hint.difference))} ${more} que antes.` };
    }
    case "example":
      return exampleWords(hint);
    case "unknown":
      return {
        before: "Este valor de ",
        tex: hint.name,
        after: " no cumple la ecuación anterior.",
      };
  }
}

function exampleWords({ values, before, after }: Extract<Hint, { kind: "example" }>): HintWords {
  const results = `daba ${rounded(before)} y aquí da ${rounded(after)}.`;
  if (!values.length) return { before: `Antes ${results}` };
  return {
    before: "Con ",
    tex: values.map(([name, value]) => `${name} = ${value}`).join(",\\; "),
    after: `, antes ${results}`,
  };
}

function factorWords(factor: number): string {
  const size = Math.abs(factor);
  const times =
    size > 1
      ? `Da ${rounded(size)} veces lo de antes`
      : `Da lo de antes entre ${rounded(1 / size)}`;
  return `${times}${factor < 0 ? ", con el signo contrario" : ""}.`;
}

/** Three figures are enough to see that two numbers differ. */
const rounded = (value: number): string => String(Number(value.toPrecision(3)));
