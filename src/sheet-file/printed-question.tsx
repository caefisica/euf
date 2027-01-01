import { For, Show } from "solid-js";

import { Content } from "../ui/content.tsx";
import styles from "./printed-question.module.css";

export type PrintedQuestionProps = {
  statement: string;
  /** The parts of a written problem. */
  parts: string[];
  /** How the answer went, for whoever reads the working. */
  outcome: string | undefined;
};

/** A question on paper, without its options: the page is for the working. */
export function PrintedQuestion(props: PrintedQuestionProps) {
  return (
    <div class={styles.question}>
      <div data-block="">
        <Content html={props.statement} />
      </div>
      <For each={props.parts}>
        {(part, place) => (
          <div class={styles.part} data-block="">
            <span>{String.fromCodePoint(97 + place())})</span>
            <Content html={part} />
          </div>
        )}
      </For>
      <Show when={props.outcome}>
        <p class={styles.outcome} data-block="">
          {props.outcome}
        </p>
      </Show>
    </div>
  );
}
