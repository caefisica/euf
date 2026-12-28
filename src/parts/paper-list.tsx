import { For } from "solid-js";

import type { Paper } from "../content/types.ts";
import { markOf, mockQuestions } from "../practice/mock.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import { mockRuns } from "../store/mocks.ts";
import styles from "./paper-list.module.css";
import { PaperSpectrum } from "./spectrum.tsx";

/** The papers with the lines of their questions. */
export function PaperList(props: { papers: Paper[] }) {
  return (
    <ul class={styles.list}>
      <For each={props.papers}>
        {(paper) => (
          <li>
            <a class={styles.row} href={paths.pruebas(paper.id)}>
              <span class={styles.name}>{paper.id}</span>
              <PaperSpectrum class={styles.spectrum} questions={paper.questions} />
              <span class={styles.count}>
                {tally(paper.questions, latest()).right} de {paper.questions.length}
              </span>
            </a>
          </li>
        )}
      </For>
    </ul>
  );
}

/** The papers to sit as a mock exam, with how each one went. */
export function MockList(props: { papers: Paper[] }) {
  return (
    <ul class={styles.list}>
      <For each={props.papers}>
        {(paper) => (
          <li>
            <a class={styles.row} href={paths.simulacros(paper.id)}>
              <span class={styles.name}>{paper.id}</span>
              <span class={styles.count}>{mockStatus(paper)}</span>
            </a>
          </li>
        )}
      </For>
    </ul>
  );
}

function mockStatus(paper: Paper): string {
  const run = mockRuns()[paper.id];
  if (!run) return "40 preguntas, 4 horas";
  if (!run.finishedAt) return "En curso";
  return `${markOf(mockQuestions(paper), run)} de 40`;
}
