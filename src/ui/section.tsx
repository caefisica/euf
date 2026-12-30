import type { JSX } from "@solidjs/web";

import styles from "./section.module.css";

type SectionProps = {
  title: string;
  /** For a link that leads to it from elsewhere. */
  id?: string;
  /** Small is for a section beside a text with headings of its own. */
  size?: "small";
  class?: string;
  children: JSX.Element;
};

export function Section(props: SectionProps) {
  return (
    <section id={props.id} class={[styles.section, props.class]} data-size={props.size}>
      <h2 class={styles.title}>{props.title}</h2>
      {props.children}
    </section>
  );
}
