import "./listing.css";
import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";

import { AREAS } from "../content/areas.ts";
import { paperById } from "../content/papers.ts";
import { QuestionList } from "../parts/question-list.tsx";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function PaperPage() {
  const params = useParams(paths.pruebas);
  return (
    <Show when={paperById(params.paper)} fallback={<NotFound />}>
      {(paper) => (
        <div class="page">
          <title>{`${paper().title}: EUF`}</title>
          <div class="listing">
            <header>
              <h1>{paper().title}</h1>
              <p>
                <a href={paper().source}>Ver la prueba original (PDF)</a>
              </p>
            </header>
            <For each={AREAS}>
              {(area) => (
                <section>
                  <h2>{area.name}</h2>
                  <QuestionList
                    questions={paper().questions.filter((question) => question.area === area.id)}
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
