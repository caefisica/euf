import { createEffect, createMemo, Show } from "solid-js";

import { AREA_IDS } from "../content/areas.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import type { Round } from "../navigation/addresses.ts";
import { deadline, isExpired, isFinished, mockQuestions, type MockRun } from "../practice/mock.ts";
import { PageLayout } from "../shell/page-layout.tsx";
import { Spectrum } from "../spectrum/spectrum.tsx";
import { finishMock, openRun, resultsOf } from "../store/mocks.ts";
import { createClock, timeLeft } from "./clock.ts";
import { MockIndex } from "./mock-index.tsx";
import { MockProgress } from "./mock-progress.tsx";
import { MockQuestion } from "./mock-question.tsx";
import { MockResult } from "./mock-result.tsx";
import { MockStart } from "./mock-start.tsx";

/** What the address says of a mock exam. */
type Place = {
  /** The question on screen, from 1. Without one, the index shows. */
  number: number | undefined;
  /** When the result to show began. */
  startedAt: number | undefined;
  round: Round;
};

/** A paper sat as in the exam. */
export function MockExam(props: { paper: Paper; place: Place }) {
  const questions = createMemo(() => mockQuestions(props.paper));
  const open = () => openRun(props.paper.id);
  const now = createClock();

  /** The result that the address names, or else the run under way, or the last result. */
  const run = (): MockRun | undefined => {
    const results = resultsOf(props.paper.id);
    const named = results.find(({ startedAt }) => startedAt === props.place.startedAt);
    return named ?? open() ?? results[0];
  };

  createEffect(
    () => {
      const current = open();
      return current && isExpired(current, now()) ? deadline(current) : undefined;
    },
    (expiredAt) => {
      if (expiredAt) finishMock(props.paper.id, expiredAt);
    },
  );

  // Each run has its own order of options and its own sheets, so another one starts afresh.
  return (
    <Show when={run()?.startedAt} keyed fallback={<MockStart paper={props.paper} />}>
      <Show when={run()}>
        {(current) => (
          <Run
            paper={props.paper}
            questions={questions()}
            run={current()}
            timeLeft={timeLeft(current(), now())}
            place={props.place}
          />
        )}
      </Show>
    </Show>
  );
}

type RunProps = {
  paper: Paper;
  questions: QuestionSummary[];
  run: MockRun;
  timeLeft: string;
  place: Place;
};

/** A question of the run, or how the run goes with an index of its questions. */
function Run(props: RunProps) {
  const opened = createMemo(() => props.questions[(props.place.number ?? 0) - 1]);
  return (
    <Show
      when={opened()}
      keyed
      fallback={
        <Show
          when={isFinished(props.run) && props.run}
          fallback={
            <PageLayout
              title={`Simulacro ${props.paper.id}`}
              head={
                <MockProgress
                  paper={props.paper}
                  questions={props.questions}
                  run={props.run}
                  timeLeft={props.timeLeft}
                />
              }
              light={<Spectrum areas={AREA_IDS} questions={props.paper.questions} />}
            >
              <MockIndex class="ui-page" questions={props.questions} run={props.run} />
            </PageLayout>
          }
        >
          {(result) => (
            <MockResult paper={props.paper} questions={props.questions} run={result()} />
          )}
        </Show>
      }
    >
      {(question) => (
        <MockQuestion
          question={question}
          questions={props.questions}
          run={props.run}
          timeLeft={props.timeLeft}
          round={props.place.round}
        />
      )}
    </Show>
  );
}
