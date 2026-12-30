import { Button } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { createSignal, untrack } from "solid-js";
import pencil from "tabler:pencil";

import { keepSheetOpen, keptSheetOpen } from "../store/preferences.ts";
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

/** Where the sheet leaves the question in view. The styles use the same sizes. */
const FITS_BOTH = "(min-width: 60rem), (min-width: 40rem) and (min-height: 40rem)";

/**
 * A question alone on the screen. The sheet to work it out on opens beside it,
 * and stays open for the next ones unless it would cover them.
 */
export function QuestionDesk(props: QuestionDeskProps) {
  const [sheetOpen, setSheetOpen] = createSignal(
    untrack(keptSheetOpen) && matchMedia(FITS_BOTH).matches,
  );
  const toggleSheet = () => {
    const next = !sheetOpen();
    setSheetOpen(next);
    keepSheetOpen(next);
  };

  return (
    <div
      class={styles.desk}
      data-sheet-open={sheetOpen() ? "" : undefined}
      data-checked={props.outcome ? "" : undefined}
    >
      <div class={styles.light}>{props.light}</div>
      <div class={styles.place}>{props.place}</div>
      <form
        class={styles.form}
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
                aria-expanded={sheetOpen() ? "true" : "false"}
                onClick={toggleSheet}
              >
                <ActionIcon icon={pencil} />
                Hoja
              </Button>
              {props.start}
            </div>
            <div class={styles.main}>{props.main}</div>
          </div>
        </div>
      </form>
      <aside class={styles.sheet}>
        <Sheet question={props.sheet} figures={props.figures} />
      </aside>
    </div>
  );
}
