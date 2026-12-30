import type { JSX } from "@solidjs/web";

import styles from "./button-stack.module.css";

/** Buttons one under another, as wide as their column. */
export function ButtonStack(props: { children: JSX.Element }) {
  return <div class={styles.stack}>{props.children}</div>;
}
