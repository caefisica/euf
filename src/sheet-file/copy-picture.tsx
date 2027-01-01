// The typed rows of a sheet, for the page to have them before the handwriting.

import type { InkStroke } from "@risinghq/ui/ink";

import { loadTranscript } from "../store/transcripts.ts";
import { writtenRows } from "../transcript/written-rows.ts";
import { paperPicture, type PaperPicture } from "./paper-picture.tsx";
import { PrintedCopy } from "./printed-copy.tsx";

/** Undefined when none of what is on the sheet now has been typed. */
export async function copyPicture(
  sheet: string,
  strokes: InkStroke[],
): Promise<PaperPicture | undefined> {
  const typed = await loadTranscript(sheet);
  if (!typed.size) return undefined;

  // Most sheets have no typed rows, and what sets formulas is large.
  const { formulaHtml } = await import("../transcript/formula.ts");
  const formulas = writtenRows(strokes).flatMap(({ key }) => {
    const tex = typed.get(key)?.tex;
    return (tex && formulaHtml(tex)) || [];
  });
  return formulas.length ? paperPicture(() => <PrintedCopy formulas={formulas} />) : undefined;
}
