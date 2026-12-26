import "./question-list.css";
import { For, Show } from "solid-js";

import { areaById } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref } from "../practice/links.ts";
import { outcomeOf, type Outcome } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";

const OUTCOME: Record<Outcome, string> = {
  unseen: "Sin responder",
  right: "Bien",
  wrong: "Mal",
};

export function QuestionList(props: { questions: QuestionSummary[] }) {
  return (
    <ul class="question-list">
      <For each={props.questions}>{(question) => <QuestionRow question={question} />}</For>
    </ul>
  );
}

function QuestionRow(props: { question: QuestionSummary }) {
  const topics = () =>
    props.question.topics.map((topic) => areaById(props.question.area)!.topics[topic]).join(", ");
  const outcome = () => outcomeOf(latest(), props.question.id);
  return (
    <li>
      <a class="question-row" href={questionHref(props.question)} data-area={props.question.area}>
        <span class="question-mark" data-outcome={outcome()}>
          <span class="visually-hidden">{OUTCOME[outcome()]}</span>
        </span>
        <span class="question-text">
          <span class="question-title">{props.question.title}</span>
          <span class="question-topics">
            {topics()}
            <Show when={!props.question.needsPaper}>
              {" "}
              <span class="question-paperless">· sin papel</span>
            </Show>
          </span>
        </span>
      </a>
    </li>
  );
}
