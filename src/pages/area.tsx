import "./area.css";
import "./listing.css";
import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";

import { areaById, TOPICS } from "../content/areas.ts";
import { PAPERS } from "../content/papers.ts";
import { QuestionList } from "../parts/question-list.tsx";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function AreaPage() {
  const params = useParams(paths.areas);
  return (
    <Show when={areaById(params.area)} fallback={<NotFound />}>
      {(area) => (
        <div class="page">
          <title>{`${area().name}: EUF`}</title>
          <div class="listing">
            <header>
              <h1>{area().name}</h1>
            </header>
            <section>
              <h2>Teoría</h2>
              <ul class="topics">
                <For each={TOPICS.filter((topic) => topic.area === area())}>
                  {(topic) => (
                    <li>
                      <a href={paths.teoria(topic.id)}>{topic.name}</a>
                    </li>
                  )}
                </For>
              </ul>
            </section>
            <For each={PAPERS}>
              {(paper) => (
                <section>
                  <h2>{paper.title}</h2>
                  <QuestionList
                    questions={paper.questions.filter((question) => question.area === area().id)}
                  />
                </section>
              )}
            </For>
          </div>
        </div>
      )}
    </Show>
  );
}
