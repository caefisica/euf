import { createMemo, For } from "solid-js";

import type { AreaId, QuestionSummary } from "../content/types.ts";
import { outcomeOf, type Outcome } from "../practice/progress.ts";
import { spectrumLines, type Line } from "../practice/spectrum.ts";
import { latest } from "../store/attempts.ts";
import styles from "./spectrum.module.css";

type SpectrumProps = {
  /** The areas side by side. */
  areas: AreaId[];
  questions: QuestionSummary[];
  /** How many lines an area can have: fewer where it is narrow. */
  most?: number;
  /** The question on screen, whose line stands out from the light. */
  current?: string;
  /** The line under the pointer, which rises with those beside it. */
  picked?: number;
  class?: string;
};

/**
 * A line of light for each question or part of a written problem, or for a few
 * when there are many. A line starts pale. It grows and takes on its colour as
 * they are learned, and it is short while their last answers are wrong.
 */
export function Spectrum(props: SpectrumProps) {
  const lines = createMemo(() => spectrumLines(props.areas, props.questions, props.most));
  return (
    <div class={[styles.spectrum, props.class]} aria-hidden="true">
      <For each={lines()}>
        {(line, index) => (
          <span
            class={styles.line}
            data-area={line.area}
            data-current={
              line.marks.some(({ question }) => question === props.current) ? "" : undefined
            }
            style={{
              "--_place": `${line.place * 100}%`,
              "--_colour": `${average(line, COLOUR) * 100}%`,
              "--_level": average(line, LEVEL),
              "--_lift": props.picked === undefined ? 1 : lift(index() - props.picked),
            }}
          />
        )}
      </For>
    </div>
  );
}

const COLOUR: Record<Outcome, number> = { unseen: 0.4, wrong: 0.75, right: 1 };
const LEVEL: Record<Outcome, number> = { unseen: 0.55, wrong: 0.3, right: 0.85 };

const average = ({ marks }: Line, values: Record<Outcome, number>) =>
  marks.reduce((sum, { question, part }) => sum + values[outcomeOf(latest(), question, part)], 0) /
  marks.length;

/** How much a line grows, by how many lines away from the pointer it is. */
const lift = (distance: number) => 1 + 0.4 * Math.exp(-(distance ** 2) / 10);
