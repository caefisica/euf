// Serves content/ to the app: a small index of every question at once, and the
// text of a paper or of a theory sheet when a page needs it.

import { readFileSync } from "node:fs";
import { join, sep } from "node:path";

import type { Plugin } from "vite";

import { FAMILIES } from "../content/valores/index.ts";
import { compilePaper, paperIds } from "./content.ts";
import { compileFormulas } from "./formulas.ts";
import { markdownRenderer } from "./markdown.ts";
import { compileWrittenPaper } from "./problems.ts";
import { compileSheet, sheetTopics } from "./theory.ts";

const RESOLVED = "\0";

export function content(root: string): Plugin {
  const papers = join(root, "pruebas");
  const problems = join(root, "problemas");
  const theory = join(root, "teoria");
  const formulas = join(root, "formulario.md");
  const exam = join(root, "examen.md");

  /** The code of each module. A name that ends in "/" is followed by an id. */
  const modules: Record<string, (id: string) => string> = {
    "virtual:papers": () => {
      const ids = paperIds(papers);
      const summaries = ids.map((id) => compilePaper(papers, id, FAMILIES).paper);
      return [
        `export const PAPERS = ${JSON.stringify(summaries)};`,
        `export const BODIES = ${loaders("virtual:paper/", ids)};`,
      ].join("\n");
    },
    "virtual:paper/": (id) => defaultExport(compilePaper(papers, id, FAMILIES).bodies),
    "virtual:problems": () => {
      const ids = paperIds(problems);
      const summaries = ids.map((id) => compileWrittenPaper(problems, id).paper);
      return [
        `export const WRITTEN_PAPERS = ${JSON.stringify(summaries)};`,
        `export const PROBLEM_BODIES = ${loaders("virtual:written-paper/", ids)};`,
      ].join("\n");
    },
    "virtual:written-paper/": (id) => defaultExport(compileWrittenPaper(problems, id).bodies),
    "virtual:theory": () =>
      `export const SHEETS = ${loaders("virtual:sheet/", sheetTopics(theory))};`,
    "virtual:sheet/": (topic) => defaultExport(compileSheet(theory, topic)),
    "virtual:formulas": () => defaultExport(compileFormulas(formulas)),
    "virtual:exam": () => defaultExport(markdownRenderer("")(readFileSync(exam, "utf8"))),
  };

  const nameOf = (id: string) =>
    Object.keys(modules).find((name) => (name.endsWith("/") ? id.startsWith(name) : id === name));

  return {
    name: "euf-content",

    resolveId(id) {
      return nameOf(id) && RESOLVED + id;
    },

    load(resolved) {
      if (!resolved.startsWith(RESOLVED)) return undefined;
      const id = resolved.slice(RESOLVED.length);
      const name = nameOf(id);
      return name && modules[name]!(id.slice(name.length));
    },

    configureServer(server) {
      server.watcher.add(root);
      server.watcher.on("all", (_event, path) => {
        if (!path.startsWith(root + sep)) return;
        for (const module of server.moduleGraph.idToModuleMap.values()) {
          if (module.id && nameOf(module.id.slice(RESOLVED.length))) {
            server.moduleGraph.invalidateModule(module);
          }
        }
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}

const defaultExport = (value: unknown) => `export default ${JSON.stringify(value)}`;

/** An object with a function for each id, which imports that id's module. */
function loaders(name: string, ids: string[]): string {
  const entries = ids.map((id) => {
    const load = `import(${JSON.stringify(name + id)}).then((module) => module.default)`;
    return `${JSON.stringify(id)}: () => ${load}`;
  });
  return `{${entries.join(",")}}`;
}
