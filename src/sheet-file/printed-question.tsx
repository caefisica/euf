import { For, Show } from "solid-js";

import { Content } from "../ui/content.tsx";
import styles from "./printed-question.module.css";

export type PrintedQuestionProps = {
  statement: string;
  /** The options of a multiple-choice question, in the order to print them. */
  options: { html: string; isRight: boolean }[];
  /** The parts of a written problem. */
  parts: string[];
};

/** A question on paper. The options have no letters, because those change at each try. */
export function PrintedQuestion(props: PrintedQuestionProps) {
  return (
    <div class={styles.question}>
      <div data-block="">
        <Content html={props.statement} />
      </div>
      <For each={props.options}>
        {(option) => (
          <div class={styles.item} data-block="">
            <span class={styles.circle} data-right={option.isRight ? "" : undefined} />
            <Content html={option.html} />
            <Show when={option.isRight}>
              <span class={styles.note}>Correcta</span>
            </Show>
          </div>
        )}
      </For>
      <For each={props.parts}>
        {(part, place) => (
          <div class={styles.item} data-block="">
            <span>{String.fromCodePoint(97 + place())})</span>
            <Content html={part} />
          </div>
        )}
      </For>
    </div>
  );
}
