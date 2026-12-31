import { LinkButton } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

import type { Paper, QuestionSummary } from "../content/types.ts";
import { mockHref } from "../navigation/addresses.ts";
import { isAnswered, isPending, isSeen, type MockRun } from "../practice/mock.ts";
import { discardMock, finishMock } from "../store/mocks.ts";
import { Actions } from "../ui/actions.tsx";
import { ConfirmDialog } from "../ui/confirm-dialog.tsx";
import { Lead } from "../ui/lead.tsx";

type MockProgressProps = {
  paper: Paper;
  questions: QuestionSummary[];
  run: MockRun;
  timeLeft: string;
};

/** The time left, what is still blank, and the ways to go on or to end it. */
export function MockProgress(props: MockProgressProps) {
  const blank = () => props.questions.filter((question) => !isAnswered(question, props.run));
  const unseen = () => props.questions.filter((question) => !isSeen(question, props.run));
  const pending = () => props.questions.filter((question) => isPending(question, props.run));
  const numberOf = (question: QuestionSummary) => props.questions.indexOf(question) + 1;

  return (
    <>
      <Lead title={props.timeLeft} rest="por delante">
        <p>
          Simulacro {props.paper.id}: {props.questions.length - blank().length} de{" "}
          {props.questions.length} respondidas
        </p>
      </Lead>
      <Actions class="ui-page">
        <Show when={unseen()[0]}>
          {(next) => (
            <LinkButton
              variant="primary"
              href={mockHref(props.paper.id, { number: numberOf(next()) })}
            >
              Seguir
            </LinkButton>
          )}
        </Show>
        <Show when={pending()[0]}>
          {(first) => (
            <LinkButton
              variant={unseen().length ? "secondary" : "primary"}
              href={mockHref(props.paper.id, { number: numberOf(first()), round: "pending" })}
            >
              {pending().length === 1
                ? "Volver a la pendiente"
                : `Volver a las ${pending().length} pendientes`}
            </LinkButton>
          )}
        </Show>
        <ConfirmDialog
          trigger="Entregar"
          variant={unseen().length || pending().length ? "secondary" : "primary"}
          title="¿Entregar el simulacro?"
          description={`${blankText(blank().length)} Después ya no podrás cambiar tus respuestas.`}
          confirm="Entregar"
          onConfirm={() => finishMock(props.paper.id, Date.now())}
        />
        <ConfirmDialog
          trigger="Descartar"
          variant="ghost"
          title="¿Descartar el simulacro?"
          description="Se borran las respuestas y el tiempo de este intento. No cuenta en tu progreso."
          confirm="Descartar"
          danger
          onConfirm={() => discardMock(props.paper.id)}
        />
      </Actions>
    </>
  );
}

function blankText(count: number): string {
  if (!count) return "Respondiste todas las preguntas.";
  return count === 1 ? "Queda 1 pregunta en blanco." : `Quedan ${count} preguntas en blanco.`;
}
