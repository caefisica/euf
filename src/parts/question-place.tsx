import type { JSX } from "@solidjs/web";

import { LanguageToggle } from "./language-toggle.tsx";
import { Logo } from "./logo.tsx";
import styles from "./question-place.module.css";

type Href = JSX.IntrinsicElements["a"]["href"];

type QuestionPlaceProps = {
  /** What the question belongs to, and where to see the rest of it. */
  name: string;
  href: Href;
  /** `wide` leaves the name out on a phone, where the detail says enough. */
  nameOn?: "wide";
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
      <Logo />
      <a class={styles.name} data-on={props.nameOn} href={props.href}>
        {props.name}
      </a>
      <div class={styles.detail}>{props.detail}</div>
      <LanguageToggle class={styles.language} />
    </div>
  );
}
