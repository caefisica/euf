import { Show } from "solid-js";

import styles from "./pace.module.css";

/** Four hours for forty questions. */
const EXAM_MINUTES = 6;

/** Says so when an answer took longer than the exam gives. */
export function Pace(props: { seconds: number }) {
  const minutes = () => Math.round(props.seconds / 60);
  return (
    <Show when={minutes() > EXAM_MINUTES}>
      <p class={styles.pace}>
        Tardaste {minutes()} min. En el examen tienes unos {EXAM_MINUTES} por pregunta.
      </p>
    </Show>
  );
}
