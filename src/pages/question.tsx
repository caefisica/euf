import "./question.css";
import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { SegmentedControl } from "@risinghq/ui/solid/choice";
import { useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, Show, untrack } from "solid-js";

import { areaById, topicById } from "../content/areas.ts";
import { loadBody, questionById } from "../content/papers.ts";
import type { Language, QuestionSummary } from "../content/types.ts";
import { Content } from "../parts/content.tsx";
import { Options } from "../parts/options.tsx";
import { Sheet } from "../parts/sheet.tsx";
import { TheoryDrawer } from "../parts/theory.tsx";
import { nextHref } from "../practice/links.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { paths } from "../router.ts";
import { attempts, recordAttempt } from "../store/attempts.ts";
import { language, setLanguage } from "../store/preferences.ts";
import NotFound from "./not-found.tsx";

export default function QuestionPage() {
  const params = useParams<{ paper: string; code: string }>();
  const question = createMemo(() => questionById(`${params.paper}/${params.code}`));
  return (
    <Show when={question()} keyed fallback={<NotFound />}>
      {(shown) => <Practice question={shown} />}
    </Show>
  );
}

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

  const answer = (option: number | undefined) => {
    const right = option === 0;
    setChosen(option);
    setOutcome(right ? "right" : "wrong");
    recordAttempt({ question: props.question.id, right, at: Date.now() });
  };

  return (
    <div class="page question">
      <title>{`${props.question.title}: EUF`}</title>
      <form
        class="question-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (chosen() !== undefined && !outcome()) answer(chosen());
        }}
      >
        <Place question={props.question} />
        <h1 class="visually-hidden">{props.question.title}</h1>
        <Content html={text().statement} />
        <Options
          options={text().options}
          order={order}
          chosen={chosen()}
          onChoose={setChosen}
          checked={outcome() !== undefined}
        />
        <div class="question-theory">
          <span>Teoría:</span>
          <For each={props.question.topics}>
            {(topic) => <TheoryDrawer topic={topicById(topic)!} />}
          </For>
        </div>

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

        <div class="question-actions">
          <Show
            when={outcome()}
            fallback={
              <>
                <Show when={hintsShown() < body().hints.length}>
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => setHintsShown((shown) => shown + 1)}
                  >
                    {hintsShown() ? "Otra pista" : "Pista"}
                  </Button>
                </Show>
                <Button type="button" size="lg" variant="ghost" onClick={() => answer(undefined)}>
                  No sé
                </Button>
                <SheetToggle open={sheetOpen()} onToggle={() => setSheetOpen((open) => !open)} />
                <Button type="submit" size="lg" variant="primary" disabled={chosen() === undefined}>
                  Comprobar
                </Button>
              </>
            }
          >
            {(result) => (
              <>
                <Verdict outcome={result()} />
                <SheetToggle open={sheetOpen()} onToggle={() => setSheetOpen((open) => !open)} />
                <NextLink href={nextHref(props.question, search["serie"] === "practica")} />
              </>
            )}
          </Show>
        </div>
      </form>
      <aside class="question-sheet" data-open={sheetOpen() ? "" : undefined}>
        <Sheet question={props.question.id} />
      </aside>
    </div>
  );
}

/** Every try shows the options in another order. */
const visitSeed = (question: string) =>
  `${question}#${attempts().filter((attempt) => attempt.question === question).length}`;

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "pt", label: "Português" },
  { value: "es", label: "Español" },
];

/** Where the question comes from, and the language to read it in. */
function Place(props: { question: QuestionSummary }) {
  return (
    <div class="question-place">
      <span>
        <a href={paths.pruebas(props.question.paper)}>{props.question.paper}</a>, pregunta{" "}
        {props.question.number}.{" "}
        <a href={paths.areas(props.question.area)}>{areaById(props.question.area)!.name}</a>
      </span>
      <SegmentedControl
        aria-label="Idioma de la pregunta"
        options={LANGUAGES}
        value={language()}
        onValueChange={(value) => value && setLanguage(value as Language)}
      />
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

function Verdict(props: { outcome: "right" | "wrong" }) {
  return (
    <span class="question-verdict" role="status" data-outcome={props.outcome}>
      {props.outcome === "right" ? "Correcto" : "Incorrecto"}
    </span>
  );
}

/** Takes the focus from the button it replaces, so Enter goes on. */
function NextLink(props: { href: string }) {
  const [link, setLink] = createSignal<HTMLAnchorElement>();
  createEffect(link, (element) => element?.focus({ preventScroll: true }));
  return (
    <LinkButton ref={setLink} size="lg" variant="primary" href={props.href}>
      Siguiente
    </LinkButton>
  );
}
