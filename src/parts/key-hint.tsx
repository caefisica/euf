import { Kbd } from "@risinghq/ui/solid/elements";
import { Icon, type IconNode } from "@risinghq/ui/solid/icon";

import styles from "./key-hint.module.css";

/** The key that presses the button it is in. Not part of the button's name. */
export function KeyHint(props: { icon: IconNode }) {
  return (
    <Kbd class={styles.hint} aria-hidden="true">
      <Icon icon={props.icon} />
    </Kbd>
  );
}
