// The question of a sheet as the exam prints it, and how its answer went.

import type { ProblemText, QuestionText } from "../content/types.ts";
import { paperPicture, type PaperPicture } from "./paper-picture.tsx";
import { PrintedQuestion } from "./printed-question.tsx";

export function questionPicture(
  text: QuestionText | ProblemText,
  outcome: string | undefined,
): Promise<PaperPicture> {
  const parts = "parts" in text ? text.parts : [];
  return paperPicture(() => (
    <PrintedQuestion statement={text.statement} parts={parts} outcome={outcome} />
  ));
}
