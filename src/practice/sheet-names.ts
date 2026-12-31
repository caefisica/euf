// The name that the working on a question is saved under. Its other values and
// each mock exam have a sheet of their own.

/** What a sheet is for. */
export type SheetPlace = {
  question: string;
  /** Which of the question's other values, or 0 for the printed ones. */
  values: number;
  /** When the mock exam it belongs to started. */
  mockStartedAt?: number;
};

const MOCK = "mock";

export const practiceSheet = (question: string, values = 0): string =>
  values ? `${question}#${values}` : question;

export const mockSheet = (question: string, startedAt: number): string =>
  `${question}#${MOCK}${startedAt}`;

export function sheetPlace(sheet: string): SheetPlace {
  const [question = "", which = ""] = sheet.split("#");
  if (!which.startsWith(MOCK)) return { question, values: Number(which) || 0 };
  return { question, values: 0, mockStartedAt: Number(which.slice(MOCK.length)) };
}
