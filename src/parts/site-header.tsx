import { paths } from "../router.ts";
import { accountEmail } from "../store/sync.ts";
import { Logo } from "./logo.tsx";
import { SchemeSwitch } from "./scheme-switch.tsx";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header class={["site-header", styles.header]}>
      <Logo />
      <div class="site-actions">
        <a class={styles.link} href={paths.examen()}>
          El examen
        </a>
        <SchemeSwitch />
        <a class={styles.link} href={paths.cuenta()}>
          {accountEmail() ? "Cuenta" : "Entrar"}
        </a>
      </div>
    </header>
  );
}
