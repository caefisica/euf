import { For } from "solid-js";

import { Content } from "../ui/content.tsx";
import styles from "./option-reasons.module.css";
import { LETTERS } from "../practice/answers.ts";

type OptionReasonsProps = {
  /** The wrong options to explain, by their number in `options`. */
  shown: number[];
  options: string[];
  /** The option at each place, by its number in `options`. */
  order: number[];
  /** Why each option after the official one is wrong. */
  reasons: string[];
};

/** Wrong options with their letters, and why each is wrong. */
export function OptionReasons(props: OptionReasonsProps) {
  return (
    <ul class={styles.list}>
      <For each={props.shown}>
        {(option) => (
          <li class={styles.item}>
            <span class={styles.letter}>{LETTERS[props.order.indexOf(option)]}</span>
            <Content html={props.options[option]!} />
            <div class={styles.reason}>
              <Content html={props.reasons[option - 1]!} />
            </div>
          </li>
        )}
      </For>
    </ul>
  );
}
