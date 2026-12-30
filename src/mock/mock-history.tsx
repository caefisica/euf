import { For } from "solid-js";

import type { QuestionSummary } from "../content/types.ts";
import { mockHref } from "../navigation/addresses.ts";
import { formatMinutes, markOf, type FinishedRun } from "../practice/mock.ts";
import styles from "./mock-history.module.css";

type MockHistoryProps = {
  questions: QuestionSummary[];
  /** From new to old. */
  results: FinishedRun[];
  /** The start of the run on screen. */
  current: number;
};

/** Every time that a mock was handed in, with its mark and how long it took. */
export function MockHistory(props: MockHistoryProps) {
  return (
    <ul class={styles.list}>
      <For each={props.results}>
        {(run) => (
          <li>
            <a
              class={styles.result}
              href={mockHref(run.paper, { run })}
              aria-current={run.startedAt === props.current ? "page" : undefined}
            >
              <span>{formatDate(run.finishedAt)}</span>
              <span class={styles.time}>{formatMinutes(run.finishedAt - run.startedAt)}</span>
              <span class={styles.score}>
                {markOf(props.questions, run)} de {props.questions.length}
              </span>
            </a>
          </li>
        )}
      </For>
    </ul>
  );
}

const formatDate = (at: number) =>
  new Date(at).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
