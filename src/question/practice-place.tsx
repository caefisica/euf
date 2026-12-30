import { anyPaperById } from "../content/problems.ts";
import type { QuestionSummary } from "../content/types.ts";
import type { Series } from "../navigation/addresses.ts";
import { dueReviews } from "../navigation/next.ts";
import { Spectrum } from "../spectrum/spectrum.tsx";
import { PaperDrawer } from "./paper-drawer.tsx";
import { QuestionPlace } from "./question-place.tsx";

type PracticePlaceProps = {
  question: QuestionSummary;
  /** The run of questions it was opened from. */
  series: Series | undefined;
};

/** The line over a question in practice: its paper, its area's light and the reviews left. */
export function PracticePlace(props: PracticePlaceProps) {
  return (
    <QuestionPlace
      original={props.question.originalLanguage}
      position={<PaperDrawer question={props.question} />}
      light={
        <Spectrum
          areas={[props.question.area]}
          questions={neighbours(props.question)}
          current={props.question.id}
        />
      }
      detail={props.series === "repaso" ? reviewsLeft() : undefined}
    />
  );
}

/** Counts the question on screen until it is answered. */
function reviewsLeft(): string {
  const count = dueReviews();
  if (!count) return "Último repaso";
  return count === 1 ? "Queda 1 repaso" : `Quedan ${count} repasos`;
}

/** The questions of the same area in the same paper. */
const neighbours = ({ paper, area }: QuestionSummary) =>
  anyPaperById(paper)!.questions.filter((question) => question.area === area);
