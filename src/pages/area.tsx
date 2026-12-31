import { useParams } from "@solidjs/router";
import { Show } from "solid-js";

import { areaById, TOPICS } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { paths } from "../router.ts";
import { PageLayout } from "../shell/page-layout.tsx";
import { LiveSpectrum } from "../spectrum/live-spectrum.tsx";
import { TopicList } from "../theory/topic-list.tsx";
import { Lead } from "../ui/lead.tsx";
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
          <TopicList class="ui-page" topics={TOPICS.filter((topic) => topic.area === area())} />
        </PageLayout>
      )}
    </Show>
  );
}
