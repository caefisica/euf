import "./home.css";
import { LinkButton } from "@risinghq/ui/solid/button";
import { For, Show } from "solid-js";

import { AREAS, type Area } from "../content/areas.ts";
import { PAPERS, QUESTIONS } from "../content/papers.ts";
import type { Paper } from "../content/types.ts";
import { PaperSpectrum, Spectrum } from "../parts/spectrum.tsx";
import { practiceHref } from "../practice/links.ts";
import { markOf, mockQuestions } from "../practice/mock.ts";
import { MOCK_PAPERS } from "../practice/mocks.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import { mockRuns } from "../store/mocks.ts";

export default function Home() {
  return (
    <div class="home">
      <title>EUF: preguntas para practicar</title>
      <section class="home-start">
        <Lead />
        <nav class="home-areas" aria-label="Áreas">
          <For each={AREAS}>{(area) => <AreaBand area={area} />}</For>
        </nav>
      </section>
      <section class="page home-papers">
        <h2>Simulacros</h2>
        <ul>
          <For each={PAPERS.filter((paper) => MOCK_PAPERS.has(paper.id))}>
            {(paper) => (
              <li>
                <a class="home-mock" href={paths.simulacros(paper.id)}>
                  <span class="home-paper-name">{paper.id}</span>
                  <span class="home-count">{mockStatus(paper)}</span>
                </a>
              </li>
            )}
          </For>
        </ul>
      </section>
      <section class="page home-papers">
        <h2>Pruebas</h2>
        <ul>
          <For each={PAPERS}>
            {(paper) => (
              <li>
                <a class="home-paper" href={paths.pruebas(paper.id)}>
                  <span class="home-paper-name">{paper.id}</span>
                  <PaperSpectrum questions={paper.questions} />
                  <span class="home-count">
                    {tally(paper.questions, latest()).right} de {paper.questions.length}
                  </span>
                </a>
              </li>
            )}
          </For>
        </ul>
      </section>
    </div>
  );
}

function mockStatus(paper: Paper): string {
  const run = mockRuns()[paper.id];
  if (!run) return "40 preguntas, 4 horas";
  if (!run.finishedAt) return "En curso";
  return `${markOf(mockQuestions(paper), run)} de 40`;
}

const counts = () => tally(QUESTIONS, latest());

/** How far the reader is, and the way on. */
function Lead() {
  const started = () => counts().unseen < QUESTIONS.length;
  return (
    <div class="page home-lead">
      <h1>
        <Show when={started()} fallback={`${QUESTIONS.length} preguntas del EUF`}>
          {counts().right} de {QUESTIONS.length} <span>bien respondidas</span>
        </Show>
      </h1>
      <Show when={!started()}>
        <p>Las líneas oscuras son lo que te falta. Responde bien y se llenan de luz.</p>
      </Show>
      <div class="home-actions">
        <LinkButton variant="primary" size="lg" href={practiceHref("practica")}>
          Practicar
        </LinkButton>
        <LinkButton size="lg" href={practiceHref("sin-papel")}>
          Sin papel
        </LinkButton>
      </div>
    </div>
  );
}

function AreaBand(props: { area: Area }) {
  const questions = () => QUESTIONS.filter((question) => question.area === props.area.id);
  return (
    <a class="home-area" href={paths.areas(props.area.id)}>
      <Spectrum area={props.area.id} questions={questions()} />
      <span class="home-area-name">{props.area.name}</span>
      <span class="home-count">
        {tally(questions(), latest()).right} de {questions().length}
      </span>
    </a>
  );
}
