// A pairing code: 60 random bits in Crockford's base32, as XXXX-XXXX-XXXX.

const LETTERS = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const LENGTH = 12;
const CODE = new RegExp(`^[${LETTERS}]{${LENGTH}}$`);

export function randomCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(LENGTH));
  return Array.from(bytes, (byte) => LETTERS[byte % LETTERS.length]).join("");
}

/** The code that someone typed, or undefined when it cannot be one. */
export function parseCode(typed: string): string | undefined {
  const code = typed
    .toUpperCase()
    .replaceAll(/[\s\p{Dash}]/gu, "")
    .replaceAll("O", "0")
    .replaceAll(/[IL]/g, "1");
  return isCode(code) ? code : undefined;
}

export const isCode = (code: unknown): code is string =>
  typeof code === "string" && CODE.test(code);

export const formatCode = (code: string): string => code.match(/.{4}/g)!.join("-");
