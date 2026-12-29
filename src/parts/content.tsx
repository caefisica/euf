import "temml/dist/Temml-Local.css";
import styles from "./content.module.css";

type ContentProps = {
  html: string;
  /** What it is in a question: both are large, and only a statement hides its figures. */
  part?: "statement" | "option";
};

/** Text from content/, which the build turned into HTML. */
export function Content(props: ContentProps) {
  return <div class={styles.content} data-part={props.part} innerHTML={props.html} />;
}
