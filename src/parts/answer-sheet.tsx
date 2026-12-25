import "./answer-sheet.css";
import { For } from "solid-js";

import { AREAS, type Area } from "../content/areas.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import { questionHref } from "../practice/links.ts";
import { outcomeOf, tally, type Outcome } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";

const OUTCOME: Record<Outcome, string> = {
  unseen: "sin responder",
  right: "bien",
  wrong: "mal",
};

/** A paper as its answer sheet: one cell per question, marked as answered. */
export function AnswerSheet(props: { paper: Paper }) {
  return (
    <div class="answer-sheet">
      <For each={AREAS}>
        {(area) => (
          <AnswerRow
            area={area}
            questions={props.paper.questions.filter((question) => question.area === area.id)}
          />
        )}
      </For>
    </div>
  );
}

function AnswerRow(props: { area: Area; questions: QuestionSummary[] }) {
  const right = () => tally(props.questions, latest()).right;
  return (
    <section class="answer-row">
      <h3 class="answer-area">
        <a href={paths.areas(props.area.id)}>{props.area.name}</a>
        <span>
          {right()} de {props.questions.length}
        </span>
      </h3>
      <ul class="answer-cells">
        <For each={props.questions}>{(question) => <AnswerCell question={question} />}</For>
      </ul>
    </section>
  );
}

function AnswerCell(props: { question: QuestionSummary }) {
  const outcome = () => outcomeOf(latest(), props.question.id);
  return (
    <li>
      <a
        class="answer-cell"
        href={questionHref(props.question)}
        data-outcome={outcome()}
        title={props.question.title}
        aria-label={`Pregunta ${props.question.number}, ${props.question.title}: ${OUTCOME[outcome()]}`}
      >
        {props.question.number}
      </a>
    </li>
  );
}
