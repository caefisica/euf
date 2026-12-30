import { useParams, useSearchParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { questionById } from "../content/papers.ts";
import { seriesNamed, valuesNamed } from "../navigation/addresses.ts";
import { PracticeQuestion } from "../question/practice-question.tsx";
import NotFound from "./not-found.tsx";

export default function QuestionPage() {
  const params = useParams<{ paper: string; code: string }>();
  const [search] = useSearchParams();
  const question = createMemo(() => questionById(`${params.paper}/${params.code}`));
  const values = createMemo(() => question() && valuesNamed(search["valores"], question()!));

  // Other values are another question: they start a new try.
  const shown = createMemo(() => {
    const asked = question();
    return asked && { question: asked, values: values()! };
  });
  return (
    <Show when={shown()} keyed fallback={<NotFound />}>
      {(asked) => (
        <PracticeQuestion
          question={asked.question}
          values={asked.values}
          series={seriesNamed(search["serie"])}
        />
      )}
    </Show>
  );
}
