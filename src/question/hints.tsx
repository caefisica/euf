import { createEffect, createSignal, For } from "solid-js";

import { Content } from "../ui/content.tsx";
import styles from "./hints.module.css";

/** The hints asked for so far. Each new one is brought into view. */
export function Hints(props: { hints: string[] }) {
  const [list, setList] = createSignal<HTMLOListElement>();
  createEffect(
    () => ({ element: list(), count: props.hints.length }),
    ({ element }) => element?.lastElementChild?.scrollIntoView({ block: "nearest" }),
  );
  return (
    <ol ref={setList} class={styles.hints} aria-label="Pistas" aria-live="polite">
      <For each={props.hints}>
        {(hint, place) => (
          <li class={styles.hint}>
            <span class={styles.number} aria-hidden="true">
              {place() + 1}
            </span>
            <Content html={hint} />
          </li>
        )}
      </For>
    </ol>
  );
}
