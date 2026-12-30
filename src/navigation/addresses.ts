// What the address of a question or of a mock exam says, written and read here.

import { topicById, type Topic } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";
import type { MockRun } from "../practice/mock.ts";
import { paths } from "../router.ts";

const SERIES = ["practica", "repaso", "otros-valores", "malas"] as const;

const TOPIC_PREFIX = "tema-";
type TopicSeries = `${typeof TOPIC_PREFIX}${string}`;

/**
 * A run of questions: all of them, the reviews that are due, those that have
 * other values or those of one topic, in the order the app chooses, or the ones
 * missed in one paper. Only the reviews and the misses come to an end.
 */
export type Series = (typeof SERIES)[number] | TopicSeries;

export const topicSeries = ({ id }: Topic): TopicSeries => `${TOPIC_PREFIX}${id}`;

export const topicOf = (series: Series): Topic | undefined =>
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
