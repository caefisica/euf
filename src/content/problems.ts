import { PROBLEM_BODIES, WRITTEN_PAPERS } from "virtual:problems";

import { paperById, questionById } from "./papers.ts";
import type { Paper, ProblemBody, ProblemSummary, QuestionSummary, WrittenPaper } from "./types.ts";

export { WRITTEN_PAPERS };

export const PROBLEMS: ProblemSummary[] = WRITTEN_PAPERS.flatMap((paper) => paper.questions);

/** Whether a question is a written problem, which its reader marks alone. */
export const isProblem = (question: QuestionSummary): question is ProblemSummary =>
  "parts" in question;

/** A paper of either kind. */
export const anyPaperById = (id: string): Paper | WrittenPaper | undefined =>
  paperById(id) ?? WRITTEN_PAPERS.find((paper) => paper.id === id);

/** A question of either kind. */
export const anyQuestionById = (id: string): QuestionSummary | undefined =>
  questionById(id) ?? PROBLEMS.find((problem) => problem.id === id);

/** The question printed after this one in its paper. */
export const followingQuestion = ({ paper, number }: QuestionSummary) =>
  anyPaperById(paper)?.questions[number];

export async function loadProblem(problem: ProblemSummary): Promise<ProblemBody> {
  const bodies = await PROBLEM_BODIES[problem.paper]!();
  return bodies[problem.code]!;
}
