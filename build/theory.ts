// Reads the theory sheets in content/teoria, one for each topic of the syllabus.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { TOPICS } from "../src/content/areas.ts";
import type { TheorySheet } from "../src/content/types.ts";
import { naming, splitFront } from "./front.ts";
import { markdownRenderer } from "./markdown.ts";

const NOTES = "https://web.caefisica.workers.dev/apuntes/";
const PROOFS = "https://github.com/caefisica/lean/blob/master/Caefisica/";

/** Links by title: the notes to read next by their path on caefisica's site, and
 * the results proved in Lean by their file in caefisica/lean. */
type Front = { notes: Record<string, string>; proofs?: Record<string, string> };

export function compileSheet(folder: string, topic: string): TheorySheet {
  const path = join(folder, `${topic}.md`);
  return naming(path, () => {
    const { front, text } = splitFront<Front>(readFileSync(path, "utf8"));
    const notes = Object.entries(front.notes).map(([title, page]) => ({
      title,
      href: new URL(`${page}/`, NOTES).href,
    }));
    const proofs = Object.entries(front.proofs ?? {}).map(([title, file]) => ({
      title,
      href: new URL(`${file}.lean`, PROOFS).href,
    }));

    return { html: markdownRenderer(join(folder, "figures"))(text), notes, proofs };
  });
}

/** Every topic of the syllabus. Each has a sheet, and no sheet is left over. */
export function sheetTopics(folder: string): string[] {
  const topics = TOPICS.map((topic) => topic.id);
  const written = readdirSync(folder)
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.slice(0, -".md".length));

  const missing = topics.filter((topic) => !written.includes(topic));
  if (missing.length) throw new Error(`${folder} has no sheet for ${missing.join(", ")}`);
  const unknown = written.filter((name) => !topics.includes(name));
  if (unknown.length) throw new Error(`${folder}: no topic is called ${unknown.join(", ")}`);
  return topics;
}
