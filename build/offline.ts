// Writes the service worker that keeps the whole site on the device, so that it
// opens on a bus with no signal.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type { Plugin } from "vite";

import { APP_FILE } from "./search.ts";

const WORKER = "sw.js";

/** The host serves a document without its extension, and redirects its full name. */
const APP_PATH = `/${APP_FILE.replace(".html", "")}`;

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

      const urls = files.map(({ name }) => (name === APP_FILE ? APP_PATH : `/${name}`));
      const entry = Object.values(bundle).find((file) => file.type === "chunk" && file.isEntry)!;
      const source = workerSource(version.digest("hex").slice(0, 12), urls, entry.fileName);
      this.emitFile({ type: "asset", fileName: WORKER, source });
    },
  };
}

/** `_headers` configures the host. */
const isServed = (name: string) => !name.startsWith("_");

/**
 * What the app needs on the device. What is written for search engines and shared
 * links stays out. Spanish and Portuguese fit in the Latin faces.
 */
const isNeeded = (name: string) =>
  !name.endsWith(".map") &&
  (!name.endsWith(".html") || name === APP_FILE) &&
  !/^(og\/|robots\.txt$|sitemap\.xml$)/.test(name) &&
  (!/\.woff2?$/.test(name) || /-(latin|math)-(?!ext)[^/]*\.woff2$/.test(name));

// A server may answer with `Vary: Origin`, which would hide a saved script from
// the page that asks for it. A name never has two contents, so it is ignored.
//
// A new version takes over at once, so the next page load shows it. A tab that
// is still open runs the version before it and asks for that version's files,
// so the two caches before the newest one are kept. `caches.keys` lists them
// from the oldest to the newest.
//
// During a deploy a host that still has the version before may answer with its
// document. Saved beside the new files, it would open a broken site until the
// next deploy. The install fails instead, and the browser tries again later.
const workerSource = (
  version: string,
  urls: string[],
  entry: string,
) => `const CACHE = "euf-${version}";
const ENTRY = ${JSON.stringify(entry)};
const FILES = ${JSON.stringify(urls)};
const OLD_CACHES_KEPT = 2;

const deleteOldCaches = async () => {
  const old = (await caches.keys()).filter((name) => name !== CACHE);
  await Promise.all(old.slice(0, -OLD_CACHES_KEPT).map((name) => caches.delete(name)));
};

const findSaved = async (wanted) => {
  const newest = await caches.open(CACHE);
  const options = { ignoreVary: true };
  return (await newest.match(wanted, options)) ?? caches.match(wanted, options);
};

const saveVersion = async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES);

  const app = await (await cache.match("${APP_PATH}")).text();
  if (app.includes(ENTRY)) return;
  await caches.delete(CACHE);
  throw new Error("the document is of another version");
};

addEventListener("install", (event) => {
  skipWaiting();
  event.waitUntil(saveVersion());
});

addEventListener("activate", (event) => {
  event.waitUntil(deleteOldCaches().then(() => clients.claim()));
});

addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  const wanted = request.mode === "navigate" ? "${APP_PATH}" : request;
  event.respondWith(findSaved(wanted).then((saved) => saved ?? fetch(request)));
});
`;
