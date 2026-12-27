import "./listing.css";
import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";

import { areaById } from "../content/areas.ts";
import { paperById } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { QuestionList } from "../parts/question-list.tsx";
import { PaperSpectrum } from "../parts/spectrum.tsx";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function PaperPage() {
  const params = useParams(paths.pruebas);
  return (
    <Show when={paperById(params.paper)} fallback={<NotFound />}>
      {(paper) => (
        <div class="listing">
          <title>{`${paper().title}: EUF`}</title>
          <PaperSpectrum questions={paper().questions} />
          <header class="page">
            <h1>{paper().title}</h1>
            <p>
              <a href={paper().source}>Ver la prueba original (PDF)</a>
            </p>
            <Show when={MOCK_PAPERS.has(paper().id)}>
              <p>
                <a href={paths.simulacros(paper().id)}>Hacerla como simulacro</a>
              </p>
            </Show>
          </header>
          <For each={asPrinted(paper().questions)}>
            {([area, questions]) => (
              <section class="page">
                <h2>{areaById(area)!.name}</h2>
                <QuestionList questions={questions} />
              </section>
            )}
          </For>
        </div>
      )}
    </Show>
  );
}

/** The questions of each area, the areas in the order the paper prints them. */
const asPrinted = (questions: QuestionSummary[]) => [
  ...Map.groupBy(questions, (question) => question.area),
];
