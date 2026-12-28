// Cookies that the browser keeps and cannot change: each carries its value, its
// end and a signature of both.

import { fromBase64Url, toBase64Url, toBytes } from "./encoding.ts";

/** A browser takes a `__Host-` cookie only from this host and over HTTPS. */
const PREFIX = "__Host-euf-";
const ATTRIBUTES = "Path=/; HttpOnly; Secure; SameSite=Strict";

/** The `Set-Cookie` value that keeps `value` for some seconds. */
export async function sealedCookie(
  secret: string,
  name: string,
  value: unknown,
  seconds: number,
): Promise<string> {
  const content = JSON.stringify({ value, until: Date.now() + seconds * 1000 });
  const payload = toBase64Url(toBytes(content));
  const signature = await crypto.subtle.sign("HMAC", await key(secret), signed(name, payload));

  const text = `${payload}.${toBase64Url(new Uint8Array(signature))}`;
  return `${PREFIX}${name}=${text}; ${ATTRIBUTES}; Max-Age=${seconds}`;
}

export const removedCookie = (name: string): string =>
  `${PREFIX}${name}=; ${ATTRIBUTES}; Max-Age=0`;

/** The value of a cookie that `sealedCookie` made, or undefined when it is missing, changed or over. */
export async function openCookie<T>(
  secret: string,
  name: string,
  request: Request,
): Promise<T | undefined> {
  const [payload, signature] = readCookie(request, PREFIX + name)?.split(".") ?? [];
  if (!payload || !signature) return undefined;

  try {
    const isOurs = await crypto.subtle.verify(
      "HMAC",
      await key(secret),
      fromBase64Url(signature),
      signed(name, payload),
    );
    if (!isOurs) return undefined;

    const { value, until } = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
    return Date.now() < until ? value : undefined;
  } catch {
    return undefined;
  }
}

/** The name is signed too, so that one cookie cannot pass for the other. */
const signed = (name: string, payload: string) => toBytes(`${name}.${payload}`);

const key = (secret: string) =>
  crypto.subtle.importKey("raw", toBytes(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);

function readCookie(request: Request, name: string): string | undefined {
  const cookies = request.headers.get("Cookie")?.split(/;\s*/) ?? [];
  return cookies.find((cookie) => cookie.startsWith(`${name}=`))?.slice(name.length + 1);
}
