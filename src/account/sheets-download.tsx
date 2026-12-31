import { Button } from "@risinghq/ui/solid/button";

import { allDrawings } from "../store/drawings.ts";
import { saveFile } from "../ui/save-file.ts";
import { AccountSection } from "./account-section.tsx";
import { createTask } from "./task.ts";

/** All the working done in this browser, as pages to read or print. */
export function SheetsDownload() {
  const task = createTask();
  return (
    <AccountSection
      title="Tus hojas"
      text="Un PDF con todo lo que escribiste en este dispositivo, una página por hoja."
      task={task}
    >
      <Button onClick={() => task.run(download)}>Descargar en PDF</Button>
    </AccountSection>
  );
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
