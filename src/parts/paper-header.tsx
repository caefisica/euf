import { LinkButton } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

import type { Paper } from "../content/types.ts";
import { mockHref, questionHref } from "../practice/links.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { missesIn, outcomeOf, tally } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";
import styles from "./paper-header.module.css";

/** A paper's name, how far the reader is, and the ways to work through it. */
export function PaperHeader(props: { paper: Paper; class?: string }) {
  const counts = () => tally(props.paper.questions, latest());
  const isUntouched = () => counts().unseen === props.paper.questions.length;
  const isMock = () => MOCK_PAPERS.has(props.paper.id);
  /** A paper kept for a mock is worth more as one while nobody has read it. */
  const startsAsMock = () => isMock() && isUntouched();

  const firstUnseen = () =>
    props.paper.questions.find(({ id }) => outcomeOf(latest(), id) === "unseen");
  const firstMiss = () => missesIn(props.paper.questions, latest())[0];

  /** Goes on where the paper was left, and once all of it is answered, over the misses. */
  const resume = () => {
    const unseen = firstUnseen();
    if (unseen) return { label: unseenLabel(), href: questionHref(unseen) };
    const miss = firstMiss();
    return miss && { label: "Repasar las malas", href: questionHref(miss, "malas") };
  };
  const unseenLabel = () => {
    if (!isUntouched()) return "Continuar";
    return isMock() ? "Practicar" : "Empezar";
  };

  const MockLink = () => (
    <Show when={isMock()}>
      <LinkButton
        variant={startsAsMock() ? "primary" : "secondary"}
        href={mockHref(props.paper.id)}
      >
        Simulacro
      </LinkButton>
    </Show>
  );

  const ResumeLink = () => (
    <Show when={resume()}>
      {(way) => (
        <LinkButton variant={startsAsMock() ? "secondary" : "primary"} href={way().href}>
          {way().label}
        </LinkButton>
      )}
    </Show>
  );

  return (
    <header class={[styles.header, props.class]}>
      <h1 class={styles.title}>Prueba {props.paper.id}</h1>
      <p class={styles.count}>
        {counts().right} de {props.paper.questions.length} bien
      </p>
      <div class={styles.actions}>
        {/* The main one is first. */}
        <Show
          when={startsAsMock()}
          fallback={
            <>
              <ResumeLink />
              <MockLink />
            </>
          }
        >
          <MockLink />
          <ResumeLink />
        </Show>
        <LinkButton variant="ghost" href={props.paper.source}>
          PDF original
        </LinkButton>
      </div>
    </header>
  );
}
