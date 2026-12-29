import { readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { Marked, type Token, type TokenizerAndRendererExtension } from "marked";

import { drawingFromFile, figureHtml } from "./figure.ts";
import { displayFormula, toMathML } from "./math.ts";
import { plot } from "./plot.ts";

const displayMath: TokenizerAndRendererExtension = {
  name: "displayMath",
  level: "block",
  start: (source) => source.match(/^\$\$/m)?.index,
  tokenizer(source) {
    const match = /^\$\$([\s\S]+?)\$\$(?:\n|$)/.exec(source);
    return match ? { type: "displayMath", raw: match[0], tex: match[1] } : undefined;
  },
  renderer: (token) => displayFormula(token["tex"]),
};

/**
 * A formula in a sentence, with the bracket, comma, period or suffix
 * ("$i$-ésimo") that touches it. A browser may break the line between the two,
 * so they are tied. Two formulas in a row ("$L=1$; $K=2$") get a wider space
 * between them.
 */
const inlineMath: TokenizerAndRendererExtension = {
  name: "inlineMath",
  level: "inline",
  start: (source) => source.match(/\(?\$/)?.index,
  tokenizer(source) {
    const match = /^(\()?\$([^$]+)\$([,.;:?!)]+|-\p{L}+)?((?<=;) (?=\$))?/u.exec(source);
    if (!match) return undefined;
    const [raw, head = "", tex, tail = "", gap] = match;
    return { type: "inlineMath", raw, head, tex, tail, gap };
  },
  renderer(token) {
    const math = toMathML(token["tex"]);
    const { head, tail, gap } = token;
    const tied = head || tail ? `<span class="tied">${head}${math}${tail}</span>` : math;
    return gap ? `${tied}&emsp;` : tied;
  },
};

/** Lines that start with I., II., III.: the statements a question asks about. */
const statements: TokenizerAndRendererExtension = {
  name: "statements",
  level: "block",
  start: (source) => source.match(/^I\. /m)?.index,
  tokenizer(source) {
    const match = /^I\. .+(?:\n+[IV]+\. .+)*(?:\n|$)/.exec(source);
    if (!match) return undefined;
    const lines = match[0].trim().split(/\n+/);
    const items = lines.map((line) => this.lexer.inlineTokens(line.replace(/^[IV]+\. /, "")));
    return { type: "statements", raw: match[0], items };
  },
  renderer(token) {
    const items: Token[][] = token["items"];
    const list = items.map((item) => `<li>${this.parser.parseInline(item)}</li>`).join("");
    return `<ol type="I">${list}</ol>`;
  },
};

/** Turns the Markdown of content/ into HTML, with its figures drawn in place. */
export function markdownRenderer(figures: string): (source: string) => string {
  const marked = new Marked({
    extensions: [displayMath, inlineMath, statements],
    renderer: {
      image: ({ href, text }) => figure(join(figures, href), text),
      code: ({ lang, text }) => {
        if (lang !== "plot") throw new Error(`the only code block is a plot, found ${lang}`);
        return plot(text);
      },
    },
  });
  return (source) => (marked.parse(source, { async: false }) as string).trim();
}

/** Inlined, so that a figure takes the colour of the text around it. */
function figure(path: string, alt: string): string {
  if (!alt) throw new Error(`${path} needs an alt text`);
  const svg = readFileSync(path, "utf8").trim();
  return figureHtml(drawingFromFile(svg, basename(path, ".svg")), alt);
}
