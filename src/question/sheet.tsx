import { Ink, type InkStroke } from "@risinghq/ui/solid/ink";
import { createMemo, createSignal, Loading, Show, untrack } from "solid-js";

import type { ProblemText, QuestionText } from "../content/types.ts";
import { sheetPlace } from "../practice/sheet-names.ts";
import { loadDrawing, saveDrawing } from "../store/drawings.ts";
import { CleanCopyButton } from "../transcript/clean-copy-button.tsx";
import { CleanCopyDrawer } from "../transcript/clean-copy-drawer.tsx";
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

const htmlOf = (text: QuestionText | ProblemText) =>
  [text.statement, ...("options" in text ? text.options : text.parts)].join("");

type SheetProps = {
  question: string;
  /** Its figures are printed on the paper, to draw over. */
  text: QuestionText | ProblemText;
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

  const [isTyping, setTyping] = createSignal(false);
  /** A real exam gives no help with the working. */
  const canType = () => !sheetPlace(props.question).mockStartedAt;

  return (
    <>
      <Ink
        class={styles.sheet}
        label="Hoja para resolver"
        labels={LABELS}
        defaultValue={saved}
        onValueChange={keep}
        actions={
          <>
            <Show when={canType()}>
              <CleanCopyButton
                open={isTyping()}
                onOpenChange={setTyping}
                disabled={!strokes().length}
              />
            </Show>
            <SheetDownload sheet={props.question} strokes={strokes()} />
          </>
        }
        pageKeys
      >
        <Show when={props.text.figures}>{(figures) => <Content html={figures()} />}</Show>
      </Ink>
      <Show when={canType()}>
        <CleanCopyDrawer
          sheet={props.question}
          question={htmlOf(props.text)}
          strokes={strokes()}
          open={isTyping()}
          onOpenChange={setTyping}
        />
      </Show>
    </>
  );
}
