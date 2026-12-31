import { Button } from "@risinghq/ui/solid/button";
import { createSignal, onSettled, Show } from "solid-js";

import { allDrawings } from "../store/drawings.ts";
import { saveFile } from "../ui/save-file.ts";
import { AccountSection } from "./account-section.tsx";
import { createTask } from "./task.ts";

/** All the working done in this browser, as pages to read or print, once there is some. */
export function SheetsDownload() {
  const task = createTask();
  const [hasSheets, setHasSheets] = createSignal(false);

  onSettled(() => {
    void hasWorking().then(setHasSheets);
  });

  return (
    <Show when={hasSheets()}>
      <AccountSection
        title="Tus hojas"
        text="Un PDF con todo lo que escribiste en este dispositivo, una página por hoja."
        task={task}
      >
        <Button onClick={() => task.run(download)}>Descargar en PDF</Button>
      </AccountSection>
    </Show>
  );
}

/** Unreadable sheets count, so that the reader finds out when they ask for them. */
async function hasWorking(): Promise<boolean> {
  try {
    const drawings = await allDrawings();
    return drawings.some(({ strokes }) => strokes.length);
  } catch {
    return true;
  }
}

/** Says how it went. */
async function download(): Promise<string> {
  try {
    const drawings = await allDrawings();
    if (!drawings.some(({ strokes }) => strokes.length)) return "Todavía no hay hojas escritas.";

    const { sheetsFile } = await import("../sheet-file/sheets-file.ts");
    saveFile(await sheetsFile(drawings));
    return "Descargando el PDF. Búscalo en tus descargas.";
  } catch (error) {
    console.warn("The sheets were not downloaded", error);
    return "No se pudo crear el PDF. Inténtalo de nuevo.";
  }
}
