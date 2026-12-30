import { Button } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { createSignal } from "solid-js";
import pencil from "tabler:pencil";

import { ActionIcon } from "./action-icon.tsx";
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
  /** What can be opened or done beside the question. A phone puts it at the end. */
  links: JSX.Element;
  /** What a thumb needs at hand while solving. */
  start?: JSX.Element;
  /** The button that goes on. */
  main: JSX.Element;
  /** How the answer went, once it is checked. */
  outcome: Outcome | undefined;
  /** The letter of the official answer. */
  official: string;
  onSubmit?: () => void;
  /** The question, from its statement to its hints. */
  children: JSX.Element;
};

/**
 * A question and a sheet to work it out on, over the whole screen: side by
 * side, or stacked on a narrow one.
 */
export function QuestionDesk(props: QuestionDeskProps) {
  const [sheetOpen, setSheetOpen] = createSignal(false);
  return (
    <div
      class={styles.desk}
      data-sheet-open={sheetOpen() ? "" : undefined}
      data-checked={props.outcome ? "" : undefined}
    >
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
        <div class={styles.verdict}>
          <Verdict outcome={props.outcome} official={props.official} />
        </div>
        <div class={styles.links}>{props.links}</div>
        <div class={styles.bar}>
          <Button
            type="button"
            class={styles.toggle}
            aria-expanded={sheetOpen() ? "true" : "false"}
            onClick={() => setSheetOpen((open) => !open)}
          >
            <ActionIcon icon={pencil} />
            Hoja
          </Button>
          <div class={styles.start}>{props.start}</div>
          <div class={styles.main}>{props.main}</div>
        </div>
      </form>
      <aside class={styles.sheet}>
        <Sheet question={props.sheet} figures={props.figures} />
      </aside>
    </div>
  );
}
