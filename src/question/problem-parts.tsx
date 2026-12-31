import { Button } from "@risinghq/ui/solid/button";
import { Icon } from "@risinghq/ui/solid/icon";
import { createEffect, createSignal, For, Show } from "solid-js";
import check from "tabler:check";
import x from "tabler:x";

import { Content } from "../ui/content.tsx";
import styles from "./problem-parts.module.css";

type ProblemPartsProps = {
  parts: string[];
  results: string[];
  /** Whether each finished part came out. The one after them is being solved. */
  marks: boolean[];
  /** Whether the part being solved shows its result. */
  revealed: boolean;
  onMark: (right: boolean) => void;
};

type State = "right" | "wrong" | "current" | "later";

/** The parts of a problem, solved in order. The reader marks each against its result. */
export function ProblemParts(props: ProblemPartsProps) {
  const stateOf = (place: number): State => {
    const mark = props.marks[place];
    if (mark !== undefined) return mark ? "right" : "wrong";
    return place === props.marks.length ? "current" : "later";
  };
  const isMarked = (place: number) => place < props.marks.length;
  const showsResult = (place: number) =>
    isMarked(place) || (props.revealed && stateOf(place) === "current");

  // The button just pressed is gone, so the focus goes to what took its place.
  const [list, setList] = createSignal<HTMLOListElement>();
  createEffect(
    () => ({ list: list(), marked: props.marks.length, revealed: props.revealed }),
    (now) => {
      if (!now.marked && !now.revealed) return;
      const part = now.list?.querySelector<HTMLElement>("[aria-current]");
      const target = now.revealed ? part?.querySelector<HTMLElement>("[role=group]") : part;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest" });
    },
  );

  return (
    <ol ref={setList} class={styles.parts}>
      <For each={props.parts}>
        {(part, place) => (
          <li
            class={styles.part}
            data-state={stateOf(place())}
            aria-current={stateOf(place()) === "current" ? "step" : undefined}
            tabindex="-1"
          >
            <span class={styles.letter}>
              {letterOf(place())}
              <Show when={isMarked(place())}>
                <span class="ui-visually-hidden">
                  {props.marks[place()] ? "Te salió" : "No te salió"}
                </span>
                <span class={styles.sign}>
                  <Icon icon={props.marks[place()] ? check : x} />
                </span>
              </Show>
            </span>
            <Content part="statement" html={part} />
            <Show when={showsResult(place())}>
              <div class={styles.result} role="group" aria-label="Resultado" tabindex="-1">
                <span class={styles.label}>Resultado</span>
                <Content part="option" html={props.results[place()]!} />
                <Show when={!isMarked(place())}>
                  <div class={styles.ask}>
                    <span class={styles.question}>¿Te salió?</span>
                    <Button type="button" onClick={() => props.onMark(true)}>
                      Sí
                    </Button>
                    <Button type="button" onClick={() => props.onMark(false)}>
                      No
                    </Button>
                  </div>
                </Show>
              </div>
            </Show>
          </li>
        )}
      </For>
    </ol>
  );
}

const letterOf = (place: number) => String.fromCodePoint(97 + place);
