import { Button } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { createSignal, Show } from "solid-js";

import styles from "./question-desk.module.css";
import { Sheet } from "./sheet.tsx";

type QuestionDeskProps = {
  /** The spectrum across the top. */
  light: JSX.Element;
  /** The name that the working is saved under. */
  sheet: string;
  /** What the bar starts with. The verdict takes its place. */
  start?: JSX.Element;
  /** The button that goes on. */
  main: JSX.Element;
  outcome?: "right" | "wrong";
  onSubmit?: () => void;
  /** The question, from its statement to its solution. */
  children: JSX.Element;
};

/** A question and a sheet to work it out on: side by side, or stacked on a narrow screen. */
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
        {props.children}
        <div class={styles.bar} data-outcome={props.outcome}>
          <Show when={props.outcome} fallback={props.start}>
            {(outcome) => (
              <span class={styles.verdict} role="status">
                {outcome() === "right" ? "Correcto" : "Incorrecto"}
              </span>
            )}
          </Show>
          <Button
            type="button"
            size="lg"
            variant="ghost"
            class={styles.toggle}
            aria-expanded={sheetOpen() ? "true" : "false"}
            onClick={() => setSheetOpen((open) => !open)}
          >
            Hoja
          </Button>
          <div class={styles.main}>{props.main}</div>
        </div>
      </form>
      <aside class={styles.sheet}>
        <Sheet question={props.sheet} class={styles.ink} />
      </aside>
    </div>
  );
}
