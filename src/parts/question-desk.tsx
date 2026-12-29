import { Button } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { createSignal, Show } from "solid-js";

import styles from "./question-desk.module.css";
import { Sheet } from "./sheet.tsx";

type QuestionDeskProps = {
  /** The spectrum along the top edge of the screen. */
  light: JSX.Element;
  /** The line over the question. */
  place: JSX.Element;
  /** The name that the working is saved under. */
  sheet: string;
  /** The figures of the statement, printed on the sheet. */
  figures: string;
  /** What can be opened or done beside the question. A phone puts it at the end. */
  links: JSX.Element;
  /** What a thumb needs at hand while solving. */
  start?: JSX.Element;
  /** The button that goes on. */
  main: JSX.Element;
  outcome?: "right" | "wrong";
  onSubmit?: () => void;
  /** The question, from its statement to its solution. */
  children: JSX.Element;
};

/**
 * A question and a sheet to work it out on, over the whole screen: side by
 * side, or stacked on a narrow one.
 */
export function QuestionDesk(props: QuestionDeskProps) {
  const [sheetOpen, setSheetOpen] = createSignal(false);
  return (
    <div class={styles.desk} data-sheet-open={sheetOpen() ? "" : undefined}>
      <div class={styles.light}>{props.light}</div>
      <form
        class={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          props.onSubmit?.();
        }}
      >
        <div class={styles.place}>{props.place}</div>
        <div class={styles.read}>{props.children}</div>
        <div class={styles.links}>{props.links}</div>
        <div class={styles.bar} data-outcome={props.outcome}>
          <Button
            type="button"
            variant="ghost"
            class={styles.toggle}
            aria-expanded={sheetOpen() ? "true" : "false"}
            onClick={() => setSheetOpen((open) => !open)}
          >
            Hoja
          </Button>
          <div class={styles.start}>{props.start}</div>
          <Show when={props.outcome}>
            {(outcome) => (
              <span class={styles.verdict} role="status">
                {outcome() === "right" ? "Correcto" : "Incorrecto"}
              </span>
            )}
          </Show>
          <div class={styles.main}>{props.main}</div>
        </div>
      </form>
      <aside class={styles.sheet}>
        <Sheet question={props.sheet} figures={props.figures} />
      </aside>
    </div>
  );
}
