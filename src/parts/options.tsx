import { For, Show } from "solid-js";

import { Content } from "./content.tsx";
import styles from "./options.module.css";

type OptionsProps = {
  options: string[];
  /** The option at each place, by its number in `options`. */
  order: number[];
  chosen: number | undefined;
  onChoose: (option: number) => void;
  /** Shows which one was right, and lets nobody change the choice. */
  checked: boolean;
};

const OFFICIAL = 0;

export function Options(props: OptionsProps) {
  const mark = (option: number) => {
    if (!props.checked) return undefined;
    if (option === OFFICIAL) return "right";
    return option === props.chosen ? "wrong" : undefined;
  };
  return (
    <fieldset class={styles.options} disabled={props.checked}>
      <legend class="visually-hidden">Opciones</legend>
      <For each={props.order}>
        {(option, place) => (
          <label
            class={styles.option}
            data-checked={props.checked ? "" : undefined}
            data-mark={mark(option)}
          >
            <input
              class={styles.input}
              type="radio"
              name="option"
              value={option}
              checked={props.chosen === option}
              onChange={() => props.onChoose(option)}
            />
            <span class={styles.letter}>{"ABCDE"[place()]}</span>
            <Content html={props.options[option]!} />
            <Show when={mark(option)}>
              {(shown) => (
                <span class={styles.verdict}>
                  {shown() === "right" ? "Correcta" : "Tu respuesta"}
                </span>
              )}
            </Show>
          </label>
        )}
      </For>
    </fieldset>
  );
}
