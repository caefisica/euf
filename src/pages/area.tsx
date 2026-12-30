import { useParams } from "@solidjs/router";
import { Show } from "solid-js";

import { areaById, TOPICS } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { Lead } from "../parts/lead.tsx";
import { LiveSpectrum } from "../parts/live-spectrum.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { TopicList } from "../parts/topic-list.tsx";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function AreaPage() {
  const params = useParams(paths.areas);
  return (
    <Show when={areaById(params.area)} fallback={<NotFound />}>
      {(area) => (
        <PageLayout
          title={area().name}
          head={<Lead title={area().name} />}
          light={
            <LiveSpectrum
              areas={[area().id]}
              questions={QUESTIONS.filter((question) => question.area === area().id)}
              most={72}
            />
          }
        >
          <TopicList class="page" topics={TOPICS.filter((topic) => topic.area === area())} />
        </PageLayout>
      )}
    </Show>
  );
}
