import "./question.css";
import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, onSettled, Show, untrack } from "solid-js";

import { areaById, topicById } from "../content/areas.ts";
import { loadBody, paperById, questionById } from "../content/papers.ts";
import type { Language, QuestionSummary } from "../content/types.ts";
import { Content } from "../parts/content.tsx";
import { Options } from "../parts/options.tsx";
import { Sheet } from "../parts/sheet.tsx";
import { Spectrum } from "../parts/spectrum.tsx";
import { TheoryDrawer } from "../parts/theory.tsx";
import { nextHref, seriesNamed } from "../practice/links.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { paths } from "../router.ts";
import { attempts, recordAttempt } from "../store/attempts.ts";
import { language, setLanguage } from "../store/preferences.ts";
import NotFound from "./not-found.tsx";

export default function QuestionPage() {
  const params = useParams<{ paper: string; code: string }>();
  const question = createMemo(() => questionById(`${params.paper}/${params.code}`));
  return (
    <Show when={question()} keyed fallback={<NotFound />}>
      {(shown) => (
        <div class="question">
          <title>{`${shown.title}: EUF`}</title>
          <Spectrum area={shown.area} questions={neighbours(shown)} current={shown.id} />
          <Practice question={shown} />
        </div>
      )}
    </Show>
  );
}

/** The questions of the same area in the same paper. */
const neighbours = ({ paper, area }: QuestionSummary) =>
  paperById(paper)!.questions.filter((question) => question.area === area);

/** One question from its statement to its solution. Each visit is a new try. */
function Practice(props: { question: QuestionSummary }) {
  const [search] = useSearchParams();
  const body = createMemo(() => loadBody(props.question));
  const text = () => body().text[language()];
  const order = untrack(() => shuffledOrder(5, visitSeed(props.question.id)));

  const [chosen, setChosen] = createSignal<number>();
  const [outcome, setOutcome] = createSignal<"right" | "wrong">();
  const [hintsShown, setHintsShown] = createSignal(0);
  const [sheetOpen, setSheetOpen] = createSignal(false);

  const stopwatch = startStopwatch();
  onSettled(() => stopwatch.stop);

  const answer = () => {
    const right = chosen() === 0;
    setOutcome(right ? "right" : "wrong");
    recordAttempt({
      question: props.question.id,
      right,
      at: Date.now(),
      hints: hintsShown(),
      seconds: stopwatch.seconds(),
    });
  };

  return (
    <>
      <form
        class="question-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!outcome()) answer();
        }}
      >
        <Place question={props.question} />
        <h1 class="visually-hidden">{props.question.title}</h1>
        <div class="question-statement">
          <Content html={text().statement} />
        </div>
        <Options
          options={text().options}
          order={order}
          chosen={chosen()}
          onChoose={setChosen}
          checked={outcome() !== undefined}
        />

        <Show when={hintsShown() > 0}>
          <section class="question-help" aria-live="polite">
            <h2>Pistas</h2>
            <For each={body().hints.slice(0, hintsShown())}>
              {(hint) => <Content html={hint} />}
            </For>
          </section>
        </Show>
        <Show when={outcome()}>
          <section class="question-help">
            <h2>Solución</h2>
            <Content html={body().solution} />
          </section>
        </Show>
        <div class="question-theory">
          <span>Teoría</span>
          <div class="question-theory-topics">
            <For each={props.question.topics}>
              {(topic) => <TheoryDrawer topic={topicById(topic)!} />}
            </For>
          </div>
        </div>

        <div class="question-actions" data-outcome={outcome()}>
          <Show
            when={outcome()}
            fallback={
              <>
                <Show when={hintsShown() < body().hints.length}>
                  <Button
                    type="button"
                    size="lg"
                    variant="ghost"
                    onClick={() => setHintsShown((shown) => shown + 1)}
                  >
                    {hintsShown() ? "Otra pista" : "Pista"}
                  </Button>
                </Show>
                <SheetToggle open={sheetOpen()} onToggle={() => setSheetOpen((open) => !open)} />
                <Button
                  type="submit"
                  size="lg"
                  class="question-main"
                  variant={chosen() === undefined ? "secondary" : "primary"}
                >
                  {chosen() === undefined ? "No sé" : "Comprobar"}
                </Button>
              </>
            }
          >
            {(result) => (
              <>
                <span class="question-verdict" role="status">
                  {result() === "right" ? "Correcto" : "Incorrecto"}
                </span>
                <SheetToggle open={sheetOpen()} onToggle={() => setSheetOpen((open) => !open)} />
                <NextLink href={nextHref(props.question, seriesNamed(search["serie"]))} />
              </>
            )}
          </Show>
        </div>
      </form>
      <aside class="question-sheet" data-open={sheetOpen() ? "" : undefined}>
        <Sheet question={props.question.id} />
      </aside>
    </>
  );
}

/** Every try shows the options in another order. */
const visitSeed = (question: string) =>
  `${question}#${attempts().filter((attempt) => attempt.question === question).length}`;

const OTHER_LANGUAGE: Record<Language, { value: Language; label: string }> = {
  pt: { value: "es", label: "Español" },
  es: { value: "pt", label: "Português" },
};

const other = () => OTHER_LANGUAGE[language()];

/** Where the question comes from, and the other language to read it in. */
function Place(props: { question: QuestionSummary }) {
  return (
    <div class="question-place">
      <a class="question-area" href={paths.areas(props.question.area)}>
        {areaById(props.question.area)!.name}
      </a>
      <a href={paths.pruebas(props.question.paper)}>
        {props.question.paper} · {props.question.number}
      </a>
      <Button type="button" variant="ghost" onClick={() => setLanguage(other().value)}>
        {other().label}
      </Button>
    </div>
  );
}

function SheetToggle(props: { open: boolean; onToggle: () => void }) {
  return (
    <Button
      type="button"
      size="lg"
      variant="ghost"
      class="question-sheet-toggle"
      aria-expanded={props.open ? "true" : "false"}
      onClick={() => props.onToggle()}
    >
      Hoja
    </Button>
  );
}

/** Takes the focus from the button it replaces, so Enter goes on. */
function NextLink(props: { href: string }) {
  const [link, setLink] = createSignal<HTMLAnchorElement>();
  createEffect(link, (element) => element?.focus({ preventScroll: true }));
  return (
    <LinkButton ref={setLink} size="lg" class="question-main" variant="primary" href={props.href}>
      Siguiente
    </LinkButton>
  );
}
