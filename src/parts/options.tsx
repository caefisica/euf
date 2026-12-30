import { Icon, type IconNode } from "@risinghq/ui/solid/icon";
import { createSignal, For, Show } from "solid-js";
import check from "tabler:check";
import x from "tabler:x";

import { Content } from "./content.tsx";
import styles from "./options.module.css";
import { onPageKey } from "./shortcuts.ts";

type OptionsProps = {
  options: string[];
  /** The option at each place, by its number in `options`. */
  order: number[];
  chosen: number | undefined;
  onChoose: (option: number) => void;
  /** Shows which one was right, and lets nobody change the choice. */
  checked: boolean;
};

type Mark = "right" | "wrong";

/** What a screen reader says after the letter. */
const MARKS: Record<Mark, string> = { right: "Correcta", wrong: "Tu respuesta" };

const SIGNS: Record<Mark, IconNode> = { right: check, wrong: x };

/** The number of the official answer, whatever its place. */
export const OFFICIAL = 0;

export const LETTERS = ["A", "B", "C", "D", "E"];

export const officialLetter = (order: number[]) => LETTERS[order.indexOf(OFFICIAL)]!;

export function Options(props: OptionsProps) {
  const mark = (option: number): Mark | undefined => {
    if (!props.checked) return undefined;
    if (option === OFFICIAL) return "right";
    return option === props.chosen ? "wrong" : undefined;
  };

  const [fieldset, setFieldset] = createSignal<HTMLFieldSetElement>();
  // The option takes the focus with its letter, so Enter then checks the answer.
  onPageKey((event) => {
    const place = LETTERS.indexOf(event.key.toUpperCase());
    if (place < 0 || event.shiftKey || props.checked) return;
    const input = fieldset()?.querySelectorAll("input")[place];
    input?.focus();
    input?.click();
  });

  return (
    <fieldset ref={setFieldset} class={styles.options} disabled={props.checked}>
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
            <span class={styles.letter}>
              {LETTERS[place()]}
              <Show when={mark(option)}>
                {(shown) => (
                  <>
                    <span class="visually-hidden">{MARKS[shown()]}</span>
                    <span class={styles.sign}>
                      <Icon icon={SIGNS[shown()]} />
                    </span>
                  </>
                )}
              </Show>
            </span>
            <Content part="option" html={props.options[option]!} />
          </label>
        )}
      </For>
    </fieldset>
  );
}
