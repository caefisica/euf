import { createMemo, For } from "solid-js";

import type { QuestionSummary } from "../content/types.ts";
import { mockHref } from "../navigation/addresses.ts";
import { earnsMark, isAnswered, isMarked, type MockRun } from "../practice/mock.ts";
import { spectrumLines } from "../practice/spectrum.ts";
import styles from "./mock-strip.module.css";

type MockStripProps = {
  questions: QuestionSummary[];
  run: MockRun;
  /** The question on screen, whose line stands out from the light. */
  current: QuestionSummary;
};

/**
 * A line of light for each of the forty questions. An answer gives its line
 * all its colour, and a mark to come back puts a dot under it. A mouse or a pen
 * opens a question here. The index has the same links for the keyboard, for
 * screen readers and for fingers, which are wider than a question here.
 */
export function MockStrip(props: MockStripProps) {
  const lines = createMemo(() => {
    const areas = [...new Set(props.questions.map((question) => question.area))];
    return spectrumLines(areas, props.questions).map(({ marks, place }) => ({
      question: props.questions.find((question) => question.id === marks[0]!.question)!,
      place,
    }));
  });
  const lit = (question: QuestionSummary) =>
    props.run.finishedAt ? earnsMark(question, props.run) : isAnswered(question, props.run);
  const numberOf = (question: QuestionSummary) => props.questions.indexOf(question) + 1;
  return (
    <div class={styles.strip} aria-hidden="true">
      <For each={lines()}>
        {({ question, place }) => (
          <a
            class={styles.question}
            href={mockHref(question.paper, { run: props.run, number: numberOf(question) })}
            title={`Pregunta ${numberOf(question)}`}
            tabindex="-1"
            data-area={question.area}
            data-lit={lit(question) ? "" : undefined}
            data-marked={isMarked(question, props.run) ? "" : undefined}
            data-current={question.id === props.current.id ? "" : undefined}
            style={{ "--_place": `${place * 100}%` }}
          />
        )}
      </For>
    </div>
  );
}
