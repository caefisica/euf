import { For } from "solid-js";

import { AREA_IDS } from "../content/areas.ts";
import type { Paper } from "../content/types.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import styles from "./paper-list.module.css";
import { SpectrumRow } from "./spectrum.tsx";

/** The papers with the lines of their questions. */
export function PaperList(props: { papers: Paper[] }) {
  return (
    <ul class={styles.list}>
      <For each={props.papers}>
        {(paper) => (
          <li>
            <a class={styles.row} href={paths.pruebas(paper.id)}>
              <span class={styles.name}>{paper.id}</span>
              <SpectrumRow class={styles.spectrum} areas={AREA_IDS} questions={paper.questions} />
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
