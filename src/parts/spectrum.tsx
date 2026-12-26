import "./spectrum.css";
import { createMemo, For, Show } from "solid-js";

import { AREAS } from "../content/areas.ts";
import type { AreaId, QuestionSummary } from "../content/types.ts";
import { outcomeOf, type Outcome } from "../practice/progress.ts";
import { SPAN, spectrumLines, type Line } from "../practice/spectrum.ts";
import { latest } from "../store/attempts.ts";

type SpectrumProps = {
  area: AreaId;
  questions: QuestionSummary[];
  /** The question on screen, pointed at from below. */
  current?: string;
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
    <div class="spectrum" data-area={props.area} aria-hidden="true">
      <svg viewBox={`0 0 ${SPAN} 100`} preserveAspectRatio="none">
        <path
          d={others()
            .map((line) => strokeOf(line, darkness(line)))
            .join("")}
        />
        <Show when={current()}>
          {(line) => (
            <path d={strokeOf(line(), 1)} style={{ transform: `scaleY(${darkness(line())})` }} />
          )}
        </Show>
      </svg>
      <Show when={current()}>
        {(line) => (
          <span
            class="spectrum-pointer"
            style={{ left: `${((line().x + line().width / 2) / SPAN) * 100}%` }}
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

/** A paper's own spectrum, with the stretch of each area it asks about. */
export function PaperSpectrum(props: { questions: QuestionSummary[] }) {
  return (
    <div class="spectrum-row">
      <For each={AREAS}>
        {(area) => (
          <Spectrum
            area={area.id}
            questions={props.questions.filter((question) => question.area === area.id)}
          />
        )}
      </For>
    </div>
  );
}
