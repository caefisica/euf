import type { QuestionSummary } from "./types.ts";

// What the browser's tab, search results and shared links call each page.

export const HOME_TITLE = "EUF: preguntas para practicar";

export const pageTitle = (name: string) => `${name}: EUF`;

/** Several questions share a name, so the title says which one it is. */
export const questionTitle = ({ title, label, paper }: QuestionSummary) =>
  `${title}: pregunta ${label} del EUF ${paper}`;
