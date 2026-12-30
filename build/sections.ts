// How a content file is cut into its sections, and a section into its items.

import type { OriginalLanguage } from "../src/content/types.ts";

/** The Markdown under each `# heading`, by heading. */
export type Sections = Record<string, string>;

export function splitSections(text: string): Sections {
  const sections: Sections = {};
  for (const part of text.split(/^# /m).slice(1)) {
    const end = part.indexOf("\n");
    sections[part.slice(0, end).trim()] = part.slice(end + 1).trim();
  }
  return sections;
}

export function section(sections: Sections, name: string): string {
  const text = sections[name];
  if (!text) throw new Error(`has no "# ${name}" section`);
  return text;
}

export const originalLanguage = (sections: Sections): OriginalLanguage =>
  "en" in sections ? "en" : "pt";

/** The items of a list, each with its indentation removed. */
export function splitItems(source: string, marker: RegExp): string[] {
  return source
    .split(marker)
    .slice(1)
    .map((item) => item.replaceAll(/^ {2,3}/gm, "").trim());
}
