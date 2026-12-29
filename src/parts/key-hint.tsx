import { Kbd } from "@risinghq/ui/solid/elements";

import styles from "./key-hint.module.css";

/** The key that presses the button it is in. Not part of the button's name. */
export function KeyHint(props: { children: string }) {
  return (
    <Kbd class={styles.hint} aria-hidden="true">
      {props.children}
    </Kbd>
  );
}
