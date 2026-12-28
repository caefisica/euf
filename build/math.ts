import temml from "temml";

import { chainLinks } from "./chain.ts";
import { withLeans } from "./italic.ts";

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
  return withLevelExponents(withLeans(withRootStruts(math)));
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

/**
 * Gives every square root the height of a full line. Chrome hangs the root sign
 * from its bar, so over a short letter the sign drops below the text. The row
 * lets the stylesheet of the content keep the bar clear of what is under it.
 */
const withRootStruts = (math: string) =>
  math
    .replaceAll("<msqrt>", '<msqrt><mrow><mspace height="0.8em" depth="0.2em"></mspace>')
    .replaceAll("</msqrt>", "</mrow></msqrt>");

/** A single letter or digit with an exponent. */
const EXPONENT_BASE = /(?<=<(?:msup|msubsup)>)<(mi|mn)([^>]*)>.<\/\1>/gu;

/**
 * Puts the exponent of "M" as high as that of "m". TeX does so when the base is
 * one character. MathML measures the base instead, so each base gets the height
 * of a short letter.
 */
const withLevelExponents = (math: string) =>
  math.replaceAll(EXPONENT_BASE, (base) => `<mpadded height="0.5em">${base}</mpadded>`);
