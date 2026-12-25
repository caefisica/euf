// Serves content/ to the app: a small index of every question at once, and the
// text of a paper when a question of it opens.

import { sep } from "node:path";

import type { Plugin } from "vite";

import { compilePaper, paperIds } from "./content.ts";

const INDEX = "virtual:papers";
const BODY = "virtual:paper/";
const RESOLVED = "\0";

export function papers(root: string): Plugin {
  return {
    name: "euf-papers",

    resolveId(id) {
      return id === INDEX || id.startsWith(BODY) ? RESOLVED + id : undefined;
    },

    load(id) {
      if (id === RESOLVED + INDEX) return indexModule(root);
      if (id.startsWith(RESOLVED + BODY)) {
        const paper = id.slice((RESOLVED + BODY).length);
        return `export default ${JSON.stringify(compilePaper(root, paper).bodies)}`;
      }
      return undefined;
    },

    configureServer(server) {
      server.watcher.add(root);
      server.watcher.on("all", (_event, path) => {
        if (!path.startsWith(root + sep)) return;
        for (const module of server.moduleGraph.idToModuleMap.values()) {
          if (module.id?.startsWith(RESOLVED + "virtual:paper")) {
            server.moduleGraph.invalidateModule(module);
          }
        }
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}

function indexModule(root: string): string {
  const ids = paperIds(root);
  const summaries = ids.map((id) => compilePaper(root, id).paper);
  const loaders = ids.map((id) => {
    const quoted = JSON.stringify(id);
    return `${quoted}: () => import(${JSON.stringify(BODY + id)}).then((module) => module.default)`;
  });
  return `export const PAPERS = ${JSON.stringify(summaries)};\nexport const BODIES = {${loaders.join(",")}};`;
}
