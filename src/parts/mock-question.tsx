import { LinkButton } from "@risinghq/ui/solid/button";
import { ArrowLeft, List } from "lucide";
import { createMemo, onSettled, Show, untrack } from "solid-js";

import { loadBody } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { mockHref, type Round } from "../practice/links.ts";
import { earnsMark, isAnswered, isPending, type MockRun } from "../practice/mock.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { addMockSeconds, answerMock } from "../store/mocks.ts";
import { language } from "../store/preferences.ts";
import { ActionIcon } from "./action-icon.tsx";
import { Content } from "./content.tsx";
import { FlawNote } from "./flaw-note.tsx";
import { FormulasDrawer } from "./formulas.tsx";
import { MockMark } from "./mock-mark.tsx";
import { MockStrip } from "./mock-strip.tsx";
import { Options } from "./options.tsx";
import { PageTitle } from "./page-title.tsx";
import { QuestionDesk } from "./question-desk.tsx";
import { QuestionHelp } from "./question-help.tsx";
import { QuestionPlace } from "./question-place.tsx";
import { ReportLink } from "./report-link.tsx";
import { VideoLinks } from "./video-links.tsx";

type MockQuestionProps = {
  question: QuestionSummary;
  questions: QuestionSummary[];
  run: MockRun;
  timeLeft: string;
  round: Round;
};

/** A question as the exam shows it. Once the mock is handed in, its solution too. */
export function MockQuestion(props: MockQuestionProps) {
  const body = createMemo(() => loadBody(props.question));
  const text = () => body().text[language()];
  const number = () => props.questions.indexOf(props.question) + 1;
  const finished = () => props.run.finishedAt !== undefined;

  const isInRound = (question: QuestionSummary) =>
    props.round === "all" || isPending(question, props.run);
  const hrefOf = (question: QuestionSummary) =>
    mockHref(question.paper, props.questions.indexOf(question) + 1, props.round);
  const previous = () => props.questions.slice(0, number() - 1).findLast(isInRound);
  const next = () => props.questions.slice(number()).find(isInRound);
  const skips = () => !finished() && !isAnswered(props.question, props.run);

  // A run keeps its order of options and its sheets, and another run gets new ones.
  const sitting = untrack(() => `${props.question.id}#mock${props.run.startedAt}`);
  const order = shuffledOrder(5, sitting);

  const { paper, id } = untrack(() => props.question);
  timeVisit((seconds) => addMockSeconds(paper, id, seconds));

  return (
    <QuestionDesk
      light={<MockStrip questions={props.questions} run={props.run} current={props.question} />}
      place={
        <QuestionPlace
          position={
            <LinkButton href={mockHref(paper)}>
              <ActionIcon icon={List} />
              {number()} de {props.questions.length}
            </LinkButton>
          }
          detail={finished() ? verdict(props.question, props.run) : props.timeLeft}
        />
      }
      sheet={sitting}
      figures={text().figures}
      links={
        <>
          <FormulasDrawer area={props.question.area} />
          <Show when={!finished()}>
            <MockMark question={props.question} run={props.run} />
          </Show>
        </>
      }
      start={
        <Show when={previous()}>
          {(question) => (
            <LinkButton href={hrefOf(question())}>
              <ActionIcon icon={ArrowLeft} />
              Anterior
            </LinkButton>
          )}
        </Show>
      }
      main={
        <Show
          when={next()}
          fallback={
            <LinkButton variant="primary" size="lg" href={mockHref(paper)}>
              {finished() ? "Resultado" : "Revisar"}
            </LinkButton>
          }
        >
          {(question) => (
            <LinkButton
              variant={skips() ? "secondary" : "primary"}
              size="lg"
              href={hrefOf(question())}
            >
              {skips() ? "Saltar" : "Siguiente"}
            </LinkButton>
          )}
        </Show>
      }
    >
      <PageTitle>{`Simulacro ${paper}, pregunta ${number()}: EUF`}</PageTitle>
      <h1 class="visually-hidden">Pregunta {number()}</h1>
      <Show when={finished() && props.question.flawed}>
        <FlawNote />
      </Show>
      <Content size="large" html={text().statement} />
      <Options
        options={text().options}
        order={order}
        chosen={props.run.answers[id]}
        onChoose={(option) => answerMock(paper, id, option)}
        checked={finished()}
      />
      <Show when={finished()}>
        <QuestionHelp title="Solución">
          <Content html={body().solution} />
          <VideoLinks videos={body().videos} />
          <ReportLink question={props.question} />
        </QuestionHelp>
      </Show>
    </QuestionDesk>
  );
}

function verdict(question: QuestionSummary, run: MockRun): string {
  if (question.annulled) return "Anulada";
  if (earnsMark(question, run)) return "Correcta";
  return isAnswered(question, run) ? "Incorrecta" : "En blanco";
}

/**
 * Reports the seconds that the question was on screen, when the reader leaves
 * it. A page that is hidden may never come back, so that counts as leaving.
 */
function timeVisit(report: (seconds: number) => void) {
  onSettled(() => {
    let stopwatch = startStopwatch();
    const leave = () => {
      stopwatch.stop();
      report(stopwatch.seconds());
    };
    const onVisibility = () => {
      if (!document.hidden) return;
      leave();
      stopwatch = startStopwatch();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      leave();
    };
  });
}
