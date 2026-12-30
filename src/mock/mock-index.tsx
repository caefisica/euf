import { Icon, type IconNode } from "@risinghq/ui/solid/icon";
import { For, Show } from "solid-js";
import check from "tabler:check";
import x from "tabler:x";

import type { QuestionSummary } from "../content/types.ts";
import { mockHref } from "../navigation/addresses.ts";
import {
  byArea,
  earnsMark,
  formatMinutes,
  isAnswered,
  isMarked,
  isSeen,
  markOf,
  secondsOn,
  type AreaPart,
  type MockRun,
} from "../practice/mock.ts";
import styles from "./mock-index.module.css";

type MockIndexProps = { questions: QuestionSummary[]; run: MockRun };

/** Every question of a mock by its number, under its area. */
export function MockIndex(props: MockIndexProps & { class?: string }) {
  return (
    <div class={[styles.index, props.class]}>
      <For each={byArea(props.questions)}>
        {(part) => <AreaIndex part={part} questions={props.questions} run={props.run} />}
      </For>
    </div>
  );
}

function AreaIndex(props: MockIndexProps & { part: AreaPart }) {
  const summary = () => {
    const { questions } = props.part;
    const time = formatMinutes(secondsOn(questions, props.run) * 1000);
    const count = props.run.finishedAt
      ? markOf(questions, props.run)
      : questions.filter((question) => isAnswered(question, props.run)).length;
    return `${count} de ${questions.length} · ${time}`;
  };
  return (
    <section class={styles.area} data-area={props.part.area.id}>
      <h2>{props.part.area.name}</h2>
      <p class={styles.summary}>{summary()}</p>
      <ul class={styles.cells}>
        <For each={props.part.questions}>
          {(question) => (
            <li>
              <Cell
                question={question}
                number={props.questions.indexOf(question) + 1}
                run={props.run}
              />
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}

type CellState = "unseen" | "skipped" | "answered" | "right" | "wrong";

const CELL_LABEL: Record<CellState, string> = {
  unseen: "sin ver",
  skipped: "en blanco",
  answered: "respondida",
  right: "correcta",
  wrong: "incorrecta",
};

/** The colours alone would not tell the two apart for everyone. */
const CELL_ICON: Partial<Record<CellState, IconNode>> = { right: check, wrong: x };

function cellState(question: QuestionSummary, run: MockRun): CellState {
  if (run.finishedAt && earnsMark(question, run)) return "right";
  if (!isAnswered(question, run)) return isSeen(question, run) ? "skipped" : "unseen";
  return run.finishedAt ? "wrong" : "answered";
}

function Cell(props: { question: QuestionSummary; number: number; run: MockRun }) {
  const state = () => cellState(props.question, props.run);
  const marked = () => isMarked(props.question, props.run);
  const label = () =>
    [`Pregunta ${props.number}`, CELL_LABEL[state()], marked() && "marcada"]
      .filter(Boolean)
      .join(", ");
  return (
    <a
      class={styles.cell}
      data-state={state()}
      data-marked={marked() ? "" : undefined}
      href={mockHref(props.question.paper, { run: props.run, number: props.number })}
      aria-label={label()}
    >
      {props.number}
      <Show when={CELL_ICON[state()]}>{(icon) => <Icon icon={icon()} />}</Show>
    </a>
  );
}
