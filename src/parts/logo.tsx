import { paths } from "../router.ts";
import styles from "./logo.module.css";

/** The site's name, which leads home. Its letters are Archivo, semibold and 112% wide. */
export function Logo() {
  return (
    <a class={styles.logo} href={paths()} aria-label="EUF, inicio">
      <svg viewBox="86 0 2125 698" fill="currentColor" aria-hidden="true">
        <path d="M86 686V0H698V118H227V277H646V395H227V567H705V686ZM1159 698Q1051 698 976 664Q902 629 864 563Q826 497 826 403V0H967V397Q967 486 1017 533Q1067 580 1159 580Q1252 580 1302 533Q1353 486 1353 397V0H1493V403Q1493 497 1455 563Q1417 629 1343 664Q1269 698 1159 698ZM1641 686V0H2211V118H1782V294H2170V412H1782V686Z" />
      </svg>
    </a>
  );
}
