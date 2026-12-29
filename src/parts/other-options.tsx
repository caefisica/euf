import { For, Show } from "solid-js";

import { Content } from "./content.tsx";
import { LETTERS } from "./options.tsx";
import styles from "./other-options.module.css";

type OtherOptionsProps = {
  options: string[];
  /** The option at each place, by its number in `options`. */
  order: number[];
  /** Its reason is already under it, so it is left out here. */
  chosen: number | undefined;
  reasons: string[];
};

/** Why the wrong options that nobody chose are wrong. */
export function OtherOptions(props: OtherOptionsProps) {
  const others = () =>
    props.order
      .map((option, place) => ({ option, letter: LETTERS[place]! }))
      .filter(({ option }) => option !== 0 && option !== props.chosen);

  return (
    <Show when={props.reasons.length}>
      <h3 class={styles.title}>Por qué no las otras</h3>
      <ul class={styles.list}>
        <For each={others()}>
          {({ option, letter }) => (
            <li class={styles.item}>
              <span class={styles.letter}>{letter}</span>
              <Content html={props.options[option]!} />
              <div class={styles.reason}>
                <Content html={props.reasons[option - 1]!} />
              </div>
            </li>
          )}
        </For>
      </ul>
    </Show>
  );
}
