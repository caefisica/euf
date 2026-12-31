import { LinkButton } from "@risinghq/ui/solid/button";
import { useParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { topicById, type Topic } from "../content/areas.ts";
import { questionsOn } from "../content/papers.ts";
import { topicSeries } from "../navigation/addresses.ts";
import { practiceHref } from "../navigation/next.ts";
import { QuestionList } from "../papers/question-list.tsx";
import { paths } from "../router.ts";
import { PageLayout } from "../shell/page-layout.tsx";
import { LiveSpectrum } from "../spectrum/live-spectrum.tsx";
import { Theory } from "../theory/theory.tsx";
import { Actions } from "../ui/actions.tsx";
import { Columns } from "../ui/columns.tsx";
import { Lead } from "../ui/lead.tsx";
import { Section } from "../ui/section.tsx";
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
      <Columns class="ui-page" first="40rem">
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
