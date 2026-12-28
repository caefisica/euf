import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, expect, test } from "vitest";

import { compileSheet, sheetTopics } from "../build/theory.ts";
import { TOPICS } from "../src/content/areas.ts";

let folder: string;

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "euf-"));
});

afterEach(() => rmSync(folder, { recursive: true }));

const write = (topic: string, source: string) => writeFileSync(join(folder, `${topic}.md`), source);

test("a sheet becomes HTML with links to its notes", () => {
  write("newton", "---\nnotes:\n  Caída: mecánica/1-caída\n---\n## Ideas\n\nVale $F=ma$.\n");
  const { html, notes } = compileSheet(folder, "newton");

  expect(html).toContain("<h2>Ideas</h2>");
  expect(html).toContain("<math");
  expect(notes).toEqual([
    {
      title: "Caída",
      href: "https://web.caefisica.workers.dev/apuntes/mec%C3%A1nica/1-ca%C3%ADda/",
    },
  ]);
});

test("a sheet links to its proofs, when it has any", () => {
  const proofs = "proofs:\n  Momento angular: Mechanics/CentralForce\n";
  write("newton", `---\nnotes: {}\n${proofs}---\n## Ideas\n`);
  write("ondas", "---\nnotes: {}\n---\n## Ideas\n");

  expect(compileSheet(folder, "newton").proofs).toEqual([
    {
      title: "Momento angular",
      href: "https://github.com/caefisica/lean/blob/master/Caefisica/Mechanics/CentralForce.lean",
    },
  ]);
  expect(compileSheet(folder, "ondas").proofs).toEqual([]);
});

test("each topic has one sheet, and a sheet needs a topic", () => {
  for (const { id } of TOPICS) write(id, "");
  expect(sheetTopics(folder)).toHaveLength(TOPICS.length);

  write("alquimia", "");
  expect(() => sheetTopics(folder)).toThrow("alquimia");

  rmSync(join(folder, "alquimia.md"));
  rmSync(join(folder, "newton.md"));
  expect(() => sheetTopics(folder)).toThrow("newton");
});
