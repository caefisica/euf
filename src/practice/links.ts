import { topicById, type Topic } from "../content/areas.ts";
import { followingQuestion, paperById, QUESTIONS, questionsOn } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { attempts, latest } from "../store/attempts.ts";
import type { MockRun } from "./mock.ts";
import { MOCK_PAPERS } from "./mocks.ts";
import { countDue, firstDueAt, pickDue, pickNext, type Practice } from "./picker.ts";
import { missesIn } from "./progress.ts";

const SERIES = ["practica", "repaso", "sin-papel", "otros-valores", "malas"] as const;

const TOPIC_PREFIX = "tema-";
type TopicSeries = `${typeof TOPIC_PREFIX}${string}`;

/**
 * A run of questions: all of them, the reviews that are due, those that need no
 * paper, those that have other values or those of one topic, in the order the
 * app chooses, or the ones missed in one paper. Only the reviews and the misses
 * come to an end.
 */
export type Series = (typeof SERIES)[number] | TopicSeries;

type PickedSeries = Exclude<Series, "malas">;

export const topicSeries = ({ id }: Topic): TopicSeries => `${TOPIC_PREFIX}${id}`;

const topicOf = (series: Series): Topic | undefined =>
  series.startsWith(TOPIC_PREFIX) ? topicById(series.slice(TOPIC_PREFIX.length)) : undefined;

/** The series that an address names in `?serie=`. */
export function seriesNamed(name: unknown): Series | undefined {
  const series = SERIES.find((known) => known === name);
  if (series || typeof name !== "string") return series;
  const topic = topicOf(name as Series);
  return topic && topicSeries(topic);
}

/** A question as printed, or with one of its other values, from 1. */
export function questionHref(question: QuestionSummary, series?: Series, values = 0): string {
  const search = new URLSearchParams();
  if (series) search.set("serie", series);
  if (values) search.set("valores", String(values));

  const address = String(paths.pruebas(question.paper, question.code));
  return search.size ? `${address}?${search}` : address;
}

/** The values that an address names in `?valores=`, or 0 for the printed ones. */
export function valuesNamed(name: unknown, { otherValues }: QuestionSummary): number {
  const values = Number(name);
  return Number.isInteger(values) && values > 0 && values <= otherValues ? values : 0;
}

/** The other values that come after these, round and round. */
export const followingValues = (values: number, { otherValues }: QuestionSummary): number =>
  (values % otherValues) + 1;

/**
 * The values to ask a question with next, so that nobody answers from memory:
 * the printed ones the first time, and then each of the others in turn.
 */
function valuesToServe({ id, otherValues }: QuestionSummary, series: PickedSeries): number {
  const tries = attempts().filter(({ question }) => question === id).length;
  return series === "otros-valores" ? (tries % otherValues) + 1 : tries % (otherValues + 1);
}

/** The way through a mock exam: every question in order, or only those left for later. */
export type Round = "all" | "pending";

/** The round that an address names in `?ronda=`. */
export const roundNamed = (name: unknown): Round => (name === "pendientes" ? "pending" : "all");

type MockPlace = {
  /** The run to open. Only one that was handed in needs to be named. */
  run?: MockRun;
  /** A question by its place in the mock, from 1. Without one, its index opens. */
  number?: number;
  round?: Round;
};

export function mockHref(paper: string, { run, number, round }: MockPlace = {}): string {
  const search = new URLSearchParams();
  if (run?.finishedAt) search.set("intento", String(run.startedAt));
  if (number) search.set("pregunta", String(number));
  if (number && round === "pending") search.set("ronda", "pendientes");

  const address = String(paths.simulacros(paper));
  return search.size ? `${address}?${search}` : address;
}

/** The reader's practice as it stands now. */
const practiceNow = (): Practice => ({
  questions: QUESTIONS,
  attempts: attempts(),
  now: Date.now(),
  withoutPaper: false,
  reserved: MOCK_PAPERS,
});

/** The questions that a series chooses from. */
function questionsOf(series: PickedSeries): QuestionSummary[] {
  if (series === "otros-valores") return QUESTIONS.filter(({ otherValues }) => otherValues);
  const topic = topicOf(series);
  return topic ? questionsOn(topic) : QUESTIONS;
}

export const dueReviews = () => countDue(practiceNow());

export const firstReviewAt = () => firstDueAt(practiceNow());

/** Where a series goes on from here. */
export function practiceHref(series: PickedSeries, current?: string): string | undefined {
  const pick = series === "repaso" ? pickDue : pickNext;
  const next = pick({
    ...practiceNow(),
    questions: questionsOf(series),
    current,
    withoutPaper: series === "sin-papel",
  });
  return next && questionHref(next, series, valuesToServe(next, series));
}

/** The next question of the series, or of the paper when there is no series. */
export function nextHref(question: QuestionSummary, series: Series | undefined): string {
  if (series === "malas") return nextMissHref(question);
  if (series) {
    const end = series === "repaso" ? paths.repaso() : paths();
    return practiceHref(series, question.id) ?? String(end);
  }
  const next = followingQuestion(question);
  return next ? questionHref(next) : String(paths.pruebas(question.paper));
}

/** The next question missed in the same paper, or the paper after the last one. */
function nextMissHref({ paper, number }: QuestionSummary): string {
  const next = missesIn(paperById(paper)!.questions.slice(number), latest())[0];
  return next ? questionHref(next, "malas") : String(paths.pruebas(paper));
}
