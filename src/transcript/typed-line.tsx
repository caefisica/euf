import { Button } from "@risinghq/ui/solid/button";
import { TextareaField } from "@risinghq/ui/solid/field";
import { Icon } from "@risinghq/ui/solid/icon";
import { createEffect, createSignal, Show } from "solid-js";
import pencil from "tabler:pencil";

import type { LineCheck } from "../steps/check.ts";
import { Content } from "../ui/content.tsx";
import { formulaHtml } from "./formula.ts";
import { LineResult } from "./line-result.tsx";
import { RowDrawing } from "./row-drawing.tsx";
import type { TypedRow } from "./transcript.ts";
import styles from "./typed-line.module.css";

type TypedLineProps = {
  line: TypedRow;
  check: LineCheck | undefined;
  onCorrect: (tex: string) => void;
};

/** One row of the sheet: as it was written, and typed under it. */
export function TypedLine(props: TypedLineProps) {
  const [draft, setDraft] = createSignal<string>();
  const [field, setField] = createSignal<HTMLTextAreaElement>();
  const tex = () => draft() ?? props.line.tex ?? "";

  createEffect(field, (element) => element?.focus());

  const finish = () => {
    const text = draft()?.trim();
    setDraft(undefined);
    if (text !== undefined && text !== props.line.tex) props.onCorrect(text);
  };

  return (
    <li class={styles.line} data-check={props.check?.state}>
      <span class={styles.number}>{props.line.number}</span>
      <div class={styles.body}>
        <RowDrawing row={props.line.row} />
        <Formula tex={tex()} />
        <Show when={draft() !== undefined}>
          <div class={styles.editor}>
            <TextareaField
              label="LaTeX de la línea"
              rows={1}
              ref={setField}
              autocapitalize="off"
              autocomplete="off"
              spellcheck={false}
              value={draft()}
              onValueChange={setDraft}
            />
            <Button size="sm" onClick={finish}>
              Listo
            </Button>
          </div>
        </Show>
        <Show when={props.check}>{(check) => <LineResult check={check()} />}</Show>
      </div>
      <Show when={draft() === undefined}>
        <Button
          class={styles.edit}
          variant="ghost"
          size="sm"
          aria-label={
            props.line.number ? `Corregir la línea ${props.line.number}` : "Escribir la fórmula"
          }
          title="Corregir"
          onClick={() => setDraft(props.line.tex ?? "")}
        >
          <Icon icon={pencil} />
        </Button>
      </Show>
    </li>
  );
}

function Formula(props: { tex: string }) {
  return (
    <Show when={props.tex}>
      <Show
        when={formulaHtml(props.tex)}
        fallback={
          <p class={styles.mistake}>
            <code>{props.tex}</code>
            Este LaTeX tiene un error.
          </p>
        }
      >
        {(html) => (
          <div class={styles.formula}>
            <Content html={html()} />
          </div>
        )}
      </Show>
    </Show>
  );
}
