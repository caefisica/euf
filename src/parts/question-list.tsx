import { For, Show } from "solid-js";

import { areaById } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref } from "../practice/links.ts";
import { outcomeOf, type Outcome } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";
import styles from "./question-list.module.css";

const OUTCOME: Record<Outcome, string> = {
  unseen: "Sin responder",
  right: "Bien",
  wrong: "Mal",
};

export function QuestionList(props: { questions: QuestionSummary[] }) {
  return (
    <ul class={styles.list}>
      <For each={props.questions}>{(question) => <QuestionRow question={question} />}</For>
    </ul>
  );
}

function QuestionRow(props: { question: QuestionSummary }) {
  const topics = () =>
    props.question.topics.map((topic) => areaById(props.question.area)!.topics[topic]).join(", ");
  const outcome = () => outcomeOf(latest(), props.question.id);
  return (
    <li class={styles.item}>
      <a class={styles.row} href={questionHref(props.question)} data-area={props.question.area}>
        <span class={styles.mark} data-outcome={outcome()}>
          <span class="visually-hidden">{OUTCOME[outcome()]}</span>
        </span>
        <span class={styles.text}>
          <span class={styles.title}>{props.question.title}</span>
          <span class={styles.topics}>
            {topics()}
            <Show when={!props.question.needsPaper}>
              {" "}
              <span class={styles.paperless}>· sin papel</span>
            </Show>
          </span>
        </span>
      </a>
    </li>
  );
}
