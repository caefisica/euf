import { Button } from "@risinghq/ui/solid/button";
import { Ink } from "@risinghq/ui/solid/ink";
import { createMemo, Loading, Show } from "solid-js";

import { loadDrawing, saveDrawing } from "../store/drawings.ts";

const LABELS = {
  ink: "Lápiz",
  blue: "Azul",
  red: "Rojo",
  eraser: "Borrador",
  undo: "Deshacer",
  redo: "Rehacer",
  clear: "Borrar todo",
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

/** Opens the sheet on a phone, which has no room for it beside the question. */
export function SheetToggle(props: { open: boolean; onToggle: () => void }) {
  return (
    <Button
      type="button"
      size="lg"
      variant="ghost"
      class="question-sheet-toggle"
      aria-expanded={props.open ? "true" : "false"}
      onClick={() => props.onToggle()}
    >
      Hoja
    </Button>
  );
}
