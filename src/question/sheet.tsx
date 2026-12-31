import { Ink, type InkStroke } from "@risinghq/ui/solid/ink";
import { createMemo, createSignal, Loading, Show, untrack } from "solid-js";

import { loadDrawing, saveDrawing } from "../store/drawings.ts";
import { Content } from "../ui/content.tsx";
import { SheetDownload } from "./sheet-download.tsx";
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
        {(saved) => <OpenSheet {...props} saved={saved} />}
      </Show>
    </Loading>
  );
}

function OpenSheet(props: SheetProps & { saved: InkStroke[] }) {
  const saved = untrack(() => props.saved);
  const [strokes, setStrokes] = createSignal(saved);

  const keep = (next: InkStroke[]) => {
    setStrokes(next);
    void saveDrawing(props.question, next);
  };

  return (
    <Ink
      class={styles.sheet}
      label="Hoja para resolver"
      labels={LABELS}
      defaultValue={saved}
      onValueChange={keep}
      actions={<SheetDownload sheet={props.question} strokes={strokes()} />}
      pageKeys
    >
      <Show when={props.figures}>{(figures) => <Content html={figures()} />}</Show>
    </Ink>
  );
}
