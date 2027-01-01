import { Button, LinkButton } from "@risinghq/ui/solid/button";
import type { InkStroke } from "@risinghq/ui/ink";
import { createMemo, For, Loading, Show, untrack } from "solid-js";

import { paths } from "../router.ts";
import { REPORTS } from "../site.ts";
import { accountEmail } from "../store/sync.ts";
import { loadTranscript, type Transcript } from "../store/transcripts.ts";
import { SEASONED_ANSWERS } from "../sync/reading.ts";
import { Actions } from "../ui/actions.tsx";
import { Failure } from "../ui/failure.tsx";
import { lettersOfHtml } from "./capitals.ts";
import { checkSummary, doubtWords } from "./check-words.ts";
import styles from "./clean-copy.module.css";
import type { ReadFailure } from "./read-rows.ts";
import { createTranscript } from "./transcript.ts";
import { TypedLine } from "./typed-line.tsx";
import { TypstCopy } from "./typst-copy.tsx";

const FAILURES: Record<ReadFailure, string> = {
  "signed-out": "Tu sesión terminó. Entra otra vez.",
  blocked: `Esta cuenta no puede pasar hojas a limpio. Si es un error, escribe a ${REPORTS}.`,
  spent: "Llegaste al límite de hoy. Puedes seguir mañana.",
  "new-account": `Llegaste al límite de una cuenta nueva. Responde ${SEASONED_ANSWERS} preguntas para seguir hoy.`,
  "network-spent": "Desde esta red ya se leyeron muchas hojas hoy. Cambia de red o sigue mañana.",
  "site-spent": "El sitio llegó a su límite de hoy. Puedes seguir mañana.",
  busy: "Hay demasiados pedidos desde esta red. Inténtalo en unos minutos.",
  offline: "No hay conexión. Inténtalo de nuevo cuando vuelva.",
  unavailable: "No se pudo leer tu letra. Inténtalo en unos minutos.",
};

const READING = "Leyendo tu letra…";

type CleanCopyProps = {
  sheet: string;
  /** The HTML of the question. */
  question: string;
  strokes: InkStroke[];
};

/** The rows of a sheet as typed formulas, to correct, check and copy. */
export default function CleanCopy(props: CleanCopyProps) {
  const saved = createMemo(() => loadTranscript(props.sheet));
  return (
    <Loading>
      <Show when={saved()} keyed>
        {(transcript) => <OpenCopy {...props} saved={transcript} />}
      </Show>
    </Loading>
  );
}

function OpenCopy(props: CleanCopyProps & { saved: Transcript }) {
  const transcript = createTranscript({
    sheet: untrack(() => props.sheet),
    saved: untrack(() => props.saved),
    letters: () => lettersOfHtml(props.question),
    strokes: () => props.strokes,
  });
  const isStarted = () => transcript.rows().some(({ read }) => read);
  const readLabel = () => {
    if (transcript.isReading()) return READING;
    return isStarted() ? "Pasar las líneas nuevas" : "Pasar a limpio";
  };
  const checkOf = (number: number | undefined) =>
    transcript.checked()?.find((line) => line.number === number)?.check;

  return (
    <div class={styles.copy}>
      <Show when={isStarted()}>
        <ol class={styles.lines}>
          <For each={transcript.rows()} keyed={({ row }) => row.key}>
            {(line) => (
              <TypedLine
                line={line()}
                check={checkOf(line().number)}
                onCorrect={(tex) => transcript.correct(line().row, tex)}
              />
            )}
          </For>
        </ol>
      </Show>

      <Show when={transcript.unread().length}>
        <Show when={accountEmail()} fallback={<SignInFirst />}>
          <div class={styles.step}>
            <p class={styles.note}>
              Dos modelos de IA leen tu letra en Cloudflare. El sitio no guarda la imagen.
            </p>
            <Actions>
              <Button variant="primary" pendingLabel={READING} onClick={transcript.read}>
                {readLabel()}
              </Button>
            </Actions>
            <Failure message={failureText(transcript.failure())} />
          </div>
        </Show>
      </Show>

      <Show when={transcript.lines().length}>
        <div class={styles.step}>
          <p class={styles.summary} role="status">
            <Show when={transcript.checked()} fallback={doubtWords(transcript.doubtful().length)}>
              {(lines) => checkSummary(lines())}
            </Show>
          </p>
          <Actions>
            <Show when={transcript.lines().length > 1 && !transcript.doubtful().length}>
              <Button
                variant={transcript.unread().length ? "secondary" : "primary"}
                onClick={transcript.check}
              >
                Revisar pasos
              </Button>
            </Show>
            <TypstCopy rows={transcript.lines().map(({ read }) => read!.tex)} />
          </Actions>
        </div>
      </Show>
    </div>
  );
}

const failureText = (failure: ReadFailure | undefined) => failure && FAILURES[failure];

function SignInFirst() {
  return (
    <div class={styles.step}>
      <p>Entra a tu cuenta para convertir tu letra en fórmulas.</p>
      <Actions>
        <LinkButton variant="primary" href={paths.cuenta()}>
          Entrar
        </LinkButton>
      </Actions>
    </div>
  );
}
