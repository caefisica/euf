import "./home.css";
import { LinkButton } from "@risinghq/ui/solid/button";
import { Switch } from "@risinghq/ui/solid/checkbox";
import { For, Show } from "solid-js";

import { PAPERS, QUESTIONS } from "../content/papers.ts";
import { AnswerSheet } from "../parts/answer-sheet.tsx";
import { practiceHref } from "../practice/links.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import { setWithoutPaper, withoutPaper } from "../store/preferences.ts";

const counts = () => tally(QUESTIONS, latest());

export default function Home() {
  const started = () => counts().unseen < QUESTIONS.length;
  return (
    <div class="page home">
      <title>EUF: preguntas para practicar</title>
      <section class="home-start">
        <h1>
          <Show when={started()} fallback="Preguntas del EUF para practicar">
            {counts().right} de {QUESTIONS.length} bien respondidas
          </Show>
        </h1>
        <p>
          <Show
            when={started()}
            fallback="Preguntas reales del examen unificado, con pistas y solución paso a paso. Tu progreso queda en este dispositivo."
          >
            Lo que falles vuelve otro día, con otra versión de la misma pregunta.
          </Show>
        </p>
        <LinkButton variant="primary" size="lg" href={practiceHref()}>
          {started() ? "Seguir practicando" : "Empezar a practicar"}
        </LinkButton>
        <Switch checked={withoutPaper()} onCheckedChange={(on: boolean) => setWithoutPaper(on)}>
          Solo preguntas que salen sin papel
        </Switch>
      </section>
      <For each={PAPERS}>
        {(paper) => (
          <section class="home-paper">
            <h2>
              <a href={paths.pruebas(paper.id)}>{paper.title}</a>
            </h2>
            <AnswerSheet paper={paper} />
          </section>
        )}
      </For>
    </div>
  );
}
