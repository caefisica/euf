import { SegmentedControl } from "@risinghq/ui/solid/choice";
import { Select } from "@risinghq/ui/solid/select";
import { useSearchParams } from "@solidjs/router";
import { createMemo, For } from "solid-js";

import { AREA_IDS, areaById } from "../content/areas.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import { outcomeOf, tally, type Outcome } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";
import styles from "./paper-questions.module.css";
import { QuestionList } from "./question-list.tsx";
import { Section } from "../ui/section.tsx";
import { VideoLinks } from "./video-links.tsx";

const ALL = "todas";

/** What `?ver=` can name. */
const OUTCOME_SHOWN: Record<string, Outcome> = { pendientes: "unseen", malas: "wrong" };

/**
 * A paper's questions under their areas. The filters are in the address, so
 * they are still there on the way back from a question.
 */
export function PaperQuestions(props: { paper: Paper; class?: string }) {
  const [search, setSearch] = useSearchParams<{ ver?: string; area?: string }>();
  const show = (filter: { ver?: string | null; area?: string | null }) =>
    setSearch(filter, { replace: true, scroll: false });
  const shownOrAll = (value: string | null) => (value === ALL ? null : value);

  const counts = () => tally(props.paper.questions, latest());
  const outcome = () => OUTCOME_SHOWN[search.ver ?? ""];
  const area = () => AREA_IDS.find((id) => id === search.area);

  const shown = createMemo(() =>
    props.paper.questions.filter(
      (question) =>
        (!area() || question.area === area()) &&
        (!outcome() || outcomeOf(latest(), question.id) === outcome()),
    ),
  );

  return (
    <div class={[styles.questions, props.class]}>
      <div class={styles.filters}>
        <SegmentedControl
          aria-label="Preguntas que se ven"
          value={outcome() ? search.ver : ALL}
          onValueChange={(value) => show({ ver: shownOrAll(value) })}
          options={[
            { value: ALL, label: "Todas" },
            { value: "pendientes", label: `Pendientes ${counts().unseen}` },
            { value: "malas", label: `Malas ${counts().wrong}` },
          ]}
        />
        <Select
          aria-label="Área"
          value={area() ?? ALL}
          onValueChange={(value) => show({ area: shownOrAll(value) })}
          options={[
            { value: ALL, label: "Todas las áreas" },
            ...AREA_IDS.map((id) => ({ value: id, label: areaById(id)!.name })),
          ]}
        />
      </div>
      <div class={styles.areas}>
        <For
          each={asPrinted(shown())}
          fallback={<p class={styles.empty}>No hay preguntas con este filtro.</p>}
        >
          {([id, questions]) => (
            <Section class={styles.area} title={areaById(id)!.name} size="small">
              <QuestionList
                questions={questions}
                series={outcome() === "wrong" ? "malas" : undefined}
              />
              <VideoLinks videos={props.paper.videos.filter((video) => video.area === id)} />
            </Section>
          )}
        </For>
      </div>
    </div>
  );
}

/** The questions of each area, the areas in the order the paper prints them. */
const asPrinted = (questions: QuestionSummary[]) => [
  ...Map.groupBy(questions, (question) => question.area),
];
