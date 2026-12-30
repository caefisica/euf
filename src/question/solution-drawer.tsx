import { LinkButton } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import { type ComponentProps, createMemo, Show } from "solid-js";
import notes from "tabler:notes";

import { topicById } from "../content/areas.ts";
import type { QuestionBody, QuestionSummary } from "../content/types.ts";
import { VideoLinks } from "../papers/video-links.tsx";
import { OFFICIAL } from "../practice/answers.ts";
import { paths } from "../router.ts";
import { language } from "../store/preferences.ts";
import { Content } from "../ui/content.tsx";
import { LabelledLinks } from "../ui/labelled-links.tsx";
import { createRoomy } from "../ui/roomy.ts";
import { Section } from "../ui/section.tsx";
import { SideDrawer } from "../ui/side-drawer.tsx";
import { OptionReasons } from "./option-reasons.tsx";
import { ReportLink } from "./report-link.tsx";
import styles from "./solution-drawer.module.css";

type SolutionDrawerProps = {
  question: QuestionSummary;
  body: QuestionBody;
  /** The option at each place, by its number. */
  order: number[];
  chosen: number | undefined;
  /** The question after this one. The panel fills a phone, so there it links to it. */
  next?: ComponentProps<typeof LinkButton>["href"];
  /** What goes between the reasons and the links. */
  children?: JSX.Element;
};

/** Why the chosen option is wrong, the solution, and why the others are wrong. */
export function SolutionDrawer(props: SolutionDrawerProps) {
  const roomy = createRoomy();
  const missed = createMemo(() => (props.chosen === OFFICIAL ? undefined : props.chosen));
  const others = () =>
    props.order.filter((option) => option !== OFFICIAL && option !== props.chosen);

  const reasons = (shown: number[]) => (
    <OptionReasons
      shown={shown}
      options={props.body.text[language()].options}
      order={props.order}
      reasons={props.body.reasons}
    />
  );

  return (
    <SideDrawer
      icon={notes}
      trigger="Solución"
      title="Solución"
      actions={
        props.next && !roomy() ? (
          <LinkButton variant="primary" href={props.next}>
            Siguiente
          </LinkButton>
        ) : undefined
      }
    >
      <div class={styles.solution}>
        <Show when={missed()}>
          {(option) => (
            <Section title="Tu respuesta" size="small">
              {reasons([option()])}
            </Section>
          )}
        </Show>
        <Section title="Resolución" size="small">
          <Content html={props.body.solution} />
        </Section>
        <Section title="Por qué no las otras" size="small">
          {reasons(others())}
        </Section>
        {props.children}
        <LabelledLinks
          label="Teoría"
          links={props.question.topics.map((id) => ({
            href: paths.teoria(id),
            text: topicById(id)!.name,
          }))}
        />
        <VideoLinks videos={props.body.videos} />
        <ReportLink question={props.question} />
      </div>
    </SideDrawer>
  );
}
