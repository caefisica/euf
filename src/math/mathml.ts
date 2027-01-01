import temml from "temml";

import { chainLinks } from "./chain.ts";

/** One notation for the whole site, whatever each paper prints. */
const MACROS = {
  "\\sen": "\\operatorname{sen}",
  "\\dd": "\\mathrm{d}",
  "\\ee": "\\mathrm{e}",
  "\\kB": "k_{\\mathrm{B}}",
  // Fixed brackets: Chrome leaves a gap before a stretched one.
  "\\ket": "|#1\\rangle",
  "\\bra": "\\langle#1|",
  "\\mean": "\\langle#1\\rangle",
  "\\un": "\\,\\mathrm{#1}",
};

/** The end of a factor, such as a letter, a number, a Greek letter or a bracket. */
const FACTOR_END = String.raw`(?<=(?<!\\[a-zA-Z]*)[a-zA-Z0-9]|\\(?:theta|mu|sigma|rho)|(?<!\{)\}|[)\]])`;

/** A differential right after a factor, as in "P \dd V". */
const TOUCHING_DIFFERENTIAL = new RegExp(String.raw`${FACTOR_END}\s*(?=\\dd(?![a-zA-Z]))`, "g");

/** TeX to MathML, which every current browser draws with no script. */
export function toMathML(tex: string): string {
  const spaced = tex.trim().replaceAll(TOUCHING_DIFFERENTIAL, "\\,");
  const math = temml.renderToString(spaced, {
    throwOnError: true,
    strict: true,
    macros: { ...MACROS },
  });
  return withLevelExponents(
    withTuckedSubscripts(withRootStruts(withFixedBrackets(withAccents(withFontSigns(math))))),
  );
}

/**
 * A formula on its own line. On a phone it breaks between the links of a chain;
 * a link that is still too wide scrolls inside the block.
 */
export function displayFormula(tex: string): string {
  // The empty group keeps the space around a sign that starts a link.
  const links = chainLinks(tex).map((link) => toMathML(`\\displaystyle{}${link}`));
  return `<div class="formula" tabindex="0">${links.join("<wbr>")}</div>`;
}

/** Writes a hat and "perpendicular" as the characters that the math font has. */
const withFontSigns = (math: string) =>
  math.replaceAll("\u02C6", "\u0302").replaceAll("\u27C2", "\u22A5");

/** An arrow, a hat, dots, a bar or a ring over something, up to its closing tag. */
const ACCENTED =
  /<mover>(?=(?:(?!<\/?mover).|<mover>.*?<\/mover>)*<mo stretchy="false"[^>]*>(?:\u0302|[→¨˙‾˚])<\/mo><\/mover>)/gu;

/**
 * Says which marks are accents. Without it a browser draws them small and far
 * from their letter, as it does with a limit over a sum.
 */
const withAccents = (math: string) => math.replaceAll(ACCENTED, '<mover accent="true">');

/** How a bracket written with "\left" or with "\big" says that it is larger than a letter. */
const LARGE = String.raw`(?:stretchy="true"|symmetric="true" minsize="[^"]*" maxsize="[^"]*")`;

/** What makes a line tall: another large bracket, or a part that stacks. An accent does not. */
const TALL = String.raw`stretchy="true"|minsize=|<m(?:frac|table|under|underover|over(?! accent)|sqrt|root)\b`;

/** A pair of large brackets around one line of symbols. */
const LOW_BRACKETS = new RegExp(
  String.raw`(<mo fence="true" form="prefix" )${LARGE}(>[^<]</mo>(?:(?!${TALL}).)*<mo fence="true" form="postfix" )${LARGE}`,
  "gsu",
);

/** Gives the brackets around low symbols their plain size: Chrome leaves a gap inside large ones. */
const withFixedBrackets = (math: string) =>
  math.replaceAll(LOW_BRACKETS, '$1stretchy="false"$2stretchy="false"');

/**
 * Gives every square root the height of a full line. Chrome hangs the root sign
 * from its bar, so over a short letter the sign drops below the text. The row
 * lets the stylesheet of the content keep the bar clear of what is under it.
 */
const withRootStruts = (math: string) =>
  math
    .replaceAll("<msqrt>", '<msqrt><mrow><mspace height="0.8em" depth="0.2em"></mspace>')
    .replaceAll("</msqrt>", "</mrow></msqrt>");

/** An italic letter that leans over its subscript, V and Y the most. */
const LEANING_BASE = /<(msub|msubsup)>(?=<mi>(?:([VY])|[TPFWJNUMIHfτΓΨ])<\/mi>)/g;

/**
 * Marks the subscripts that go under a leaning letter. The font gives the letter
 * the width of its top. TeX moves the subscript back to its foot, and MathML
 * does not, so the stylesheet of the content does.
 */
const withTuckedSubscripts = (math: string) =>
  math.replaceAll(LEANING_BASE, (_, tag: string, steep?: string) =>
    steep ? `<${tag} class="tuck-far">` : `<${tag} class="tuck">`,
  );

/** A single letter or digit with an exponent, and the accent it may carry. */
const EXPONENT_BASE =
  /(?<=<(?:msup|msubsup)(?: class="[\w-]+")?>)(?:<(mi|mn)[^>]*>.<\/\1>|<mover accent="true"><mi[^>]*>.<\/mi><mo[^>]*>.<\/mo><\/mover>)/gu;

/**
 * Puts the exponent of "M" as high as that of "m". TeX does so when the base is
 * one character. MathML measures the base instead, so each base gets the height
 * of a short letter.
 */
const withLevelExponents = (math: string) =>
  math.replaceAll(EXPONENT_BASE, (base) => `<mpadded height="0.5em">${base}</mpadded>`);
