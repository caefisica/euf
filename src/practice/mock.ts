import { areaById, type Area } from "../content/areas.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import { judge, OFFICIAL, type Judgement } from "./answers.ts";
import type { Attempt } from "./progress.ts";

/** One sitting of a paper. The options and the seconds are kept by question id. */
export type MockRun = {
  startedAt: number;
  answers: Record<string, number>;
  seconds: Record<string, number>;
  /** The questions to come back to, answered or not. */
  marked?: string[];
  finishedAt?: number;
};

/** A run that was handed in. */
export type FinishedRun = MockRun & { paper: string; finishedAt: number };

export const isFinished = (run: MockRun): run is FinishedRun => run.finishedAt !== undefined;

export const MOCK_DURATION = 4 * 60 * 60 * 1000;

/** The exam hands out one of its two versions. This is the first one. */
export const mockQuestions = (paper: Paper): QuestionSummary[] =>
  paper.questions.filter(({ code }) => code.endsWith("a"));

/** When the time runs out, whether or not the page is open. */
export const deadline = (run: MockRun) => run.startedAt + MOCK_DURATION;

export const isExpired = (run: MockRun, now: number) => !run.finishedAt && now >= deadline(run);

/** An annulled question gives its mark to everyone. */
export const earnsMark = (question: QuestionSummary, run: MockRun) =>
  question.annulled === true || run.answers[question.id] === OFFICIAL;

export const judgeMock = (question: QuestionSummary, run: MockRun): Judgement =>
  question.annulled ? "annulled" : judge(question, run.answers[question.id]);

export const markOf = (questions: QuestionSummary[], run: MockRun) =>
  questions.filter((question) => earnsMark(question, run)).length;

export const isAnswered = (question: QuestionSummary, run: MockRun) =>
  run.answers[question.id] !== undefined;

export const isMarked = ({ id }: QuestionSummary, run: MockRun) =>
  run.marked?.includes(id) ?? false;

/** Whether the question was on screen in this run. Leaving it saves its seconds, even 0. */
export const isSeen = (question: QuestionSummary, run: MockRun) =>
  isAnswered(question, run) || run.seconds[question.id] !== undefined;

/** Whether the question waits for a second round: it was skipped, or marked to come back to. */
export const isPending = (question: QuestionSummary, run: MockRun) =>
  isMarked(question, run) || (isSeen(question, run) && !isAnswered(question, run));

/** The mark as the exam gives it, from 0 to 10. */
export const gradeOf = (questions: QuestionSummary[], run: MockRun) =>
  ((10 * markOf(questions, run)) / questions.length).toLocaleString("es");

export type AreaPart = { area: Area; questions: QuestionSummary[] };

/** The areas in the order the exam reaches them. */
export const byArea = (questions: QuestionSummary[]): AreaPart[] =>
  [...new Set(questions.map((question) => question.area))].map((id) => ({
    area: areaById(id)!,
    questions: questions.filter((question) => question.area === id),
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
    option: run.answers[id] ?? null,
  }));

/** `3 h 05 min`, or `5 min` under an hour, which a line never breaks. */
export function formatMinutes(milliseconds: number): string {
  const minutes = Math.floor(milliseconds / 60_000);
  const hours = Math.floor(minutes / 60);
  if (!hours) return `${minutes}\u00a0min`;
  return `${hours}\u00a0h\u00a0${String(minutes % 60).padStart(2, "0")}\u00a0min`;
}
