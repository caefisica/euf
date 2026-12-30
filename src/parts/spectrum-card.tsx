import { For } from "solid-js";

import { AREAS } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import { WholeSpectrum } from "./live-spectrum.tsx";
import styles from "./spectrum-card.module.css";

/** The glow of a reader who starts, and how much more there is to earn. */
const FIRST_GLOW = 0.25;
const EARNED_GLOW = 0.45;

const counts = () => tally(QUESTIONS, latest());

/**
 * The whole spectrum on a card, over links to the areas. The glow behind it
 * grows with what the reader has learned.
 */
export function SpectrumCard(props: { class?: string }) {
  const glow = () => FIRST_GLOW + EARNED_GLOW * (counts().right / QUESTIONS.length);
  return (
    <div class={[styles.lamp, props.class]}>
      <div class={styles.glow} style={{ opacity: glow() }} aria-hidden="true">
        <For each={AREAS}>{(area) => <span data-area={area.id} />}</For>
      </div>
      <div class={styles.card}>
        <div class={styles.light} data-new={counts().unseen === QUESTIONS.length ? "" : undefined}>
          <WholeSpectrum />
        </div>
        <nav class={styles.areas} aria-label="Áreas">
          <For each={AREAS}>
            {(area) => {
              const questions = QUESTIONS.filter((question) => question.area === area.id);
              return (
                <a class={styles.area} href={paths.areas(area.id)}>
                  <span>{area.name}</span>
                  <span class={styles.count}>
                    {tally(questions, latest()).right} de {questions.length}
                  </span>
                </a>
              );
            }}
          </For>
        </nav>
      </div>
    </div>
  );
}
