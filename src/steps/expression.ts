// Reads one side of a handwritten equation, in LaTeX, as something to calculate.
// It gives up on anything that it could misread: a wrong guess would blame a
// line that is right.

export type Values = ReadonlyMap<string, number>;

export type Expression = {
  /** In LaTeX, such as "E_{0}". */
  variables: ReadonlySet<string>;
  valueAt: (values: Values) => number;
  /** It has a rounded number, such as 3.14. */
  isRounded: boolean;
};

type Calculation = Expression["valueAt"];

class Unreadable extends Error {}

const FUNCTIONS: Record<string, (x: number) => number> = {
  sin: Math.sin,
  sen: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  tg: Math.tan,
  sinh: Math.sinh,
  senh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  ln: Math.log,
  exp: Math.exp,
};

/** Letters with their own command. Two shapes of one letter are one letter: a hand mixes them. */
const LETTERS = new Map(
  (
    "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi rho sigma tau " +
    "upsilon phi chi psi omega Gamma Theta Lambda Xi Sigma Upsilon Phi Psi Omega hbar ell"
  )
    .split(" ")
    .map((name) => [name, `\\${name}`]),
);
LETTERS.set("epsilon", "\\varepsilon");
LETTERS.set("varepsilon", "\\varepsilon");
LETTERS.set("varphi", "\\phi");
LETTERS.set("vartheta", "\\theta");

/** Commands that only change how a formula looks. */
const LAYOUT =
  /^(?:\s|~|\\[,;:!> ]|\\(?:left|right|displaystyle|quad|qquad|[bB]igg?[lr]?)(?![a-zA-Z]))+/;

/** "dx/dt" is not a fraction to calculate. */
const DERIVATIVE =
  /\\[dt]?frac\s*\{\s*d\b[^}]*\}\s*\{\s*d|\\[dt]?frac\s*\{\s*d[a-zA-Z^\\][^}]*\}\s*\{\s*d/;

const CLOSING: Record<string, string> = {
  "(": ")",
  "[": "]",
  "{": "}",
  "|": "|",
  "\\{": "\\}",
};

/** The expression, or undefined when it has anything that this cannot calculate. */
export function readExpression(tex: string): Expression | undefined {
  if (!tex.trim() || DERIVATIVE.test(tex)) return undefined;
  const reader = new Reader(tex);
  try {
    return reader.readAll();
  } catch (error) {
    if (error instanceof Unreadable) return undefined;
    throw error;
  }
}

class Reader {
  private place = 0;
  private readonly variables = new Set<string>();
  private isRounded = false;
  private usesEuler = false;

  constructor(private readonly tex: string) {}

  readAll(): Expression {
    const valueAt = this.sum();
    if (this.rest()) throw new Unreadable();
    // The charge of an electron and the base of the exponential share a letter.
    if (this.usesEuler && this.variables.has("e")) throw new Unreadable();
    return { variables: this.variables, valueAt, isRounded: this.isRounded };
  }

  /** What is left to read, from the next sign that means something. */
  private rest(): string {
    const layout = LAYOUT.exec(this.tex.slice(this.place));
    if (layout) this.place += layout[0].length;
    return this.tex.slice(this.place);
  }

  private take(pattern: RegExp): string | undefined {
    const found = pattern.exec(this.rest());
    if (!found || found.index) return undefined;
    this.place += found[0].length;
    return found[0];
  }

  private sum(): Calculation {
    const sign = this.take(/^[+-]/);
    const first = this.product();
    let total: Calculation = sign === "-" ? (at) => -first(at) : first;

    for (let next = this.take(/^[+-]/); next; next = this.take(/^[+-]/)) {
      const before = total;
      const term = this.product();
      total = next === "+" ? (at) => before(at) + term(at) : (at) => before(at) - term(at);
    }
    return total;
  }

  private product(): Calculation {
    let total = this.factor();
    for (;;) {
      const before = total;
      if (this.take(/^(?:\\cdot|\\times)(?![a-zA-Z])|^\*/)) {
        const factor = this.signedFactor();
        total = (at) => before(at) * factor(at);
      } else if (this.take(/^\/|^\\div(?![a-zA-Z])/)) {
        const factor = this.signedFactor();
        // "1/2x" may be half of x, or one over 2x.
        if (this.startsFactor()) throw new Unreadable();
        total = (at) => before(at) / factor(at);
      } else if (this.startsFactor()) {
        if (/^\d/.test(this.rest())) throw new Unreadable();
        const factor = this.factor();
        total = (at) => before(at) * factor(at);
      } else return total;
    }
  }

  private signedFactor(): Calculation {
    if (!this.take(/^-/)) return this.factor();
    const factor = this.factor();
    return (at) => -factor(at);
  }

  /** A bar here closes the one before: nobody writes a product of bars without a dot. */
  private startsFactor(): boolean {
    return /^(?:[a-zA-Z0-9([{]|\\(?!cdot|times|div|[|}]))/.test(this.rest());
  }

  private factor(): Calculation {
    if (this.take(/^(?:e|\\ee|\\mathrm\{e\})(?=\s*\^)/)) return this.eulerPower();
    return this.raised(this.atom());
  }

  private raised(base: Calculation): Calculation {
    if (!this.take(/^\^/)) return base;
    const exponent = this.argument();
    if (/^(?:\^|!|')/.test(this.rest())) throw new Unreadable();
    return (at) => base(at) ** exponent(at);
  }

  /** "e" to a plain number may be a charge, squared. */
  private eulerPower(): Calculation {
    this.take(/^\^/);
    const start = this.place;
    const exponent = this.argument();
    const isPlainNumber = !/[a-zA-Z]/.test(this.tex.slice(start, this.place));
    if (isPlainNumber && exponent(new Map()) !== 0) {
      this.variables.add("e");
      return (at) => (at.get("e") ?? Number.NaN) ** exponent(at);
    }
    this.usesEuler ||= !isPlainNumber;
    return (at) => Math.exp(exponent(at));
  }

  private atom(): Calculation {
    const number = this.take(/^\d+(?:(?:\.|,|\{,\})\d+)?/);
    if (number) return this.number(number);

    const open = this.take(/^(?:[([{|]|\\\{)/);
    if (open) return this.closed(CLOSING[open]!);

    const letter = this.take(/^[a-zA-Z]/);
    if (letter) return this.variable(letter);

    const command = this.take(/^\\[a-zA-Z]+/)?.slice(1);
    if (!command) throw new Unreadable();
    return this.command(command);
  }

  private number(text: string): Calculation {
    const value = Number(text.replace(/\{?,\}?/, "."));
    this.isRounded ||= !/^\d+$/.test(text);
    return () => value;
  }

  private closed(close: string): Calculation {
    const inside = this.sum();
    if (!this.rest().startsWith(close)) throw new Unreadable();
    this.place += close.length;
    return close === "|" ? (at) => Math.abs(inside(at)) : inside;
  }

  private command(name: string): Calculation {
    if (/^[dt]?frac$/.test(name)) {
      const top = this.argument();
      const bottom = this.argument();
      return (at) => top(at) / bottom(at);
    }
    if (name === "sqrt") return this.root();
    if (name === "pi") return () => Math.PI;
    if (name === "dot" || name === "ddot" || name === "bar") {
      return this.variable(`\\${name}{${this.group()}}`);
    }
    if (name === "operatorname" || name === "mathrm" || name === "text") {
      return this.applied(this.group().trim());
    }
    const letter = LETTERS.get(name);
    return letter ? this.variable(letter) : this.applied(name);
  }

  private root(): Calculation {
    const degree = this.take(/^\[\s*\d+\s*\]/);
    const inside = this.argument();
    const power = 1 / Number(degree?.slice(1, -1) ?? 2);
    return (at) => inside(at) ** power;
  }

  /** What a function such as "sin" gives. Without brackets it takes the letters after it. */
  private applied(name: string): Calculation {
    const calculate = FUNCTIONS[name];
    if (!calculate) throw new Unreadable();

    const power = this.take(/^\^/) ? this.functionPower() : 1;
    const isBracketed = /^[([{]/.test(this.rest());
    const inside = isBracketed ? this.atom() : this.plainProduct();
    if (this.rest().startsWith("^")) throw new Unreadable();
    return (at) => calculate(inside(at)) ** power;
  }

  /** "sin^{-1}" is another function. */
  private functionPower(): number {
    const text = this.take(/^\d/) ?? this.group();
    if (!/^\s*[1-9]\s*$/.test(text)) throw new Unreadable();
    return Number(text);
  }

  private plainProduct(): Calculation {
    let total = this.factor();
    while (
      /^(?:[a-zA-Z]|\\(?:[dt]?frac|pi|sqrt)(?![a-zA-Z]))/.test(this.rest()) ||
      this.atLetter()
    ) {
      const before = total;
      const factor = this.factor();
      total = (at) => before(at) * factor(at);
    }
    return total;
  }

  private atLetter(): boolean {
    const command = /^\\([a-zA-Z]+)/.exec(this.rest())?.[1];
    return command !== undefined && LETTERS.has(command);
  }

  private variable(letter: string): Calculation {
    // It may be the imaginary unit, which no number here stands for.
    const subscript = this.take(/^_/) ? this.subscript() : "";
    if (letter === "i" && !subscript) throw new Unreadable();
    if (/^(?:'|!|_)/.test(this.rest()) || this.looksApplied()) throw new Unreadable();

    const name = letter + subscript;
    this.variables.add(name);
    return (at) => at.get(name) ?? Number.NaN;
  }

  private subscript(): string {
    const text = this.take(/^(?:[a-zA-Z0-9]|\\[a-zA-Z]+)/) ?? this.group();
    return `_{${text.replaceAll(/\\(?:mathrm|text)|[{}\s]/g, "")}}`;
  }

  /** "V(r)" is a function of r, and "k(T - 1)" is a product. */
  private looksApplied(): boolean {
    const bracket = /^\(([^()]*)\)/.exec(this.rest());
    return bracket !== null && !/[+-]/.test(bracket[1]!);
  }

  /** What a command takes: a group in braces, or one sign. */
  private argument(): Calculation {
    const digit = this.take(/^\d/);
    if (digit) return () => Number(digit);
    return this.atom();
  }

  /** The text of a group in braces. */
  private group(): string {
    const text = this.take(/^\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/);
    if (!text) throw new Unreadable();
    return text.slice(1, -1);
  }
}
