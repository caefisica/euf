import { For } from "solid-js";

import { AREAS, type Area } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import styles from "./area-bands.module.css";
import { Spectrum } from "./spectrum.tsx";

/** The areas as one spectrum, each a link to its page. */
export function AreaBands(props: { class?: string }) {
  return (
    <nav class={[styles.bands, props.class]} aria-label="Áreas">
      <For each={AREAS}>{(area) => <Band area={area} />}</For>
    </nav>
  );
}

function Band(props: { area: Area }) {
  const questions = () => QUESTIONS.filter((question) => question.area === props.area.id);
  return (
    <a class={styles.band} href={paths.areas(props.area.id)}>
      <Spectrum class={styles.light} area={props.area.id} questions={questions()} />
      <span class={styles.name}>{props.area.name}</span>
      <span class={styles.count}>
        {tally(questions(), latest()).right} de {questions().length}
      </span>
    </a>
  );
}
