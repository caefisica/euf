// The styles that a picture of the page needs to look like the page. An SVG
// picture loads nothing, so it has to carry its rules and its fonts.

const ADDRESS = /url\("?([^")]+)"?\)/;
const RANGE = /U\+([0-9A-F]+)(?:-([0-9A-F]+))?/gi;

/** Every rule of the site, and the fonts that the element shows text with. */
export async function stylesFor(element: HTMLElement): Promise<string> {
  const rules = Array.from(document.styleSheets).flatMap(rulesIn);
  const faces = rules.filter((rule) => rule instanceof CSSFontFaceRule);
  const others = rules.filter((rule) => !(rule instanceof CSSFontFaceRule));

  const fonts = await Promise.all(facesFor(element, faces).map(embedded));
  return [...fonts, ...others.map((rule) => rule.cssText)].join("\n");
}

const rulesIn = (sheet: CSSStyleSheet): CSSRule[] =>
  Array.from(sheet.cssRules).flatMap((rule) =>
    rule instanceof CSSImportRule && rule.styleSheet ? rulesIn(rule.styleSheet) : [rule],
  );

function facesFor(element: HTMLElement, faces: CSSFontFaceRule[]): CSSFontFaceRule[] {
  const families = new Set<string>();
  const slants = new Set<string>();
  for (const part of [element, ...element.querySelectorAll("*")]) {
    const { fontFamily, fontStyle } = getComputedStyle(part);
    for (const family of fontFamily.split(",")) families.add(unquoted(family));
    slants.add(fontStyle);
  }
  // A sign that is in no text, such as that of a root, is in the same file as
  // the plain letters.
  const letters = Array.from(new Set(`a${element.textContent}`), (letter) =>
    letter.codePointAt(0)!,
  );

  return faces.filter(
    ({ style }) =>
      families.has(unquoted(style.getPropertyValue("font-family"))) &&
      slants.has(style.getPropertyValue("font-style") || "normal") &&
      letters.some(isIn(style.getPropertyValue("unicode-range"))),
  );
}

const unquoted = (family: string) => family.trim().replaceAll(/["']/g, "");

/** Without a range, a font is for every letter. */
function isIn(range: string): (letter: number) => boolean {
  const spans = Array.from(range.matchAll(RANGE), ([, from, to = from]) => ({
    from: Number.parseInt(from!, 16),
    to: Number.parseInt(to!, 16),
  }));
  return (letter) => !spans.length || spans.some(({ from, to }) => letter >= from && letter <= to);
}

/** The font with its file inside. The browser has the file already. */
async function embedded({ style, parentStyleSheet }: CSSFontFaceRule): Promise<string> {
  const [, address = ""] = ADDRESS.exec(style.getPropertyValue("src")) ?? [];
  const file = await fontFile(new URL(address, parentStyleSheet?.href ?? location.href).href);

  const kept = ["font-family", "font-style", "font-weight", "unicode-range"]
    .map((name) => ({ name, value: style.getPropertyValue(name) }))
    .filter(({ value }) => value)
    .map(({ name, value }) => `${name}:${value};`);
  return `@font-face{${kept.join("")}src:url("${file}")}`;
}

const files = new Map<string, Promise<string>>();

function fontFile(address: string): Promise<string> {
  const known = files.get(address);
  if (known) return known;

  const file = readAsDataUrl(address);
  files.set(address, file);
  file.catch(() => files.delete(address));
  return file;
}

async function readAsDataUrl(address: string): Promise<string> {
  const response = await fetch(address);
  if (!response.ok) throw new Error(`No font at ${address}`);
  const blob = await response.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(String(reader.result)));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(blob);
  });
}
