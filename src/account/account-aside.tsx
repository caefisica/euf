import type { JSX } from "@solidjs/web";

import styles from "./account-aside.module.css";

/** What goes beside the answers: where to go next, and what to do with the progress. */
export function AccountAside(props: { children: JSX.Element }) {
  return <div class={styles.aside}>{props.children}</div>;
}
