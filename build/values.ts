// A question with other values: the printed text with its numbers changed, and
// options and a solution written again for them.

/** What changes in a question when its values do. */
export type Written = {
  /**
   * The phrases of the Portuguese statement that hold a value. Written for the
   * printed values they say where each one is, so each must be there once.
   */
  pt: string[];
  /** The same in the Spanish statement, when its phrases differ. */
  es?: string[];
  /** The same in the hints, when they name a value. */
  hints?: string[];
  answer: string;
  /** The four wrong options, each with the mistake that leads to it. */
  mistakes: [option: string, reason: string][];
  solution: string;
};

/** One question written for its printed values and for each of the others. */
export type Family = { question: string; printed: Written; others: Written[] };

export function family<Values>(given: {
  question: string;
  printed: Values;
  others: Values[];
  write: (values: Values) => Written;
}): Family {
  const { question, printed, others, write } = given;
  return { question, printed: write(printed), others: others.map(write) };
}

/** The sections of a question's file that hold its text. */
type Sections = Record<string, string>;

/** The sections of the question for each of its other values. */
export function withOtherValues(sections: Sections, { printed, others }: Family): Sections[] {
  const official = firstOption(sections["pt"]!);
  if (official !== printed.answer) {
    throw new Error(`with the printed values the answer is ${printed.answer}, not ${official}`);
  }

  return others.map((written) => {
    const spanish = inSpanish(written);
    const pt = replaceEach(statement(sections["pt"]!), printed.pt, written.pt);
    const es = replaceEach(
      statement(sections["es"]!),
      printed.es ?? printed.pt,
      written.es ?? written.pt,
    );
    return {
      pt: `${pt}\n\n${optionList(written)}`,
      es: `${es}\n\n${optionList(spanish)}`,
      pistas: replaceEach(sections["pistas"]!, printed.hints ?? [], written.hints ?? []),
      errores: reasonList(written),
      solución: written.solution.trim(),
    };
  });
}

/** Options are written in Portuguese. The only word they hold joins two values. */
const spanishOption = (option: string) => option.replace("$ e $", "$ y $");

const inSpanish = (written: Written): Written => ({
  ...written,
  answer: spanishOption(written.answer),
  mistakes: written.mistakes.map(([option, reason]) => [spanishOption(option), reason]),
});

const OPTION = /^- \[[ x]\] /m;

const statement = (text: string) => text.split(OPTION)[0]!.trim();

const firstOption = (text: string) => text.split(OPTION)[1]?.trim().replace(/\.$/, "");

function optionList({ answer, mistakes }: Written): string {
  const wrong = mistakes.map(([option]) => option);
  if (new Set([answer, ...wrong]).size !== 5) {
    throw new Error(`needs five different options, not ${[answer, ...wrong].join(" | ")}`);
  }
  return [`- [x] ${answer}`, ...wrong.map((option) => `- [ ] ${option}`)].join("\n");
}

const reasonList = ({ mistakes }: Written) =>
  mistakes.map(([, reason], index) => `${index + 1}. ${capitalized(reason)}`).join("\n");

const capitalized = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Replaces each phrase, found in the text as it was, by the one in the same place. */
function replaceEach(text: string, before: string[], after: string[]): string {
  const places = before.map((phrase, index) => {
    const start = text.indexOf(phrase);
    if (start < 0) throw new Error(`does not say "${phrase}"`);
    if (text.includes(phrase, start + 1)) throw new Error(`says "${phrase}" more than once`);
    return { start, end: start + phrase.length, phrase: after[index]! };
  });

  let result = "";
  let from = 0;
  for (const { start, end, phrase } of places.toSorted((a, b) => a.start - b.start)) {
    if (start < from) throw new Error(`"${phrase}" overlaps another phrase`);
    result += text.slice(from, start) + phrase;
    from = end;
  }
  return result + text.slice(from);
}

/** A number in a formula, with a decimal comma: `0{,}80`. */
export const num = (value: number, decimals = 0): string =>
  value.toFixed(decimals).replace(".", "{,}");

/** A number in a formula with two significant figures: `0{,}35`, `4{,}0`, `210`. */
export function twoFigures(value: number): string {
  const rounded = Number(value.toPrecision(2));
  const decimals = Math.max(0, 1 - Math.floor(Math.log10(Math.abs(rounded))));
  return num(rounded, decimals);
}

/** The same number outside a formula, where the comma needs no braces. */
export const plain = (value: string): string => value.replace("{,}", ",");

const commonDivisor = (a: number, b: number): number => (b ? commonDivisor(b, a % b) : a);

/** A ratio of whole numbers in its lowest terms: `3/2`, `4`. */
export function ratio(top: number, bottom: number): string {
  const divisor = commonDivisor(top, bottom);
  return bottom === divisor ? `${top / divisor}` : `${top / divisor}/${bottom / divisor}`;
}

/** A fraction of something, in a formula: `\dfrac{9}{4}R_0`, `4R_0`, `R_0`. */
export function times(top: number, bottom: number, unit: string): string {
  const [whole, under] = ratio(top, bottom).split("/") as [string, string?];
  if (under) return String.raw`\dfrac{${whole}}{${under}}${unit}`;
  return whole === "1" ? unit : `${whole}${unit}`;
}

/** A number as a power of ten, with so many decimals: `6{,}0\times10^5`. */
export function power(value: number, decimals = 1): string {
  const [digits, written] = value.toExponential(decimals).split("e") as [string, string];
  const exponent = String(Number(written));
  const raised = exponent.length === 1 ? exponent : `{${exponent}}`;
  return String.raw`${digits.replace(".", "{,}")}\times10^${raised}`;
}
