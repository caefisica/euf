import type { Topic } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";

export type Attempt = {
  question: string;
  right: boolean;
  /** Milliseconds since the epoch. */
  at: number;
  /** Hints read before the answer. The first attempts saved lack this and `seconds`. */
  hints?: number;
  /** Time with the question on screen. */
  seconds?: number;
  /** The option chosen, or null for a blank. The first answers saved lack it. */
  option?: number | null;
  /** Which of its other values the question had. Without it, the printed ones. */
  values?: number;
  /** A written problem: how each part went. `right` is for all of them. */
  parts?: boolean[];
};

export type Outcome = "unseen" | "right" | "wrong";

export type Tally = Record<Outcome, number>;

/** The latest attempt at each question. `attempts` runs from old to new. */
export const latestAttempts = (attempts: readonly Attempt[]): Map<string, Attempt> =>
  new Map(attempts.map((attempt) => [attempt.question, attempt]));

/** How a question went, or one part of a written problem. */
export function outcomeOf(latest: Map<string, Attempt>, question: string, part?: number): Outcome {
  const attempt = latest.get(question);
  if (!attempt) return "unseen";
  const right = part === undefined ? attempt.right : (attempt.parts?.[part] ?? attempt.right);
  return right ? "right" : "wrong";
}

export const missesIn = (questions: QuestionSummary[], latest: Map<string, Attempt>) =>
  questions.filter((question) => outcomeOf(latest, question.id) === "wrong");

export type TopicScore = { topic: Topic; right: number; answered: number };

/** With fewer answers, one slip would make a topic look weak. */
const ENOUGH_ANSWERS = 3;
const WEAK_SHARE = 0.6;
const WEAK_TOPICS = 3;

const shareOf = ({ right, answered }: TopicScore) => right / answered;

/**
 * The few topics that go worst, the worst one first. A question whose official
 * answer is wrong says nothing about the reader, so it does not count.
 */
export function weakestTopics(
  topics: Topic[],
  questions: QuestionSummary[],
  latest: Map<string, Attempt>,
): TopicScore[] {
  const fair = questions.filter(({ annulled, flawed }) => !annulled && !flawed);
  const scores = topics.map((topic) => {
    const counts = tally(
      fair.filter((question) => question.topics.includes(topic.id)),
      latest,
    );
    return { topic, right: counts.right, answered: counts.right + counts.wrong };
  });

  return scores
    .filter((score) => score.answered >= ENOUGH_ANSWERS && shareOf(score) < WEAK_SHARE)
    .toSorted((a, b) => shareOf(a) - shareOf(b) || b.answered - a.answered)
    .slice(0, WEAK_TOPICS);
}

export function tally(questions: QuestionSummary[], latest: Map<string, Attempt>): Tally {
  const counts: Tally = { unseen: 0, right: 0, wrong: 0 };
  for (const question of questions) counts[outcomeOf(latest, question.id)] += 1;
  return counts;
}
