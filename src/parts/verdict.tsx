import { Icon, type IconNode } from "@risinghq/ui/solid/icon";
import { Show } from "solid-js";
import circleCheck from "tabler:circle-check";
import circleMinus from "tabler:circle-minus";
import circleX from "tabler:circle-x";
import infoCircle from "tabler:info-circle";

import styles from "./verdict.module.css";

/** `flawed` is for a question whose official answer is wrong. */
export type Outcome = "right" | "wrong" | "blank" | "annulled" | "flawed";

type VerdictProps = {
  /** Nothing until the answer is checked. */
  outcome: Outcome | undefined;
  /** The letter of the official answer. */
  official: string;
};

const ICONS: Record<Outcome, IconNode> = {
  right: circleCheck,
  wrong: circleX,
  blank: circleMinus,
  annulled: infoCircle,
  flawed: infoCircle,
};

const text = (outcome: Outcome, official: string) =>
  ({
    right: "Correcto",
    wrong: `Incorrecto. La correcta es la ${official}.`,
    blank: `Cuenta como mala. La correcta es la ${official}.`,
    annulled: "Anulada: cuenta como acierto para todos.",
    flawed: `La respuesta oficial es la ${official}.`,
  })[outcome];

/**
 * The line that says how an answer went. Its element is there before the
 * answer, because a screen reader announces only what changes inside one.
 */
export function Verdict(props: VerdictProps) {
  return (
    <div role="status">
      <Show when={props.outcome}>
        {(outcome) => (
          <p class={styles.verdict} data-outcome={outcome()}>
            <Icon class={styles.icon} icon={ICONS[outcome()]} />
            {text(outcome(), props.official)}
          </p>
        )}
      </Show>
    </div>
  );
}
