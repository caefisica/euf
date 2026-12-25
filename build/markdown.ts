import { readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { Marked, type TokenizerAndRendererExtension } from "marked";

import { drawingFromFile, figureHtml } from "./figure.ts";
import { toMathML } from "./math.ts";
import { plot } from "./plot.ts";

const displayMath: TokenizerAndRendererExtension = {
  name: "displayMath",
  level: "block",
  start: (source) => source.match(/^\$\$/m)?.index,
  tokenizer(source) {
    const match = /^\$\$([\s\S]+?)\$\$(?:\n|$)/.exec(source);
    return match ? { type: "displayMath", raw: match[0], tex: match[1] } : undefined;
  },
  renderer: (token) => toMathML(token["tex"], true),
};

const inlineMath: TokenizerAndRendererExtension = {
  name: "inlineMath",
  level: "inline",
  start: (source) => source.indexOf("$"),
  tokenizer(source) {
    const match = /^\$([^$]+)\$/.exec(source);
    return match ? { type: "inlineMath", raw: match[0], tex: match[1] } : undefined;
  },
  renderer: (token) => toMathML(token["tex"], false),
};

/** Turns the Markdown of a paper into HTML, with its figures drawn in place. */
export function markdownRenderer(figures: string): (source: string) => string {
  const marked = new Marked({
    extensions: [displayMath, inlineMath],
    renderer: {
      image: ({ href, text }) => figure(join(figures, href), text),
      code: ({ lang, text }) => {
        if (lang !== "plot") throw new Error(`no code blocks in a question, found ${lang}`);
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
