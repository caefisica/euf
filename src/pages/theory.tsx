import { useParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { topicById, type Topic } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { Columns } from "../parts/columns.tsx";
import { Lead } from "../parts/lead.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { QuestionList } from "../parts/question-list.tsx";
import { Section } from "../parts/section.tsx";
import { Spectrum } from "../parts/spectrum.tsx";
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

/** The questions stay beside the theory they need. */
function TopicPage(props: { topic: Topic }) {
  const questions = () => QUESTIONS.filter((question) => question.topics.includes(props.topic.id));
  return (
    <PageLayout
      title={props.topic.name}
      light={<Spectrum area={props.topic.area.id} questions={questions()} />}
    >
      <Lead
        title={props.topic.name}
        above={<a href={paths.areas(props.topic.area.id)}>{props.topic.area.name}</a>}
      />
      <Columns class="page" first="40rem">
        <Theory topic={props.topic} />
        <Show when={questions().length}>
          <Section title="Preguntas" size="small">
            <QuestionList questions={questions()} />
          </Section>
        </Show>
      </Columns>
    </PageLayout>
  );
}
