import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, expect, test } from "vitest";

import { compileFormulas } from "../build/formulas.ts";
import { AREAS } from "../src/content/areas.ts";

let folder: string;

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "euf-"));
});

afterEach(() => rmSync(folder, { recursive: true }));

const compile = (titles: string[]) => {
  const path = join(folder, "formulario.md");
  const sections = titles.map((title) => `## ${title}\n\n$$F=ma$$\n`);
  writeFileSync(path, `Qué es.\n\n${sections.join("\n")}`);
  return compileFormulas(path);
};

test("the sheet is split into its sections, after what it is", () => {
  const { about, sections } = compile(["Constantes", ...AREAS.map(({ name }) => name)]);

  expect(about).toBe("<p>Qué es.</p>");
  expect(sections).toHaveLength(6);
  expect(sections[0]).toMatchObject({
    title: "Constantes",
    html: expect.stringContaining("<math"),
  });
});

test("an area with no section is refused, as its questions would open nothing", () => {
  expect(() => compile(["Electromagnetismo"])).toThrow("Mecánica cuántica");
});
