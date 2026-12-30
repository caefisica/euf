import type { JSX } from "@solidjs/web";

import styles from "./centered-text.module.css";

type CenteredTextProps = {
  /** Strong is whose account it is. Note is the small print. */
  look?: "strong" | "note";
  /** Status is read out when it changes. */
  role?: "status";
  children: JSX.Element;
};

export function CenteredText(props: CenteredTextProps) {
  return (
    <p class={styles.text} data-look={props.look} role={props.role}>
      {props.children}
    </p>
  );
}
