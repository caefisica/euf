import type { JSX } from "@solidjs/web";

import { paths } from "../router.ts";
import { LanguageToggle } from "./language-toggle.tsx";
import styles from "./question-place.module.css";

type Href = JSX.IntrinsicElements["a"]["href"];

type QuestionPlaceProps = {
  /** What the question belongs to, and where to see the rest of it. */
  name: string;
  href: Href;
  /** Where it is in that, or a button that shows it. */
  detail: JSX.Element;
};

/**
 * The line over a question: the way home, where the question comes from, and
 * the other language to read it in.
 */
export function QuestionPlace(props: QuestionPlaceProps) {
  return (
    <div class={styles.place}>
      <a class={styles.home} href={paths()}>
        EUF
      </a>
      <a class={styles.name} href={props.href}>
        {props.name}
      </a>
      <div class={styles.detail}>{props.detail}</div>
      <LanguageToggle class={styles.language} />
    </div>
  );
}
