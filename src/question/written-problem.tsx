import { Button } from "@risinghq/ui/solid/button";
import { createMemo, createSignal, onSettled, Show, untrack } from "solid-js";

import { loadProblem } from "../content/problems.ts";
import { questionTitle } from "../content/titles.ts";
import type { ProblemSummary } from "../content/types.ts";
import type { Series } from "../navigation/addresses.ts";
import { nextHref } from "../navigation/next.ts";
import type { Attempt } from "../practice/progress.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { recordAttempt } from "../store/attempts.ts";
import { reading } from "../store/preferences.ts";
import { forgetUnfinished, keepUnfinished, unfinishedProblem } from "../store/unfinished.ts";
import { Content } from "../ui/content.tsx";
import { PageTitle } from "../ui/page-title.tsx";
import { HelpDrawer } from "./help-drawer.tsx";
import { NextLink } from "./next-link.tsx";
import { PracticePlace } from "./practice-place.tsx";
import { ProblemParts } from "./problem-parts.tsx";
import { ProblemSolution } from "./problem-solution.tsx";
import { QuestionDesk } from "./question-desk.tsx";
import { partsVerdict } from "./verdicts.ts";
import { markAnswered, useEarlierAnswer, useRetry } from "./visit.ts";

type WrittenProblemProps = {
  problem: ProblemSummary;
  /** The run of questions it was opened from. */
  series: Series | undefined;
};

/**
 * A problem solved on paper, part by part. The reader sees where each part ends
 * and says whether it came out. Leaving it half done keeps the parts so far.
 */
export function WrittenProblem(props: WrittenProblemProps) {
  const body = createMemo(() => loadProblem(props.problem));
  const text = () => body().text[reading()];

  const begun = untrack(() => unfinishedProblem(props.problem.id));
  const earlier = untrack(() =>
    useEarlierAnswer({ question: props.problem, values: 0, series: props.series }),
  );
  const [marks, setMarks] = createSignal<boolean[]>(begun?.marks ?? earlier?.parts ?? []);
  const [revealed, setRevealed] = createSignal(false);
  const [hintedParts, setHintedParts] = createSignal<number[]>(begun?.hintedParts ?? []);

  const current = () => marks().length;
  const finished = () => current() === props.problem.parts;
  const hinted = () => hintedParts().includes(current());

  const stopwatch = startStopwatch();
  onSettled(() => stopwatch.stop);

  const mark = (right: boolean) => {
    const all = [...marks(), right];
    setMarks(all);
    setRevealed(false);

    const seconds = (begun?.seconds ?? 0) + stopwatch.seconds();
    if (all.length < props.problem.parts) {
      keepUnfinished(props.problem.id, { marks: all, hintedParts: hintedParts(), seconds });
      return;
    }

    const given: Attempt = {
      question: props.problem.id,
      right: all.every(Boolean),
      parts: all,
      at: Date.now(),
      hints: hintedParts().length,
      seconds,
    };
    void recordAttempt(given);
    markAnswered(given);
    forgetUnfinished(props.problem.id);
  };

  const retry = useRetry();
  const next = () => nextHref(props.problem, props.series);

  return (
    <QuestionDesk
      place={<PracticePlace question={props.problem} series={props.series} />}
      sheet={props.problem.id}
      figures={text().figures}
      verdict={finished() ? partsVerdict(marks()) : undefined}
      onSubmit={() => setRevealed(!finished())}
      onRetry={() => retry({ question: props.problem, values: 0, series: props.series })}
      start={
        <Show
          when={revealed() || finished()}
          fallback={
            <HelpDrawer
              question={props.problem}
              hints={[body().hints[current()]!]}
              hintsShown={hinted() ? 1 : 0}
              onAskHint={() => setHintedParts((parts) => [...parts, current()])}
            />
          }
        >
          <ProblemSolution
            problem={props.problem}
            body={body()}
            shown={finished() ? current() : current() + 1}
            next={finished() ? next() : undefined}
          />
        </Show>
      }
      main={
        <Show
          when={finished()}
          fallback={
            <Show when={!revealed()}>
              <Button type="submit" size="lg" variant="primary">
                Resultado
              </Button>
            </Show>
          }
        >
          <NextLink href={next()} replacesButton={!earlier} />
        </Show>
      }
    >
      <PageTitle>{questionTitle(props.problem)}</PageTitle>
      <h1 class="ui-visually-hidden">{props.problem.title}</h1>
      <Content part="statement" html={text().statement} />
      <ProblemParts
        parts={text().parts}
        results={body().results}
        marks={marks()}
        revealed={revealed()}
        onMark={mark}
      />
    </QuestionDesk>
  );
}
