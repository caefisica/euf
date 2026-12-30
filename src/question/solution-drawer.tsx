import type { JSX } from "@solidjs/web";
import { createMemo, Show } from "solid-js";

import type { QuestionBody, QuestionSummary } from "../content/types.ts";
import { OFFICIAL } from "../practice/answers.ts";
import { reading } from "../store/preferences.ts";
import { Content } from "../ui/content.tsx";
import { Section } from "../ui/section.tsx";
import { OptionReasons } from "./option-reasons.tsx";
import { type NextHref, SolutionPanel } from "./solution-panel.tsx";

type SolutionDrawerProps = {
  question: QuestionSummary;
  body: QuestionBody;
  /** The option at each place, by its number. */
  order: number[];
  chosen: number | undefined;
  next?: NextHref;
  /** What goes between the reasons and the links. */
  children?: JSX.Element;
};

/** Why the chosen option is wrong, the solution, and why the others are wrong. */
export function SolutionDrawer(props: SolutionDrawerProps) {
  const missed = createMemo(() => (props.chosen === OFFICIAL ? undefined : props.chosen));
  const others = () =>
    props.order.filter((option) => option !== OFFICIAL && option !== props.chosen);

  const reasons = (shown: number[]) => (
    <OptionReasons
      shown={shown}
      options={props.body.text[reading()].options}
      order={props.order}
      reasons={props.body.reasons}
    />
  );

  return (
    <SolutionPanel question={props.question} next={props.next} videos={props.body.videos}>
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
    </SolutionPanel>
  );
}
