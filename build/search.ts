// Writes a document for every address of the site, so that search engines and
// shared links read each page without running the app.

import type { Plugin } from "vite";

import { appDocument, pageDocument, previewPath } from "./document.ts";
import { type Page, sitePages } from "./pages.ts";
import { drawPreview } from "./preview-image.ts";
import { ORIGIN } from "../src/site.ts";

/** The app alone, which the service worker opens every address with. */
export const APP_FILE = "app.html";

const HOME_FILE = "index.html";

type SearchOptions = { content: string; isListed: boolean };

export function searchPages({ content, isListed }: SearchOptions): Plugin {
  return {
    name: "euf-search",
    apply: "build",
    enforce: "post",

    generateBundle(_options, bundle) {
      const home = bundle[HOME_FILE];
      if (home?.type !== "asset") throw new Error(`the build has no ${HOME_FILE}`);
      const shell = String(home.source);
      const write = (fileName: string, source: string | Uint8Array) =>
        this.emitFile({ type: "asset", fileName, source });

      const pages = sitePages(content);
      for (const page of pages) {
        const source = pageDocument(shell, page, isListed && !page.isPrivate);
        if (page.path === "/") home.source = source;
        else write(`${page.path.slice(1)}.html`, source);
      }
      write(APP_FILE, appDocument(shell));
      write("404.html", appDocument(shell));

      const previews = new Map(pages.map((page) => [previewPath(page).slice(1), page.preview]));
      for (const [file, preview] of previews) write(file, drawPreview(preview));

      write("robots.txt", robots(isListed));
      if (isListed) write("sitemap.xml", sitemap(pages));
    },
  };
}

/** Never closed: a page that may not be read cannot say that it is not to be listed. */
export const robots = (isListed: boolean) =>
  `User-agent: *\nAllow: /\n${isListed ? `\nSitemap: ${ORIGIN}/sitemap.xml\n` : ""}`;

export function sitemap(pages: Page[]): string {
  const urls = pages
    .filter((page) => !page.isPrivate)
    .map(({ path }) => `<url><loc>${ORIGIN}${path}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}
