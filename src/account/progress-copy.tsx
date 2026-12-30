import { Button } from "@risinghq/ui/solid/button";
import { createSignal } from "solid-js";

import { loadCopy, makeCopy, type CopyFailure, type Loaded } from "../store/copy.ts";
import styles from "./progress-copy.module.css";

/** Carries the progress between browsers in a file, with or without an account. */
export function ProgressCopy() {
  const [busy, setBusy] = createSignal(false);
  const [message, setMessage] = createSignal("");
  const [picker, setPicker] = createSignal<HTMLInputElement>();

  const run = async (work: () => Promise<string>) => {
    setBusy(true);
    setMessage("");
    const said = await work();
    setBusy(false);
    setMessage(said);
  };

  return (
    <section class={styles.copy} aria-labelledby="copia">
      <h2 id="copia" class={styles.title}>
        Copia en un archivo
      </h2>
      <p class={styles.text}>
        Lleva tus respuestas, simulacros terminados y hojas a otro navegador. Un simulacro en curso
        no se incluye. Cargar la copia no borra nada.
      </p>
      <div class={styles.buttons}>
        <Button disabled={busy()} onClick={() => run(save)}>
          Guardar una copia
        </Button>
        <Button disabled={busy()} onClick={() => picker()?.click()}>
          Cargar una copia
        </Button>
      </div>
      {/* It takes any file: phones do not know this kind and would gray it out. */}
      <input
        ref={setPicker}
        type="file"
        hidden
        aria-label="Archivo de la copia"
        onChange={(event) => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          if (file) void run(() => load(file)).then(() => (input.value = ""));
        }}
      />
      <p class={styles.text} role="status">
        {message()}
      </p>
    </section>
  );
}

/** Each of these says how it went. */
async function save(): Promise<string> {
  const copy = await makeCopy();
  if (typeof copy === "string") return FAILURES[copy];
  download(copy);
  return "Descargando la copia. Búscala en tus descargas.";
}

async function load(file: File): Promise<string> {
  const loaded = await loadCopy(file);
  return typeof loaded === "string" ? FAILURES[loaded] : describe(loaded);
}

const FAILURES: Record<CopyFailure, string> = {
  empty: "Todavía no hay nada que guardar.",
  unreadable: "Ese archivo no es una copia del EUF o está dañado.",
  storage: "Este navegador no pudo guardar o leer tu progreso.",
};

function download(file: File): void {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  // Safari reads the file a moment after the click.
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

function describe({ answers, mocks, drawings }: Loaded): string {
  const parts = [
    counted(answers, "respuesta", "respuestas"),
    counted(mocks, "simulacro", "simulacros"),
    counted(drawings, "hoja", "hojas"),
  ].filter((part) => part !== undefined);

  if (!parts.length) return "Ya tenías todo lo que trae esa copia.";
  return `Se agregó: ${new Intl.ListFormat("es").format(parts)}.`;
}

const counted = (count: number, one: string, many: string): string | undefined =>
  count ? `${count} ${count === 1 ? one : many}` : undefined;
