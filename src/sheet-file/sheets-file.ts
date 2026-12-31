// Makes a PDF of one sheet or of many: each question, and under it its working.
// Load it only when someone asks for the file: nothing else needs this code.

import { loadBody } from "../content/papers.ts";
import { anyQuestionById, isProblem, loadProblem } from "../content/problems.ts";
import type { QuestionSummary } from "../content/types.ts";
import { questionHref } from "../navigation/addresses.ts";
import type { Drawing } from "../practice/progress-file.ts";
import { sheetPlace, type SheetPlace } from "../practice/sheet-names.ts";
import { ORIGIN } from "../site.ts";
import { today } from "../practice/days.ts";
import { latest } from "../store/attempts.ts";
import { openRun } from "../store/mocks.ts";
import { reading } from "../store/preferences.ts";
import { figurePicture } from "./figure-picture.tsx";
import { createPdf } from "./pdf.ts";
import { questionPicture } from "./question-picture.tsx";
import { addSheetPages, type SheetPages } from "./sheet-pages.ts";

type KnownSheet = { drawing: Drawing; place: SheetPlace; question: QuestionSummary };

/** Sheets of questions that the site no longer has are left out. */
export async function sheetsFile(drawings: Drawing[]): Promise<File> {
  const sheets = drawings.flatMap(known).toSorted(inPrintedOrder);
  const [first] = sheets;
  if (!first) throw new Error("None of the sheets belongs to a question");

  const isAlone = sheets.length === 1;
  const pdf = createPdf(isAlone ? first.question.title : "Mis hojas del EUF");
  // One at a time, or many large pictures would be in memory at once.
  for await (const pages of printed(sheets)) await addSheetPages(pdf, pages);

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

async function* printed(sheets: KnownSheet[]) {
  for (const sheet of sheets) yield pagesFor(sheet);
}

async function pagesFor(sheet: KnownSheet): Promise<SheetPages> {
  const { drawing, place, question } = sheet;
  const href = ORIGIN + questionHref(question, undefined, place.values);
  return {
    heading: {
      title: question.title,
      detail: [placeInPaper(question), variantOf(place)].filter(Boolean).join(" · "),
      address: href.replace("https://", ""),
      href,
    },
    ...(await picturesOf(sheet)),
    strokes: drawing.strokes,
  };
}

/** Without them the file still has the working, which its writer has nowhere else. */
async function picturesOf({
  drawing,
  place,
  question,
}: KnownSheet): Promise<Pick<SheetPages, "question" | "figures">> {
  try {
    const { text: readings } = isProblem(question)
      ? await loadProblem(question)
      : await loadBody(question, place.values);
    const text = readings[reading()];
    const showsAnswer = knowsAnswer(question, place);
    return {
      question: await questionPicture({ text, sheet: drawing.sheet, showsAnswer }),
      figures: await figurePicture(text.figures),
    };
  } catch (error) {
    console.warn("The question was not printed", error);
    return { question: undefined, figures: undefined };
  }
}

/** Whether to mark the right option. A mock exam under way keeps it from its reader. */
function knowsAnswer(question: QuestionSummary, { values, mockStartedAt }: SheetPlace): boolean {
  if (openRun(question.paper) || question.flawed || question.annulled) return false;
  if (mockStartedAt) return true;
  return !values && latest().has(question.id);
}

const placeInPaper = (question: QuestionSummary): string =>
  `${isProblem(question) ? "Problema" : "Pregunta"} ${question.label} del EUF ${question.paper}`;

function variantOf({ values, mockStartedAt }: SheetPlace): string | undefined {
  if (values) return "Con otros valores";
  if (!mockStartedAt) return undefined;
  const day = new Date(mockStartedAt).toLocaleDateString("es", { dateStyle: "long" });
  return `Simulacro del ${day}`;
}
