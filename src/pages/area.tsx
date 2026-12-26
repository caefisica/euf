import "./area.css";
import "./listing.css";
import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";

import { areaById, TOPICS, type Topic } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { Spectrum } from "../parts/spectrum.tsx";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import NotFound from "./not-found.tsx";

export default function AreaPage() {
  const params = useParams(paths.areas);
  return (
    <Show when={areaById(params.area)} fallback={<NotFound />}>
      {(area) => (
        <div class="listing">
          <title>{`${area().name}: EUF`}</title>
          <Spectrum
            area={area().id}
            questions={QUESTIONS.filter((question) => question.area === area().id)}
          />
          <header class="page">
            <h1>{area().name}</h1>
          </header>
          <ul class="page topics">
            <For each={TOPICS.filter((topic) => topic.area === area())}>
              {(topic) => <TopicRow topic={topic} />}
            </For>
          </ul>
        </div>
      )}
    </Show>
  );
}

/** A topic with the lines of its questions. Its page has the theory too. */
function TopicRow(props: { topic: Topic }) {
  const questions = () => QUESTIONS.filter((question) => question.topics.includes(props.topic.id));
  return (
    <li>
      <a class="topic" href={paths.teoria(props.topic.id)}>
        <span class="topic-name">{props.topic.name}</span>
        <Show when={questions().length} fallback={<span class="topic-count">Teoría</span>}>
          <Spectrum area={props.topic.area.id} questions={questions()} />
          <span class="topic-count">
            {tally(questions(), latest()).right} de {questions().length}
          </span>
        </Show>
      </a>
    </li>
  );
}
