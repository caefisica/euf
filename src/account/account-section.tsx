import type { JSX } from "@solidjs/web";
import { createUniqueId } from "solid-js";

import styles from "./account-section.module.css";
import type { Task } from "./task.ts";

type AccountSectionProps = {
  title: string;
  /** What the buttons do, in a sentence or two. */
  text?: string;
  /** Whatever the buttons run. How it went is said under them. */
  task?: Pick<Task, "busy"> & { message: () => string | undefined };
  /** The buttons. */
  children: JSX.Element;
};

/** One thing to do with what this browser holds, under the account itself. */
export function AccountSection(props: AccountSectionProps) {
  const id = createUniqueId();
  return (
    <section
      class={styles.section}
      aria-labelledby={id}
      aria-busy={props.task?.busy() ? "true" : "false"}
    >
      <h2 id={id} class={styles.title}>
        {props.title}
      </h2>
      <p class={styles.text}>{props.text}</p>
      <div class={styles.buttons}>{props.children}</div>
      <p class={styles.text} role="status">
        {props.task?.message()}
      </p>
    </section>
  );
}
