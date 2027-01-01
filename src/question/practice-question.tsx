import { createMemo, createSignal, onSettled, Show, untrack } from "solid-js";

import { loadBody } from "../content/papers.ts";
import { questionTitle } from "../content/titles.ts";
import type { QuestionSummary } from "../content/types.ts";
import type { Series } from "../navigation/addresses.ts";
import { followingValues, nextHref } from "../navigation/next.ts";
import { judgeAttempt, OFFICIAL, officialLetter, optionIn } from "../practice/answers.ts";
import type { Attempt } from "../practice/progress.ts";
import { practiceSheet } from "../practice/sheet-names.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { recordAttempt } from "../store/attempts.ts";
import { reading } from "../store/preferences.ts";
import { Content } from "../ui/content.tsx";
import { PageTitle } from "../ui/page-title.tsx";
import { AnswerButton } from "./answer-button.tsx";
import { FlawNote } from "./flaw-note.tsx";
import { HelpDrawer } from "./help-drawer.tsx";
import { NextLink } from "./next-link.tsx";
import { Options } from "./options.tsx";
import { Pace } from "./pace.tsx";
import { PracticePlace } from "./practice-place.tsx";
import { QuestionDesk } from "./question-desk.tsx";
import { SolutionDrawer } from "./solution-drawer.tsx";
import { ValuesNote } from "./values-note.tsx";
import { optionVerdict } from "./verdicts.ts";
import { markAnswered, triesBefore, useEarlierAnswer, useRetry } from "./visit.ts";

type PracticeQuestionProps = {
  question: QuestionSummary;
  /** Which of its other values to ask it with, or 0 for the printed ones. */
  values: number;
  /** The run of questions it was opened from. */
  series: Series | undefined;
};

/** One question, and its solution once it is answered. */
export function PracticeQuestion(props: PracticeQuestionProps) {
  const body = createMemo(() => loadBody(props.question, props.values));
  const text = () => body().text[reading()];

  const earlier = untrack(() => useEarlierAnswer(props));
  const [attempt, setAttempt] = createSignal<Attempt | undefined>(earlier);
  const [chosen, setChosen] = createSignal(earlier && optionIn(earlier));
  const judgement = () => attempt() && judgeAttempt(props.question, attempt()!);
  // Every try shows the options in another order.
  const order = untrack(() => {
    const { id } = props.question;
    return shuffledOrder(5, `${id}#${triesBefore(id, earlier)}`);
  });
  const [hintsShown, setHintsShown] = createSignal(0);

  const stopwatch = startStopwatch();
  onSettled(() => stopwatch.stop);

  const answer = () => {
    if (attempt()) return;
    const given: Attempt = {
      question: props.question.id,
      right: chosen() === OFFICIAL,
      at: Date.now(),
      hints: hintsShown(),
      seconds: stopwatch.seconds(),
      option: chosen() ?? null,
      ...(props.values && { values: props.values }),
    };
    setAttempt(given);
    void recordAttempt(given);
    markAnswered(given);
  };

  const retry = useRetry();
  const askAgain = () => {
    const { question, series, values } = props;
    const { otherValues } = question;
    retry({ question, series, values: otherValues ? followingValues(values, question) : values });
  };

  return (
    <QuestionDesk
      place={<PracticePlace question={props.question} series={props.series} />}
      sheet={practiceSheet(props.question.id, props.values)}
      figures={text().figures}
      verdict={optionVerdict(judgement(), officialLetter(order))}
      onSubmit={answer}
      onRetry={askAgain}
      start={
        <Show
          when={judgement()}
          fallback={
            <HelpDrawer
              question={props.question}
              hints={body().hints}
              hintsShown={hintsShown()}
              onAskHint={() => setHintsShown((shown) => shown + 1)}
            />
          }
        >
          <SolutionDrawer
            question={props.question}
            body={body()}
            order={order}
            chosen={chosen()}
            next={nextHref(props.question, props.series)}
          >
            <Pace seconds={attempt()?.seconds ?? 0} />
          </SolutionDrawer>
        </Show>
      }
      main={
        <Show
          when={judgement()}
          fallback={<AnswerButton blank={chosen() === undefined} onBlank={answer} />}
        >
          <NextLink
            href={nextHref(props.question, props.series)}
            replacesButton={attempt() !== earlier}
          />
        </Show>
      }
    >
      <PageTitle>{questionTitle(props.question)}</PageTitle>
      <h1 class="ui-visually-hidden">{props.question.title}</h1>
      <Show when={props.values}>
        <ValuesNote question={props.question} />
      </Show>
      <Show when={props.question.flawed}>
        <FlawNote />
      </Show>
      <Content part="statement" html={text().statement} />
      <Options
        options={text().options}
        order={order}
        chosen={chosen()}
        onChoose={setChosen}
        checked={attempt() !== undefined}
      />
    </QuestionDesk>
  );
}
