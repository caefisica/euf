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
import { mockHref } from "../practice/links.ts";
import {
  deadline,
  formatMinutes,
  isAnswered,
  isExpired,
  markOf,
  mockQuestions,
  type MockRun,
} from "../practice/mock.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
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
          40 preguntas en 4 horas, sin pistas ni teoría. En la prueba no se permite calculadora.
        </p>
        <p>El reloj no se detiene si cierras la página. Al volver, sigues donde estabas.</p>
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
  const firstBlank = () => props.questions.indexOf(blank()[0]!) + 1;
  return (
    <>
      <Lead title={timeLeft(props.run, props.now)} rest="por delante">
        <p>
          Simulacro {props.paper.id}: {props.questions.length - blank().length} de{" "}
          {props.questions.length} respondidas
        </p>
      </Lead>
      <Actions class="page">
        <Show when={blank().length}>
          <LinkButton variant="primary" href={mockHref(props.paper.id, firstBlank())}>
            Seguir
          </LinkButton>
        </Show>
        <ConfirmDialog
          trigger="Entregar"
          variant={blank().length ? "secondary" : "primary"}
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

function Result(props: RunProps) {
  const annulled = () => props.questions.filter((question) => question.annulled).length;
  return (
    <>
      <Lead
        title={`${markOf(props.questions, props.run)} de ${props.questions.length}`}
        rest={`en el simulacro ${props.paper.id}`}
      >
        <p>
          Terminaste en {formatMinutes(props.run.finishedAt! - props.run.startedAt)}. Abre una
          pregunta para ver su solución.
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
