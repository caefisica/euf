import { For } from "solid-js";

import type { QuestionSummary } from "../content/types.ts";
import { mockHref } from "../practice/links.ts";
import { earnsMark, isAnswered, isMarked, type MockRun } from "../practice/mock.ts";
import styles from "./mock-strip.module.css";

type MockStripProps = {
  questions: QuestionSummary[];
  run: MockRun;
  /** The question on screen, whose line reaches out of the light. */
  current: QuestionSummary;
};

/**
 * The forty questions as one spectrum, with a dark line for each. An answer
 * clears its line, and a mark to come back leaves half of it. A mouse or a pen
 * opens a question here. The index has the same links for the keyboard, for
 * screen readers and for fingers, which are wider than a question here.
 */
export function MockStrip(props: MockStripProps) {
  const areas = () => [...new Set(props.questions.map((question) => question.area))];
  const lit = (question: QuestionSummary) =>
    props.run.finishedAt ? earnsMark(question, props.run) : isAnswered(question, props.run);
  const numberOf = (question: QuestionSummary) => props.questions.indexOf(question) + 1;
  return (
    <div class={styles.strip} aria-hidden="true">
      <For each={areas()}>
        {(area) => {
          const questions = () => props.questions.filter((question) => question.area === area);
          return (
            <div class={styles.area} data-area={area} style={{ "flex-grow": questions().length }}>
              <For each={questions()}>
                {(question) => (
                  <a
                    class={styles.question}
                    href={mockHref(question.paper, { run: props.run, number: numberOf(question) })}
                    title={`Pregunta ${numberOf(question)}`}
                    tabindex="-1"
                    data-lit={lit(question) ? "" : undefined}
                    data-marked={isMarked(question, props.run) ? "" : undefined}
                    data-current={question.id === props.current.id ? "" : undefined}
                  />
                )}
              </For>
            </div>
          );
        }}
      </For>
    </div>
  );
}
