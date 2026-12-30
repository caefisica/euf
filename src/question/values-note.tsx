import type { QuestionSummary } from "../content/types.ts";
import { questionHref } from "../navigation/addresses.ts";
import { QuestionNote } from "./question-note.tsx";

/** Says that the exam did not ask the question with these values, and leads to what it asked. */
export function ValuesNote(props: { question: QuestionSummary }) {
  return (
    <QuestionNote>
      Con otros valores. <a href={questionHref(props.question)}>Ver la original</a>
    </QuestionNote>
  );
}
