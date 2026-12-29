import { Icon } from "@risinghq/ui/solid/icon";
import { CircleCheck, CircleX } from "lucide";

import styles from "./verdict.module.css";

export type Outcome = "right" | "wrong";

const VERDICTS = {
  right: { icon: CircleCheck, text: "Correcto" },
  wrong: { icon: CircleX, text: "Incorrecto" },
};

/** Says whether the answer was right. */
export function Verdict(props: { outcome: Outcome }) {
  return (
    <span class={styles.verdict} data-outcome={props.outcome} role="status">
      <Icon class={styles.icon} icon={VERDICTS[props.outcome].icon} />
      <span class={styles.text}>{VERDICTS[props.outcome].text}</span>
    </span>
  );
}
