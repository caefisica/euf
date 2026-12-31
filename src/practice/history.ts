import type { Attempt } from "./progress.ts";

/** What was answered on one day, from new to old. */
export type AnswerDay = { day: number; answers: Attempt[] };

/**
 * Groups the latest answer to each question by the day it was given, from new
 * to old. `day` is the midnight it began, where the reader is.
 */
export function answersByDay(latest: Iterable<Attempt>): AnswerDay[] {
  const days = new Map<number, Attempt[]>();
  for (const attempt of [...latest].toSorted((a, b) => b.at - a.at)) {
    const day = new Date(attempt.at).setHours(0, 0, 0, 0);
    days.set(day, [...(days.get(day) ?? []), attempt]);
  }
  return [...days].map(([day, answers]) => ({ day, answers }));
}

/** The newest `count` answers, still under their days. */
export function firstAnswers(days: AnswerDay[], count: number): AnswerDay[] {
  let room = count;
  const shown: AnswerDay[] = [];
  for (const { day, answers } of days) {
    if (room <= 0) break;
    shown.push({ day, answers: answers.slice(0, room) });
    room -= answers.length;
  }
  return shown;
}
