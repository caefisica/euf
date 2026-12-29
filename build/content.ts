// Reads the papers in content/pruebas and refuses one that a reader could not practise.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { areaOfCode } from "../src/content/areas.ts";
import type {
  Paper,
  PaperBodies,
  QuestionBody,
  QuestionSummary,
  QuestionText,
  VideoLink,
} from "../src/content/types.ts";
import { figureCopies } from "./figure.ts";
import { naming, splitFront } from "./front.ts";
import { markdownRenderer } from "./markdown.ts";
import { type Family, withOtherValues } from "./values.ts";
import { areaVideos, questionVideos, readVideos } from "./videos.ts";

type Render = (source: string) => string;

/** paper.json: the paper's name, its source and the codes in the order to solve them. */
type PaperFile = {
  title: string;
  source: string;
  /** The PDF names its questions by their codes and prints no numbers. */
  unnumbered?: true;
  questions: string[];
};

export type CompiledPaper = { paper: Paper; bodies: PaperBodies };

export function paperIds(root: string): string[] {
  const names = readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  return names.toSorted().toReversed();
}

export function compilePaper(root: string, id: string, families: Family[] = []): CompiledPaper {
  const folder = join(root, id);
  const file = JSON.parse(readFileSync(join(folder, "paper.json"), "utf8")) as PaperFile;
  const render = markdownRenderer(join(folder, "figures"));
  const videos = readVideos(folder, file.questions);

  const questions: QuestionSummary[] = [];
  const bodies: PaperBodies = {};
  for (const [index, code] of file.questions.entries()) {
    const path = join(folder, `${code}.md`);
    naming(path, () => {
      const { front, text } = splitFront<Front>(readFileSync(path, "utf8"));
      const label = file.unnumbered ? code.toUpperCase() : String(index + 1);
      const sections = splitSections(text);
      const family = families.find(({ question }) => question === `${id}/${code}`);
      const others = family ? withOtherValues(sections, family) : [];

      questions.push({
        ...summarize(id, code, front, file.questions),
        number: index + 1,
        label,
        otherValues: others.length,
      });
      bodies[code] = [
        compileBody(sections, render, questionVideos(videos, code)),
        ...others.map((other) => compileBody(other, render, [])),
      ];
    });
  }

  // The reasons are written a paper at a time.
  const unexplained = file.questions.filter((code) => !bodies[code]![0]!.reasons.length);
  if (unexplained.length && unexplained.length < file.questions.length) {
    throw new Error(`${folder}: no "# errores" section in ${unexplained.join(", ")}`);
  }

  const lost = families.find(({ question }) => {
    const [paper, code] = question.split("/") as [string, string];
    return paper === id && !(code in bodies);
  });
  if (lost) throw new Error(`content/valores: there is no question ${lost.question}`);

  const { title, source } = file;
  return { paper: { id, title, source, questions, videos: areaVideos(videos) }, bodies };
}

type Front = { title: string; topics: string[]; paper: boolean; annulled?: true; flawed?: true };

type Sections = Record<string, string>;

function splitSections(text: string): Sections {
  const sections: Sections = {};
  for (const part of text.split(/^# /m).slice(1)) {
    const end = part.indexOf("\n");
    sections[part.slice(0, end).trim()] = part.slice(end + 1).trim();
  }
  return sections;
}

function summarize(
  paper: string,
  code: string,
  front: Front,
  codes: string[],
): Omit<QuestionSummary, "number" | "label" | "otherValues"> {
  const area = areaOfCode(code);
  if (!area) throw new Error(`no area has questions like ${code}`);
  if (!front.title) throw new Error("has no title");
  if (typeof front.paper !== "boolean") throw new Error("does not say if it needs paper");
  if (!front.topics?.length) throw new Error("has no topic");
  for (const topic of front.topics) {
    if (!(topic in area.topics)) throw new Error(`${area.name} has no topic ${topic}`);
  }

  const twin = code.slice(0, -1) + (code.endsWith("a") ? "b" : "a");
  return {
    id: `${paper}/${code}`,
    paper,
    code,
    area: area.id,
    topics: front.topics,
    title: front.title,
    sibling: codes.includes(twin) ? `${paper}/${twin}` : undefined,
    needsPaper: front.paper,
    annulled: front.annulled,
    flawed: front.flawed,
  };
}

function compileBody(sections: Sections, render: Render, videos: VideoLink[]): QuestionBody {
  const pt = compileText(section(sections, "pt"), render);
  const es = compileText(section(sections, "es"), render, pt.options);
  const hints = splitItems(section(sections, "pistas"), /^\d+\. /m).map(render);
  if (hints.length === 0) throw new Error("has no hints");
  return {
    text: { pt, es },
    hints,
    reasons: compileReasons(sections["errores"], render),
    solution: render(section(sections, "solución")),
    videos,
  };
}

/** Why each wrong option is wrong, in the order of the options. */
function compileReasons(source: string | undefined, render: Render): string[] {
  if (source === undefined) return [];
  const reasons = splitItems(source, /^\d+\. /m).map(render);
  if (reasons.length !== 4) throw new Error(`explains ${reasons.length} wrong options, not 4`);
  return reasons;
}

function section(sections: Sections, name: string): string {
  const text = sections[name];
  if (!text) throw new Error(`has no "# ${name}" section`);
  return text;
}

/**
 * The statement and its options. A translation leaves the options out when they
 * are only formulas, and then shows the original's.
 */
function compileText(source: string, render: Render, original?: string[]): QuestionText {
  const start = source.search(/^- \[[ x]\] /m);
  if (start < 0) {
    if (!original) throw new Error("has no options");
    return { ...compileStatement(source, render), options: original };
  }

  const list = source.slice(start);
  const options = splitItems(list, /^- \[[ x]\] /m).map(render);
  if (options.length !== 5) throw new Error(`has ${options.length} options, not 5`);
  if (list.match(/^- \[x\] /gm)?.length !== 1 || !list.startsWith("- [x] ")) {
    throw new Error("marks the official answer first, and only that one");
  }
  return { ...compileStatement(source.slice(0, start), render), options };
}

function compileStatement(source: string, render: Render): Omit<QuestionText, "options"> {
  const statement = render(source);
  return { statement, figures: figureCopies(statement) };
}

/** The items of a list, each with its indentation removed. */
function splitItems(source: string, marker: RegExp): string[] {
  return source
    .split(marker)
    .slice(1)
    .map((item) => item.replaceAll(/^ {2,3}/gm, "").trim());
}
