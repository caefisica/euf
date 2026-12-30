import { Icon, type IconNode } from "@risinghq/ui/solid/icon";
import { Show } from "solid-js";
import circleCheck from "tabler:circle-check";
import circleMinus from "tabler:circle-minus";
import circleX from "tabler:circle-x";
import infoCircle from "tabler:info-circle";

import type { Judgement } from "../practice/answers.ts";
import styles from "./verdict.module.css";

type VerdictProps = {
  /** Nothing until the answer is checked. */
  judgement: Judgement | undefined;
  /** The letter of the official answer. */
  official: string;
};

const ICONS: Record<Judgement, IconNode> = {
  right: circleCheck,
  wrong: circleX,
  blank: circleMinus,
  annulled: infoCircle,
  flawed: infoCircle,
};

const text = (judgement: Judgement, official: string) =>
  ({
    right: "Correcto",
    wrong: `Incorrecto. La correcta es la ${official}.`,
    blank: `Cuenta como mala. La correcta es la ${official}.`,
    annulled: "Anulada: cuenta como acierto para todos.",
    flawed: `La respuesta oficial es la ${official}.`,
  })[judgement];

/**
 * The line that says how an answer went. Its element is there before the
 * answer, because a screen reader announces only what changes inside one.
 */
export function Verdict(props: VerdictProps) {
  return (
    <div role="status">
      <Show when={props.judgement}>
        {(judgement) => (
          <p class={styles.verdict} data-judgement={judgement()}>
            <Icon class={styles.icon} icon={ICONS[judgement()]} />
            {text(judgement(), props.official)}
          </p>
        )}
      </Show>
    </div>
  );
}
