import { parseRequest, SYNC_PATH, type SyncAnswer, type SyncError } from "../src/sync/protocol.ts";
import { readJson } from "./body.ts";
import type { Env } from "./env.ts";
import { networkOf } from "./network.ts";

export { Practice } from "./practice.ts";

const STATUS: Record<SyncError, number> = {
  invalid: 400,
  unknown: 404,
  full: 409,
  busy: 429,
  unavailable: 503,
};

export default {
  async fetch(request, env) {
    const { pathname, origin } = new URL(request.url);
    if (isPage(pathname)) return env.ASSETS.fetch(request);
    if (pathname !== SYNC_PATH) return reply({ error: "not found" }, 404);
    if (request.method !== "POST") return reply({ error: "use POST" }, 405, { Allow: "POST" });
    if (request.headers.get("Origin") !== origin) return reply({ error: "other origin" }, 403);

    try {
      const answer = await sync(request, env);
      return typeof answer === "string"
        ? reply({ error: answer }, STATUS[answer])
        : reply(answer, 200);
    } catch (error) {
      console.error("The sync failed", error);
      return reply({ error: "unavailable" }, STATUS.unavailable);
    }
  },
} satisfies ExportedHandler<Env>;

/**
 * Old browsers do not say that they are opening a page, so those requests arrive
 * here. A missing file must not get the app: the browser would keep that HTML as
 * the script it asked for.
 */
const isPage = (pathname: string) => !pathname.startsWith("/api/") && !/\.\w+$/.test(pathname);

async function sync(request: Request, env: Env): Promise<SyncAnswer | SyncError> {
  const network = networkOf(request.headers.get("CF-Connecting-IP") ?? "");
  if (!(await env.REQUESTS.limit({ key: network })).success) return "busy";

  const wanted = parseRequest(await readJson(request));
  if (!wanted) return "invalid";
  if (wanted.create && !(await env.NEW_PRACTICES.limit({ key: network })).success) return "busy";

  const { code, ...rest } = wanted;
  return env.PRACTICES.getByName(await practiceName(code)).sync(rest);
}

/** Cloudflare shows the names of objects, so a name must not give the code away. */
async function practiceName(code: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function reply(body: SyncAnswer | { error: string }, status: number, headers = {}): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}
