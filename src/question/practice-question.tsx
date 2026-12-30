import { LinkButton } from "@risinghq/ui/solid/button";
import { createMemo, createSignal, onSettled, Show, untrack } from "solid-js";

import { loadBody, paperById } from "../content/papers.ts";
import { questionTitle } from "../content/titles.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref, type Series } from "../navigation/addresses.ts";
import { dueReviews, followingValues, nextHref } from "../navigation/next.ts";
import { judge, OFFICIAL, officialLetter, type Judgement } from "../practice/answers.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { Spectrum } from "../spectrum/spectrum.tsx";
import { attempts, latest, recordAttempt } from "../store/attempts.ts";
import { reading } from "../store/preferences.ts";
import { Actions } from "../ui/actions.tsx";
import { Content } from "../ui/content.tsx";
import { PageTitle } from "../ui/page-title.tsx";
import { AnswerButton } from "./answer-button.tsx";
import { FlawNote } from "./flaw-note.tsx";
import { HelpDrawer } from "./help-drawer.tsx";
import { NextLink } from "./next-link.tsx";
import { Options } from "./options.tsx";
import { Pace } from "./pace.tsx";
import { PaperDrawer } from "./paper-drawer.tsx";
import { QuestionDesk } from "./question-desk.tsx";
import { QuestionPlace } from "./question-place.tsx";
import { SolutionDrawer } from "./solution-drawer.tsx";
import { ValuesNote } from "./values-note.tsx";

type PracticeQuestionProps = {
  question: QuestionSummary;
  /** Which of its other values to ask it with, or 0 for the printed ones. */
  values: number;
  /** The run of questions it was opened from. */
  series: Series | undefined;
};

/** One question, and its solution once it is answered. Each visit is a new try. */
export function PracticeQuestion(props: PracticeQuestionProps) {
  const body = createMemo(() => loadBody(props.question, props.values));
  const text = () => body().text[reading()];
  const order = untrack(() => shuffledOrder(5, visitSeed(props.question.id)));

  const [chosen, setChosen] = createSignal<number>();
  const [judgement, setJudgement] = createSignal<Judgement>();
  const [hintsShown, setHintsShown] = createSignal(0);

  const stopwatch = startStopwatch();
  onSettled(() => stopwatch.stop);

  const answer = () => {
    if (judgement()) return;
    setJudgement(judge(props.question, chosen()));
    recordAttempt({
      question: props.question.id,
      right: chosen() === OFFICIAL,
      at: Date.now(),
      hints: hintsShown(),
      seconds: stopwatch.seconds(),
    });
  };

  return (
    <QuestionDesk
      place={
        <QuestionPlace
          original={props.question.originalLanguage}
          position={<PaperDrawer question={props.question} />}
          light={
            <Spectrum
              areas={[props.question.area]}
              questions={neighbours(props.question)}
              current={props.question.id}
            />
          }
          detail={props.series === "repaso" ? reviewsLeft() : undefined}
        />
      }
      sheet={props.values ? `${props.question.id}#${props.values}` : props.question.id}
      figures={text().figures}
      judgement={judgement()}
      official={officialLetter(order)}
      onSubmit={answer}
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
            <Pace seconds={latest().get(props.question.id)?.seconds ?? 0} />
            <Show when={props.question.otherValues}>
              <Actions>
                <LinkButton
                  href={questionHref(
                    props.question,
                    props.series,
                    followingValues(props.values, props.question),
                  )}
                >
                  Repetir con otros valores
                </LinkButton>
              </Actions>
            </Show>
          </SolutionDrawer>
        </Show>
      }
      main={
        <Show
          when={judgement()}
          fallback={<AnswerButton blank={chosen() === undefined} onBlank={answer} />}
        >
          <NextLink href={nextHref(props.question, props.series)} />
        </Show>
      }
    >
      <PageTitle>{questionTitle(props.question)}</PageTitle>
      <h1 class="visually-hidden">{props.question.title}</h1>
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
        checked={judgement() !== undefined}
      />
    </QuestionDesk>
  );
}

/** Counts the question on screen until it is answered. */
function reviewsLeft(): string {
  const count = dueReviews();
  if (!count) return "Último repaso";
  return count === 1 ? "Queda 1 repaso" : `Quedan ${count} repasos`;
}

/** The questions of the same area in the same paper. */
const neighbours = ({ paper, area }: QuestionSummary) =>
  paperById(paper)!.questions.filter((question) => question.area === area);

/** Every try shows the options in another order. */
const visitSeed = (question: string) =>
  `${question}#${attempts().filter((attempt) => attempt.question === question).length}`;
