import { Button } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, Show } from "solid-js";
import pencil from "tabler:pencil";
import refresh from "tabler:refresh";

import type { ProblemText, QuestionText } from "../content/types.ts";
import { ActionIcon } from "../ui/action-icon.tsx";
import { letDrag } from "./drag.ts";
import styles from "./question-desk.module.css";
import { Sheet } from "./sheet.tsx";
import { Verdict } from "./verdict.tsx";
import type { VerdictLine } from "./verdicts.ts";

type QuestionDeskProps = {
  /** The line over the question. */
  place: JSX.Element;
  /** The name that the working is saved under. */
  sheet: string;
  /** What the sheet takes from the question. */
  text: QuestionText | ProblemText;
  /** What is not needed at every question. A phone puts it after the options. */
  links?: JSX.Element;
  /** What a thumb needs at hand while solving. */
  start?: JSX.Element;
  /** The button that goes on. */
  main: JSX.Element;
  /** How the answer went, once it is checked. */
  verdict: VerdictLine | undefined;
  onSubmit?: () => void;
  /** Asks the question again. Its button is beside the verdict. */
  onRetry?: () => void;
  /** The question, from its statement to its options or parts. */
  children: JSX.Element;
};

/**
 * A question on a card over the sheet to work it out on. The card can be moved
 * by its grip. A phone shows the question alone, and the sheet slides up.
 */
export function QuestionDesk(props: QuestionDeskProps) {
  const [sheetOpen, setSheetOpen] = createSignal(false);
  const [card, setCard] = createSignal<HTMLFormElement>();
  const [grip, setGrip] = createSignal<HTMLButtonElement>();

  createEffect(
    () => ({ card: card(), grip: grip() }),
    (parts) => (parts.card && parts.grip ? letDrag(parts.card, parts.grip) : undefined),
  );

  return (
    <div
      class={styles.desk}
      data-sheet-open={sheetOpen() ? "" : undefined}
      data-checked={props.verdict ? "" : undefined}
    >
      <div class={styles.place}>{props.place}</div>
      <form
        ref={setCard}
        class={styles.card}
        onSubmit={(event) => {
          event.preventDefault();
          props.onSubmit?.();
        }}
      >
        <div class={styles.read}>{props.children}</div>
        <div class={styles.foot}>
          <div class={styles.verdict}>
            <Verdict line={props.verdict} />
            <Show when={props.verdict && props.onRetry}>
              {(retry) => (
                <Button type="button" variant="ghost" onClick={() => retry()()}>
                  <ActionIcon icon={refresh} />
                  Reintentar
                </Button>
              )}
            </Show>
          </div>
          <div class={styles.links}>{props.links}</div>
          <div class={styles.bar}>
            <div class={styles.start}>
              <Button
                type="button"
                class={styles.sheetButton}
                aria-expanded={sheetOpen() ? "true" : "false"}
                onClick={() => setSheetOpen((open) => !open)}
              >
                <ActionIcon icon={pencil} />
                Hoja
              </Button>
              {props.start}
            </div>
            <div class={styles.main}>{props.main}</div>
          </div>
        </div>
        <button
          ref={setGrip}
          type="button"
          class={styles.grip}
          aria-label="Mover la pregunta con las flechas"
        />
      </form>
      <aside class={styles.sheet}>
        <Sheet question={props.sheet} text={props.text} />
      </aside>
    </div>
  );
}
