// Decides which question comes next. Questions come in pairs, two versions of
// one idea. A pair comes back after a wait that depends on how its last try
// went, and new pairs favour the topics that go worst.

import type { QuestionSummary } from "../content/types.ts";
import type { Attempt } from "./progress.ts";

const HOUR = 60 * 60 * 1000;

/** A few hours short of whole days, so that an earlier start the next time still counts. */
const WAIT = {
  missed: 20 * HOUR,
  helped: 3 * 24 * HOUR - 4 * HOUR,
  alone: 21 * 24 * HOUR - 4 * HOUR,
};

export type Practice = {
  questions: QuestionSummary[];
  /** From old to new. */
  attempts: readonly Attempt[];
  now: number;
  /** The question on screen, which is never the next one. */
  current?: string;
  /** Papers whose questions only come back, once they were answered elsewhere. */
  reserved: ReadonlySet<string>;
};

type Pair = {
  versions: QuestionSummary[];
  /** At either version, from old to new. */
  tries: Attempt[];
};

export function pickNext(practice: Practice): QuestionSummary | undefined {
  const { attempts, now, reserved } = practice;
  const pairs = pairUp(practice);

  const possible = pairs.filter((pair) => servable(pair, practice).length);
  const seen = possible.filter(({ tries }) => tries.length);
  const fresh = possible.filter(
    ({ tries, versions }) => !tries.length && !reserved.has(versions[0]!.paper),
  );

  const review = mostOverdue(seen, now);
  const unseen = pickUnseen(fresh, pairs);
  // Reviews and new pairs take turns, so that misses never crowd out the rest.
  const due = lastWasReview(pairs, attempts) ? (unseen ?? review) : (review ?? unseen);
  const next = due ?? longestUnpractised(seen);

  return next && versionToServe(next, practice);
}

/** The review that has waited longest for its turn, or undefined when none is due. */
export function pickDue(practice: Practice): QuestionSummary | undefined {
  const review = mostOverdue(seenPairs(practice), practice.now);
  return review && versionToServe(review, practice);
}

/** How many pairs have waited long enough to come back. */
export const countDue = (practice: Practice): number =>
  seenPairs(practice).filter((pair) => isDue(pair, practice.now)).length;

/** When the first review falls due, in the past if one already did. Undefined before any answer. */
export function firstDueAt(practice: Practice): number | undefined {
  const times = seenPairs(practice).map(dueAt);
  return times.length ? Math.min(...times) : undefined;
}

const seenPairs = (practice: Practice): Pair[] =>
  pairUp(practice).filter((pair) => pair.tries.length && servable(pair, practice).length);

function pairUp({ questions, attempts }: Practice): Pair[] {
  const pairOf = new Map<string, Pair>();

  for (const question of questions) {
    const pair = pairOf.get(question.sibling ?? "") ?? { versions: [], tries: [] };
    pair.versions.push(question);
    pairOf.set(question.id, pair);
  }
  for (const attempt of attempts) pairOf.get(attempt.question)?.tries.push(attempt);

  return [...new Set(pairOf.values())];
}

const servable = ({ versions }: Pair, { current }: Practice) =>
  versions.filter(({ id, flawed }) => id !== current && !flawed);

/** The version that the reader did not see last, when there is a choice. */
function versionToServe(pair: Pair, practice: Practice): QuestionSummary {
  const versions = servable(pair, practice);
  return versions.find(({ id }) => id !== pair.tries.at(-1)?.question) ?? versions[0]!;
}

function lastWasReview(pairs: Pair[], attempts: readonly Attempt[]): boolean {
  const last = attempts.at(-1);
  return pairs.some(({ tries }) => tries.length > 1 && tries.at(-1) === last);
}

type Result = keyof typeof WAIT;

/**
 * How a seen pair stands. Trying again on the same day shows what the solution
 * just said, so the worst try of the day is the one that counts.
 */
function resultOf({ tries }: Pair): Result {
  const last = tries.at(-1)!;
  const sameDay = tries.filter(({ at }) => last.at - at < WAIT.missed);
  if (sameDay.some(({ right }) => !right)) return "missed";
  return sameDay.some(({ hints }) => hints) ? "helped" : "alone";
}

/** How many times over a seen pair has waited what its last try asks for. */
const waitsPassed = (pair: Pair, now: number): number =>
  (now - pair.tries.at(-1)!.at) / WAIT[resultOf(pair)];

const dueAt = (pair: Pair): number => pair.tries.at(-1)!.at + WAIT[resultOf(pair)];

const isDue = (pair: Pair, now: number) => dueAt(pair) <= now;

/** The pair that has let its wait pass the most times, or undefined when none is due. */
const mostOverdue = (seen: Pair[], now: number): Pair | undefined =>
  seen
    .filter((pair) => isDue(pair, now))
    .toSorted((a, b) => waitsPassed(b, now) - waitsPassed(a, now))[0];

const longestUnpractised = (seen: Pair[]): Pair | undefined =>
  seen.toSorted((a, b) => a.tries.at(-1)!.at - b.tries.at(-1)!.at)[0];

const areaOf = ({ versions }: Pair) => versions[0]!.area;
const mainTopicOf = ({ versions }: Pair) => versions[0]!.topics[0] ?? "";

/** From the area that is furthest behind, a pair of its topic that is furthest behind. */
function pickUnseen(fresh: Pair[], pairs: Pair[]): Pair | undefined {
  const inArea = furthestBehind(fresh, pairs, areaOf);
  return furthestBehind(inArea, pairs, mainTopicOf)[0];
}

/** The fresh pairs of the group with the fewest seen for how many it deserves. */
function furthestBehind(fresh: Pair[], pairs: Pair[], groupOf: (pair: Pair) => string): Pair[] {
  const progress = (group: string) => {
    const tried = pairs.filter((pair) => pair.tries.length && groupOf(pair) === group);
    return tried.length / share(tried);
  };
  const groups = [...new Set(fresh.map(groupOf))].map((id) => ({ id, progress: progress(id) }));
  const behind = groups.toSorted((a, b) => a.progress - b.progress)[0];
  return fresh.filter((pair) => groupOf(pair) === behind?.id);
}

const LOST = { missed: 1, helped: 0.5, alone: 0 };

/**
 * How many new pairs a group deserves, from 1 when all goes well to 3 when
 * nothing does. Two imagined tries, one of them missed, steady the first few.
 */
function share(tried: Pair[]): number {
  const lost = tried.reduce((sum, pair) => sum + LOST[resultOf(pair)], 0);
  return 1 + (2 * (lost + 1)) / (tried.length + 2);
}
