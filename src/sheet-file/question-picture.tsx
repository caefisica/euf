// The question of a sheet as the exam prints it, with the right option marked
// once its reader may know it.

import type { QuestionText, ProblemText } from "../content/types.ts";
import { OFFICIAL } from "../practice/answers.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { paperPicture, type PaperPicture } from "./paper-picture.tsx";
import { PrintedQuestion } from "./printed-question.tsx";

type QuestionPictureProps = {
  text: QuestionText | ProblemText;
  /** The name of the sheet. It gives the options one order for good. */
  sheet: string;
  showsAnswer: boolean;
};

export function questionPicture(props: QuestionPictureProps): Promise<PaperPicture> {
  const { text, sheet, showsAnswer } = props;
  const options = "options" in text ? text.options : [];
  const parts = "parts" in text ? text.parts : [];

  const printed = shuffledOrder(options.length, sheet).map((option) => ({
    html: options[option]!,
    isRight: showsAnswer && option === OFFICIAL,
  }));
  return paperPicture(() => (
    <PrintedQuestion statement={text.statement} options={printed} parts={parts} />
  ));
}
