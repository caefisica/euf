import { Show } from "solid-js";

import { PAPERS } from "../content/papers.ts";
import { WRITTEN_PAPERS } from "../content/problems.ts";
import { HOME_TITLE } from "../content/titles.ts";
import { Introduction } from "../home/introduction.tsx";
import { Progress } from "../home/progress.tsx";
import { Welcome } from "../home/welcome.tsx";
import { MockList } from "../mock/mock-list.tsx";
import { PaperList } from "../papers/paper-list.tsx";
import { MOCK_PAPERS } from "../practice/mock-papers.ts";
import { SpectrumCard } from "../spectrum/spectrum-card.tsx";
import { isNewReader } from "../store/attempts.ts";
import { PageStack } from "../ui/page-stack.tsx";
import { PageTitle } from "../ui/page-title.tsx";
import { Section } from "../ui/section.tsx";

export default function Home() {
  return (
    <PageStack>
      <PageTitle>{HOME_TITLE}</PageTitle>
      <div>
        <Show when={isNewReader()} fallback={<Progress />}>
          <Welcome />
        </Show>
        <div class="ui-page">
          <SpectrumCard />
        </div>
      </div>
      <Show when={isNewReader()}>
        <Introduction class="ui-page" />
      </Show>
      <Section class="ui-page" id="simulacros" title="Simulacros">
        <MockList papers={PAPERS.filter((paper) => MOCK_PAPERS.has(paper.id))} />
      </Section>
      <Section class="ui-page" id="examenes" title="Exámenes">
        <PaperList papers={PAPERS} />
      </Section>
      <Section class="ui-page" id="desarrollo" title="Exámenes de desarrollo">
        <PaperList papers={WRITTEN_PAPERS} />
      </Section>
    </PageStack>
  );
}
