import type { JSX } from "@solidjs/web";

import styles from "./question-note.module.css";

/** What to know about a question before reading it. */
export function QuestionNote(props: { children: JSX.Element }) {
  return <p class={styles.note}>{props.children}</p>;
}
