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
import { PageLayout } from "../parts/page-layout.tsx";
import { SpectrumRow } from "../parts/spectrum.tsx";
import { mockHref, questionHref, roundNamed } from "../practice/links.ts";
import {
  deadline,
  formatMinutes,
  isAnswered,
  isExpired,
  isPending,
  isSeen,
  markOf,
  mockQuestions,
  type MockRun,
} from "../practice/mock.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { missesIn } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";
import { discardMock, finishMock, mockRuns, startMock } from "../store/mocks.ts";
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
  const run = () => mockRuns()[props.paper.id];
  const opened = createMemo(() => questions()[Number(search["pregunta"]) - 1]);
  const now = createClock();

  createEffect(
    () => {
      const current = run();
      return current && isExpired(current, now()) ? deadline(current) : undefined;
    },
    (expiredAt) => {
      if (expiredAt) finishMock(props.paper.id, expiredAt);
    },
  );

  return (
    <Show when={run()} fallback={<Start paper={props.paper} />}>
      {(current) => (
        <Show
          when={opened()}
          keyed
          fallback={
            <PageLayout
              title={`Simulacro ${props.paper.id}`}
              light={<SpectrumRow areas={AREA_IDS} questions={props.paper.questions} />}
            >
              <Show
                when={current().finishedAt}
                fallback={
                  <Progress
                    paper={props.paper}
                    questions={questions()}
                    run={current()}
                    now={now()}
                  />
                }
              >
                <Result paper={props.paper} questions={questions()} run={current()} />
              </Show>
              <MockIndex class="page" questions={questions()} run={current()} />
            </PageLayout>
          }
        >
          {(question) => (
            <MockQuestion
              question={question}
              questions={questions()}
              run={current()}
              timeLeft={timeLeft(current(), now())}
              round={roundNamed(search["ronda"])}
            />
          )}
        </Show>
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
      light={<SpectrumRow areas={AREA_IDS} questions={props.paper.questions} />}
    >
      <Lead title={`Simulacro ${props.paper.id}`}>
        <p>
          40 preguntas en 4 horas, unos 6 minutos por pregunta. Sin pistas, teoría ni calculadora.
        </p>
        <p>
          Salta las que te tomen mucho tiempo y vuelve a ellas al final. El reloj sigue aunque
          cierres la página.
        </p>
      </Lead>
      <Actions class="page">
        <Button
          variant="primary"
          onClick={() => {
            startMock(props.paper.id);
            navigate(mockHref(props.paper.id, 1));
          }}
        >
          Empezar
        </Button>
      </Actions>
    </PageLayout>
  );
}

type RunProps = { paper: Paper; questions: QuestionSummary[]; run: MockRun };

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
            <LinkButton variant="primary" href={mockHref(props.paper.id, numberOf(next()))}>
              Seguir
            </LinkButton>
          )}
        </Show>
        <Show when={pending()[0]}>
          {(first) => (
            <LinkButton
              variant={unseen().length ? "secondary" : "primary"}
              href={mockHref(props.paper.id, numberOf(first()), "pending")}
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
          description="Se borran tus respuestas y el tiempo. No cuenta en tu progreso."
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

/** The mark as the exam gives it, from 0 to 10. */
const gradeOf = (questions: QuestionSummary[], run: MockRun) =>
  ((10 * markOf(questions, run)) / questions.length).toLocaleString("es");

function Result(props: RunProps) {
  const annulled = () => props.questions.filter((question) => question.annulled).length;
  const firstMiss = () => missesIn(props.paper.questions, latest())[0];
  return (
    <>
      <Lead
        title={`${markOf(props.questions, props.run)} de ${props.questions.length}`}
        rest={`en el simulacro ${props.paper.id}`}
      >
        <p>
          Tu nota sería {gradeOf(props.questions, props.run)} sobre 10. Terminaste en{" "}
          {formatMinutes(props.run.finishedAt! - props.run.startedAt)}.
        </p>
        <Show when={annulled()}>
          {(count) => (
            <p>
              {count() === 1
                ? "Una pregunta fue anulada y cuenta como correcta."
                : `${count()} preguntas fueron anuladas y cuentan como correctas.`}
            </p>
          )}
        </Show>
      </Lead>
      <Actions class="page">
        <Show when={firstMiss()}>
          {(question) => (
            <LinkButton variant="primary" href={questionHref(question(), "malas")}>
              Repasar las malas
            </LinkButton>
          )}
        </Show>
        <ConfirmDialog
          trigger="Repetir"
          title="¿Repetir el simulacro?"
          description="Se borra este resultado. Tus respuestas siguen contando en tu progreso."
          confirm="Repetir"
          onConfirm={() => discardMock(props.paper.id)}
        />
      </Actions>
    </>
  );
}
