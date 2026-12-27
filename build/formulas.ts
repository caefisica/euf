// Reads content/formulario.md, the formula sheet handed out with the exam.

import { readFileSync } from "node:fs";

import { AREAS } from "../src/content/areas.ts";
import type { FormulaSheet } from "../src/content/types.ts";
import { naming } from "./front.ts";
import { markdownRenderer } from "./markdown.ts";

/** Each "## " starts a section. Every area has one with its name, which a question opens. */
export function compileFormulas(path: string): FormulaSheet {
  return naming(path, () => {
    const render = markdownRenderer("");
    const [about = "", ...parts] = readFileSync(path, "utf8").split(/^## /m);
    const sections = parts.map((part) => {
      const end = part.indexOf("\n");
      return { title: part.slice(0, end).trim(), html: render(part.slice(end + 1)) };
    });

    const missing = AREAS.filter(({ name }) => !sections.some(({ title }) => title === name));
    if (missing.length) {
      throw new Error(`has no section for ${missing.map(({ name }) => name).join(", ")}`);
    }
    return { about: render(about), sections };
  });
}
