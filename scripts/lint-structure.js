// Lint rules for the structure of `src/`: which folder may import which, and
// who may import a stylesheet. docs/development.md explains the folders.

import { basename, dirname, relative, resolve } from "node:path";

const SOURCE = resolve(import.meta.dirname, "../src");

/** What every component that knows the site may read. */
const SITE = ["content", "practice", "store", "router.ts", "navigation", "ui"];

/** The folders and files of `src/` that each folder may import. */
const MAY_IMPORT = {
  content: [],
  practice: ["content"],
  sync: ["content", "practice"],
  store: ["content", "practice", "sync"],
  navigation: ["content", "practice", "store", "router.ts"],

  math: [],
  ink: [],
  steps: [],

  ui: [],
  spectrum: SITE,
  shell: [...SITE, "site.ts", "spectrum"],
  theory: [...SITE, "spectrum"],
  papers: [...SITE, "spectrum"],
  transcript: [...SITE, "site.ts", "sync", "math", "ink", "steps"],
  "sheet-file": [...SITE, "site.ts", "math", "ink", "transcript"],
  question: [
    ...SITE,
    "site.ts",
    "spectrum",
    "shell",
    "theory",
    "papers",
    "sheet-file",
    "transcript",
  ],
  mock: [...SITE, "spectrum", "shell", "theory", "papers", "question"],
  account: [...SITE, "sync", "papers", "sheet-file"],
  home: [...SITE, "spectrum"],

  pages: [...SITE, "spectrum", "shell", "theory", "papers", "question", "mock", "account", "home"],
};

/** The first part of a path inside `src/`: a folder, or a file at its root. */
const placeOf = (path) => relative(SOURCE, path).split("/")[0];

/** Calls `check` with each relative import of a file: its node, and the path it names. */
function onRelativeImport(context, check) {
  const visit = (node) => {
    const name = node.source?.value;
    if (typeof name !== "string" || !name.startsWith(".")) return;
    check(node, resolve(dirname(context.filename), name));
  };
  return {
    ImportDeclaration: visit,
    ImportExpression: visit,
    ExportAllDeclaration: visit,
    ExportNamedDeclaration: visit,
  };
}

const layers = {
  create(context) {
    const from = placeOf(context.filename);
    const atRoot = dirname(context.filename) === SOURCE;
    if (atRoot) return {};

    return onRelativeImport(context, (node, path) => {
      const to = placeOf(path);
      if (to === from || MAY_IMPORT[from]?.includes(to)) return;
      context.report({
        node,
        message: `src/${from} may not import src/${to}. MAY_IMPORT in scripts/lint-structure.js has what it may.`,
      });
    });
  },
};

const ownStyles = {
  create(context) {
    const component = basename(context.filename).replace(/\.tsx?$/, "");
    const inPages = placeOf(context.filename) === "pages";

    return onRelativeImport(context, (node, path) => {
      if (!path.endsWith(".css")) return;
      if (inPages) {
        context.report({ node, message: "A page has no styles. Give them to a component." });
        return;
      }

      const isOwn =
        dirname(path) === dirname(context.filename) &&
        basename(path).replace(/(\.module)?\.css$/, "") === component;
      if (!isOwn) {
        context.report({ node, message: "A component imports only the stylesheet with its name." });
      }
    });
  },
};

export default {
  meta: { name: "structure" },
  rules: { layers, "own-styles": ownStyles },
};
