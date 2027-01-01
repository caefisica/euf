import { Button } from "@risinghq/ui/solid/button";
import { createMemo, For, Show } from "solid-js";

import type { ReadRow } from "../sync/reading.ts";
import { Content } from "../ui/content.tsx";
import { formulaHtml } from "./formula.ts";
import styles from "./reading-choice.module.css";

type ReadingChoiceProps = {
  read: ReadRow;
  onChoose: (tex: string) => void;
  onNone: () => void;
};

/** Asks what a row says when the two readers did not see the same. */
export function ReadingChoice(props: ReadingChoiceProps) {
  const readings = createMemo(() =>
    [props.read.tex, props.read.other].flatMap((tex) => {
      const html = tex && formulaHtml(tex);
      return tex && html ? [{ tex, html }] : [];
    }),
  );
  return (
    <div class={styles.choice} role="group" aria-label="Lecturas de esta línea">
      <p class={styles.question}>{questionFor(readings().length)}</p>
      <For each={readings()}>
        {(reading) => (
          <button class={styles.reading} type="button" onClick={() => props.onChoose(reading.tex)}>
            <Content html={reading.html} />
          </button>
        )}
      </For>
      <Button class={styles.none} variant="ghost" size="sm" onClick={props.onNone}>
        <Show when={readings().length} fallback="Escribir la fórmula">
          {readings().length > 1 ? "Ninguna" : "No, corregir"}
        </Show>
      </Button>
    </div>
  );
}

function questionFor(readings: number): string {
  if (!readings) return "No pude leer esta línea.";
  return readings > 1 ? "¿Qué dice aquí?" : "¿Dice esto?";
}
