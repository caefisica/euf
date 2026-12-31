import styles from "./article.module.css";
import { Content } from "./content.tsx";

/** A whole text to read, in lines of a comfortable length. */
export function Article(props: { html: string }) {
  return (
    <div class="ui-page">
      <article class={styles.text}>
        <Content html={props.html} />
      </article>
    </div>
  );
}
