import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, onSettled, Show, untrack } from "solid-js";

import { loadBody, paperById, questionById } from "../content/papers.ts";
import { questionTitle } from "../content/titles.ts";
import type { QuestionSummary } from "../content/types.ts";
import { Actions } from "../parts/actions.tsx";
import { Content } from "../parts/content.tsx";
import { FlawNote } from "../parts/flaw-note.tsx";
import { HelpDrawer } from "../parts/help-drawer.tsx";
import { OFFICIAL, officialLetter, Options } from "../parts/options.tsx";
import { Pace } from "../parts/pace.tsx";
import { PageTitle } from "../parts/page-title.tsx";
import { PaperDrawer } from "../parts/paper-drawer.tsx";
import { QuestionDesk } from "../parts/question-desk.tsx";
import { QuestionPlace } from "../parts/question-place.tsx";
import { onPageKey } from "../parts/shortcuts.ts";
import { SolutionDrawer } from "../parts/solution-drawer.tsx";
import { Spectrum } from "../parts/spectrum.tsx";
import { ValuesNote } from "../parts/values-note.tsx";
import type { Outcome } from "../parts/verdict.tsx";
import {
  dueReviews,
  followingValues,
  nextHref,
  questionHref,
  seriesNamed,
  valuesNamed,
} from "../practice/links.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { attempts, latest, recordAttempt } from "../store/attempts.ts";
import { language } from "../store/preferences.ts";
import NotFound from "./not-found.tsx";

export default function QuestionPage() {
  const params = useParams<{ paper: string; code: string }>();
  const [search] = useSearchParams();
  const question = createMemo(() => questionById(`${params.paper}/${params.code}`));
  const values = createMemo(() => question() && valuesNamed(search["valores"], question()!));

  // Other values are another question: they start a new try.
  const shown = createMemo(() => {
    const asked = question();
    return asked && { question: asked, values: values()! };
  });
  return (
    <Show when={shown()} keyed fallback={<NotFound />}>
      {(asked) => <Practice question={asked.question} values={asked.values} />}
    </Show>
  );
}

/** One question, and its solution once it is answered.Each visit is a new try. */
function Practice(props: { question: QuestionSummary; values: number }) {
  const [search] = useSearchParams();
  const series = () => seriesNamed(search["serie"]);
  const body = createMemo(() => loadBody(props.question, props.values));
  const text = () => body().text[language()];
  const order = untrack(() => shuffledOrder(5, visitSeed(props.question.id)));

  const [chosen, setChosen] = createSignal<number>();
  const [outcome, setOutcome] = createSignal<Outcome>();
  const [hintsShown, setHintsShown] = createSignal(0);

  const stopwatch = startStopwatch();
  onSettled(() => stopwatch.stop);

  const answer = () => {
    if (outcome()) return;
    setOutcome(outcomeOf(props.question, chosen()));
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
          position={<PaperDrawer question={props.question} />}
          light={
            <Spectrum
              areas={[props.question.area]}
              questions={neighbours(props.question)}
              current={props.question.id}
            />
          }
          detail={series() === "repaso" ? reviewsLeft() : undefined}
        />
      }
      sheet={props.values ? `${props.question.id}#${props.values}` : props.question.id}
      figures={text().figures}
      outcome={outcome()}
      official={officialLetter(order)}
      onSubmit={answer}
      start={
        <Show
          when={outcome()}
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
            next={nextHref(props.question, series())}
          >
            <Pace seconds={latest().get(props.question.id)?.seconds ?? 0} />
            <Show when={props.question.otherValues}>
              <Actions>
                <LinkButton
                  href={questionHref(
                    props.question,
                    series(),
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
          when={outcome()}
          fallback={<AnswerButton blank={chosen() === undefined} onBlank={answer} />}
        >
          <NextLink href={nextHref(props.question, series())} />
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
        checked={outcome() !== undefined}
      />
    </QuestionDesk>
  );
}

function outcomeOf(question: QuestionSummary, chosen: number | undefined): Outcome {
  if (question.flawed) return "flawed";
  if (chosen === undefined) return "blank";
  return chosen === OFFICIAL ? "right" : "wrong";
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

/** Only a press gives up: Enter on an option checks nothing until one is chosen. */
function AnswerButton(props: { blank: boolean; onBlank: () => void }) {
  return (
    <Show
      when={props.blank}
      fallback={
        <Button type="submit" size="lg" variant="primary">
          Comprobar
        </Button>
      }
    >
      <Button type="button" size="lg" onClick={() => props.onBlank()}>
        No sé
      </Button>
    </Show>
  );
}

/** Takes the focus from the button it replaces, so Enter goes on. So does the right arrow. */
function NextLink(props: { href: string }) {
  const [link, setLink] = createSignal<HTMLAnchorElement>();
  createEffect(link, (element) => element?.focus({ preventScroll: true }));
  onPageKey((event) => {
    // Anywhere else the arrow may be scrolling a long formula.
    const isFree = event.target === document.body || event.target === link();
    if (event.key === "ArrowRight" && isFree) link()?.click();
  });
  return (
    <LinkButton ref={setLink} size="lg" variant="primary" href={props.href}>
      Siguiente
    </LinkButton>
  );
}
