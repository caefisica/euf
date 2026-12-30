import type { JSX } from "@solidjs/web";

import styles from "./page-stack.module.css";

/** The blocks of a page, one under the other with room between them. */
export function PageStack(props: { children: JSX.Element }) {
  return <div class={styles.stack}>{props.children}</div>;
}
