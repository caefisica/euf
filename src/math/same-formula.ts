// Tells whether two readings of one handwritten row are the same formula. LaTeX
// has many ways to write one, and only a difference that a hand can draw counts.

/** Commands that change the look of what follows, and not what it says. */
const LOOKS = new Set(
  (
    "left right big Big bigg Bigg bigl bigr Bigl Bigr displaystyle textstyle limits nolimits " +
    "quad qquad mathrm mathit mathbf mathsf boldsymbol bm text textrm operatorname mathbb mathcal mathscr"
  )
    .split(" ")
    .map((name) => `\\${name}`),
);

/** Names that one model writes as a command and another as letters. */
const FUNCTION =
  /\\(sin|cos|tan|cot|sec|csc|sinh|cosh|tanh|arcsin|arccos|arctan|ln|log|exp|lim|max|min|det|arg)(?![a-zA-Z])/g;

/** The two bars of a norm, which a hand draws like two single ones. */
const DOUBLE_BAR = /\\[lr]?Vert(?![a-zA-Z])|\\\|/g;

/** Spaces of a formula, such as "\,". */
const SPACE = /^\\[,;:!> ]$|^~$/;

const SAME = new Map([
  ["\\dfrac", "\\frac"],
  ["\\tfrac", "\\frac"],
  ["\\leq", "\\le"],
  ["\\leqslant", "\\le"],
  ["\\geq", "\\ge"],
  ["\\geqslant", "\\ge"],
  ["\\neq", "\\ne"],
  ["\\to", "\\rightarrow"],
  ["\\implies", "\\Rightarrow"],
  ["\\Longrightarrow", "\\Rightarrow"],
  ["\\iff", "\\Leftrightarrow"],
  ["\\Longleftrightarrow", "\\Leftrightarrow"],
  ["\\overline", "\\bar"],
  ["\\widehat", "\\hat"],
  ["\\widetilde", "\\tilde"],
  ["\\overrightarrow", "\\vec"],
  ["\\varepsilon", "\\epsilon"],
  ["\\varphi", "\\phi"],
  ["\\vartheta", "\\theta"],
  ["\\dots", "\\ldots"],
  ["\\cdots", "\\ldots"],
  ["\\lbrace", "\\{"],
  ["\\rbrace", "\\}"],
  ["\\vert", "|"],
  ["\\lvert", "|"],
  ["\\rvert", "|"],
  ["\\mid", "|"],
  ["\\prime", "'"],
]);

export const isSameFormula = (one: string, other: string): boolean => plain(one) === plain(other);

function plain(tex: string): string {
  const tokens = (
    tex
      .replaceAll(FUNCTION, " $1 ")
      .replaceAll(DOUBLE_BAR, "||")
      .match(/\\[a-zA-Z]+|\\.|\S/g) ?? []
  )
    .filter((token) => !LOOKS.has(token) && !SPACE.test(token))
    .map((token) => SAME.get(token) ?? token);
  // A group of one symbol needs no braces. "x^{23}" keeps them: "x^23" is another formula.
  return ` ${tokens.join(" ")} `
    .replaceAll(/(?<= )\{ (\S+) \}(?= )/g, "$1")
    .replaceAll(" ^ ' ", " ' ");
}
