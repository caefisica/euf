import { createMemo, For, Show } from "solid-js";

import type { AreaId, QuestionSummary } from "../content/types.ts";
import { outcomeOf, type Outcome } from "../practice/progress.ts";
import { SPAN, spectrumLines, type Line } from "../practice/spectrum.ts";
import { latest } from "../store/attempts.ts";
import styles from "./spectrum.module.css";

type SpectrumProps = {
  area: AreaId;
  questions: QuestionSummary[];
  /** The question on screen, whose line reaches out of the light. */
  current?: string;
  class?: string;
};

/**
 * An area's stretch of light, with dark lines for the questions still to
 * learn: whole when unseen, half when the last answer was wrong.
 */
export function Spectrum(props: SpectrumProps) {
  const lines = createMemo(() => spectrumLines(props.questions));
  const holdsCurrent = (line: Line) => line.questions.includes(props.current ?? "");
  const current = () => lines().find(holdsCurrent);
  const others = () => lines().filter((line) => !holdsCurrent(line));

  return (
    <div class={[styles.spectrum, props.class]} data-area={props.area} aria-hidden="true">
      <svg class={styles.lines} viewBox={`0 0 ${SPAN} 100`} preserveAspectRatio="none">
        <path
          d={others()
            .map((line) => strokeOf(line, darkness(line)))
            .join("")}
        />
        <Show when={current()}>
          {(line) => (
            <path
              class={styles.current}
              d={strokeOf(line(), 1)}
              style={{ transform: `scaleY(${darkness(line())})` }}
            />
          )}
        </Show>
      </svg>
      <Show when={current()}>
        {(line) => (
          <span
            class={styles.pointer}
            style={{
              left: `${((line().x + line().width / 2) / SPAN) * 100}%`,
              width: `${(line().width / SPAN) * 100}%`,
            }}
          />
        )}
      </Show>
    </div>
  );
}

const TO_LEARN: Record<Outcome, number> = { unseen: 1, wrong: 0.5, right: 0 };

/** How much of a line is still dark, from 0 to 1. */
function darkness({ questions }: Line): number {
  const total = questions.reduce((sum, id) => sum + TO_LEARN[outcomeOf(latest(), id)], 0);
  return total / questions.length;
}

const strokeOf = ({ x, width }: Line, part: number) =>
  part ? `M${x} 100v${-100 * part}h${width}v${100 * part}z` : "";

type SpectrumRowProps = {
  areas: AreaId[];
  questions: QuestionSummary[];
  class?: string;
};

/** The spectra of several areas, joined. */
export function SpectrumRow(props: SpectrumRowProps) {
  return (
    <div class={[styles.row, props.class]}>
      <For each={props.areas}>
        {(area) => (
          <Spectrum
            class={styles.part}
            area={area}
            questions={props.questions.filter((question) => question.area === area)}
          />
        )}
      </For>
    </div>
  );
}
