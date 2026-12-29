// What a search engine or a shared link reads of each page.
import { resolve } from "node:path";

import { expect, test } from "vitest";

import { pageDocument } from "../build/document.ts";
import { sitePages } from "../build/pages.ts";
import { drawPreview } from "../build/preview-image.ts";
import { robots, sitemap } from "../build/search.ts";

const SHELL = "<head><title>EUF</title></head><body></body>";

const pages = sitePages(resolve(import.meta.dirname, "../content"));
const pageAt = (path: string) => pages.find((page) => page.path === path)!;

test("every page has its own address and title", () => {
  expect(new Set(pages.map(({ path }) => path)).size).toBe(pages.length);
  expect(new Set(pages.map(({ title }) => title)).size).toBe(pages.length);
});

test("every link of the site between pages leads to one", () => {
  const paths = new Set(pages.map(({ path }) => path));
  const links = pages.flatMap(({ html }) => [...html.matchAll(/href="(\/[^"#?]*)/g)]);
  expect(links.length).toBeGreaterThan(pages.length);
  expect(links.map(([, path]) => path).filter((path) => !paths.has(path!))).toEqual([]);
});

test("a question can be read in both languages, and its answer comes with the solution", () => {
  const [asked, solved] = pageAt("/pruebas/2025-1/mc1a").html.split("<details>");
  expect(asked).toContain("Apenas a afirmação II é correta");
  expect(asked).toContain('<section lang="es">');
  expect(asked).not.toContain("Respuesta oficial");

  // The papers print the official answer first, and here it is not.
  const letter = /Respuesta oficial: ([A-E])/.exec(solved!)![1]!;
  const portuguese = asked!.split('<section lang="pt">')[1]!;
  const options = portuguese.split('<ol type="A">')[1]!.split("<li>").slice(1);
  expect(options["ABCDE".indexOf(letter)]).toContain("Apenas a afirmação II é correta");
});

test("a site that is not listed asks to stay out of every search", () => {
  for (const page of pages) expect(pageDocument(SHELL, page, false)).toContain("noindex");
  // A closed robots.txt would hide the request from the search engine.
  expect(robots(false)).not.toMatch(/Disallow|Sitemap/);
});

test("a listed site announces its pages, except those that are only for the reader", () => {
  const question = pageDocument(SHELL, pageAt("/pruebas/2025-1/mc1a"), true);
  expect(question).not.toContain("noindex");
  expect(question).toMatch(/rel="canonical" href="https:[^"]+\/pruebas\/2025-1\/mc1a"/);

  expect(robots(true)).toContain("/sitemap.xml");
  const announced = sitemap(pages);
  expect(announced).toContain("/pruebas/2025-1/mc1a</loc>");
  expect(announced).not.toMatch(/\/(cuenta|repaso|simulacros)/);
});

test("the picture of a page has the size that its document promises", () => {
  const picture = new DataView(drawPreview(pageAt("/").preview).buffer);
  expect([picture.getUint32(16), picture.getUint32(20)]).toEqual([1200, 630]);
});
