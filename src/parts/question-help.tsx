import type { ComponentProps, JSX } from "@solidjs/web";

import styles from "./question-help.module.css";

type QuestionHelpProps = {
  title: string;
  /** Reads out what is added while the reader works. */
  live?: boolean;
  ref?: ComponentProps<"section">["ref"];
  children: JSX.Element;
};

/** The hints or the solution, under the options. */
export function QuestionHelp(props: QuestionHelpProps) {
  return (
    <section ref={props.ref} class={styles.help} aria-live={props.live ? "polite" : undefined}>
      <h2 class={styles.title}>{props.title}</h2>
      {props.children}
    </section>
  );
}
