// Every address of the site, with what a search engine or a shared link shows of
// it and its text as plain HTML.

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { FAMILIES } from "../content/valores/index.ts";
import { AREA_IDS, AREAS, areaById, type Topic, topicById, TOPICS } from "../src/content/areas.ts";
import { HOME_TITLE, pageTitle, questionTitle } from "../src/content/titles.ts";
import type {
  AreaId,
  Paper,
  ProblemBody,
  ProblemSummary,
  QuestionBody,
  QuestionSummary,
  Reading,
} from "../src/content/types.ts";
import { MOCK_PAPERS } from "../src/practice/mock-papers.ts";
import { shuffledOrder } from "../src/practice/shuffle.ts";
import { type CompiledPaper, compilePaper, paperIds } from "./content.ts";
import { escapeText } from "./figure.ts";
import { compileFormulas } from "./formulas.ts";
import { markdownRenderer } from "./markdown.ts";
import { type CompiledWrittenPaper, compileWrittenPaper } from "./problems.ts";
import { compileSheet } from "./theory.ts";

/** The picture that a shared link shows. */
export type Preview = {
  /** Its file, without the extension. Pages with the same preview share the file. */
  name: string;
  title: string;
  detail: string;
  areas: AreaId[];
  questions: QuestionSummary[];
};

export type Crumb = { name: string; path: string };

export type Page = {
  path: string;
  title: string;
  description: string;
  preview: Preview;
  /** The pages above this one, from the top. */
  above: Crumb[];
  /** Its text, for readers that do not run the app. */
  html: string;
  /** Never in search results, not even when the site is listed. */
  isPrivate?: true;
};

const HOME: Crumb = { name: "EUF", path: "/" };

export function sitePages(root: string): Page[] {
  const papers = paperIds(join(root, "pruebas")).map((id) =>
    compilePaper(join(root, "pruebas"), id, FAMILIES),
  );
  const questions = papers.flatMap(({ paper }) => paper.questions);
  const written = paperIds(join(root, "problemas")).map((id) =>
    compileWrittenPaper(join(root, "problemas"), id),
  );
  const home = homePage(papers, written, questions);
  const mocks = papers.filter(({ paper }) => MOCK_PAPERS.has(paper.id));

  return [
    home,
    examPage(root, questions),
    formulasPage(root, questions),
    ...AREAS.map(({ id }) => areaPage(id, questions)),
    ...TOPICS.map((topic) => topicPage(root, topic, questions)),
    ...papers.flatMap(paperPages),
    ...written.flatMap(writtenPaperPages),
    ...mocks.map(({ paper }) => mockPage(paper)),
    reviewPage(home),
    accountPage(home),
  ];
}

function homePage(
  papers: CompiledPaper[],
  written: CompiledWrittenPaper[],
  questions: QuestionSummary[],
): Page {
  const paperLinks = (compiled: { paper: PaperName }[]) =>
    list(compiled.map(({ paper }) => link(`/pruebas/${paper.id}`, paperName(paper))));

  const title = `${questions.length} preguntas del EUF`;
  return {
    path: "/",
    title: HOME_TITLE,
    description: `${questions.length} preguntas reales del Examen Unificado de Física (EUF) de Brasil para practicar, con pistas y solución paso a paso en español.`,
    preview: {
      name: "inicio",
      title,
      detail: "Con pistas y solución paso a paso",
      areas: AREA_IDS,
      questions,
    },
    above: [],
    html: [
      heading(title),
      "<p>Con pistas y solución paso a paso</p>",
      `<p>${link("/examen", "El EUF")} · ${link("/formulario", "Formulario")}</p>`,
      "<h2>Áreas</h2>",
      list(AREAS.map((area) => link(`/areas/${area.id}`, area.name))),
      "<h2>Exámenes</h2>",
      paperLinks(papers),
      "<h2>Exámenes de desarrollo</h2>",
      paperLinks(written),
    ].join(""),
  };
}

function examPage(root: string, questions: QuestionSummary[]): Page {
  const text = markdownRenderer("")(readFileSync(join(root, "examen.md"), "utf8"));
  return {
    path: "/examen",
    title: pageTitle("El EUF"),
    description:
      "Cómo es el EUF, el examen de los posgrados de Física de Brasil: reglas, inscripción, fechas y para qué sirve la nota.",
    preview: {
      name: "examen",
      title: "El EUF",
      detail: "Reglas, inscripción y fechas del EUF",
      areas: AREA_IDS,
      questions,
    },
    above: [HOME],
    html: heading("El EUF") + text,
  };
}

function formulasPage(root: string, questions: QuestionSummary[]): Page {
  const sheet = compileFormulas(join(root, "formulario.md"));
  const sections = sheet.sections.map(({ title, html }) => `<h2>${escapeText(title)}</h2>${html}`);
  return {
    path: "/formulario",
    title: pageTitle("Formulario"),
    description:
      "La tabla de fórmulas que se entrega con el EUF, ordenada por área y con sus erratas corregidas.",
    preview: {
      name: "formulario",
      title: "Formulario",
      detail: "La tabla de fórmulas del EUF",
      areas: AREA_IDS,
      questions,
    },
    above: [HOME],
    html: heading("Formulario") + sheet.about + sections.join(""),
  };
}

function areaPage(id: AreaId, all: QuestionSummary[]): Page {
  const { name } = areaById(id)!;
  const questions = all.filter((question) => question.area === id);
  const topics = TOPICS.filter((topic) => topic.area.id === id);
  return {
    path: `/areas/${id}`,
    title: pageTitle(name),
    description: `${questions.length} preguntas de ${name} del EUF, por tema, con teoría, pistas y solución paso a paso en español.`,
    preview: {
      name: `area-${id}`,
      title: name,
      detail: `${questions.length} preguntas del EUF`,
      areas: [id],
      questions,
    },
    above: [HOME],
    html: heading(name) + list(topics.map((topic) => link(`/teoria/${topic.id}`, topic.name))),
  };
}

function topicPage(root: string, { id, name, area }: Topic, all: QuestionSummary[]): Page {
  const questions = all.filter((question) => question.topics.includes(id));
  const practised = questions.length
    ? `<h2>Preguntas</h2>${list(questions.map((question) => questionLink(question, question.paper)))}`
    : "";
  return {
    path: `/teoria/${id}`,
    title: pageTitle(name),
    description: `${name} para el EUF: la teoría que piden las preguntas de ${area.name}, y las preguntas para practicarla.`,
    preview: {
      name: `teoria-${id}`,
      title: name,
      detail: "Teoría y preguntas del EUF",
      areas: [area.id],
      questions,
    },
    above: [HOME, { name: area.name, path: `/areas/${area.id}` }],
    html: heading(name) + compileSheet(join(root, "teoria"), id).html + practised,
  };
}

function paperPage(paper: Paper): Page {
  const { questions } = paper;
  return {
    path: `/pruebas/${paper.id}`,
    title: pageTitle(paperName(paper)),
    description: `Las ${questions.length} preguntas del EUF ${paper.id}, con pistas y solución paso a paso en español.`,
    preview: {
      name: `prueba-${paper.id}`,
      title: `EUF ${paper.id}`,
      detail: `${questions.length} preguntas con solución paso a paso`,
      areas: AREA_IDS,
      questions,
    },
    above: [HOME],
    html:
      heading(paperName(paper)) +
      list(questions.map((question) => questionLink(question, question.label))),
  };
}

function paperPages(compiled: CompiledPaper): Page[] {
  const page = paperPage(compiled.paper);
  return [page, ...questionPages(compiled, page)];
}

/** The questions of a paper show its preview: their own title says which one it is. */
function questionPages({ paper, bodies }: CompiledPaper, paperOf: Page): Page[] {
  return paper.questions.map((question) => {
    const topics = question.topics.map((topic) => topicById(topic)!);
    const names = topics.map(({ name }) => name).join(", ");
    return {
      path: pathOf(question),
      title: questionTitle(question),
      description: `Pregunta ${question.label} del EUF ${paper.id} sobre ${names}, con pistas y solución paso a paso en español.`,
      preview: paperOf.preview,
      above: [HOME, { name: paperName(paper), path: paperOf.path }],
      html: questionHtml(question, bodies[question.code]![0]!, topics),
    };
  });
}

/** The question in both languages. The official answer stays with the solution. */
function questionHtml(question: QuestionSummary, body: QuestionBody, topics: Topic[]): string {
  const order = shuffledOrder(5, question.id);
  const asked = (reading: Reading) => {
    const { statement, options } = body.text[reading];
    const language = reading === "es" ? "es" : question.originalLanguage;
    return `<section lang="${language}">${statement}${lettered(order.map((option) => options[option]!))}</section>`;
  };
  const answer = "ABCDE"[order.indexOf(0)];

  return [
    heading(question.title),
    asked("es"),
    asked("original"),
    "<details><summary>Solución</summary>",
    `<p>Respuesta oficial: ${answer}</p>${body.solution}</details>`,
    "<h2>Teoría</h2>",
    list(topics.map((topic) => link(`/teoria/${topic.id}`, topic.name))),
  ].join("");
}

function writtenPaperPages({ paper, bodies }: CompiledWrittenPaper): Page[] {
  const { questions: problems } = paper;
  const page: Page = {
    path: `/pruebas/${paper.id}`,
    title: pageTitle(paperName(paper)),
    description: `Los ${problems.length} problemas de desarrollo del EUF ${paper.id}, con pistas, resultados y solución paso a paso en español.`,
    preview: {
      name: `prueba-${paper.id}`,
      title: `EUF ${paper.id}`,
      detail: `${problems.length} problemas con solución paso a paso`,
      areas: AREA_IDS,
      questions: problems,
    },
    above: [HOME],
    html:
      heading(paperName(paper)) +
      list(problems.map((problem) => questionLink(problem, problem.label))),
  };
  return [page, ...problems.map((problem) => problemPage(problem, bodies[problem.code]!, page))];
}

function problemPage(problem: ProblemSummary, body: ProblemBody, paperOf: Page): Page {
  const topics = problem.topics.map((topic) => topicById(topic)!);
  const names = topics.map(({ name }) => name).join(", ");
  return {
    path: pathOf(problem),
    title: questionTitle(problem),
    description: `Problema ${problem.label} del EUF ${problem.paper} sobre ${names}, con pistas, resultados y solución paso a paso en español.`,
    preview: paperOf.preview,
    above: [HOME, { name: `Examen ${problem.paper}`, path: paperOf.path }],
    html: problemHtml(problem, body, topics),
  };
}

function problemHtml(problem: ProblemSummary, body: ProblemBody, topics: Topic[]): string {
  const asked = (reading: Reading) => {
    const { statement, parts } = body.text[reading];
    const language = reading === "es" ? "es" : problem.originalLanguage;
    return `<section lang="${language}">${statement}${partList(parts)}</section>`;
  };

  return [
    heading(problem.title),
    asked("es"),
    asked("original"),
    `<details><summary>Solución</summary>${partList(body.solutions)}</details>`,
    "<h2>Teoría</h2>",
    list(topics.map((topic) => link(`/teoria/${topic.id}`, topic.name))),
  ].join("");
}

function mockPage(paper: Paper): Page {
  const name = `Simulacro ${paper.id}`;
  return {
    path: `/simulacros/${paper.id}`,
    title: pageTitle(name),
    description: `Resuelve el EUF ${paper.id} completo con el tiempo del examen: 40 preguntas en 4 horas.`,
    preview: {
      name: `simulacro-${paper.id}`,
      title: name,
      detail: "40 preguntas en 4 horas",
      areas: AREA_IDS,
      questions: paper.questions,
    },
    above: [HOME],
    html: heading(name),
    isPrivate: true,
  };
}

const reviewPage = (home: Page): Page => ({
  path: "/repaso",
  title: pageTitle("Repaso"),
  description: "Las preguntas que ya respondiste y toca repasar hoy.",
  preview: home.preview,
  above: [HOME],
  html: heading("Repaso"),
  isPrivate: true,
});

const accountPage = (home: Page): Page => ({
  path: "/cuenta",
  title: pageTitle("Entrar"),
  description: "Entra para tener tu progreso en todos tus dispositivos.",
  preview: home.preview,
  above: [HOME],
  html: heading("Entrar"),
  isPrivate: true,
});

type PaperName = Pick<Paper, "id">;

const paperName = ({ id }: PaperName) => `Examen ${id}`;

const pathOf = (question: QuestionSummary) => `/pruebas/${question.id}`;

const heading = (text: string) => `<h1>${escapeText(text)}</h1>`;

const link = (path: string, name: string) => `<a href="${path}">${escapeText(name)}</a>`;

const questionLink = (question: QuestionSummary, mark: string) =>
  `${escapeText(mark)}. ${link(pathOf(question), question.title)}`;

const items = (contents: string[]) => contents.map((content) => `<li>${content}</li>`).join("");

const list = (contents: string[]) => `<ul>${items(contents)}</ul>`;

const lettered = (contents: string[]) => `<ol type="A">${items(contents)}</ol>`;

const partList = (contents: string[]) => `<ol type="a">${items(contents)}</ol>`;
