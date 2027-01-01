import { displayFormula, toMathML } from "../math/mathml.ts";

/** The HTML of a formula, or undefined while its LaTeX has a mistake. */
export const formulaHtml = (tex: string): string | undefined => htmlOf(displayFormula, tex);

/** The same for a formula inside a sentence. */
export const inlineFormulaHtml = (tex: string): string | undefined => htmlOf(toMathML, tex);

function htmlOf(write: (tex: string) => string, tex: string): string | undefined {
  try {
    return write(tex);
  } catch {
    return undefined;
  }
}
