// Writes the service worker that keeps the whole site on the device, so that it
// opens on a bus with no signal.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type { Plugin } from "vite";

const WORKER = "sw.js";

export function offline(): Plugin {
  let publicDir = "";
  return {
    name: "euf-offline",
    apply: "build",
    enforce: "post",

    configResolved(config) {
      publicDir = config.publicDir;
    },

    generateBundle(_options, bundle) {
      const files = [
        ...Object.values(bundle).map((file) => ({
          name: file.fileName,
          content: file.type === "asset" ? file.source : file.code,
        })),
        ...readdirSync(publicDir)
          .filter(isServed)
          .map((name) => ({
            name,
            content: readFileSync(join(publicDir, name)),
          })),
      ].filter((file) => isNeeded(file.name));

      const version = createHash("sha256");
      for (const file of files) version.update(file.name).update(file.content);

      const urls = files.map((file) => (file.name === "index.html" ? "/" : `/${file.name}`));
      const source = workerSource(version.digest("hex").slice(0, 12), urls);
      this.emitFile({ type: "asset", fileName: WORKER, source });
    },
  };
}

/** `_headers` configures the host. */
const isServed = (name: string) => !name.startsWith("_");

/** Spanish and Portuguese fit in the Latin faces. */
const isNeeded = (name: string) =>
  !name.endsWith(".map") &&
  (!/\.woff2?$/.test(name) || /-(latin|math)-(?!ext)[^/]*\.woff2$/.test(name));

// A server may answer with `Vary: Origin`, which would hide a saved script from
// the page that asks for it. A name never has two contents, so it is ignored.
//
// A new version waits until every tab of the old one closes, so a page never
// asks for a file that the update removed.
const workerSource = (version: string, urls: string[]) => `const CACHE = "euf-${version}";
const FILES = ${JSON.stringify(urls)};

addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))))
      .then(() => clients.claim()),
  );
});

addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  const wanted = request.mode === "navigate" ? "/" : request;
  event.respondWith(caches.match(wanted, { ignoreVary: true }).then((saved) => saved ?? fetch(request)));
});
`;
