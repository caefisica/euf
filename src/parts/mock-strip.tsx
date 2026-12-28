import { For } from "solid-js";

import type { QuestionSummary } from "../content/types.ts";
import { mockHref } from "../practice/links.ts";
import { earnsMark, isAnswered, isMarked, type MockRun } from "../practice/mock.ts";
import styles from "./mock-strip.module.css";

type MockStripProps = {
  questions: QuestionSummary[];
  run: MockRun;
  /** The question on screen, pointed at from below. */
  current: QuestionSummary;
};

/**
 * The forty questions as one spectrum. Each lights up when it is answered, and a
 * mouse or a pen opens it. The index has the same links for the keyboard, for
 * screen readers and for fingers, which are wider than a question here.
 */
export function MockStrip(props: MockStripProps) {
  const lit = (question: QuestionSummary) =>
    props.run.finishedAt ? earnsMark(question, props.run) : isAnswered(question, props.run);
  return (
    <div class={styles.strip} aria-hidden="true">
      <For each={props.questions}>
        {(question, place) => (
          <a
            class={styles.question}
            href={mockHref(question.paper, place() + 1)}
            title={`Pregunta ${place() + 1}`}
            tabindex="-1"
            data-area={question.area}
            data-lit={lit(question) ? "" : undefined}
            data-marked={isMarked(question, props.run) ? "" : undefined}
            data-current={question.id === props.current.id ? "" : undefined}
          />
        )}
      </For>
    </div>
  );
}
