import { parseRequest, SYNC_PATH } from "../src/sync/protocol.ts";
import {
  MAX_READING_BYTES,
  parseReading,
  READ_PATH,
  type ReadingAnswer,
  type ReadingError,
} from "../src/sync/reading.ts";
import {
  DELETE_PATH,
  FINISH_PATH,
  parseFinish,
  parseSignIn,
  SIGN_IN_PATH,
  SIGN_OUT_PATH,
} from "../src/sync/sign-in.ts";
import {
  accountOf,
  endedSession,
  finishSignIn,
  practiceOf,
  sessionOf,
  startSignIn,
} from "./accounts.ts";
import { readJson } from "./body.ts";
import { sha256 } from "./encoding.ts";
import type { Env } from "./env.ts";
import { networkOf } from "./network.ts";
import { readRows } from "./reader.ts";

export { Practice } from "./practice.ts";
export { ReadingLedger } from "./reading-ledger.ts";

const STATUS: Record<ReadingError, number> = {
  invalid: 400,
  "signed-out": 401,
  blocked: 403,
  full: 409,
  busy: 429,
  "network-spent": 429,
  spent: 429,
  "new-account": 429,
  "site-spent": 429,
  unavailable: 503,
};

type Handler = (request: Request, env: Env) => Promise<Response>;

const API: Partial<Record<string, Handler>> = {
  [SIGN_IN_PATH]: async (request, env) => {
    const wanted = parseSignIn(await readJson(request));
    if (!wanted) return refuse("invalid");

    const { url, cookies } = await startSignIn(env, new URL(request.url).origin, wanted.provider);
    return reply({ url }, 200, { cookies });
  },

  [FINISH_PATH]: async (request, env) => {
    const wanted = parseFinish(await readJson(request));
    if (!wanted) return refuse("invalid");

    const entered = await finishSignIn(env, request, wanted);
    if (!entered) return refuse("signed-out");
    return reply({ email: entered.email }, 200, { cookies: entered.cookies });
  },

  [SYNC_PATH]: async (request, env) => {
    const wanted = parseRequest(await readJson(request));
    if (!wanted) return refuse("invalid");
    const session = await sessionOf(env, request);
    if (!session) return refuse("signed-out");

    const practice = await practiceOf(env, session.email);
    const answer = await practice.sync(session.epoch, wanted);
    return typeof answer === "string" ? refuse(answer) : reply(answer, 200);
  },

  [READ_PATH]: async (request, env) => {
    const wanted = parseReading(await readJson(request, MAX_READING_BYTES));
    if (!wanted) return refuse("invalid");
    const session = await sessionOf(env, request);
    if (!session) return refuse("signed-out");

    const practice = await practiceOf(env, session.email);
    const records = await practice.size(session.epoch);
    if (records === undefined) return refuse("signed-out");

    const account = await accountOf(session.email);
    if (env.BLOCKED_READERS?.split(/\s+/).includes(account)) return refuse("blocked");

    const ledger = env.READINGS.getByName("site");
    const network = await sha256(`${env.SESSION_SECRET}:${addressOf(request)}`);
    const receipt = await ledger.take({ account, network, records });
    if (typeof receipt === "string") return refuse(receipt);

    const { rows, neurons } = await readRows(env, wanted);
    await ledger.settle(receipt, { wasRead: rows !== undefined, neurons });
    return rows ? reply({ rows } satisfies ReadingAnswer, 200) : refuse("unavailable");
  },

  [SIGN_OUT_PATH]: async () => reply({}, 200, { cookies: [endedSession()] }),

  [DELETE_PATH]: async (request, env) => {
    const session = await sessionOf(env, request);
    if (!session) return refuse("signed-out");

    const practice = await practiceOf(env, session.email);
    await practice.close(session.epoch);
    return reply({}, 200, { cookies: [endedSession()] });
  },
};

export default {
  async fetch(request, env) {
    const { pathname, origin } = new URL(request.url);
    if (isPage(pathname)) return env.ASSETS.fetch(request);

    const handler = API[pathname];
    if (!handler) return reply({ error: "not found" }, 404);
    if (request.method !== "POST") {
      return reply({ error: "use POST" }, 405, { headers: { Allow: "POST" } });
    }
    if (request.headers.get("Origin") !== origin) return reply({ error: "other origin" }, 403);

    try {
      if (!(await env.REQUESTS.limit({ key: addressOf(request) })).success) return refuse("busy");
      return await handler(request, env);
    } catch (error) {
      console.error(`${pathname} failed`, error);
      return refuse("unavailable");
    }
  },
} satisfies ExportedHandler<Env>;

/**
 * Old browsers do not say that they are opening a page, so those requests arrive
 * here. A missing file must not get the app: the browser would keep that HTML as
 * the script it asked for.
 */
const isPage = (pathname: string) => !pathname.startsWith("/api/") && !/\.\w+$/.test(pathname);

const addressOf = (request: Request) => networkOf(request.headers.get("CF-Connecting-IP") ?? "");

const refuse = (error: ReadingError) => reply({ error }, STATUS[error]);

type ReplyOptions = { cookies?: string[]; headers?: Record<string, string> };

function reply(body: object, status: number, { cookies = [], headers }: ReplyOptions = {}) {
  const all = new Headers({
    "Cache-Control": "no-store",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  for (const cookie of cookies) all.append("Set-Cookie", cookie);
  return Response.json(body, { status, headers: all });
}
