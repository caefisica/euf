import { paperById } from "../content/papers.ts";
import { attemptsOf, mockQuestions, type MockRun } from "../practice/mock.ts";
import { recordAttempts } from "./attempts.ts";
import { savedSignal } from "./saved.ts";

/** The last run of each paper. It stays on this device; its answers sync as attempts. */
const [mockRuns, updateRuns, readRuns] = savedSignal<Record<string, MockRun>>("euf:mocks", {});

export { mockRuns };

export function startMock(paper: string): void {
  const run: MockRun = { startedAt: Date.now(), answers: {}, seconds: {} };
  updateRuns((runs) => ({ ...runs, [paper]: run }));
}

export const answerMock = (paper: string, question: string, option: number) =>
  updateOpen(paper, (run) => ({ ...run, answers: { ...run.answers, [question]: option } }));

/** Marks a question to come back to, or takes its mark off. */
export const toggleMockMark = (paper: string, question: string) =>
  updateOpen(paper, (run) => {
    const marked = run.marked ?? [];
    const others = marked.filter((id) => id !== question);
    return { ...run, marked: others.length < marked.length ? others : [...marked, question] };
  });

export const addMockSeconds = (paper: string, question: string, seconds: number) =>
  updateOpen(paper, (run) => ({
    ...run,
    seconds: { ...run.seconds, [question]: (run.seconds[question] ?? 0) + seconds },
  }));

/** Hands the run in once, even when two tabs do it. */
export function finishMock(paper: string, finishedAt: number): void {
  const run = readRuns()[paper];
  if (!run || run.finishedAt) return;
  updateOpen(paper, (open) => ({ ...open, finishedAt }));
  recordAttempts(attemptsOf(mockQuestions(paperById(paper)!), run, finishedAt));
}

export const discardMock = (paper: string) =>
  updateRuns((runs) => Object.fromEntries(Object.entries(runs).filter(([id]) => id !== paper)));

/** A run that was handed in does not change any more. */
function updateOpen(paper: string, change: (run: MockRun) => MockRun): void {
  updateRuns((runs) => {
    const run = runs[paper];
    return !run || run.finishedAt ? runs : { ...runs, [paper]: change(run) };
  });
}
