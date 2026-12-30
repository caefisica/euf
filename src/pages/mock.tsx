import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { useNavigate, useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, onSettled, Show } from "solid-js";

import { AREA_IDS } from "../content/areas.ts";
import { paperById } from "../content/papers.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import { Actions } from "../parts/actions.tsx";
import { ConfirmDialog } from "../parts/confirm-dialog.tsx";
import { Lead } from "../parts/lead.tsx";
import { MockIndex } from "../parts/mock-index.tsx";
import { MockQuestion } from "../parts/mock-question.tsx";
import { MockResult } from "../parts/mock-result.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { Spectrum } from "../parts/spectrum.tsx";
import { mockHref, roundNamed } from "../practice/links.ts";
import {
  deadline,
  formatMinutes,
  isAnswered,
  isExpired,
  isFinished,
  isPending,
  isSeen,
  mockQuestions,
  type MockRun,
} from "../practice/mock.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { discardMock, finishMock, openRun, resultsOf, startMock } from "../store/mocks.ts";
import NotFound from "./not-found.tsx";

export default function MockPage() {
  const params = useParams<{ paper: string }>();
  const paper = createMemo(() =>
    MOCK_PAPERS.has(params.paper) ? paperById(params.paper) : undefined,
  );
  return (
    <Show when={paper()} keyed fallback={<NotFound />}>
      {(shown) => <Mock paper={shown} />}
    </Show>
  );
}

/** A paper sat as in the exam. `?pregunta=` opens a question, and without it the index shows. */
function Mock(props: { paper: Paper }) {
  const [search] = useSearchParams();
  const questions = createMemo(() => mockQuestions(props.paper));
  const open = () => openRun(props.paper.id);
  const now = createClock();

  /** The result that the address names, or else the run under way, or the last result. */
  const run = (): MockRun | undefined => {
    const results = resultsOf(props.paper.id);
    const named = results.find(({ startedAt }) => startedAt === Number(search["intento"]));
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
    <Show when={run()?.startedAt} keyed fallback={<Start paper={props.paper} />}>
      <Show when={run()}>
        {(current) => (
          <Run paper={props.paper} questions={questions()} run={current()} now={now()} />
        )}
      </Show>
    </Show>
  );
}

type RunProps = { paper: Paper; questions: QuestionSummary[]; run: MockRun };

/** A question of the run, or how the run goes with an index of its questions. */
function Run(props: RunProps & { now: number }) {
  const [search] = useSearchParams();
  const opened = createMemo(() => props.questions[Number(search["pregunta"]) - 1]);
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
              head={<Progress {...props} />}
              light={<Spectrum areas={AREA_IDS} questions={props.paper.questions} />}
            >
              <MockIndex class="page" questions={props.questions} run={props.run} />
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
          timeLeft={timeLeft(props.run, props.now)}
          round={roundNamed(search["ronda"])}
        />
      )}
    </Show>
  );
}

const timeLeft = (run: MockRun, now: number) => formatMinutes(Math.max(0, deadline(run) - now));

/** The time, kept up to the second while the page is open. */
function createClock(): () => number {
  const [now, setNow] = createSignal(Date.now());
  onSettled(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  });
  return now;
}

function Start(props: { paper: Paper }) {
  const navigate = useNavigate();
  return (
    <PageLayout
      title={`Simulacro ${props.paper.id}`}
      head={
        <Lead title={`Simulacro ${props.paper.id}`}>
          <p>
            40 preguntas en 4 horas, unos 6 minutos por pregunta. Sin pistas, teoría ni calculadora.
          </p>
          <p>
            Salta las que te tomen mucho tiempo y vuelve a ellas al final. El reloj sigue aunque
            cierres la página. Al acabar el tiempo se entrega solo.
          </p>
          <Actions>
            <Button
              variant="primary"
              onClick={() => {
                startMock(props.paper.id);
                navigate(mockHref(props.paper.id, { number: 1 }));
              }}
            >
              Empezar
            </Button>
          </Actions>
        </Lead>
      }
      light={<Spectrum areas={AREA_IDS} questions={props.paper.questions} />}
    />
  );
}

/** The time left, what is still blank, and the ways to go on or to end it. */
function Progress(props: RunProps & { now: number }) {
  const blank = () => props.questions.filter((question) => !isAnswered(question, props.run));
  const unseen = () => props.questions.filter((question) => !isSeen(question, props.run));
  const pending = () => props.questions.filter((question) => isPending(question, props.run));
  const numberOf = (question: QuestionSummary) => props.questions.indexOf(question) + 1;
  return (
    <>
      <Lead title={timeLeft(props.run, props.now)} rest="por delante">
        <p>
          Simulacro {props.paper.id}: {props.questions.length - blank().length} de{" "}
          {props.questions.length} respondidas
        </p>
      </Lead>
      <Actions class="page">
        <Show when={unseen()[0]}>
          {(next) => (
            <LinkButton
              variant="primary"
              href={mockHref(props.paper.id, { number: numberOf(next()) })}
            >
              Seguir
            </LinkButton>
          )}
        </Show>
        <Show when={pending()[0]}>
          {(first) => (
            <LinkButton
              variant={unseen().length ? "secondary" : "primary"}
              href={mockHref(props.paper.id, { number: numberOf(first()), round: "pending" })}
            >
              {pending().length === 1
                ? "Volver a la pendiente"
                : `Volver a las ${pending().length} pendientes`}
            </LinkButton>
          )}
        </Show>
        <ConfirmDialog
          trigger="Entregar"
          variant={unseen().length || pending().length ? "secondary" : "primary"}
          title="¿Entregar el simulacro?"
          description={`${blankText(blank().length)} Después ya no podrás cambiar tus respuestas.`}
          confirm="Entregar"
          onConfirm={() => finishMock(props.paper.id, Date.now())}
        />
        <ConfirmDialog
          trigger="Descartar"
          variant="ghost"
          title="¿Descartar el simulacro?"
          description="Se borran las respuestas y el tiempo de este intento. No cuenta en tu progreso."
          confirm="Descartar"
          danger
          onConfirm={() => discardMock(props.paper.id)}
        />
      </Actions>
    </>
  );
}

function blankText(count: number): string {
  if (!count) return "Respondiste todas las preguntas.";
  return count === 1 ? "Queda 1 pregunta en blanco." : `Quedan ${count} preguntas en blanco.`;
}
