import { LinkButton } from "@risinghq/ui/solid/button";

import { paths } from "../router.ts";
import { accountEmail } from "../store/sync.ts";
import { Logo } from "./logo.tsx";
import { SchemeSwitch } from "./scheme-switch.tsx";
import styles from "./site-header.module.css";

/** The name of the site, its places and the account. */
export function SiteHeader() {
  return (
    <header class={["site-header", styles.header]} data-scroll="lift">
      <Logo />
      <nav class={styles.links} aria-label="Principal">
        <a href="/#examenes">Exámenes</a>
        <a href="/#simulacros">Simulacros</a>
        <a href={paths.formulario()}>Formulario</a>
        <a href={paths.examen()}>El EUF</a>
      </nav>
      <div class="site-actions">
        <SchemeSwitch />
        <LinkButton href={paths.cuenta()}>{accountEmail() ? "Cuenta" : "Entrar"}</LinkButton>
      </div>
    </header>
  );
}
