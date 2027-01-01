import { tex2typst } from "tex2typst";

/** One block for each row. What has no Typst form stays as LaTeX, in a comment. */
export const typstOf = (rows: string[]): string => rows.map(typstRow).join("\n\n");

function typstRow(tex: string): string {
  try {
    return `$ ${tex2typst(tex)} $`;
  } catch {
    return `// ${tex.replaceAll("\n", " ")}`;
  }
}
