import "./mock.css";
import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { useNavigate, useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, onSettled, Show } from "solid-js";

import { paperById } from "../content/papers.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import { ConfirmDialog } from "../parts/confirm-dialog.tsx";
import { mockHref, MockQuestion } from "../parts/mock-question.tsx";
import {
  byArea,
  deadline,
  earnsMark,
  formatMinutes,
  isAnswered,
  isExpired,
  markOf,
  mockQuestions,
  secondsOn,
  type AreaPart,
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
    <>
      <title>{`Simulacro ${props.paper.id}: EUF`}</title>
      <Show when={run()} fallback={<Start paper={props.paper} />}>
        {(current) => (
          <Show
            when={opened()}
            keyed
            fallback={
              <div class="page mock">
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
                <Index questions={questions()} run={current()} />
              </div>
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
    </>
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
    <div class="page mock">
      <header class="mock-lead">
        <h1>Simulacro {props.paper.id}</h1>
        <p>
          40 preguntas en 4 horas, sin pistas ni teoría. En la prueba no se permite calculadora.
        </p>
        <p>El reloj no se detiene si cierras la página. Al volver, sigues donde estabas.</p>
      </header>
      <div class="mock-actions">
        <Button
          variant="primary"
          size="lg"
          onClick={() => {
            startMock(props.paper.id);
            navigate(mockHref(props.paper.id, 1));
          }}
        >
          Empezar
        </Button>
      </div>
    </div>
  );
}

type RunProps = { paper: Paper; questions: QuestionSummary[]; run: MockRun };

/** The time left, what is still blank, and the ways to go on or to end it. */
function Progress(props: RunProps & { now: number }) {
  const blank = () => props.questions.filter((question) => !isAnswered(question, props.run));
  const firstBlank = () => props.questions.indexOf(blank()[0]!) + 1;
  return (
    <>
      <header class="mock-lead">
        <h1>
          {timeLeft(props.run, props.now)} <span>por delante</span>
        </h1>
        <p>
          Simulacro {props.paper.id}: {props.questions.length - blank().length} de{" "}
          {props.questions.length} respondidas
        </p>
      </header>
      <div class="mock-actions">
        <Show when={blank().length}>
          <LinkButton variant="primary" size="lg" href={mockHref(props.paper.id, firstBlank())}>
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
      </div>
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
      <header class="mock-lead">
        <h1>
          {markOf(props.questions, props.run)} de {props.questions.length}{" "}
          <span>en el simulacro {props.paper.id}</span>
        </h1>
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
      </header>
      <div class="mock-actions">
        <ConfirmDialog
          trigger="Repetir"
          title="¿Repetir el simulacro?"
          description="Se borra este resultado. Tus respuestas siguen contando en tu progreso."
          confirm="Repetir"
          onConfirm={() => discardMock(props.paper.id)}
        />
      </div>
    </>
  );
}

/** Every question by its number, under its area. */
function Index(props: { questions: QuestionSummary[]; run: MockRun }) {
  return (
    <div class="mock-areas">
      <For each={byArea(props.questions)}>
        {(part) => <AreaIndex part={part} questions={props.questions} run={props.run} />}
      </For>
    </div>
  );
}

function AreaIndex(props: { part: AreaPart; questions: QuestionSummary[]; run: MockRun }) {
  const summary = () => {
    const { questions } = props.part;
    const time = formatMinutes(secondsOn(questions, props.run) * 1000);
    const count = props.run.finishedAt
      ? markOf(questions, props.run)
      : questions.filter((question) => isAnswered(question, props.run)).length;
    return `${count} de ${questions.length} · ${time}`;
  };
  return (
    <section class="mock-area" data-area={props.part.area.id}>
      <h2>{props.part.area.name}</h2>
      <p>{summary()}</p>
      <ul>
        <For each={props.part.questions}>
          {(question) => (
            <li>
              <Cell
                question={question}
                number={props.questions.indexOf(question) + 1}
                run={props.run}
              />
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}

type CellState = "blank" | "answered" | "right" | "wrong";

const CELL_LABEL: Record<CellState, string> = {
  blank: "en blanco",
  answered: "respondida",
  right: "correcta",
  wrong: "incorrecta",
};

function cellState(question: QuestionSummary, run: MockRun): CellState {
  if (run.finishedAt && earnsMark(question, run)) return "right";
  if (!isAnswered(question, run)) return "blank";
  return run.finishedAt ? "wrong" : "answered";
}

function Cell(props: { question: QuestionSummary; number: number; run: MockRun }) {
  const state = () => cellState(props.question, props.run);
  return (
    <a
      class="mock-cell"
      data-state={state()}
      href={mockHref(props.question.paper, props.number)}
      aria-label={`Pregunta ${props.number}, ${CELL_LABEL[state()]}`}
    >
      {props.number}
    </a>
  );
}
