/**
 * How far each italic letter leans past its own box, in thousandths of an em.
 * These are the italic corrections of New Computer Modern Math, 20 and up.
 */
const LEANS: Record<string, number> = {
  B: 25,
  C: 73,
  E: 54,
  F: 134,
  H: 78,
  I: 85,
  J: 106,
  K: 68,
  M: 102,
  N: 106,
  P: 140,
  R: 24,
  S: 60,
  T: 148,
  U: 105,
  V: 214,
  W: 132,
  X: 51,
  Y: 209,
  Z: 68,
  c: 25,
  d: 24,
  f: 90,
  g: 25,
  q: 34,
  y: 28,
  z: 30,
  β: 36,
  γ: 53,
  δ: 36,
  ζ: 64,
  η: 27,
  ν: 58,
  ξ: 36,
  π: 25,
  σ: 24,
  τ: 102,
  "∂": 63,
};

/** A letter in italics, unless a script or an accent hangs from it. */
const ITALIC_LETTER = /(?<!<m(?:sub|sup|subsup|under|over|underover)>)<mi>(.)<\/mi>/gu;

/**
 * Marks each leaning letter with the space TeX leaves after it. MathML leaves
 * none, so the letters of "Mm" touch. The stylesheet of the content adds it.
 */
export const withLeans = (math: string) =>
  math.replaceAll(ITALIC_LETTER, (whole, letter: string) => {
    const lean = LEANS[letter];
    return lean ? `<mi style="--lean:${lean / 1000}em">${letter}</mi>` : whole;
  });
