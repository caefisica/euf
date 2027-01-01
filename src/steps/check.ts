// Says which lines of a working follow from the ones before, by trying numbers.
// It blames a line only when the numbers leave no doubt.

import { readExpression, type Expression, type Values } from "./expression.ts";

export type Hint =
  /** Two sides that are opposite, or where one is always so many times the other. */
  | { kind: "sign" }
  | { kind: "factor"; factor: number }
  /** They differ by the same number, whatever the letters are. */
  | { kind: "term"; difference: number }
  /** What the two sides give for some values of the letters. */
  | { kind: "example"; values: [name: string, value: number][]; before: number; after: number }
  /** The value found before for the only unknown does not fit in this line. */
  | { kind: "unknown"; name: string };

export type LineCheck =
  /** There is nothing before it to compare with. */
  | { state: "start" }
  | { state: "follows" }
  /** Numbers cannot tell, as with a sum, an integral or a fact from elsewhere. */
  | { state: "unsure" }
  | { state: "breaks"; hint: Hint }
  /** It comes after a line that breaks. */
  | { state: "unchecked" };

type Side = Expression | undefined;

type Line = {
  /** What stands between its equal signs. */
  sides: Side[];
  /** The text of each, to know the same side again. */
  texts: string[];
  /** It starts with "=", so it goes on from the line before. */
  goesOn: boolean;
};

type Comparison = "same" | "unsure" | { hint: Hint };

/** How many times each pair of sides is tried, and how many must give a number. */
const TRIES = 24;
const LEAST_TRIES = 6;
/** How far apart two equal results can be, as a part of them. */
const EXACT = 1e-7;
const ROUNDED = 0.02;

const ARROW =
  /^\s*(?:\\(?:Rightarrow|Longrightarrow|rightarrow|implies|to|therefore|iff|Leftrightarrow)(?![a-zA-Z])\s*)+/;
/** A line with one of these says something other than that two sides are equal. */
const OTHER_RELATION =
  /\\(?:approx|simeq|sim|cong|neq|ne|leq?|geq?|ll|gg|propto|equiv|pm|mp|to|rightarrow|Rightarrow)(?![a-zA-Z])|[<>≈≠≤≥±]/;

export function checkLines(texts: string[]): LineCheck[] {
  const sheet = new Sheet();
  const checks: LineCheck[] = [];
  for (const text of texts) {
    const hasBroken = checks.some(({ state }) => state === "breaks");
    checks.push(hasBroken ? { state: "unchecked" } : sheet.add(lineOf(text)));
  }
  return checks;
}

function lineOf(text: string): Line {
  const bare = text.replace(ARROW, "");
  const goesOn = /^\s*=/.test(bare);
  const texts = splitAtEquals(goesOn ? bare.replace("=", "") : bare);
  const isReadable = !OTHER_RELATION.test(bare);
  return {
    sides: texts.map((side) => (isReadable ? readExpression(side) : undefined)),
    texts,
    goesOn,
  };
}

/** Splits at the equal signs outside braces: a sum has one under it. */
function splitAtEquals(text: string): string[] {
  const sides = [""];
  let depth = 0;
  for (const sign of text) {
    if (sign === "{") depth += 1;
    if (sign === "}") depth -= 1;
    if (sign === "=" && !depth) sides.push("");
    else sides[sides.length - 1] += sign;
  }
  return sides.map((side) => side.trim());
}

/** What the lines so far say. */
class Sheet {
  private readonly lines: Line[] = [];
  /** What each letter was said to be, such as Z in "Z = 1 + e^{-x}". */
  private readonly meanings = new Map<string, Expression>();

  add(line: Line): LineCheck {
    const check = this.check(line);
    this.lines.push(line);
    if (check.state !== "breaks") this.learn(line);
    return check;
  }

  private check(line: Line): LineCheck {
    const before = this.lines.at(-1);
    const comparisons = this.linksOf(line, before).map(([one, other]) => this.compare(one, other));
    if (!line.goesOn) comparisons.push(...this.compareStatement(line));

    for (const comparison of comparisons) {
      if (typeof comparison === "object") return { state: "breaks", hint: comparison.hint };
    }
    if (!comparisons.length) return { state: before ? "unsure" : "start" };
    return { state: comparisons.includes("unsure") ? "unsure" : "follows" };
  }

  /**
   * The pairs of sides that have to be equal for any values. The first two of
   * "A = B = C" are not: they may be an equation to solve, or say what A is.
   */
  private linksOf(line: Line, before: Line | undefined): [Side, Side][] {
    const chain = line.goesOn ? [before?.sides.at(-1), ...line.sides] : line.sides.slice(1);
    return chain.slice(1).map((side, index) => [chain[index], side]);
  }

  /** What the earlier lines say of "A = B", if there are any. */
  private compareStatement({ sides, texts }: Line): Comparison[] {
    if (!this.lines.length) return [];
    const [left, right] = sides;
    if (sides.length < 2) return ["unsure"];
    if (!left || !right) return ["unsure"];

    if (this.compare(left, right) === "same") return ["same"];
    const equations = this.lines.flatMap(equationOf);
    if (equations.some((equation) => fits(equation, [left, right]) === true)) return ["same"];

    const unknown = onlyVariable(left, right);
    if (unknown) {
      const broken = equations.some(
        (equation) =>
          isToSolve(equation) &&
          onlyVariable(...equation) === unknown &&
          fits(equation, [left, right]) === false,
      );
      return broken ? [{ hint: { kind: "unknown", name: unknown } }] : ["unsure"];
    }

    const sameLeft = this.lines.findLast((line) => !line.goesOn && line.texts[0] === texts[0]);
    const earlier = sameLeft && this.lastOf(sameLeft);
    return [earlier ? this.compare(earlier, right) : "unsure"];
  }

  /** The last side that the numbers can read of a line, or of the ones that go on from it. */
  private lastOf(line: Line): Side {
    const from = this.lines.indexOf(line);
    const next = this.lines.findIndex((other, index) => index > from && !other.goesOn);
    const chain = this.lines
      .slice(from, next === -1 ? undefined : next)
      .flatMap(({ sides }) => sides);
    return chain.slice(1).findLast(Boolean);
  }

  private learn({ sides, goesOn }: Line): void {
    const [left, ...others] = goesOn ? [] : sides;
    const meaning = others.findLast(Boolean);
    if (!left || !isLetter(left) || !meaning) return;

    const name = [...left.variables][0]!;
    if (this.meanings.has(name)) return;
    const known = this.withMeanings(meaning);
    if (!known.variables.has(name)) this.meanings.set(name, known);
  }

  private compare(one: Side, other: Side): Comparison {
    if (!one || !other) return "unsure";
    return compareSides(this.withMeanings(one), this.withMeanings(other));
  }

  private withMeanings(side: Expression): Expression {
    const replaced = [...side.variables].filter((name) => this.meanings.has(name));
    if (!replaced.length) return side;

    const meanings = replaced.map((name) => [name, this.meanings.get(name)!] as const);
    const kept = [...side.variables].filter((name) => !this.meanings.has(name));
    return {
      variables: new Set([...kept, ...meanings.flatMap(([, meaning]) => [...meaning.variables])]),
      isRounded: side.isRounded || meanings.some(([, meaning]) => meaning.isRounded),
      valueAt: (values) =>
        side.valueAt(
          new Map([
            ...values,
            ...meanings.map(([name, { valueAt }]) => [name, valueAt(values)] as const),
          ]),
        ),
    };
  }
}

type Equation = [Expression, Expression];
type Trial = { values: Values; before: number; after: number };

function compareSides(one: Expression, other: Expression): Comparison {
  const names = [...new Set([...one.variables, ...other.variables])];
  if (names.includes("e") && mixesEuler(one, other)) return "unsure";

  const tolerance = one.isRounded || other.isRounded ? ROUNDED : EXACT;
  const trials = valuesFor(names)
    .map((values) => ({ values, before: one.valueAt(values), after: other.valueAt(values) }))
    .filter(({ before, after }) => Number.isFinite(before) && Number.isFinite(after));
  if (trials.length < LEAST_TRIES) return "unsure";
  if (trials.every(({ before, after }) => isClose(before, after, tolerance))) return "same";

  // A letter that comes or goes may be a fact that the line does not write.
  const hasSameLetters =
    one.variables.size === names.length && other.variables.size === names.length;
  return hasSameLetters ? { hint: hintFor(trials, tolerance) } : "unsure";
}

/** In one of them "e" is a letter with a value, and the other may have the base. */
const mixesEuler = (one: Expression, other: Expression): boolean =>
  one.variables.has("e") !== other.variables.has("e");

function hintFor(trials: Trial[], tolerance: number): Hint {
  const [first] = trials as [Trial];
  const ratio = first.after / first.before;
  const difference = first.after - first.before;

  if (first.values.size) {
    if (trials.every(({ before, after }) => isClose(after, ratio * before, tolerance))) {
      return isClose(ratio, -1, tolerance) ? { kind: "sign" } : { kind: "factor", factor: ratio };
    }
    if (trials.every(({ before, after }) => isClose(after, before + difference, tolerance))) {
      return { kind: "term", difference };
    }
  }
  const clear = trials.find(({ before, after }) => !isClose(before, after, 0.05)) ?? first;
  return { kind: "example", values: [...clear.values], before: clear.before, after: clear.after };
}

const equationOf = ({ sides, goesOn }: Line): Equation[] => {
  const [left, ...others] = sides;
  return goesOn || !left ? [] : others.flatMap((side) => (side ? [[left, side] as Equation] : []));
};

/** "x = 2" is an answer already: the next root of the same equation does not go against it. */
const isToSolve = ([left, right]: Equation): boolean =>
  !(isLetter(left) && !right.variables.size) && !(isLetter(right) && !left.variables.size);

/** "x^2" has one letter too, and is not the letter. */
function isLetter({ variables, valueAt }: Expression): boolean {
  const [name, second] = variables;
  return name !== undefined && second === undefined && valueAt(new Map([[name, 0.37]])) === 0.37;
}

function onlyVariable(one: Expression, other: Expression): string | undefined {
  const names = new Set([...one.variables, ...other.variables]);
  return names.size === 1 ? [...names][0] : undefined;
}

/**
 * Whether what makes the first equation true also makes the second one true.
 * Undefined when the first has no solution that this can find.
 */
function fits(first: Equation, second: Equation): boolean | undefined {
  const names = [...new Set(first.flatMap(({ variables }) => [...variables]))];
  const wanted = new Set(second.flatMap(({ variables }) => [...variables]));
  if ([...wanted].some((name) => !names.includes(name))) return undefined;
  const isRounded = [...first, ...second].some((side) => side.isRounded);
  const tolerance = isRounded ? ROUNDED : 1e-5;

  for (const unknown of names.filter((name) => wanted.has(name))) {
    const trials = valuesFor(names.filter((name) => name !== unknown))
      .map((values) => ({ values, roots: rootsOf(first, unknown, values) }))
      .filter(({ roots }) => roots.length);
    if (trials.length < LEAST_TRIES) continue;

    return trials.every(({ values, roots }) =>
      roots.some((root) => {
        const at = new Map([...values, [unknown, root]]);
        return isClose(second[0].valueAt(at), second[1].valueAt(at), tolerance);
      }),
    );
  }
  return undefined;
}

/** Where a search for a solution looks, on both sides of zero. */
const STEPS = Array.from({ length: 90 }, (_, index) => 0.0137 * 1.12 ** index);
const PLACES = [...STEPS.map((place) => -place).toReversed(), ...STEPS];
const HALVINGS = 60;

function rootsOf([left, right]: Equation, unknown: string, values: Values): number[] {
  const at = (place: number) => new Map([...values, [unknown, place]]);
  const error = (place: number) => left.valueAt(at(place)) - right.valueAt(at(place));
  const errors = PLACES.map(error);

  return PLACES.slice(1).flatMap((end, index) => {
    const [before, after] = [errors[index]!, errors[index + 1]!];
    // NaN gives no change of sign.
    if (!(before * after <= 0)) return [];
    const root = halve(error, PLACES[index]!, end);
    // At a pole the sign changes too.
    return isClose(left.valueAt(at(root)), right.valueAt(at(root)), 1e-6) ? [root] : [];
  });
}

function halve(error: (place: number) => number, from: number, to: number): number {
  let [low, high] = [from, to];
  const startsNegative = error(low) < 0;
  for (let count = 0; count < HALVINGS; count += 1) {
    const middle = (low + high) / 2;
    if (error(middle) < 0 === startsNegative) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

const isClose = (one: number, other: number, tolerance: number): boolean =>
  Math.abs(one - other) <= tolerance * Math.max(Math.abs(one), Math.abs(other), 1e-9);

/** The same numbers each time, so a line is never right today and wrong tomorrow. */
function valuesFor(names: string[]): Values[] {
  let seed = 7;
  const next = () => {
    seed = (seed * 48_271) % 2_147_483_647;
    // Between 0.4 and 2.4, with two decimals, to fit in a hint.
    return Math.round(40 + (seed / 2_147_483_647) * 200) / 100;
  };
  return Array.from({ length: TRIES }, () => new Map(names.map((name) => [name, next()])));
}
