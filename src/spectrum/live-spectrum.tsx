import type { JSX } from "@solidjs/web";
import { createEffect, createMemo, createSignal, Show } from "solid-js";

import { AREA_IDS, topicById } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { anyQuestionById } from "../content/problems.ts";
import type { AreaId, QuestionSummary } from "../content/types.ts";
import { questionHref } from "../navigation/addresses.ts";
import { outcomeOf, type Outcome } from "../practice/progress.ts";
import { lineAt, spectrumLines, type Line } from "../practice/spectrum.ts";
import { latest } from "../store/attempts.ts";
import styles from "./live-spectrum.module.css";
import { Spectrum } from "./spectrum.tsx";

type LiveSpectrumProps = {
  /** The areas side by side. */
  areas: AreaId[];
  questions: QuestionSummary[];
  /** How many lines an area can have: fewer where it is narrow. */
  most?: number;
  class?: string;
};

/** The spectrum of the whole site, for a page about no question in particular. */
export function WholeSpectrum(props: { most?: number; class?: string }) {
  return (
    <LiveSpectrum class={props.class} areas={AREA_IDS} questions={QUESTIONS} most={props.most} />
  );
}

type LinkEvent = PointerEvent & { currentTarget: HTMLAnchorElement };

/**
 * A spectrum whose lines open their questions. A mouse or a pen reads the line
 * under it and opens it with a click. A finger reads lines as it slides, and opens the
 * last one with a tap on its label.
 *
 * Every question is also in a list somewhere, so the keyboard and screen
 * readers skip this one.
 */
export function LiveSpectrum(props: LiveSpectrumProps) {
  const lines = createMemo(() => spectrumLines(props.areas, props.questions, props.most));
  const [picked, setPicked] = createSignal<number>();
  const [byTouch, setByTouch] = createSignal(false);
  const [link, setLink] = createSignal<HTMLAnchorElement>();
  const question = createMemo(() => {
    const line = lines()[picked() ?? -1];
    return line && toLearnFirst(line);
  });

  // The label can appear under a finger that is still down, so what counts is
  // where the press began and not where its click lands.
  let opensOnClick = false;

  const pick = (event: LinkEvent) => {
    const box = event.currentTarget.getBoundingClientRect();
    setByTouch(event.pointerType === "touch");
    setPicked(lineAt(lines().length, (event.clientX - box.left) / box.width));
  };

  const press = (event: LinkEvent) => {
    opensOnClick = event.pointerType !== "touch" || isOnLabel(event);
    if (!isOnLabel(event)) pick(event);
  };

  const open: JSX.EventHandler<HTMLAnchorElement, MouseEvent> = (event) => {
    if (!opensOnClick) event.preventDefault();
  };

  // What a finger picked stays until it touches something else.
  createEffect(
    () => (picked() !== undefined && byTouch() ? link() : undefined),
    (element) => {
      if (!element) return;
      const dismiss = (event: PointerEvent) => {
        if (!element.contains(event.target as Node)) setPicked(undefined);
      };
      document.addEventListener("pointerdown", dismiss);
      return () => document.removeEventListener("pointerdown", dismiss);
    },
  );

  return (
    <a
      ref={setLink}
      class={[styles.light, props.class]}
      href={question() && questionHref(question()!)}
      tabindex="-1"
      aria-hidden="true"
      draggable="false"
      onPointerDown={press}
      onPointerMove={pick}
      onPointerLeave={(event) => event.pointerType !== "touch" && setPicked(undefined)}
      onPointerCancel={() => setPicked(undefined)}
      onClick={open}
    >
      <Spectrum
        class={styles.lines}
        areas={props.areas}
        questions={props.questions}
        most={props.most}
        picked={picked()}
      />
      <Show when={question()}>
        {(shown) => (
          <span
            class={styles.label}
            style={{ "--_at": `${((picked()! + 0.5) / lines().length) * 100}%` }}
          >
            <span class={styles.title}>{shown().title}</span>
            <span class={styles.detail}>{detailOf(shown())}</span>
          </span>
        )}
      </Show>
    </a>
  );
}

const isOnLabel = (event: Event) =>
  event.target instanceof Element && event.target.closest(`.${styles.label}`) !== null;

/** The question of a line to open: one still to learn, if there is any. */
function toLearnFirst({ marks }: Line): QuestionSummary {
  const toLearn = marks.find(
    ({ question, part }) => outcomeOf(latest(), question, part) !== "right",
  );
  return anyQuestionById((toLearn ?? marks[0]!).question)!;
}

const OUTCOME: Record<Outcome, string[]> = { unseen: [], right: ["bien"], wrong: ["mal"] };

const detailOf = (question: QuestionSummary) =>
  [
    topicById(question.topics[0]!)?.name,
    question.paper,
    ...OUTCOME[outcomeOf(latest(), question.id)],
  ].join(" · ");
