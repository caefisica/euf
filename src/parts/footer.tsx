import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer class={styles.footer}>
      <div class="page">
        <p class={styles.text}>
          Las preguntas son del{" "}
          <a href="https://www1.fisica.org.br/~euf/">Exame Unificado de Pós-Graduações em Física</a>
          . Las traducciones, pistas y soluciones son de{" "}
          <a href="https://web.caefisica.workers.dev/">@caefisica</a> y no son oficiales. ¿Viste un
          error? <a href="https://github.com/caefisica/euf/issues">Avísanos</a>.
        </p>
      </div>
    </footer>
  );
}
