import { LinkButton } from "@risinghq/ui/solid/button";
import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";

import { AREA_IDS, areaById } from "../content/areas.ts";
import { paperById } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { Actions } from "../parts/actions.tsx";
import { Lead } from "../parts/lead.tsx";
import { LiveSpectrum } from "../parts/live-spectrum.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { QuestionList } from "../parts/question-list.tsx";
import { Section } from "../parts/section.tsx";
import { VideoLinks } from "../parts/video-links.tsx";
import { mockHref } from "../practice/links.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function PaperPage() {
  const params = useParams(paths.pruebas);
  return (
    <Show when={paperById(params.paper)} fallback={<NotFound />}>
      {(paper) => (
        <PageLayout
          title={`Prueba ${paper().id}`}
          light={<LiveSpectrum areas={AREA_IDS} questions={paper().questions} />}
        >
          <Lead title={`Prueba ${paper().id}`}>
            <p>{paper().title}</p>
          </Lead>
          <Actions class="page">
            <Show when={MOCK_PAPERS.has(paper().id)}>
              <LinkButton variant="primary" href={mockHref(paper().id)}>
                Hacer como simulacro
              </LinkButton>
            </Show>
            <LinkButton href={paper().source}>Prueba original (PDF)</LinkButton>
          </Actions>
          <For each={asPrinted(paper().questions)}>
            {([area, questions]) => (
              <Section class="page" title={areaById(area)!.name}>
                <VideoLinks videos={paper().videos.filter((video) => video.area === area)} />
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
