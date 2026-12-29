import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { useParams, useSearchParams } from "@solidjs/router";
import { ArrowDown, Lightbulb } from "lucide";
import { createEffect, createMemo, createSignal, onSettled, Show, untrack } from "solid-js";

import { areaById, topicById } from "../content/areas.ts";
import { loadBody, paperById, questionById } from "../content/papers.ts";
import { questionTitle } from "../content/titles.ts";
import type { QuestionSummary } from "../content/types.ts";
import { ActionIcon } from "../parts/action-icon.tsx";
import { Actions } from "../parts/actions.tsx";
import { Content } from "../parts/content.tsx";
import { FlawNote } from "../parts/flaw-note.tsx";
import { FormulasDrawer } from "../parts/formulas.tsx";
import { Hints } from "../parts/hints.tsx";
import { KeyHint } from "../parts/key-hint.tsx";
import { Options } from "../parts/options.tsx";
import { OtherOptions } from "../parts/other-options.tsx";
import { Pace } from "../parts/pace.tsx";
import { PageTitle } from "../parts/page-title.tsx";
import { PaperDrawer } from "../parts/paper-drawer.tsx";
import { QuestionDesk } from "../parts/question-desk.tsx";
import { QuestionHelp } from "../parts/question-help.tsx";
import { QuestionPlace } from "../parts/question-place.tsx";
import { ReportLink } from "../parts/report-link.tsx";
import { onPageKey } from "../parts/shortcuts.ts";
import { Spectrum } from "../parts/spectrum.tsx";
import { TheoryDrawer } from "../parts/theory.tsx";
import { ValuesNote } from "../parts/values-note.tsx";
import { VideoLinks } from "../parts/video-links.tsx";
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
import { paths } from "../router.ts";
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

/** One question from its statement to its solution. Each visit is a new try. */
function Practice(props: { question: QuestionSummary; values: number }) {
  const [search] = useSearchParams();
  const series = () => seriesNamed(search["serie"]);
  const body = createMemo(() => loadBody(props.question, props.values));
  const text = () => body().text[language()];
  const order = untrack(() => shuffledOrder(5, visitSeed(props.question.id)));

  const [chosen, setChosen] = createSignal<number>();
  const [outcome, setOutcome] = createSignal<"right" | "wrong">();
  const [hintsShown, setHintsShown] = createSignal(0);
  const [solution, setSolution] = createSignal<HTMLElement>();

  const stopwatch = startStopwatch();
  onSettled(() => stopwatch.stop);

  const answer = () => {
    if (outcome()) return;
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
    <QuestionDesk
      light={
        <Spectrum
          area={props.question.area}
          questions={neighbours(props.question)}
          current={props.question.id}
        />
      }
      place={
        <QuestionPlace
          parent={{
            name: areaById(props.question.area)!.name,
            href: paths.areas(props.question.area),
          }}
          position={<PaperDrawer question={props.question} />}
          detail={series() === "repaso" ? reviewsLeft() : undefined}
        />
      }
      sheet={props.values ? `${props.question.id}#${props.values}` : props.question.id}
      figures={text().figures}
      outcome={outcome()}
      onSubmit={answer}
      links={
        <>
          <TheoryDrawer topics={props.question.topics.map((topic) => topicById(topic)!)} />
          <FormulasDrawer area={props.question.area} />
        </>
      }
      start={
        <Show
          when={outcome()}
          fallback={
            <Show when={hintsShown() < body().hints.length}>
              <Button type="button" onClick={() => setHintsShown((shown) => shown + 1)}>
                <ActionIcon icon={Lightbulb} />
                {hintsShown() ? `Pista ${hintsShown() + 1}` : "Pista"}
              </Button>
            </Show>
          }
        >
          <Button type="button" onClick={() => solution()?.scrollIntoView()}>
            <ActionIcon icon={ArrowDown} />
            Solución
          </Button>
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
        reasons={body().reasons}
      />

      <Show when={hintsShown() > 0}>
        <Hints hints={body().hints.slice(0, hintsShown())} />
      </Show>
      <Show when={outcome()}>
        <QuestionHelp ref={setSolution} title="Solución">
          <Pace seconds={latest().get(props.question.id)?.seconds ?? 0} />
          <Content html={body().solution} />
          <OtherOptions
            options={text().options}
            order={order}
            chosen={chosen()}
            reasons={body().reasons}
          />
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
          <VideoLinks videos={body().videos} />
          <ReportLink question={props.question} />
        </QuestionHelp>
      </Show>
    </QuestionDesk>
  );
}

/** Counts the question on screen until it is answered. */
function reviewsLeft(): string {
  const count = dueReviews();
  if (!count) return "Era el último";
  return count === 1 ? "Queda 1" : `Quedan ${count}`;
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
          <KeyHint>↵</KeyHint>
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
      <KeyHint>→</KeyHint>
    </LinkButton>
  );
}
