// What every drawing shares: its size, its lettering and its name for readers
// who do not see it.

/** Wraps a drawing. It is shown at its own size, or smaller when space is short. */
export function figureHtml(svg: string, alt: string): string {
  return `<span class="figure" role="img" aria-label="${escapeText(alt)}">${svg}</span>`;
}

/**
 * The figures in a page's HTML, to show a second time on the same page. Their
 * ids change, because a browser does not draw an arrowhead whose first copy is
 * hidden.
 */
export function figureCopies(html: string): string {
  const figures = html.match(/<span class="figure".*?<\/svg><\/span>/gs) ?? [];
  return figures
    .join("")
    .replaceAll(/\bid="/g, 'id="copy-')
    .replaceAll("url(#", "url(#copy-");
}

/** Prepares a drawing made by hand: sets its width and letters its `<text>`. */
export function drawingFromFile(svg: string, scope: string): string {
  const width = /viewBox="0 0 ([\d.]+) /.exec(svg)?.[1];
  if (!width) throw new Error(`${scope}: the viewBox has to start at 0 0`);
  return svg
    .replace("<svg ", `<svg width="${width}" `)
    .replaceAll(/(<text[^>]*>)([^<]*)(?=<\/text>)/g, (_, tag, text) => tag + letter(text))
    .replaceAll(/\bid="(\w+)"/g, `id="${scope}-$1"`)
    .replaceAll(/url\(#(\w+)\)/g, `url(#${scope}-$1)`);
}

/** Text in a drawing: `*x*` is a variable, `_1` a subscript, `^2` a superscript. */
export function letter(text: string): string {
  return text
    .replaceAll(/\*(.+?)\*/g, (_, name: string) => mathItalic(name))
    .replaceAll(/_(\{.+?\}|.)/gu, (_, low: string) => shifted(low, 4))
    .replaceAll(/\^(\{.+?\}|.)/gu, (_, high: string) => shifted(high, -6));
}

const shifted = (text: string, by: number) =>
  `<tspan dy="${by}" font-size="70%">${text.replaceAll(/[{}]/g, "")}</tspan><tspan dy="${-by}">\u200B</tspan>`;

const ITALIC_CAPITALS = 0x1d434;
const ITALIC_SMALL = 0x1d44e;
const ITALIC_GREEK = 0x1d6fc;

/** The same italic letters that formulas use, from the math font. */
function mathItalic(name: string): string {
  return name.replaceAll(/[A-Za-zα-ω]/g, (char) => {
    if (char === "h") return "ℎ";
    if (char >= "α") return shiftedLetter(char, "α", ITALIC_GREEK);
    return char <= "Z"
      ? shiftedLetter(char, "A", ITALIC_CAPITALS)
      : shiftedLetter(char, "a", ITALIC_SMALL);
  });
}

const shiftedLetter = (char: string, first: string, italicFirst: number) =>
  String.fromCodePoint(italicFirst + char.charCodeAt(0) - first.charCodeAt(0));

export const escapeText = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
