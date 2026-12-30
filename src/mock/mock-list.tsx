import { For, Show } from "solid-js";

import type { Paper } from "../content/types.ts";
import { markOf, mockQuestions } from "../practice/mock.ts";
import { paths } from "../router.ts";
import { openRun, resultsOf } from "../store/mocks.ts";
import styles from "./mock-list.module.css";

/** The papers to sit as a mock exam, with how each one went. */
export function MockList(props: { papers: Paper[] }) {
  return (
    <div class={styles.mocks}>
      <p class={styles.terms}>40 preguntas en 4 horas, como en el examen.</p>
      <ul class={styles.list}>
        <For each={props.papers}>
          {(paper) => (
            <li>
              <a class={styles.mock} href={paths.simulacros(paper.id)}>
                <span class={styles.name}>{paper.id}</span>
                <Show when={statusOf(paper)}>
                  {(status) => <span class={styles.status}>{status()}</span>}
                </Show>
              </a>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

function statusOf(paper: Paper): string | undefined {
  if (openRun(paper.id)) return "En curso";
  const last = resultsOf(paper.id)[0];
  return last && `${markOf(mockQuestions(paper), last)} de 40`;
}
