import "../pages/question.css";
import "./mock-question.css";
import { LinkButton } from "@risinghq/ui/solid/button";
import { createMemo, createSignal, For, onSettled, Show, untrack } from "solid-js";

import { loadBody } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { earnsMark, isAnswered, type MockRun } from "../practice/mock.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { paths } from "../router.ts";
import { addMockSeconds, answerMock } from "../store/mocks.ts";
import { language } from "../store/preferences.ts";
import { Content } from "./content.tsx";
import { FormulasDrawer } from "./formulas.tsx";
import { LanguageToggle } from "./language-toggle.tsx";
import { Options } from "./options.tsx";
import { ReportLink } from "./report-link.tsx";
import { Sheet, SheetToggle } from "./sheet.tsx";

/** A question of the mock by its place in it, from 1, or its index without one. */
export const mockHref = (paper: string, number?: number) =>
  `${paths.simulacros(paper)}${number ? `?pregunta=${number}` : ""}`;

type MockQuestionProps = {
  question: QuestionSummary;
  questions: QuestionSummary[];
  run: MockRun;
  timeLeft: string;
};

/** A question as the exam shows it. Once the mock is handed in, its solution too. */
export function MockQuestion(props: MockQuestionProps) {
  const body = createMemo(() => loadBody(props.question));
  const text = () => body().text[language()];
  const number = () => props.questions.indexOf(props.question) + 1;
  const finished = () => props.run.finishedAt !== undefined;
  const [sheetOpen, setSheetOpen] = createSignal(false);

  // A run keeps its order of options and its sheets, and another run gets new ones.
  const sitting = untrack(() => `${props.question.id}#mock${props.run.startedAt}`);
  const order = shuffledOrder(5, sitting);

  const { paper, id } = untrack(() => props.question);
  timeVisit((seconds) => addMockSeconds(paper, id, seconds));

  return (
    <div class="question">
      <Strip {...props} />
      <div class="question-form">
        <div class="question-place">
          <a class="question-area" href={mockHref(paper)}>
            {number()} de {props.questions.length}
          </a>
          <Show when={!finished()} fallback={<Verdict question={props.question} run={props.run} />}>
            <span>{props.timeLeft}</span>
          </Show>
          <LanguageToggle />
        </div>
        <h1 class="visually-hidden">Pregunta {number()}</h1>
        <div class="question-statement">
          <Content html={text().statement} />
        </div>
        <Options
          options={text().options}
          order={order}
          chosen={props.run.answers[id]}
          onChoose={(option) => answerMock(paper, id, option)}
          checked={finished()}
        />
        <Show when={finished()}>
          <section class="question-help">
            <h2>Solución</h2>
            <Content html={body().solution} />
            <ReportLink question={props.question} />
          </section>
        </Show>
        <div class="question-theory">
          <FormulasDrawer area={props.question.area} />
        </div>

        <div class="question-actions">
          <Show when={number() > 1}>
            <LinkButton variant="ghost" size="lg" href={mockHref(paper, number() - 1)}>
              Anterior
            </LinkButton>
          </Show>
          <SheetToggle open={sheetOpen()} onToggle={() => setSheetOpen((open) => !open)} />
          <Show
            when={number() < props.questions.length}
            fallback={
              <LinkButton variant="primary" size="lg" class="question-main" href={mockHref(paper)}>
                {finished() ? "Resultado" : "Revisar"}
              </LinkButton>
            }
          >
            <LinkButton
              variant="primary"
              size="lg"
              class="question-main"
              href={mockHref(paper, number() + 1)}
            >
              Siguiente
            </LinkButton>
          </Show>
        </div>
      </div>
      <aside class="question-sheet" data-open={sheetOpen() ? "" : undefined}>
        <Sheet question={sitting} />
      </aside>
    </div>
  );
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

function Verdict(props: { question: QuestionSummary; run: MockRun }) {
  const verdict = () => {
    if (props.question.annulled) return "Anulada";
    if (earnsMark(props.question, props.run)) return "Correcta";
    return isAnswered(props.question, props.run) ? "Incorrecta" : "En blanco";
  };
  return <span>{verdict()}</span>;
}

/** The forty questions as one spectrum. Each lights up when it is answered. */
function Strip(props: MockQuestionProps) {
  const lit = (question: QuestionSummary) =>
    props.run.finishedAt ? earnsMark(question, props.run) : isAnswered(question, props.run);
  return (
    <div class="mock-strip" aria-hidden="true">
      <For each={props.questions}>
        {(question) => (
          <span
            data-area={question.area}
            data-lit={lit(question) ? "" : undefined}
            data-current={question.id === props.question.id ? "" : undefined}
          />
        )}
      </For>
    </div>
  );
}
