import { Ink } from "@risinghq/ui/solid/ink";
import { createMemo, Loading, Show } from "solid-js";

import { loadDrawing, saveDrawing } from "../store/drawings.ts";
import styles from "./sheet.module.css";

const LABELS = {
  ink: "Lápiz",
  blue: "Azul",
  red: "Rojo",
  eraser: "Borrador",
  undo: "Deshacer",
  redo: "Rehacer",
  clear: "Borrar todo",
  hand: "Mover la hoja",
  zoomOut: "Alejar",
  zoomIn: "Acercar",
  showAll: "Ver todo",
};

/** The working for one question. Mount another to open another question's. */
export function Sheet(props: { question: string }) {
  const question = createMemo(() => props.question);
  const strokes = createMemo(() => loadDrawing(question()));
  return (
    <Loading>
      <Show when={strokes()} keyed>
        {(saved) => (
          <Ink
            class={styles.sheet}
            label="Hoja para resolver"
            labels={LABELS}
            defaultValue={saved}
            onValueChange={(next) => void saveDrawing(props.question, next)}
          />
        )}
      </Show>
    </Loading>
  );
}
