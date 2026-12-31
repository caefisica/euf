import { createMemo, createRoot } from "solid-js";

import { paperById } from "../content/papers.ts";
import {
  attemptsOf,
  deadline,
  mockQuestions,
  type FinishedRun,
  type MockRun,
} from "../practice/mock.ts";
import { answerRecord, type MockRecord, type ProgressRecord } from "../practice/records.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { addRecords, records } from "./log.ts";
import { savedSignal } from "./saved.ts";

/**
 * The run of each paper that is under way, on this device only. A run that was
 * handed in stays here until the log has saved it.
 */
const [runs, updateRuns, readRuns] = savedSignal<Record<string, MockRun>>("euf:mocks", {});

/** The run of a paper that can still be answered. */
export function openRun(paper: string): MockRun | undefined {
  const run = runs()[paper];
  return run?.finishedAt ? undefined : run;
}

/**
 * The runs that were handed in, from new to old. One can come from a newer
 * version of the site, with a paper that this one lacks.
 */
export const finishedRuns = createRoot(() =>
  createMemo(() =>
    records()
      .filter((record) => record.kind === "mock")
      .filter(({ paper }) => paperById(paper))
      .map(toRun)
      .toReversed(),
  ),
);

export const resultsOf = (paper: string): FinishedRun[] =>
  finishedRuns().filter((run) => run.paper === paper);

export function startMock(paper: string): void {
  const run: MockRun = { startedAt: Date.now(), answers: {}, seconds: {} };
  // A run under way in another tab goes on.
  updateRuns((saved) =>
    saved[paper] && !saved[paper].finishedAt ? saved : { ...saved, [paper]: run },
  );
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

/** Saves the seconds of the question on screen, if there is one. */
let saveVisit = () => {};

/**
 * Counts the seconds that a question is on screen, until the function it
 * returns is called. A page that is hidden may never come back, so its seconds
 * are saved then.
 */
export function timeVisit(paper: string, question: string): () => void {
  let since = Date.now();
  let stopwatch = startStopwatch();

  const save = () => {
    stopwatch.stop();
    addSeconds(paper, question, since, stopwatch.seconds());
    since = Date.now();
    stopwatch = startStopwatch();
  };
  const onVisibility = () => {
    if (document.hidden) save();
  };
  saveVisit = save;
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    save();
    stopwatch.stop();
    document.removeEventListener("visibilitychange", onVisibility);
    // The next question may be on screen already.
    if (saveVisit === save) saveVisit = () => {};
  };
}

/** What passed after the deadline does not count, as when the computer slept through it. */
function addSeconds(paper: string, question: string, since: number, seconds: number): void {
  updateOpen(paper, (run) => {
    const room = Math.round((deadline(run) - since) / 1000);
    if (room < 0) return run;
    const before = run.seconds[question] ?? 0;
    return {
      ...run,
      seconds: { ...run.seconds, [question]: before + Math.min(seconds, room) },
    };
  });
}

/** Hands the run in once, even when two tabs do it. */
export function finishMock(paper: string, finishedAt: number): void {
  saveVisit();
  updateOpen(paper, (run) => ({ ...run, finishedAt }));
  void saveFinishedMocks();
}

/**
 * Moves every run that was handed in to the log, with an answer for each of its
 * questions. Doing it twice adds nothing, so a start goes over what the last
 * page could not save.
 */
export async function saveFinishedMocks(): Promise<void> {
  const finished = Object.entries(readRuns()).filter(([, run]) => run.finishedAt);
  if (!finished.length) return;

  const added = finished.flatMap(([paper, run]) => recordsOf(paper, run, run.finishedAt!));
  if (!(await addRecords(added))) return;

  const saved = new Map(finished.map(([paper, run]) => [paper, run.startedAt]));
  updateRuns((current) =>
    Object.fromEntries(
      Object.entries(current).filter(([paper, run]) => saved.get(paper) !== run.startedAt),
    ),
  );
}

function recordsOf(paper: string, run: MockRun, at: number): ProgressRecord[] {
  const { startedAt, answers, seconds, marked = [] } = run;
  const mock: MockRecord = { kind: "mock", at, startedAt, paper, answers, seconds, marked };
  const questions = mockQuestions(paperById(paper)!);
  return [mock, ...attemptsOf(questions, run, at).map(answerRecord)];
}

export const discardMock = (paper: string) =>
  updateRuns((saved) => Object.fromEntries(Object.entries(saved).filter(([id]) => id !== paper)));

/** A run that was handed in does not change any more. */
function updateOpen(paper: string, change: (run: MockRun) => MockRun): void {
  updateRuns((saved) => {
    const run = saved[paper];
    return !run || run.finishedAt ? saved : { ...saved, [paper]: change(run) };
  });
}

const toRun = ({ at, startedAt, paper, answers, seconds, marked }: MockRecord): FinishedRun => ({
  paper,
  startedAt,
  finishedAt: at,
  answers,
  seconds,
  marked,
});
