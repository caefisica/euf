import { paths } from "../router.ts";
import { accountEmail } from "../store/sync.ts";
import { useLogoGlide } from "./logo-glide.ts";
import { Logo } from "./logo.tsx";
import { SchemeSwitch } from "./scheme-switch.tsx";
import styles from "./site-header.module.css";

/** The name of the site, its places and the account. */
export function SiteHeader() {
  useLogoGlide();
  return (
    <header class={["ui-site-header", styles.header]} data-scroll="lift">
      <Logo />
      <nav class={styles.links} aria-label="Principal">
        <a href={paths.formulario()}>Formulario</a>
        <a href={paths.examen()}>El EUF</a>
        <a href={paths.cuenta()}>{accountEmail() ? "Cuenta" : "Entrar"}</a>
      </nav>
      <SchemeSwitch />
    </header>
  );
}
