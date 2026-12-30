import { Button } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { createEffect, createSignal } from "solid-js";
import pencil from "tabler:pencil";

import { ActionIcon } from "./action-icon.tsx";
import { letDrag } from "./drag.ts";
import styles from "./question-desk.module.css";
import { Sheet } from "./sheet.tsx";
import { type Outcome, Verdict } from "./verdict.tsx";

type QuestionDeskProps = {
  /** The spectrum along the top edge of the screen. */
  light: JSX.Element;
  /** The line over the question. */
  place: JSX.Element;
  /** The name that the working is saved under. */
  sheet: string;
  /** The figures of the statement, printed on the sheet. */
  figures: string;
  /** What is not needed at every question. A phone puts it after the options. */
  links?: JSX.Element;
  /** What a thumb needs at hand while solving. */
  start?: JSX.Element;
  /** The button that goes on. */
  main: JSX.Element;
  /** How the answer went, once it is checked. */
  outcome: Outcome | undefined;
  /** The letter of the official answer. */
  official: string;
  onSubmit?: () => void;
  /** The question, from its statement to its options. */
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
      data-checked={props.outcome ? "" : undefined}
    >
      <div class={styles.light}>{props.light}</div>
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
            <Verdict outcome={props.outcome} official={props.official} />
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
        <Sheet question={props.sheet} figures={props.figures} />
      </aside>
    </div>
  );
}
