import { AREAS, type Area } from "../content/areas.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import type { Attempt } from "./progress.ts";

/** One sitting of a paper. The options and the seconds are kept by question id. */
export type MockRun = {
  startedAt: number;
  answers: Record<string, number>;
  seconds: Record<string, number>;
  finishedAt?: number;
};

export const MOCK_DURATION = 4 * 60 * 60 * 1000;

const OFFICIAL = 0;

/** The exam hands out one of its two versions. This is the first one. */
export const mockQuestions = (paper: Paper): QuestionSummary[] =>
  paper.questions.filter(({ code }) => code.endsWith("a"));

/** When the time runs out, whether or not the page is open. */
export const deadline = (run: MockRun) => run.startedAt + MOCK_DURATION;

export const isExpired = (run: MockRun, now: number) => !run.finishedAt && now >= deadline(run);

/** An annulled question gives its mark to everyone. */
export const earnsMark = (question: QuestionSummary, run: MockRun) =>
  question.annulled === true || run.answers[question.id] === OFFICIAL;

export const markOf = (questions: QuestionSummary[], run: MockRun) =>
  questions.filter((question) => earnsMark(question, run)).length;

export const isAnswered = (question: QuestionSummary, run: MockRun) =>
  run.answers[question.id] !== undefined;

export type AreaPart = { area: Area; questions: QuestionSummary[] };

export const byArea = (questions: QuestionSummary[]): AreaPart[] =>
  AREAS.map((area) => ({
    area,
    questions: questions.filter((question) => question.area === area.id),
  }));

export const secondsOn = (questions: QuestionSummary[], run: MockRun) =>
  questions.reduce((sum, { id }) => sum + (run.seconds[id] ?? 0), 0);

/**
 * What the run says about each question, for practice to repeat the misses. An
 * annulled question counts here as it was answered, and a blank one as a miss.
 */
export const attemptsOf = (questions: QuestionSummary[], run: MockRun, at: number): Attempt[] =>
  questions.map(({ id }) => ({
    question: id,
    right: run.answers[id] === OFFICIAL,
    at,
    hints: 0,
    seconds: run.seconds[id] ?? 0,
  }));

/** `3 h 05 min`, or `5 min` under an hour. */
export function formatMinutes(milliseconds: number): string {
  const minutes = Math.floor(milliseconds / 60_000);
  const hours = Math.floor(minutes / 60);
  if (!hours) return `${minutes} min`;
  return `${hours} h ${String(minutes % 60).padStart(2, "0")} min`;
}
