import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer class={styles.footer}>
      <p class="ui-page">
        Hecho por el <a href="https://web.caefisica.workers.dev/">@caefisica</a>. No es un sitio
        oficial del <a href="https://www1.fisica.org.br/~euf/">EUF</a>.
      </p>
    </footer>
  );
}
