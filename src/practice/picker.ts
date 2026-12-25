// Decides which question comes next. Questions come in pairs, two versions of
// one idea: a miss brings back the other version on a later day.

import { AREAS } from "../content/areas.ts";
import type { AreaId, QuestionSummary } from "../content/types.ts";
import { latestAttempts, type Attempt } from "./progress.ts";

const RETEST_AFTER = 20 * 60 * 60 * 1000;

export type Practice = {
  questions: QuestionSummary[];
  /** From old to new. */
  attempts: readonly Attempt[];
  now: number;
  /** The question on screen, which is never the next one. */
  current?: string;
  /** Leaves out what needs pen and paper, for a phone on the bus. */
  withoutPaper: boolean;
};

type Pair = {
  area: AreaId;
  versions: QuestionSummary[];
  last: Attempt | undefined;
};

export function pickNext(practice: Practice): QuestionSummary | undefined {
  const pairs = pairUp(practice);
  const others = pairs.filter((pair) => pair.versions.some((v) => v.id !== practice.current));
  const next =
    dueRetest(others, practice.now) ??
    unseenInWeakestArea(others, practice) ??
    longestUnpractised(others);
  return next && versionToServe(next, practice.current);
}

function pairUp(practice: Practice): Pair[] {
  const latest = latestAttempts(practice.attempts);
  const pairs = new Map<string, Pair>();

  for (const question of practice.questions) {
    if (practice.withoutPaper && question.needsPaper) continue;
    const key = [question.id, question.sibling ?? question.id].toSorted()[0]!;
    const pair = pairs.get(key) ?? { area: question.area, versions: [], last: undefined };
    const attempt = latest.get(question.id);
    pair.versions.push(question);
    if (attempt && attempt.at > (pair.last?.at ?? 0)) pair.last = attempt;
    pairs.set(key, pair);
  }

  return [...pairs.values()];
}

const byAge = (a: Pair, b: Pair) => (a.last?.at ?? 0) - (b.last?.at ?? 0);

const dueRetest = (pairs: Pair[], now: number) =>
  pairs.toSorted(byAge).find(({ last }) => last && !last.right && now - last.at >= RETEST_AFTER);

function unseenInWeakestArea(pairs: Pair[], practice: Practice): Pair | undefined {
  const unseen = pairs.filter((pair) => !pair.last);
  const scores = areaScores(practice);
  return unseen.toSorted((a, b) => scores[a.area] - scores[b.area])[0];
}

const longestUnpractised = (pairs: Pair[]) => pairs.toSorted(byAge)[0];

/** The share of right answers, near one half until an area has some. */
function areaScores({ questions, attempts }: Practice): Record<AreaId, number> {
  const areaOf = new Map(questions.map((question) => [question.id, question.area]));
  const score = (area: AreaId) => {
    const answered = attempts.filter((attempt) => areaOf.get(attempt.question) === area);
    const right = answered.filter((attempt) => attempt.right).length;
    return (right + 1) / (answered.length + 2);
  };
  return Object.fromEntries(AREAS.map(({ id }) => [id, score(id)])) as Record<AreaId, number>;
}

/** The version the reader did not see last. */
function versionToServe({ versions, last }: Pair, current: string | undefined): QuestionSummary {
  const fresh = versions.find(({ id }) => id !== current && id !== last?.question);
  return fresh ?? versions.find(({ id }) => id !== current)!;
}
