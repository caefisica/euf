// Reads the written papers in content/problemas: problems in parts (a), (b), (c)
// that the reader solves on paper and marks alone.

import { readFileSync } from "node:fs";
import { join } from "node:path";

import type {
  ProblemBodies,
  ProblemBody,
  ProblemSummary,
  ProblemText,
  WrittenPaper,
} from "../src/content/types.ts";
import { summarize } from "./content.ts";
import { figureCopies } from "./figure.ts";
import { naming, splitFront } from "./front.ts";
import { markdownRenderer } from "./markdown.ts";
import { originalLanguage, section, type Sections, splitItems, splitSections } from "./sections.ts";

type Render = (source: string) => string;

/** paper.json: the paper's name, its source and its problems in the printed order. */
type PaperFile = { title: string; source: string; questions: string[] };

type Front = { title: string; topics: string[] };

export type CompiledWrittenPaper = { paper: WrittenPaper; bodies: ProblemBodies };

export function compileWrittenPaper(root: string, id: string): CompiledWrittenPaper {
  const folder = join(root, id);
  const file = JSON.parse(readFileSync(join(folder, "paper.json"), "utf8")) as PaperFile;
  const render = markdownRenderer(join(folder, "figures"));

  const questions: ProblemSummary[] = [];
  const bodies: ProblemBodies = {};
  for (const [index, code] of file.questions.entries()) {
    const path = join(folder, `${code}.md`);
    naming(path, () => {
      const { front, text } = splitFront<Front>(readFileSync(path, "utf8"));
      const sections = splitSections(text);
      const body = compileProblem(sections, render);

      questions.push({
        ...summarize(id, code, { ...front, paper: true }, file.questions),
        number: index + 1,
        label: String(index + 1),
        originalLanguage: originalLanguage(sections),
        otherValues: 0,
        parts: body.results.length,
      });
      bodies[code] = body;
    });
  }

  const { title, source } = file;
  return { paper: { id, title, source, questions, videos: [] }, bodies };
}

function compileProblem(sections: Sections, render: Render): ProblemBody {
  const original = compileText(section(sections, originalLanguage(sections)), render);
  const count = original.parts.length;
  if (count === 0) throw new Error("has no parts");

  const forEachPart = (name: string) => {
    const texts = splitParts(section(sections, name)).map(render);
    if (texts.length !== count) {
      throw new Error(`"# ${name}" has ${texts.length} parts, not ${count}`);
    }
    return texts;
  };

  const es = compileText(section(sections, "es"), render);
  if (es.parts.length !== count) {
    throw new Error(`"# es" has ${es.parts.length} parts, not ${count}`);
  }
  return {
    text: { original, es },
    hints: forEachPart("pistas"),
    results: forEachPart("resultados"),
    solutions: forEachPart("solución"),
  };
}

/** What all the parts share, and then each part. */
function compileText(source: string, render: Render): ProblemText {
  const start = source.search(PART);
  const statement = render(start < 0 ? source : source.slice(0, start));
  const parts = splitParts(source).map(render);
  return { statement, parts, figures: figureCopies([statement, ...parts].join("")) };
}

const PART = /^\([a-z]\) /m;

/** The text of each part, which starts a line with its letter: `(a) `, `(b) `. */
function splitParts(source: string): string[] {
  const letters = [...source.matchAll(/^\(([a-z])\) /gm)].map(([, letter]) => letter).join("");
  if (!"abcdefghijklmnopqrstuvwxyz".startsWith(letters)) {
    throw new Error(`has its parts in the order ${letters}`);
  }
  return splitItems(source, PART);
}
