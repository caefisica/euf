import type { Judgement } from "../practice/answers.ts";

/** How an answer went, and the words for it. */
export type VerdictLine = { judgement: Judgement; text: string };

const TEXTS: Record<Judgement, (official: string) => string> = {
  right: () => "Correcto",
  wrong: (official) => `Incorrecto. La correcta es la ${official}.`,
  blank: (official) => `Cuenta como mala. La correcta es la ${official}.`,
  annulled: () => "Anulada: cuenta como acierto para todos.",
  flawed: (official) => `La respuesta oficial es la ${official}.`,
};

/** The line for a question with options. There is none until it is checked. */
export const optionVerdict = (
  judgement: Judgement | undefined,
  official: string,
): VerdictLine | undefined => judgement && { judgement, text: TEXTS[judgement](official) };

/** The line for a problem whose parts the reader marked. */
export function partsVerdict(marks: boolean[]): VerdictLine {
  const right = marks.filter(Boolean).length;
  return {
    judgement: right === marks.length ? "right" : "blank",
    text: `${right} de ${marks.length} partes bien.`,
  };
}
