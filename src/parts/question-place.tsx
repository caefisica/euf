import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import { LanguageChoice } from "./language-choice.tsx";
import { Logo } from "./logo.tsx";
import styles from "./question-place.module.css";
import { SchemeSwitch } from "./scheme-switch.tsx";

type QuestionPlaceProps = {
  /** The page that the question belongs to. A phone has no room for it. */
  parent?: { name: string; href: JSX.IntrinsicElements["a"]["href"] };
  /** Where the question is in its paper: a control that shows the others. */
  position: JSX.Element;
  /** A short text after the position. */
  detail?: string;
};

/**
 * The line over a question: the way home, where the question comes from, and
 * the colours and the language to read it in.
 */
export function QuestionPlace(props: QuestionPlaceProps) {
  return (
    <div class={styles.place}>
      <Logo />
      <Show when={props.parent}>
        {(parent) => (
          <a class={styles.parent} href={parent().href}>
            {parent().name}
          </a>
        )}
      </Show>
      {props.position}
      <Show when={props.detail}>
        <span class={styles.detail}>{props.detail}</span>
      </Show>
      <div class={styles.choices}>
        <SchemeSwitch />
        <LanguageChoice />
      </div>
    </div>
  );
}
