import { SchemeToggle } from "@risinghq/ui/solid/prefs";

import { paths } from "../router.ts";
import { accountEmail } from "../store/sync.ts";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header class={["site-header", styles.header]}>
      <a class={["site-logo", styles.logo]} href={paths()}>
        EUF
      </a>
      <div class="site-actions">
        <a class={styles.link} href={paths.examen()}>
          El examen
        </a>
        <a class={styles.link} href={paths.cuenta()}>
          {accountEmail() ? "Cuenta" : "Entrar"}
        </a>
        <SchemeToggle label="Cambiar entre claro y oscuro" />
      </div>
    </header>
  );
}
