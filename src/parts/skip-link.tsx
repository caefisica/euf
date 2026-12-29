import styles from "./skip-link.module.css";

/**
 * Takes a keyboard past the header, to the element with the id `to`. It shows
 * only while it has the focus.
 */
export function SkipLink(props: { to: string }) {
  // The focus moves here, not through the address: a hash would add a step to
  // the history.
  const skip = (event: MouseEvent) => {
    event.preventDefault();
    document.getElementById(props.to)?.focus();
  };

  return (
    <a class={styles.link} href={`#${props.to}`} onClick={skip}>
      Saltar al contenido
    </a>
  );
}
