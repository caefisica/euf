import type { QuestionSummary } from "../content/types.ts";

const NEW_ISSUE = "https://github.com/caefisica/euf/issues/new";

/** Reports an error in a question, with the question already named in the title. */
export function ReportLink(props: { question: QuestionSummary }) {
  const href = () => `${NEW_ISSUE}?title=${encodeURIComponent(`${props.question.id}: `)}`;
  return (
    <a class="question-report" href={href()}>
      ¿Viste un error? Avísanos
    </a>
  );
}
