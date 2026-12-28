import type { JSX } from "@solidjs/web";

import styles from "./account-text.module.css";

type AccountTextProps = {
  /** Strong is whose account it is. Note is the small print. */
  look?: "strong" | "note";
  /** Status is read out when it changes. */
  role?: "status";
  children: JSX.Element;
};

export function AccountText(props: AccountTextProps) {
  return (
    <p class={styles.text} data-look={props.look} role={props.role}>
      {props.children}
    </p>
  );
}
