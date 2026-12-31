import { LinkButton } from "@risinghq/ui/solid/button";
import { useNavigate } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { AREA_IDS, TOPICS } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import type { Paper, QuestionSummary } from "../content/types.ts";
import { mockHref, questionHref } from "../navigation/addresses.ts";
import { formatMinutes, gradeOf, markOf, type FinishedRun } from "../practice/mock.ts";
import { missesIn, weakestTopics } from "../practice/progress.ts";
import { latest } from "../store/attempts.ts";
import { openRun, resultsOf, startMock } from "../store/mocks.ts";
import { PageLayout } from "../shell/page-layout.tsx";
import { Spectrum } from "../spectrum/spectrum.tsx";
import { Actions } from "../ui/actions.tsx";
import { ConfirmDialog } from "../ui/confirm-dialog.tsx";
import { Lead } from "../ui/lead.tsx";
import { Section } from "../ui/section.tsx";
import { MockHistory } from "./mock-history.tsx";
import { MockIndex } from "./mock-index.tsx";
import { WeakTopics } from "./weak-topics.tsx";

type MockResultProps = { paper: Paper; questions: QuestionSummary[]; run: FinishedRun };

/** The mark of a mock that was handed in, what to work on next, and the earlier marks. */
export function MockResult(props: MockResultProps) {
  const weakest = createMemo(() => weakestTopics(TOPICS, QUESTIONS, latest()));
  const results = () => resultsOf(props.paper.id);
  return (
    <PageLayout
      title={`Simulacro ${props.paper.id}`}
      head={
        <>
          <Mark {...props} />
          <Ways paper={props.paper} />
        </>
      }
      light={<Spectrum areas={AREA_IDS} questions={props.paper.questions} />}
    >
      <Show when={weakest().length}>
        <Section class="ui-page" title="Tus temas más flojos">
          <WeakTopics scores={weakest()} />
        </Section>
      </Show>
      <MockIndex class="ui-page" questions={props.questions} run={props.run} />
      <Show when={results().length > 1}>
        <Section class="ui-page" title="Tus resultados">
          <MockHistory
            questions={props.questions}
            results={results()}
            current={props.run.startedAt}
          />
        </Section>
      </Show>
    </PageLayout>
  );
}

function Mark(props: MockResultProps) {
  const annulled = () => props.questions.filter((question) => question.annulled).length;
  return (
    <Lead
      title={`${markOf(props.questions, props.run)} de ${props.questions.length}`}
      rest={`en el simulacro ${props.paper.id}`}
    >
      <p>
        Tu nota sería {gradeOf(props.questions, props.run)} sobre 10. Terminaste en{" "}
        {formatMinutes(props.run.finishedAt - props.run.startedAt)}.
      </p>
      <Show when={annulled()}>
        {(count) => (
          <p>
            {count() === 1
              ? "Una pregunta fue anulada y cuenta como correcta."
              : `${count()} preguntas fueron anuladas y cuentan como correctas.`}
          </p>
        )}
      </Show>
    </Lead>
  );
}

/** Goes over the misses, or sits the paper again. */
function Ways(props: { paper: Paper }) {
  const navigate = useNavigate();
  const firstMiss = () => missesIn(props.paper.questions, latest())[0];
  const again = () => {
    startMock(props.paper.id);
    navigate(mockHref(props.paper.id, { number: 1 }));
  };
  return (
    <Actions class="ui-page">
      <Show when={firstMiss()}>
        {(question) => (
          <LinkButton variant="primary" href={questionHref(question(), "malas")}>
            Repasar las malas
          </LinkButton>
        )}
      </Show>
      <Show
        when={openRun(props.paper.id)}
        fallback={
          <ConfirmDialog
            trigger="Repetir"
            title="¿Repetir el simulacro?"
            description="Empiezan otras 4 horas. Este resultado se guarda."
            confirm="Empezar"
            onConfirm={again}
          />
        }
      >
        <LinkButton href={mockHref(props.paper.id)}>Seguir con el que está en curso</LinkButton>
      </Show>
    </Actions>
  );
}
