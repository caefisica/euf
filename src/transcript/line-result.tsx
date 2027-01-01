import { Match, Show, Switch } from "solid-js";

import type { Hint, LineCheck } from "../steps/check.ts";
import { hintWords } from "./check-words.ts";
import { inlineFormulaHtml } from "./formula.ts";
import styles from "./line-result.module.css";

/** What the check says of one line. A line that follows needs no words. */
export function LineResult(props: { check: LineCheck }) {
  const hint = () => (props.check.state === "breaks" ? props.check.hint : undefined);
  return (
    <Switch>
      <Match when={hint()}>{(found) => <HintSentence hint={found()} />}</Match>
      <Match when={props.check.state === "unsure"}>
        <p class={styles.unsure}>No pude revisar esta línea.</p>
      </Match>
    </Switch>
  );
}

function HintSentence(props: { hint: Hint }) {
  const words = () => hintWords(props.hint);
  return (
    <p class={styles.hint}>
      {words().before}
      <Show when={words().tex}>{(tex) => <span innerHTML={inlineFormulaHtml(tex())} />}</Show>
      {words().after}
    </p>
  );
}
