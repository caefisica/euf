import { LinkButton } from "@risinghq/ui/solid/button";
import { createMemo, onSettled, Show, untrack } from "solid-js";
import arrowLeft from "tabler:arrow-left";
import list from "tabler:list";

import { loadBody } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { mockHref, type Round } from "../navigation/addresses.ts";
import { officialLetter } from "../practice/answers.ts";
import { isAnswered, isPending, judgeMock, type MockRun } from "../practice/mock.ts";
import { mockSheet } from "../practice/sheet-names.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { FlawNote } from "../question/flaw-note.tsx";
import { Options } from "../question/options.tsx";
import { QuestionDesk } from "../question/question-desk.tsx";
import { QuestionPlace } from "../question/question-place.tsx";
import { SolutionDrawer } from "../question/solution-drawer.tsx";
import { optionVerdict } from "../question/verdicts.ts";
import { answerMock, timeVisit } from "../store/mocks.ts";
import { reading } from "../store/preferences.ts";
import { FormulasDrawer } from "../theory/formulas.tsx";
import { ActionIcon } from "../ui/action-icon.tsx";
import { Content } from "../ui/content.tsx";
import { PageTitle } from "../ui/page-title.tsx";
import { MockMark } from "./mock-mark.tsx";
import { MockStrip } from "./mock-strip.tsx";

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
  const text = () => body().text[reading()];
  const number = () => props.questions.indexOf(props.question) + 1;
  const finished = () => props.run.finishedAt !== undefined;

  const isInRound = (question: QuestionSummary) =>
    props.round === "all" || isPending(question, props.run);
  const hrefOf = (question: QuestionSummary) =>
    mockHref(question.paper, {
      run: props.run,
      number: props.questions.indexOf(question) + 1,
      round: props.round,
    });
  const previous = () => props.questions.slice(0, number() - 1).findLast(isInRound);
  const next = () => props.questions.slice(number()).find(isInRound);
  const skips = () => !finished() && !isAnswered(props.question, props.run);

  // A run keeps its order of options and its sheets, and another run gets new ones.
  const sitting = untrack(() => mockSheet(props.question.id, props.run.startedAt));
  const order = shuffledOrder(5, sitting);

  const { paper, id } = untrack(() => props.question);
  // Reading an old result must not add to the time of a run under way.
  onSettled(() => (untrack(finished) ? undefined : timeVisit(paper, id)));

  const previousLink = () => (
    <Show when={previous()}>
      {(question) => (
        <LinkButton href={hrefOf(question())}>
          <ActionIcon icon={arrowLeft} />
          Anterior
        </LinkButton>
      )}
    </Show>
  );

  return (
    <QuestionDesk
      place={
        <QuestionPlace
          original={props.question.originalLanguage}
          position={
            <LinkButton href={mockHref(paper, { run: props.run })}>
              <ActionIcon icon={list} />
              {number()} de {props.questions.length}
            </LinkButton>
          }
          light={<MockStrip questions={props.questions} run={props.run} current={props.question} />}
          detail={finished() ? undefined : props.timeLeft}
        />
      }
      verdict={optionVerdict(
        finished() ? judgeMock(props.question, props.run) : undefined,
        officialLetter(order),
      )}
      sheet={sitting}
      figures={text().figures}
      links={
        <Show when={!finished()}>
          <FormulasDrawer area={props.question.area} />
          <MockMark question={props.question} run={props.run} />
        </Show>
      }
      start={
        <Show when={finished()} fallback={previousLink()}>
          <SolutionDrawer
            question={props.question}
            body={body()}
            order={order}
            chosen={props.run.answers[id]}
            next={next() && hrefOf(next()!)}
          />
        </Show>
      }
      main={
        <Show
          when={next()}
          fallback={
            <LinkButton variant="primary" size="lg" href={mockHref(paper, { run: props.run })}>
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
      <h1 class="ui-visually-hidden">Pregunta {number()}</h1>
      <Show when={finished() && props.question.flawed}>
        <FlawNote />
      </Show>
      <Content part="statement" html={text().statement} />
      <Options
        options={text().options}
        order={order}
        chosen={props.run.answers[id]}
        onChoose={(option) => answerMock(paper, id, option)}
        checked={finished()}
      />
    </QuestionDesk>
  );
}
