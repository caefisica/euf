// Makes a PDF of the working on one sheet or on many, a page for each. Load it
// only when someone asks for the file: nothing else needs this code.

import { loadBody } from "../content/papers.ts";
import { anyQuestionById, isProblem, loadProblem } from "../content/problems.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref } from "../navigation/addresses.ts";
import type { Drawing } from "../practice/progress-file.ts";
import { sheetPlace, type SheetPlace } from "../practice/sheet-names.ts";
import { ORIGIN } from "../site.ts";
import { today } from "../practice/days.ts";
import { reading } from "../store/preferences.ts";
import { figurePicture } from "./figure-picture.tsx";
import { createPdf } from "./pdf.ts";
import { addSheetPage, type SheetPage } from "./sheet-page.ts";

type KnownSheet = { drawing: Drawing; place: SheetPlace; question: QuestionSummary };

/** Sheets of questions that the site no longer has are left out. */
export async function sheetsFile(drawings: Drawing[]): Promise<File> {
  const sheets = drawings.flatMap(known).toSorted(inPrintedOrder);
  const [first] = sheets;
  if (!first) throw new Error("None of the sheets belongs to a question");

  const isAlone = sheets.length === 1;
  const pdf = createPdf(isAlone ? first.question.title : "Mis hojas del EUF");
  // One at a time, or many large pictures would be in memory at once.
  for await (const page of pagesOf(sheets)) await addSheetPage(pdf, page);

  const name = isAlone ? `euf-${first.question.id.replace("/", "-")}` : `hojas-euf-${today()}`;
  return new File([pdf.toBlob()], `${name}.pdf`, { type: "application/pdf" });
}

function known(drawing: Drawing): KnownSheet[] {
  const place = sheetPlace(drawing.sheet);
  const question = anyQuestionById(place.question);
  return question && drawing.strokes.length ? [{ drawing, place, question }] : [];
}

/** The newest exam first, as on the home page, and each in the order of its questions. */
const inPrintedOrder = (one: KnownSheet, other: KnownSheet): number =>
  other.question.paper.localeCompare(one.question.paper) ||
  one.question.number - other.question.number ||
  (one.drawing.at ?? 0) - (other.drawing.at ?? 0);

async function* pagesOf(sheets: KnownSheet[]) {
  for (const sheet of sheets) yield pageOf(sheet);
}

async function pageOf({ drawing, place, question }: KnownSheet): Promise<SheetPage> {
  const href = ORIGIN + questionHref(question, undefined, place.values);
  return {
    heading: {
      title: question.title,
      detail: [placeInPaper(question), variantOf(place)].filter(Boolean).join(" · "),
      address: href.replace("https://", ""),
    },
    href,
    figures: await figurePicture(await figuresOf(question, place.values)),
    strokes: drawing.strokes,
  };
}

const placeInPaper = (question: QuestionSummary): string =>
  `${isProblem(question) ? "Problema" : "Pregunta"} ${question.label} del EUF ${question.paper}`;

function variantOf({ values, mockStartedAt }: SheetPlace): string | undefined {
  if (values) return "Con otros valores";
  if (!mockStartedAt) return undefined;
  const day = new Date(mockStartedAt).toLocaleDateString("es", { dateStyle: "long" });
  return `Simulacro del ${day}`;
}

async function figuresOf(question: QuestionSummary, values: number): Promise<string> {
  const body = isProblem(question) ? await loadProblem(question) : await loadBody(question, values);
  return body.text[reading()].figures;
}
