import { paths } from "../router.ts";
import styles from "./logo.module.css";

/** The site's name, which leads home. */
export function Logo() {
  return (
    <a class={styles.logo} href={paths()}>
      EUF
    </a>
  );
}
