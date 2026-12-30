import { useParams } from "@solidjs/router";
import { Show } from "solid-js";

import { AREA_IDS } from "../content/areas.ts";
import { paperById } from "../content/papers.ts";
import { LiveSpectrum } from "../parts/live-spectrum.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { PaperHeader } from "../parts/paper-header.tsx";
import { PaperQuestions } from "../parts/paper-questions.tsx";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function PaperPage() {
  const params = useParams(paths.pruebas);
  return (
    <Show when={paperById(params.paper)} fallback={<NotFound />}>
      {(paper) => (
        <PageLayout
          title={`Examen ${paper().id}`}
          head={<PaperHeader class="page" paper={paper()} />}
          light={<LiveSpectrum areas={AREA_IDS} questions={paper().questions} />}
        >
          <PaperQuestions class="page" paper={paper()} />
        </PageLayout>
      )}
    </Show>
  );
}
