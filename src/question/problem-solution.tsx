import { For } from "solid-js";

import type { ProblemBody, ProblemSummary } from "../content/types.ts";
import { Content } from "../ui/content.tsx";
import { Section } from "../ui/section.tsx";
import { type NextHref, SolutionPanel } from "./solution-panel.tsx";

type ProblemSolutionProps = {
  problem: ProblemSummary;
  body: ProblemBody;
  /** How many parts already show their result. The steps of the others stay hidden. */
  shown: number;
  next?: NextHref;
};

/** The steps of each part whose result the reader has seen. */
export function ProblemSolution(props: ProblemSolutionProps) {
  return (
    <SolutionPanel question={props.problem} next={props.next} videos={[]}>
      <For each={props.body.solutions.slice(0, props.shown)}>
        {(solution, place) => (
          <Section title={`Parte (${String.fromCodePoint(97 + place())})`} size="small">
            <Content html={solution} />
          </Section>
        )}
      </For>
    </SolutionPanel>
  );
}
