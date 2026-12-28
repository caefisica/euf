import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";

import { areaById } from "../content/areas.ts";
import { paperById } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { Lead } from "../parts/lead.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { QuestionList } from "../parts/question-list.tsx";
import { Section } from "../parts/section.tsx";
import { PaperSpectrum } from "../parts/spectrum.tsx";
import { mockHref } from "../practice/links.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function PaperPage() {
  const params = useParams(paths.pruebas);
  return (
    <Show when={paperById(params.paper)} fallback={<NotFound />}>
      {(paper) => (
        <PageLayout title={paper().title} light={<PaperSpectrum questions={paper().questions} />}>
          <Lead title={paper().title}>
            <p>
              <a href={paper().source}>Ver la prueba original (PDF)</a>
            </p>
            <Show when={MOCK_PAPERS.has(paper().id)}>
              <p>
                <a href={mockHref(paper().id)}>Hacerla como simulacro</a>
              </p>
            </Show>
          </Lead>
          <For each={asPrinted(paper().questions)}>
            {([area, questions]) => (
              <Section class="page" title={areaById(area)!.name}>
                <QuestionList questions={questions} />
              </Section>
            )}
          </For>
        </PageLayout>
      )}
    </Show>
  );
}

/** The questions of each area, the areas in the order the paper prints them. */
const asPrinted = (questions: QuestionSummary[]) => [
  ...Map.groupBy(questions, (question) => question.area),
];
