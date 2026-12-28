import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import { paths } from "../router.ts";
import { LanguageToggle } from "./language-toggle.tsx";
import styles from "./question-place.module.css";

type Href = JSX.IntrinsicElements["a"]["href"];

type QuestionPlaceProps = {
  /** What the question belongs to, and where to see the rest of it. */
  name: string;
  href: Href;
  detail: string;
  detailHref?: Href;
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
      <Show when={props.detailHref} fallback={<span class={styles.detail}>{props.detail}</span>}>
        {(href) => (
          <a class={styles.detail} href={href()}>
            {props.detail}
          </a>
        )}
      </Show>
      <LanguageToggle class={styles.language} />
    </div>
  );
}
