import { For, Show } from "solid-js";

import { paperById } from "../content/papers.ts";
import { mockHref } from "../navigation/addresses.ts";
import { formatMinutes, markOf, mockQuestions, type FinishedRun } from "../practice/mock.ts";
import styles from "./mock-history.module.css";

type MockHistoryProps = {
  /** From new to old. */
  results: FinishedRun[];
  /** The start of the run on screen. Without one, each row says its paper. */
  current?: number;
};

/** Every time that a mock was handed in, with its mark and how long it took. */
export function MockHistory(props: MockHistoryProps) {
  return (
    <ul class={styles.list}>
      <For each={props.results}>
        {(run) => {
          const questions = mockQuestions(paperById(run.paper)!);
          return (
            <li>
              <a
                class={styles.result}
                href={mockHref(run.paper, { run })}
                aria-current={run.startedAt === props.current ? "page" : undefined}
              >
                <span>
                  <Show when={props.current === undefined} fallback={formatDate(run.finishedAt)}>
                    {run.paper} <span class={styles.date}>{formatDate(run.finishedAt)}</span>
                  </Show>
                </span>
                <span class={styles.time}>{formatMinutes(run.finishedAt - run.startedAt)}</span>
                <span class={styles.score}>
                  {markOf(questions, run)} de {questions.length}
                </span>
              </a>
            </li>
          );
        }}
      </For>
    </ul>
  );
}

const formatDate = (at: number) =>
  new Date(at).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
