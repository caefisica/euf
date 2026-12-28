import type { JSX } from "@solidjs/web";

import styles from "./actions.module.css";

type ActionsProps = {
  /** Display goes under a title of that size. */
  size?: "display";
  class?: string;
  children: JSX.Element;
};

/** The buttons that a page is for, larger than any other. */
export function Actions(props: ActionsProps) {
  return (
    <div class={[styles.actions, props.class]} data-size={props.size}>
      {props.children}
    </div>
  );
}
