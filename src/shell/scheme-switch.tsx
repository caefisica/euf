import { SchemeToggle } from "@risinghq/ui/solid/prefs";

import styles from "./scheme-switch.module.css";

/** Changes between light and dark. It sits at the top right of every page. */
export function SchemeSwitch() {
  return (
    <div class={styles.switch}>
      <SchemeToggle label="Cambiar entre claro y oscuro" />
    </div>
  );
}
