import { LinkButton } from "@risinghq/ui/solid/button";
import { useParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { topicById, type Topic } from "../content/areas.ts";
import { questionsOn } from "../content/papers.ts";
import { Actions } from "../parts/actions.tsx";
import { Columns } from "../parts/columns.tsx";
import { Lead } from "../parts/lead.tsx";
import { LiveSpectrum } from "../parts/live-spectrum.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import { QuestionList } from "../parts/question-list.tsx";
import { Section } from "../parts/section.tsx";
import { Theory } from "../parts/theory.tsx";
import { practiceHref, topicSeries } from "../practice/links.ts";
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
  const questions = () => questionsOn(props.topic);
  return (
    <PageLayout
      title={props.topic.name}
      head={
        <Lead
          title={props.topic.name}
          above={{ name: props.topic.area.name, href: paths.areas(props.topic.area.id) }}
        />
      }
      light={<LiveSpectrum areas={[props.topic.area.id]} questions={questions()} most={96} />}
    >
      <Columns class="page" first="40rem">
        <Theory topic={props.topic} />
        <Show when={questions().length}>
          <Section title="Preguntas" size="small">
            <Show when={practiceHref(topicSeries(props.topic))}>
              {(href) => (
                <Actions>
                  <LinkButton variant="primary" href={href()}>
                    Practicar este tema
                  </LinkButton>
                </Actions>
              )}
            </Show>
            <QuestionList questions={questions()} under={props.topic.id} />
          </Section>
        </Show>
      </Columns>
    </PageLayout>
  );
}
