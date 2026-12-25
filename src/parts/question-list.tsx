import "./question-list.css";
import { Status, type Tone } from "@risinghq/ui/solid/elements";
import { For, Show } from "solid-js";

import { areaById } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref } from "../practice/links.ts";
import { outcomeOf } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";

const MARK = {
  right: { tone: "success", word: "Bien" },
  wrong: { tone: "danger", word: "Mal" },
} as const satisfies Record<string, { tone: Tone; word: string }>;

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
  const mark = () => {
    const outcome = outcomeOf(latest(), props.question.id);
    return outcome === "unseen" ? undefined : MARK[outcome];
  };
  return (
    <li>
      <a class="question-row" href={questionHref(props.question)}>
        <span class="question-number">{props.question.number}</span>
        <span class="question-text">
          <span class="question-title">{props.question.title}</span>
          <span class="question-topics">
            {topics()}
            {props.question.needsPaper ? "" : " · sin papel"}
          </span>
        </span>
        <Show when={mark()}>{(shown) => <Status tone={shown().tone}>{shown().word}</Status>}</Show>
      </a>
    </li>
  );
}
