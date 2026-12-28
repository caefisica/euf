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

type QuestionListProps = {
  questions: QuestionSummary[];
  /** The topic whose page this is, which its questions need not repeat. */
  under?: string;
};

export function QuestionList(props: QuestionListProps) {
  return (
    <ul class={styles.list}>
      <For each={props.questions}>
        {(question) => <QuestionRow question={question} under={props.under} />}
      </For>
    </ul>
  );
}

function QuestionRow(props: { question: QuestionSummary; under: string | undefined }) {
  const topics = () =>
    props.question.topics
      .filter((topic) => topic !== props.under)
      .map((topic) => areaById(props.question.area)!.topics[topic])
      .join(", ");
  /** Under a topic, the paper tells the questions apart. */
  const details = () => [props.under && props.question.paper, topics()].filter(Boolean).join(" · ");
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
            {details()}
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
