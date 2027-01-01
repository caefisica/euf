const STARTS_A_LINK = new Set(["=", "\\approx"]);
const OPENS = new Set(["{", "\\left", "\\begin"]);
const CLOSES = new Set(["}", "\\right", "\\end"]);

/**
 * Cuts a display formula where a book would break the line: before the second
 * and later signs of "a = b = c", before "⇒", and between formulas in a list.
 * A single relation stays whole unless the author marks a place with \allowbreak.
 */
export function chainLinks(tex: string): string[] {
  const links = [""];
  let depth = 0;
  let related = false;

  const cut = () => {
    links.push("");
    related = false;
  };

  for (const token of tex.match(/\\[a-zA-Z]+\s*|\\.|[^\\]/gsu) ?? []) {
    const symbol = token.trim();
    if (OPENS.has(symbol)) depth += 1;
    if (CLOSES.has(symbol)) depth -= 1;

    const outside = depth === 0;
    if (outside && symbol === "\\allowbreak") {
      cut();
      continue;
    }
    const continues = STARTS_A_LINK.has(symbol) && related;
    if (outside && (continues || symbol === "\\Rightarrow")) cut();
    if (outside && STARTS_A_LINK.has(symbol)) related = true;

    links[links.length - 1] += token;
    if (outside && /,\s*\\q?quad$/.test(links.at(-1)!.trimEnd())) cut();
  }
  return links.filter((link) => link.trim());
}
