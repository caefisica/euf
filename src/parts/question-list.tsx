import { createEffect, createSignal, For } from "solid-js";

import { areaById } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref, type Series } from "../practice/links.ts";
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
  /** The question on screen, which the list opens at. */
  current?: string;
  /** The series that a question opened from here goes on with. */
  series?: Series;
  onChoose?: () => void;
};

/** One line for each question: its number, what it is about and how it went. */
export function QuestionList(props: QuestionListProps) {
  return (
    <ul class={styles.list}>
      <For each={props.questions}>
        {(question) => (
          <QuestionRow
            question={question}
            under={props.under}
            isCurrent={question.id === props.current}
            series={props.series}
            onChoose={props.onChoose}
          />
        )}
      </For>
    </ul>
  );
}

type QuestionRowProps = Pick<QuestionListProps, "under" | "series" | "onChoose"> & {
  question: QuestionSummary;
  isCurrent: boolean;
};

function QuestionRow(props: QuestionRowProps) {
  const [row, setRow] = createSignal<HTMLAnchorElement>();
  createEffect(
    () => (props.isCurrent ? row() : undefined),
    (element) => element?.scrollIntoView({ block: "center" }),
  );

  const topics = () =>
    props.question.topics
      .filter((topic) => topic !== props.under)
      .map((topic) => areaById(props.question.area)!.topics[topic])
      .join(", ");
  const details = () =>
    [topics(), !props.question.needsPaper && "sin papel"].filter(Boolean).join(" · ");
  const outcome = () => outcomeOf(latest(), props.question.id);

  return (
    <li class={styles.item}>
      <a
        ref={setRow}
        class={styles.row}
        href={questionHref(props.question, props.series)}
        data-area={props.question.area}
        aria-current={props.isCurrent ? "page" : undefined}
        onClick={() => props.onChoose?.()}
      >
        <span class={styles.mark} data-outcome={outcome()} />
        {/* Under a topic, the paper tells the questions apart. */}
        <span class={styles.label}>
          {props.under ? props.question.paper : props.question.label}
        </span>
        <span class={styles.title}>{props.question.title}</span>
        <span class={styles.details}>{details()}</span>
        <span class={styles.outcome} data-outcome={outcome()}>
          {OUTCOME[outcome()]}
        </span>
      </a>
    </li>
  );
}
