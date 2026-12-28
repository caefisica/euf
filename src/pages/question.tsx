import { Button, LinkButton } from "@risinghq/ui/solid/button";
import { useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, onSettled, Show, untrack } from "solid-js";

import { areaById, topicById } from "../content/areas.ts";
import { loadBody, paperById, questionById } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { Content } from "../parts/content.tsx";
import { FormulasDrawer } from "../parts/formulas.tsx";
import { Options } from "../parts/options.tsx";
import { QuestionDesk } from "../parts/question-desk.tsx";
import { QuestionHelp } from "../parts/question-help.tsx";
import { QuestionPlace } from "../parts/question-place.tsx";
import { ReadingLinks } from "../parts/reading-links.tsx";
import { ReportLink } from "../parts/report-link.tsx";
import { Spectrum } from "../parts/spectrum.tsx";
import { TheoryDrawer } from "../parts/theory.tsx";
import { VideoLinks } from "../parts/video-links.tsx";
import { nextHref, seriesNamed } from "../practice/links.ts";
import { shuffledOrder } from "../practice/shuffle.ts";
import { startStopwatch } from "../practice/stopwatch.ts";
import { paths } from "../router.ts";
import { attempts, recordAttempt } from "../store/attempts.ts";
import { language } from "../store/preferences.ts";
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
      sheet={props.question.id}
      outcome={outcome()}
      onSubmit={answer}
      start={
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
      }
      main={
        <Show when={outcome()} fallback={<AnswerButton blank={chosen() === undefined} />}>
          <NextLink href={nextHref(props.question, seriesNamed(search["serie"]))} />
        </Show>
      }
    >
      <title>{`${props.question.title}: EUF`}</title>
      <QuestionPlace
        name={areaById(props.question.area)!.name}
        href={paths.areas(props.question.area)}
        detail={`${props.question.paper} · ${props.question.number}`}
        detailHref={paths.pruebas(props.question.paper)}
      />
      <h1 class="visually-hidden">{props.question.title}</h1>
      <Content size="large" html={text().statement} />
      <Options
        options={text().options}
        order={order}
        chosen={chosen()}
        onChoose={setChosen}
        checked={outcome() !== undefined}
      />

      <Show when={hintsShown() > 0}>
        <QuestionHelp title="Pistas" live>
          <For each={body().hints.slice(0, hintsShown())}>{(hint) => <Content html={hint} />}</For>
        </QuestionHelp>
      </Show>
      <Show when={outcome()}>
        <QuestionHelp title="Solución">
          <Content html={body().solution} />
          <VideoLinks videos={body().videos} />
          <ReportLink question={props.question} />
        </QuestionHelp>
      </Show>
      <ReadingLinks label="Teoría">
        <For each={props.question.topics}>
          {(topic) => <TheoryDrawer topic={topicById(topic)!} />}
        </For>
        <FormulasDrawer area={props.question.area} />
      </ReadingLinks>
    </QuestionDesk>
  );
}

/** The questions of the same area in the same paper. */
const neighbours = ({ paper, area }: QuestionSummary) =>
  paperById(paper)!.questions.filter((question) => question.area === area);

/** Every try shows the options in another order. */
const visitSeed = (question: string) =>
  `${question}#${attempts().filter((attempt) => attempt.question === question).length}`;

function AnswerButton(props: { blank: boolean }) {
  return (
    <Button type="submit" size="lg" variant={props.blank ? "secondary" : "primary"}>
      {props.blank ? "No sé" : "Comprobar"}
    </Button>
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
