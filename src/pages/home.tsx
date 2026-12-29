import { LinkButton } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

import { PAPERS, QUESTIONS } from "../content/papers.ts";
import { HOME_TITLE } from "../content/titles.ts";
import { Actions } from "../parts/actions.tsx";
import { AreaBands } from "../parts/area-bands.tsx";
import { Lead } from "../parts/lead.tsx";
import { MockList } from "../parts/mock-list.tsx";
import { PageTitle } from "../parts/page-title.tsx";
import { PaperList } from "../parts/paper-list.tsx";
import { Section } from "../parts/section.tsx";
import { dueReviews, practiceHref } from "../practice/links.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { tally } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div class={styles.home}>
      <PageTitle>{HOME_TITLE}</PageTitle>
      <div class={styles.start}>
        <Progress />
        <AreaBands class={styles.areas} />
      </div>
      <Section class="page" title="Simulacros">
        <MockList papers={PAPERS.filter((paper) => MOCK_PAPERS.has(paper.id))} />
      </Section>
      <Section class="page" title="Pruebas">
        <PaperList papers={PAPERS} />
      </Section>
    </div>
  );
}

const counts = () => tally(QUESTIONS, latest());

/** How far the reader is, and the way on. */
function Progress() {
  const started = () => counts().unseen < QUESTIONS.length;
  return (
    <Lead
      size="display"
      class={styles.lead}
      title={
        started()
          ? `${counts().right} de ${QUESTIONS.length}`
          : `${QUESTIONS.length} preguntas del EUF`
      }
      rest={started() ? "bien respondidas" : undefined}
    >
      <Show when={!started()}>
        <p>Con pistas y solución paso a paso</p>
      </Show>
      <Actions size="display">
        <Show when={dueReviews()}>
          {(count) => (
            <LinkButton variant="primary" href={practiceHref("repaso")}>
              {count() === 1 ? "Hacer 1 repaso" : `Hacer ${count()} repasos`}
            </LinkButton>
          )}
        </Show>
        <LinkButton variant={dueReviews() ? undefined : "primary"} href={practiceHref("practica")}>
          Practicar
        </LinkButton>
        <LinkButton href={practiceHref("sin-papel")}>Practicar sin papel</LinkButton>
        <LinkButton href={practiceHref("otros-valores")}>Con otros valores</LinkButton>
      </Actions>
    </Lead>
  );
}
