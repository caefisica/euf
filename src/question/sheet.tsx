import { Ink } from "@risinghq/ui/solid/ink";
import { createMemo, Loading, Show } from "solid-js";

import { loadDrawing, saveDrawing } from "../store/drawings.ts";
import { Content } from "../ui/content.tsx";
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

type SheetProps = {
  question: string;
  /** HTML printed on the paper, to draw over. */
  figures: string;
};

/** The working for one question. Mount another to open another question's. */
export function Sheet(props: SheetProps) {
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
            pageKeys
          >
            <Show when={props.figures}>{(figures) => <Content html={figures()} />}</Show>
          </Ink>
        )}
      </Show>
    </Loading>
  );
}
