import { Icon } from "@risinghq/ui/solid/icon";
import type { JSX } from "@solidjs/web";
import { For } from "solid-js";
import check from "tabler:check";
import x from "tabler:x";

import styles from "./introduction.module.css";

/** What the site does, in three steps, for someone who has answered nothing yet. */
export function Introduction(props: { class?: string }) {
  return (
    <ol class={[styles.steps, props.class]}>
      <Step title="Responde una pregunta" picture={<Answering />}>
        Son las del EUF, de 2020 a 2026.
      </Step>
      <Step title="Mira la solución" picture={<Explaining />}>
        Paso a paso, y por qué falla cada opción.
      </Step>
      <Step title="Repasa las que fallaste" picture={<Learning />}>
        Vuelven al día siguiente. Al acertar, su línea toma color.
      </Step>
    </ol>
  );
}

function Step(props: { title: string; picture: JSX.Element; children: JSX.Element }) {
  return (
    <li class={styles.step}>
      <div class={styles.picture} aria-hidden="true">
        {props.picture}
      </div>
      <h2 class={styles.title}>{props.title}</h2>
      <p class={styles.text}>{props.children}</p>
    </li>
  );
}

const Answering = () => (
  <>
    <Option letter="A" width="55%" />
    <Option letter="B" width="70%" isChosen />
    <Option letter="C" width="45%" />
  </>
);

function Option(props: { letter: string; width: string; isChosen?: boolean }) {
  return (
    <span class={styles.option} data-chosen={props.isChosen ? "" : undefined}>
      <span class={styles.letter}>{props.letter}</span>
      <span class={styles.words} style={{ width: props.width }} />
    </span>
  );
}

const Explaining = () => (
  <>
    <Reason verdict="right" width="80%" />
    <Reason verdict="wrong" width="60%" />
    <Reason verdict="wrong" width="70%" />
  </>
);

function Reason(props: { verdict: "right" | "wrong"; width: string }) {
  return (
    <span class={styles.option}>
      <span class={styles.letter} data-verdict={props.verdict}>
        <Icon icon={props.verdict === "right" ? check : x} />
      </span>
      <span class={styles.words} style={{ width: props.width }} />
    </span>
  );
}

/** A few lines of the spectrum: the area of each, and whether it is learned. */
const LIGHT = [
  ["termica", false],
  ["termica", true],
  ["mecanica", true],
  ["mecanica", false],
  ["electromagnetismo", true],
  ["electromagnetismo", true],
  ["moderna", false],
  ["moderna", true],
  ["cuantica", true],
  ["cuantica", false],
] as const;

const Learning = () => (
  <span class={styles.light}>
    <For each={LIGHT}>
      {([area, isLearned]) => (
        <span class={styles.line} data-area={area} data-learned={isLearned ? "" : undefined} />
      )}
    </For>
  </span>
);
