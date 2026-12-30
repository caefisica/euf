import { Icon, type IconNode } from "@risinghq/ui/solid/icon";

import styles from "./action-icon.module.css";

/** The picture before the words of an action, on screens with room for it. */
export function ActionIcon(props: { icon: IconNode }) {
  return <Icon class={styles.icon} icon={props.icon} />;
}
