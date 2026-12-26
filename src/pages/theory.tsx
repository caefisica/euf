import "./listing.css";
import { useParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { topicById, type Topic } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { QuestionList } from "../parts/question-list.tsx";
import { Theory } from "../parts/theory.tsx";
import { paths } from "../router.ts";
import NotFound from "./not-found.tsx";

export default function TheoryPage() {
  const params = useParams(paths.teoria);
  const topic = createMemo(() => topicById(params.topic));
  return (
    <Show when={topic()} keyed fallback={<NotFound />}>
      {(shown) => <TopicPage topic={shown} />}
    </Show>
  );
}

function TopicPage(props: { topic: Topic }) {
  const questions = () => QUESTIONS.filter((question) => question.topics.includes(props.topic.id));
  return (
    <div class="page">
      <title>{`${props.topic.name}: EUF`}</title>
      <div class="listing">
        <header>
          <a href={paths.areas(props.topic.area.id)}>{props.topic.area.name}</a>
          <h1>{props.topic.name}</h1>
        </header>
        <Theory topic={props.topic} />
        <Show when={questions().length}>
          <section>
            <h2>Preguntas</h2>
            <QuestionList questions={questions()} />
          </section>
        </Show>
      </div>
    </div>
  );
}
