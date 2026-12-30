import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

import type { Plugin } from "vite";

const PREFIX = "tabler:";
const NODES = createRequire(import.meta.url).resolve("@tabler/icons/tabler-nodes-outline.json");

/**
 * Serves `tabler:NAME` as the shapes of one Tabler icon. The package has its
 * thousands of icons in one file, which no bundler can take apart.
 */
export function icons(): Plugin {
  let nodes: Promise<Record<string, unknown>> | undefined;
  return {
    name: "euf:icons",
    resolveId: (id) => (id.startsWith(PREFIX) ? `\0${id}` : undefined),
    async load(id) {
      if (!id.startsWith(`\0${PREFIX}`)) return undefined;

      nodes ??= readFile(NODES, "utf8").then((text) => JSON.parse(text));
      const name = id.slice(PREFIX.length + 1);
      const icon = (await nodes)[name];
      if (!icon) this.error(`Tabler has no icon "${name}"`);

      return `export default ${JSON.stringify(icon)};`;
    },
  };
}
