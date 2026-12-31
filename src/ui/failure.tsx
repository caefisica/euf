import { Show } from "solid-js";

import styles from "./failure.module.css";

/** Says that something did not work. It is always on the page, so it is read out when it fills. */
export function Failure(props: { message: string | undefined }) {
  return (
    <div class={["ui-page", styles.failure]} role="alert">
      <Show when={props.message}>{(message) => <p class={styles.message}>{message()}</p>}</Show>
    </div>
  );
}
