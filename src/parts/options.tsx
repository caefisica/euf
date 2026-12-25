import "./options.css";
import { For, Show } from "solid-js";

import { Content } from "./content.tsx";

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
    <fieldset class="options" disabled={props.checked}>
      <legend class="visually-hidden">Opciones</legend>
      <For each={props.order}>
        {(option, place) => (
          <label
            class="option"
            data-checked={props.checked ? "" : undefined}
            data-mark={mark(option)}
          >
            <input
              type="radio"
              name="option"
              value={option}
              checked={props.chosen === option}
              onChange={() => props.onChoose(option)}
            />
            <span class="option-letter">{"ABCDE"[place()]}</span>
            <Content html={props.options[option]!} />
            <Show when={mark(option)}>
              {(shown) => (
                <span class="option-verdict">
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
