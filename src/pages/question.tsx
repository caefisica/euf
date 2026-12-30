import { useParams, useSearchParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { anyQuestionById, isProblem } from "../content/problems.ts";
import { seriesNamed, valuesNamed } from "../navigation/addresses.ts";
import { PracticeQuestion } from "../question/practice-question.tsx";
import { WrittenProblem } from "../question/written-problem.tsx";
import NotFound from "./not-found.tsx";

export default function QuestionPage() {
  const params = useParams<{ paper: string; code: string }>();
  const [search] = useSearchParams();
  const question = createMemo(() => anyQuestionById(`${params.paper}/${params.code}`));
  const values = createMemo(() => question() && valuesNamed(search["valores"], question()!));
  const series = () => seriesNamed(search["serie"]);

  // Other values are another question: they start a new try.
  const shown = createMemo(() => {
    const asked = question();
    return asked && { question: asked, values: values()! };
  });
  return (
    <Show when={shown()} keyed fallback={<NotFound />}>
      {({ question: asked, values: askedValues }) =>
        isProblem(asked) ? (
          <WrittenProblem problem={asked} series={series()} />
        ) : (
          <PracticeQuestion question={asked} values={askedValues} series={series()} />
        )
      }
    </Show>
  );
}
