import { Icon } from "@risinghq/ui/solid/icon";
import type { InkStroke } from "@risinghq/ui/solid/ink";
import { toast } from "@risinghq/ui/toast";
import { createSignal, onCleanup } from "solid-js";
import check from "tabler:check";
import fileDownload from "tabler:file-download";

import { saveFile } from "../ui/save-file.ts";
import styles from "./sheet-download.module.css";

type SheetDownloadProps = {
  /** The name the sheet is saved under. */
  sheet: string;
  strokes: InkStroke[];
};

/** How long the check stays. */
const DONE_TIME = 1600;

/** A button of the sheet's bar that downloads the question and its working as a PDF. */
export function SheetDownload(props: SheetDownloadProps) {
  const [state, setState] = createSignal<"ready" | "working" | "done">("ready");
  let isRunning = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));

  const download = async () => {
    if (isRunning || !props.strokes.length) return;
    isRunning = true;
    clearTimeout(timer);
    setState("working");

    const drawing = { sheet: props.sheet, strokes: props.strokes };
    try {
      const { sheetsFile } = await import("../sheet-file/sheets-file.ts");
      saveFile(await sheetsFile([drawing]));
      setState("done");
      timer = setTimeout(() => setState("ready"), DONE_TIME);
    } catch (error) {
      console.warn("The sheet was not downloaded", error);
      setState("ready");
      toast.error({ title: "No se pudo crear el PDF", description: "Inténtalo de nuevo." });
    }
    isRunning = false;
  };

  return (
    <button
      type="button"
      class={styles.button}
      data-slot="ink-action"
      data-state={state()}
      aria-label="Descargar en PDF"
      title="Descargar en PDF"
      aria-busy={state() === "working" ? "true" : undefined}
      aria-disabled={props.strokes.length ? "false" : "true"}
      onClick={download}
    >
      <Icon class={styles.file} icon={fileDownload} />
      <Icon class={styles.check} icon={check} />
    </button>
  );
}
