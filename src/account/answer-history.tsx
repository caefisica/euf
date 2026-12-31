import { Button } from "@risinghq/ui/solid/button";
import { createMemo, createSignal, For, Show } from "solid-js";

import { anyQuestionById } from "../content/problems.ts";
import { QuestionList } from "../papers/question-list.tsx";
import { daysUntil } from "../practice/days.ts";
import { answersByDay, firstAnswers, type AnswerDay } from "../practice/history.ts";
import { latest } from "../store/attempts.ts";
import styles from "./answer-history.module.css";

const AT_FIRST = 12;
const MORE = 40;

/** Every question the reader answered, under the day of its last answer. */
export function AnswerHistory() {
  // An answer can come from a newer version of the site, with a question this one lacks.
  const known = createMemo(() =>
    [...latest().values()].filter(({ question }) => anyQuestionById(question)),
  );
  const days = createMemo(() => answersByDay(known()));
  const [count, setCount] = createSignal(AT_FIRST);
  const shown = createMemo(() => firstAnswers(days(), count()));

  /** How the whole day went, with the answers that are not shown yet. */
  const scoreOf = (day: number) => {
    const { answers } = days().find((each) => each.day === day)!;
    return `${answers.filter(({ right }) => right).length} de ${answers.length} bien`;
  };

  return (
    <div class={styles.history}>
      <For each={shown()} keyed={(day: AnswerDay) => day.day}>
        {(group) => (
          <section class={styles.day}>
            <h3 class={styles.title}>
              {dayName(group().day)} <span class={styles.score}>{scoreOf(group().day)}</span>
            </h3>
            <QuestionList
              questions={group().answers.map(({ question }) => anyQuestionById(question)!)}
              mixed
            />
          </section>
        )}
      </For>
      <Show when={known().length > count()}>
        <Button class={styles.more} onClick={() => setCount(count() + MORE)}>
          Ver más
        </Button>
      </Show>
    </div>
  );
}

const DAYS_BY_NAME = 2 * 24 * 60 * 60 * 1000;

/** "Hoy", "Ayer", "12 de diciembre", or with the year if it is another one. */
function dayName(day: number): string {
  const now = new Date();
  if (now.setHours(0, 0, 0, 0) - day < DAYS_BY_NAME) {
    const name = daysUntil(day, Date.now());
    return name[0]!.toUpperCase() + name.slice(1);
  }

  const date = new Date(day);
  const isThisYear = date.getFullYear() === now.getFullYear();
  return date.toLocaleDateString("es", {
    day: "numeric",
    month: "long",
    year: isThisYear ? undefined : "numeric",
  });
}
