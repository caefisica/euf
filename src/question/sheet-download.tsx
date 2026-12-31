import { Icon } from "@risinghq/ui/solid/icon";
import type { InkStroke } from "@risinghq/ui/solid/ink";
import { toast } from "@risinghq/ui/toast";
import fileDownload from "tabler:file-download";

import { saveFile } from "../ui/save-file.ts";
import styles from "./sheet-download.module.css";

type SheetDownloadProps = {
  /** The name the sheet is saved under. */
  sheet: string;
  strokes: InkStroke[];
};

/** A button of the sheet's bar that downloads the working as a PDF. */
export function SheetDownload(props: SheetDownloadProps) {
  let isRunning = false;

  const download = async () => {
    if (isRunning || !props.strokes.length) return;
    isRunning = true;
    const drawing = { sheet: props.sheet, strokes: props.strokes };
    try {
      const { sheetsFile } = await import("../sheet-file/sheets-file.ts");
      saveFile(await sheetsFile([drawing]));
    } catch (error) {
      console.warn("The sheet was not downloaded", error);
      toast.error({ title: "No se pudo crear el PDF", description: "Inténtalo de nuevo." });
    }
    isRunning = false;
  };

  return (
    <button
      type="button"
      data-slot="ink-action"
      aria-label="Descargar en PDF"
      title="Descargar en PDF"
      aria-disabled={props.strokes.length ? "false" : "true"}
      onClick={download}
    >
      <Icon class={styles.icon} icon={fileDownload} />
    </button>
  );
}
