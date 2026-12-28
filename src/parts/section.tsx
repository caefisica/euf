import type { JSX } from "@solidjs/web";

import styles from "./section.module.css";

type SectionProps = {
  title: string;
  /** Small is for a section beside a text with headings of its own, medium for one around it. */
  size?: "small" | "medium";
  class?: string;
  children: JSX.Element;
};

export function Section(props: SectionProps) {
  return (
    <section class={[styles.section, props.class]} data-size={props.size}>
      <h2 class={styles.title}>{props.title}</h2>
      {props.children}
    </section>
  );
}
