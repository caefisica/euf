import { For } from "solid-js";

import type { QuestionSummary } from "../content/types.ts";
import { earnsMark, isAnswered, type MockRun } from "../practice/mock.ts";
import styles from "./mock-strip.module.css";

type MockStripProps = {
  questions: QuestionSummary[];
  run: MockRun;
  /** The question on screen, pointed at from below. */
  current: QuestionSummary;
};

/** The forty questions as one spectrum. Each lights up when it is answered. */
export function MockStrip(props: MockStripProps) {
  const lit = (question: QuestionSummary) =>
    props.run.finishedAt ? earnsMark(question, props.run) : isAnswered(question, props.run);
  return (
    <div class={styles.strip} aria-hidden="true">
      <For each={props.questions}>
        {(question) => (
          <span
            class={styles.question}
            data-area={question.area}
            data-lit={lit(question) ? "" : undefined}
            data-current={question.id === props.current.id ? "" : undefined}
          />
        )}
      </For>
    </div>
  );
}
