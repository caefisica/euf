import { BODIES, PAPERS } from "virtual:papers";

import type { Topic } from "./areas.ts";
import type { QuestionBody, QuestionSummary } from "./types.ts";

export { PAPERS };

export const QUESTIONS: QuestionSummary[] = PAPERS.flatMap((paper) => paper.questions);

export const paperById = (id: string) => PAPERS.find((paper) => paper.id === id);

export const questionById = (id: string) => QUESTIONS.find((question) => question.id === id);

export const questionsOn = (topic: Topic) =>
  QUESTIONS.filter((question) => question.topics.includes(topic.id));

/** The question as printed, or with one of its other values, from 1. */
export async function loadBody(question: QuestionSummary, values = 0): Promise<QuestionBody> {
  const bodies = await BODIES[question.paper]!();
  return bodies[question.code]![values]!;
}

/** The question printed after this one in its paper. */
export function followingQuestion(question: QuestionSummary): QuestionSummary | undefined {
  return paperById(question.paper)?.questions[question.number];
}
