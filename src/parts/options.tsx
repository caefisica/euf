import { createSignal, For, Show } from "solid-js";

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
  /** Why each option after the official one is wrong, for the one chosen. */
  reasons: string[];
};

type Mark = "right" | "wrong";

const OFFICIAL = 0;

export const LETTERS = ["A", "B", "C", "D", "E"];

export function Options(props: OptionsProps) {
  const mark = (option: number): Mark | undefined => {
    if (!props.checked) return undefined;
    if (option === OFFICIAL) return "right";
    return option === props.chosen ? "wrong" : undefined;
  };
  const reason = (option: number) =>
    mark(option) === "wrong" ? props.reasons[option - 1] : undefined;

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
          <div>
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
                <Show when={mark(option)} fallback={LETTERS[place()]}>
                  {(shown) => <Verdict mark={shown()} />}
                </Show>
              </span>
              <Content part="option" html={props.options[option]!} />
            </label>
            <Show when={reason(option)}>
              {(html) => (
                <div class={styles.reason}>
                  <Content html={html()} />
                </div>
              )}
            </Show>
          </div>
        )}
      </For>
    </fieldset>
  );
}

const VERDICT: Record<Mark, { text: string; shape: string }> = {
  right: { text: "Correcta", shape: "M3 11l5 5L17 5" },
  wrong: { text: "Tu respuesta", shape: "M4 4l12 12M16 4L4 16" },
};

function Verdict(props: { mark: Mark }) {
  return (
    <span class={styles.verdict}>
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d={VERDICT[props.mark].shape} />
      </svg>
      <span class="visually-hidden">{VERDICT[props.mark].text}</span>
    </span>
  );
}
