import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import styles from "./reading-links.module.css";

type ReadingLinksProps = {
  label?: string;
  /** The buttons of the drawers. */
  children: JSX.Element;
};

/** What can be read beside the question while it is solved. */
export function ReadingLinks(props: ReadingLinksProps) {
  return (
    <div class={styles.links}>
      <Show when={props.label}>{(label) => <span>{label()}</span>}</Show>
      <div class={styles.buttons}>{props.children}</div>
    </div>
  );
}
