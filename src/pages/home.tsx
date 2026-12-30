import { LinkButton } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

import { PAPERS, QUESTIONS } from "../content/papers.ts";
import { HOME_TITLE } from "../content/titles.ts";
import { Actions } from "../parts/actions.tsx";
import { Introduction } from "../parts/introduction.tsx";
import { Lead } from "../parts/lead.tsx";
import { MockList } from "../parts/mock-list.tsx";
import { PageTitle } from "../parts/page-title.tsx";
import { PaperList } from "../parts/paper-list.tsx";
import { Section } from "../parts/section.tsx";
import { SpectrumCard } from "../parts/spectrum-card.tsx";
import { dueReviews, practiceHref } from "../practice/links.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import styles from "./home.module.css";

const counts = () => tally(QUESTIONS, latest());
const isNew = () => counts().unseen === QUESTIONS.length;

export default function Home() {
  return (
    <div class={styles.home}>
      <PageTitle>{HOME_TITLE}</PageTitle>
      <div>
        <Show when={isNew()} fallback={<Progress />}>
          <Welcome />
        </Show>
        <div class="page">
          <SpectrumCard />
        </div>
      </div>
      <Show when={isNew()}>
        <Introduction class="page" />
      </Show>
      <Section class="page" id="simulacros" title="Simulacros">
        <MockList papers={PAPERS.filter((paper) => MOCK_PAPERS.has(paper.id))} />
      </Section>
      <Section class="page" id="examenes" title="Exámenes">
        <PaperList papers={PAPERS} />
      </Section>
    </div>
  );
}

function Welcome() {
  return (
    <Lead size="display" class={styles.lead} title={`${QUESTIONS.length} preguntas del EUF`}>
      <p>Con pistas y solución paso a paso</p>
      <Actions size="display">
        <LinkButton variant="primary" href={practiceHref("practica")}>
          Practicar
        </LinkButton>
        <LinkButton href={paths.examen()}>Cómo es el examen</LinkButton>
      </Actions>
    </Lead>
  );
}

/** How far the reader is, and the way on. */
function Progress() {
  return (
    <Lead
      size="display"
      class={styles.lead}
      title={`${counts().right} de ${QUESTIONS.length}`}
      rest="bien respondidas"
    >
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
        <LinkButton href={practiceHref("otros-valores")}>Practicar con otros valores</LinkButton>
      </Actions>
    </Lead>
  );
}
