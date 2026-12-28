import "temml/dist/Temml-Local.css";
import styles from "./content.module.css";

type ContentProps = {
  html: string;
  /** Large is for the statement of a question. */
  size?: "large";
};

/** Text from content/, which the build turned into HTML. */
export function Content(props: ContentProps) {
  return <div class={styles.content} data-size={props.size} innerHTML={props.html} />;
}
