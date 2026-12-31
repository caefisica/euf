import { useParams } from "@solidjs/router";
import { Show } from "solid-js";

import { AREA_IDS } from "../content/areas.ts";
import { anyPaperById } from "../content/problems.ts";
import { PaperHeader } from "../papers/paper-header.tsx";
import { PaperQuestions } from "../papers/paper-questions.tsx";
import { paths } from "../router.ts";
import { PageLayout } from "../shell/page-layout.tsx";
import { LiveSpectrum } from "../spectrum/live-spectrum.tsx";
import NotFound from "./not-found.tsx";

export default function PaperPage() {
  const params = useParams(paths.pruebas);
  return (
    <Show when={anyPaperById(params.paper)} fallback={<NotFound />}>
      {(paper) => (
        <PageLayout
          title={`Examen ${paper().id}`}
          head={<PaperHeader class="ui-page" paper={paper()} />}
          light={<LiveSpectrum areas={AREA_IDS} questions={paper().questions} />}
        >
          <PaperQuestions class="ui-page" paper={paper()} />
        </PageLayout>
      )}
    </Show>
  );
}
