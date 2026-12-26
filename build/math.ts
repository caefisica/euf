import temml from "temml";

/** TeX to MathML, which every current browser draws with no script. */
export function toMathML(tex: string, display: boolean): string {
  const math = temml.renderToString(tex.trim(), {
    displayMode: display,
    throwOnError: true,
    strict: true,
    // One notation for the whole site, whatever each paper prints.
    macros: {
      "\\sen": "\\operatorname{sen}",
      "\\dd": "\\mathrm{d}",
      "\\ee": "\\mathrm{e}",
      "\\kB": "k_{\\mathrm{B}}",
      "\\ket": "\\left|#1\\right\\rangle",
      "\\bra": "\\left\\langle#1\\right|",
      "\\mean": "\\left\\langle#1\\right\\rangle",
      "\\un": "\\,\\mathrm{#1}",
    },
  });
  const drawn = withRootStruts(math);
  // A formula wider than a phone scrolls inside its own block.
  return display ? `<div class="formula" tabindex="0">${drawn}</div>` : drawn;
}

/**
 * Gives every square root the height of a full line. Chrome hangs the root sign
 * from its bar, so over a short letter the sign drops below the text.
 */
const withRootStruts = (math: string) =>
  math.replaceAll("<msqrt>", '<msqrt><mspace height="0.8em" depth="0.2em"></mspace>');
