// Turns the app's index.html into the document of each page.

import { escapeText } from "./figure.ts";
import type { Page } from "./pages.ts";
import { ORIGIN } from "../src/site.ts";

export const previewPath = ({ preview }: Page) => `/og/${preview.name}.png`;

/** The app with the page's own head, and its text until the app has drawn it. */
export function pageDocument(shell: string, page: Page, isListed: boolean): string {
  const head = [
    `<title>${escapeText(page.title)}</title>`,
    meta("name", "description", page.description),
    isListed ? `<link rel="canonical" href="${ORIGIN}${page.path}" />` : NOT_LISTED,
    ...sharing(page),
    structuredData(page),
  ];
  return fill(shell, head, `<div id="static-page" class="ui-page">${page.html}</div>`);
}

/** The app for an address that is not known until it runs. */
export const appDocument = (shell: string) => fill(shell, [titleOf(shell), NOT_LISTED], "");

const meta = (key: "name" | "property", name: string, content: string) =>
  `<meta ${key}="${name}" content="${escapeText(content)}" />`;

const NOT_LISTED = meta("name", "robots", "noindex");

const sharing = (page: Page) => [
  meta("property", "og:site_name", "EUF"),
  meta("property", "og:type", "website"),
  meta("property", "og:locale", "es"),
  meta("property", "og:url", ORIGIN + page.path),
  meta("property", "og:title", page.title),
  meta("property", "og:description", page.description),
  meta("property", "og:image", ORIGIN + previewPath(page)),
  meta("property", "og:image:width", "1200"),
  meta("property", "og:image:height", "630"),
  meta("property", "og:image:alt", `${page.preview.title}. ${page.preview.detail}`),
  meta("name", "twitter:card", "summary_large_image"),
];

/** Tells search engines the site's name, and where the page is in it. */
function structuredData({ path, title, above }: Page): string {
  const site = { "@type": "WebSite", name: "EUF", url: `${ORIGIN}/`, inLanguage: "es" };
  const trail = {
    "@type": "BreadcrumbList",
    itemListElement: [...above, { name: title, path }].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: ORIGIN + crumb.path,
    })),
  };
  const data = { "@context": "https://schema.org", ...(above.length ? trail : site) };
  // A "<" could close the script.
  const json = JSON.stringify(data).replaceAll("<", String.raw`\u003c`);
  return `<script type="application/ld+json">${json}</script>`;
}

const TITLE = /<title>.*?<\/title>/s;
const BODY = /<body[^>]*>/;

const titleOf = (shell: string) => TITLE.exec(shell)![0];

/** Functions, because a "$" in a replacement text has a meaning of its own. */
const fill = (shell: string, head: string[], content: string) =>
  shell.replace(TITLE, () => head.join("\n    ")).replace(BODY, (body) => body + content);
