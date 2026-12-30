import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import type { OriginalLanguage } from "../content/types.ts";
import { LanguageChoice } from "./language-choice.tsx";
import { Logo } from "../shell/logo.tsx";
import styles from "./question-place.module.css";
import { SchemeSwitch } from "../shell/scheme-switch.tsx";

type QuestionPlaceProps = {
  /** Where the question is in its paper: a control that shows the others. */
  position: JSX.Element;
  /** The questions beside it as lines of light. */
  light: JSX.Element;
  /** A short text after the position. */
  detail?: string;
  /** The language of the question's original text. */
  original: OriginalLanguage;
};

/**
 * The line over a question: the way home, where the question comes from, and
 * the colours and the language to read it in.
 */
export function QuestionPlace(props: QuestionPlaceProps) {
  return (
    <div class={styles.place}>
      <div class={styles.origin}>
        <Logo />
        {props.position}
        <div class={styles.light}>{props.light}</div>
        <Show when={props.detail}>
          <span class={styles.detail}>{props.detail}</span>
        </Show>
      </div>
      <div class={styles.choices}>
        <SchemeSwitch />
        <LanguageChoice original={props.original} />
      </div>
    </div>
  );
}
