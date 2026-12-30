import { Icon, type IconNode } from "@risinghq/ui/solid/icon";
import { Show } from "solid-js";
import circleCheck from "tabler:circle-check";
import circleMinus from "tabler:circle-minus";
import circleX from "tabler:circle-x";
import infoCircle from "tabler:info-circle";

import type { Judgement } from "../practice/answers.ts";
import styles from "./verdict.module.css";
import type { VerdictLine } from "./verdicts.ts";

const ICONS: Record<Judgement, IconNode> = {
  right: circleCheck,
  wrong: circleX,
  blank: circleMinus,
  annulled: infoCircle,
  flawed: infoCircle,
};

/**
 * The line that says how an answer went. Its element is there before the
 * answer, because a screen reader announces only what changes inside one.
 */
export function Verdict(props: { line: VerdictLine | undefined }) {
  return (
    <div role="status">
      <Show when={props.line}>
        {(line) => (
          <p class={styles.verdict} data-judgement={line().judgement}>
            <Icon class={styles.icon} icon={ICONS[line().judgement]} />
            {line().text}
          </p>
        )}
      </Show>
    </div>
  );
}
