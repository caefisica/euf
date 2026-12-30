import { For } from "solid-js";

import { AREA_IDS } from "../content/areas.ts";
import type { Paper } from "../content/types.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import styles from "./paper-list.module.css";
import { Spectrum } from "../spectrum/spectrum.tsx";

/** The papers as cards, each with the lines of its questions. */
export function PaperList(props: { papers: Paper[] }) {
  return (
    <ul class={styles.list}>
      <For each={props.papers}>
        {(paper) => (
          <li>
            <a class={styles.paper} href={paths.pruebas(paper.id)}>
              <span class={styles.stage}>
                <Spectrum areas={AREA_IDS} questions={paper.questions} most={8} />
              </span>
              <span class={styles.name}>{paper.id}</span>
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
