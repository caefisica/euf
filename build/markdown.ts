import { readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { Marked, type Token, type TokenizerAndRendererExtension } from "marked";

import { drawingFromFile, figureHtml } from "./figure.ts";
import { displayFormula, toMathML } from "../src/math/mathml.ts";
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
 * ("$i$-ésimo") that touches it, or the word whose exponent it is ("Na$^+$"). A
 * browser may break the line between the two, so they are tied. Two formulas in
 * a row ("$L=1$; $K=2$") get a wider space between them. No browser breaks inside
 * a formula, so each "\allowbreak" starts another one.
 */
const inlineMath: TokenizerAndRendererExtension = {
  name: "inlineMath",
  level: "inline",
  start: (source) => source.match(/\(?\$|\p{L}+\$\^/u)?.index,
  tokenizer(source) {
    const match = /^(\(|\p{L}+(?=\$\^))?\$([^$]+)\$([,.;:?!)]+|-\p{L}+)?((?<=;) (?=\$))?/u.exec(
      source,
    );
    if (!match) return undefined;
    const [raw, head = "", tex, tail = "", gap] = match;
    return { type: "inlineMath", raw, head, tex, tail, gap };
  },
  renderer(token) {
    const { head, tex, tail, gap } = token;
    const [first, ...rest]: string[] = tex.split("\\allowbreak");
    // The empty group keeps the space around a sign that starts a part.
    const parts = [first!, ...rest.map((part) => `{}${part}`)].map(toMathML);

    parts[0] = head + parts[0];
    parts[parts.length - 1] += tail;
    const formula = parts.map((part) => (head || tail ? tied(part) : part)).join("<wbr>");
    return gap ? `${formula}&emsp;` : formula;
  },
};

const tied = (html: string) => `<span class="tied">${html}</span>`;

/** Lines that start with I., II., III.: the statements a question asks about. */
const statements: TokenizerAndRendererExtension = {
  name: "statements",
  level: "block",
  // Marked cuts the first character before it asks, so "II. " arrives as "I. ".
  start: (source) => source.match(/(?<=\n)I\. /)?.index,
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
  return (source) => {
    const html = (marked.parse(source, { async: false }) as string).trim();
    rejectStrayDollar(html);
    return tiePercents(wrapTables(html));
  };
}

/** Keeps the sign of "20 %" or "$0{,}1$ %" on the line of its number. */
const tiePercents = (html: string) => html.replace(/(?<=\d|<\/math>|<\/span>) %/g, "\u00A0%");

/** A table wider than its column scrolls inside its wrapper. */
function wrapTables(html: string): string {
  return html
    .replaceAll("<table>", '<div class="table"><table>')
    .replaceAll("</table>", "</table></div>");
}

/** A dollar sign left in the text is a formula that was not read whole. */
function rejectStrayDollar(html: string): void {
  const stray = html.replace(/<[^>]+>/g, "").match(/.{0,40}\$.{0,40}/);
  if (stray) throw new Error(`a formula is not closed or not on its own line: ${stray[0]}`);
}

/** Inlined, so that a figure takes the colour of the text around it. */
function figure(path: string, alt: string): string {
  if (!alt) throw new Error(`${path} needs an alt text`);
  const svg = readFileSync(path, "utf8").trim();
  return figureHtml(drawingFromFile(svg, basename(path, ".svg")), alt);
}
