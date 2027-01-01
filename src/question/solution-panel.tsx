import { LinkButton } from "@risinghq/ui/solid/button";
import type { JSX } from "@solidjs/web";
import type { ComponentProps } from "solid-js";
import notes from "tabler:notes";

import { topicById } from "../content/areas.ts";
import type { QuestionSummary, VideoLink } from "../content/types.ts";
import { VideoLinks } from "../papers/video-links.tsx";
import { paths } from "../router.ts";
import { LabelledLinks } from "../ui/labelled-links.tsx";
import { createRoomy } from "../ui/roomy.ts";
import { SideDrawer } from "../ui/side-drawer.tsx";
import { ReportLink } from "./report-link.tsx";
import styles from "./solution-panel.module.css";

export type NextHref = ComponentProps<typeof LinkButton>["href"];

type SolutionPanelProps = {
  question: QuestionSummary;
  /** The question after this one. The panel fills a phone, so there it links to it. */
  next?: NextHref;
  videos: VideoLink[];
  /** The solution itself, in sections. */
  children: JSX.Element;
};

/** The panel every solution opens in, with the theory behind it at the end. */
export function SolutionPanel(props: SolutionPanelProps) {
  const roomy = createRoomy();
  return (
    <SideDrawer
      trigger={{ label: "Solución", icon: notes }}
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
        {props.children}
        <LabelledLinks
          label="Teoría"
          links={props.question.topics.map((id) => ({
            href: paths.teoria(id),
            text: topicById(id)!.name,
          }))}
        />
        <VideoLinks videos={props.videos} />
        <ReportLink question={props.question} />
      </div>
    </SideDrawer>
  );
}
