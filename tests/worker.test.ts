// Runs the Worker of wrangler.toml in Cloudflare's runtime: `bun run build`
// comes first, because it also serves the site.
import { afterAll, beforeAll, expect, test } from "vitest";
import { createTestHarness } from "wrangler";

import type { Attempt } from "../src/practice/progress.ts";
import { randomCode } from "../src/sync/code.ts";
import {
  MAX_ATTEMPTS,
  MAX_BATCH,
  MAX_PAGE,
  type SyncAnswer,
  type SyncRequest,
} from "../src/sync/protocol.ts";

const NOW = Date.UTC(2027, 0, 10, 12);

const server = createTestHarness({ workers: [{ configPath: "wrangler.toml" }] });
let origin: string;

beforeAll(async () => {
  origin = (await server.listen()).url.origin;
});

afterAll(() => server.close());

/** Each test asks from its own network, so that it has its own allowance. */
let network = 0;
const newNetwork = () => `198.51.100.${++network}`;

const post = (body: string, headers: Record<string, string> = {}) =>
  server.fetch("/api/sync", {
    method: "POST",
    body,
    headers: { Origin: origin, "CF-Connecting-IP": "203.0.113.1", ...headers },
  });

const send = (request: Partial<SyncRequest>, from?: string) =>
  post(
    JSON.stringify({ create: false, after: 0, attempts: [], ...request }),
    from ? { "CF-Connecting-IP": from } : {},
  );

const sync = async (request: Partial<SyncRequest>) => {
  const response = await send(request);
  expect(response.status).toBe(200);
  return (await response.json()) as SyncAnswer;
};

const attempt = (code: string, minute: number, right = true): Attempt => ({
  question: `2025-1/${code}`,
  right,
  at: NOW + minute * 60_000,
});

const batch = (size: number) => Array.from({ length: size }, (_, i) => attempt("mc1a", i));

test("two devices end with the attempts of both, and a repeat changes nothing", async () => {
  const code = randomCode();
  const [mine, other] = [attempt("mc1a", 1), attempt("em2b", 0, false)];

  const phone = await sync({ code, create: true, attempts: [mine] });
  expect(phone.attempts).toEqual([]);

  const laptop = await sync({ code, attempts: [other] });
  expect(laptop.attempts).toEqual([mine]);

  const { epoch, after } = phone;
  const caughtUp = await sync({ code, epoch, after, attempts: [mine] });
  expect(caughtUp).toEqual({ epoch, after: laptop.after, more: false, attempts: [other] });

  const all = await sync({ code });
  expect(all.attempts).toEqual([mine, other]);
});

test("a practice stored before hints and time were kept takes them from then on", async () => {
  const code = randomCode();
  const old = attempt("mc1a", 0);
  await sync({ code, create: true, attempts: [old] });
  const storage = await practiceStorage(code);
  await storage.exec("ALTER TABLE attempts DROP COLUMN hints");
  await storage.exec("ALTER TABLE attempts DROP COLUMN seconds");

  const timed = { ...attempt("em1a", 1), hints: 0, seconds: 95 };
  await sync({ code, attempts: [timed] });
  expect((await sync({ code })).attempts).toEqual([old, timed]);
});

test("a long practice comes in pages, and what is sent meanwhile is not skipped", async () => {
  const code = randomCode();
  const attempts = batch(MAX_PAGE + 1);
  await sync({ code, create: true, attempts: attempts.slice(0, MAX_BATCH) });
  await sync({ code, attempts: attempts.slice(MAX_BATCH, 2 * MAX_BATCH) });

  const first = await sync({ code, attempts: attempts.slice(2 * MAX_BATCH) });
  expect(first).toMatchObject({ more: true, attempts: attempts.slice(0, MAX_PAGE) });

  const { epoch, after } = first;
  const second = await sync({ code, epoch, after });
  expect(second).toMatchObject({ more: false, attempts: attempts.slice(MAX_PAGE) });
});

test("a code that nobody created is unknown, and asking for it stores nothing", async () => {
  const code = randomCode();
  const response = await send({ code, attempts: batch(1) });
  expect(response.status).toBe(404);
  expect(await response.json()).toEqual({ error: "unknown" });

  const storage = await practiceStorage(code);
  // The local runtime keeps the object's name in a table of its own.
  expect(await storage.exec("SELECT name FROM sqlite_master")).toEqual([
    { name: "__miniflare_do_name" },
  ]);
});

test("a full practice refuses new attempts and still answers with its own", async () => {
  const code = randomCode();
  const { epoch } = await sync({ code, create: true, attempts: batch(1) });
  const storage = await practiceStorage(code);
  await storage.exec("UPDATE attempts SET seq = ?", MAX_ATTEMPTS);

  expect((await send({ code, attempts: [attempt("em1a", 1)] })).status).toBe(409);
  expect((await sync({ code, epoch, attempts: batch(1) })).attempts).toEqual(batch(1));
});

test("a practice that expired is unknown until a device starts it again", async () => {
  // About a second, instead of a year.
  const config = { configPath: "wrangler.toml", vars: { KEEP_DAYS: 1 / 86_400 } };
  const brief = createTestHarness({ workers: [config] });
  const { url } = await brief.listen();
  const ask = (request: object) =>
    brief.fetch("/api/sync", {
      method: "POST",
      body: JSON.stringify({ after: 0, attempts: [], ...request }),
      headers: { Origin: url.origin },
    });

  try {
    const code = randomCode();
    const first = (await (await ask({ code, create: true })).json()) as SyncAnswer;
    await expect
      .poll(async () => (await ask({ code, create: false })).status, { timeout: 15_000 })
      .toBe(404);

    const { epoch, after } = first;
    const again = await ask({ code, create: true, epoch, after, attempts: batch(1) });
    expect(((await again.json()) as SyncAnswer).epoch).not.toBe(epoch);
  } finally {
    await brief.close();
  }
}, 30_000);

const valid = { code: "ABCDEFGHJKMN", create: true, after: 0, attempts: batch(1) };

test.each([
  ["no JSON", "{"],
  ["a code with a letter that no code has", { ...valid, code: "ABCDEFGHJKMU" }],
  ["a place that is not a count", { ...valid, after: -1 }],
  ["an epoch that is not one", { ...valid, epoch: "mine" }],
  ["a question that is not an id", { ...valid, attempts: [{ ...batch(1)[0], question: "Ana" }] }],
  ["an outcome that is not one", { ...valid, attempts: [{ ...batch(1)[0], right: "yes" }] }],
  ["a time that is not one", { ...valid, attempts: [{ ...batch(1)[0], at: 1.5 }] }],
  ["hints that are not a count", { ...valid, attempts: [{ ...batch(1)[0], hints: -1 }] }],
  ["a batch that is too long", { ...valid, attempts: batch(MAX_BATCH + 1) }],
  ["a body that is too long", { ...valid, padding: " ".repeat(80 * 1024) }],
])("refuses %s", async (_, body) => {
  const response = await post(typeof body === "string" ? body : JSON.stringify(body));
  expect(response.status).toBe(400);
});

test("a full batch of the longest attempts fits in a body", async () => {
  const question = `${"a".repeat(16)}/${"b".repeat(8)}`;
  const attempts = batch(MAX_BATCH).map(({ at }) => ({
    question,
    right: false,
    at,
    hints: 9,
    seconds: 24 * 60 * 60,
  }));
  await sync({ code: randomCode(), create: true, attempts });
});

test("another site cannot use the API", async () => {
  const body = JSON.stringify(valid);
  expect((await post(body, { Origin: "https://example.com" })).status).toBe(403);
});

test("one network can only start so many practices a minute", async () => {
  const from = newNetwork();
  const allowance = 30;
  // The count restarts with each clock minute, so a run can meet two allowances.
  const statuses = [];
  for (let i = 0; i <= 2 * allowance; i++) {
    // oxlint-disable-next-line no-await-in-loop -- the order decides which one is refused.
    statuses.push((await send({ code: randomCode(), create: true }, from)).status);
  }
  expect(new Set(statuses.slice(0, allowance))).toEqual(new Set([200]));
  expect(statuses).toContain(429);
  expect((await send({ code: randomCode(), create: true }, newNetwork())).status).toBe(200);
});

test.each([
  ["a browser that says so", { "Sec-Fetch-Mode": "navigate" }],
  ["an old browser", {}],
])("the site opens at the address of a question in %s", async (_, headers) => {
  const page = await server.fetch("/pruebas/2025-1/mc1a", { headers });
  expect(page.status).toBe(200);
  expect(await page.text()).toContain("<title>EUF");
});

test.each(["/api/other", "/files/2025-1-removed.js", "/assets/2025-1-removed.js"])(
  "%s is missing, and no browser keeps that answer",
  async (path) => {
    const missing = await server.fetch(path, { headers: { "Sec-Fetch-Mode": "cors" } });
    expect(missing.status).toBe(404);
    expect(missing.headers.get("Cache-Control")).toBe("no-store");
  },
);

test("a browser keeps the files of the site", async () => {
  const page = await (await server.fetch("/")).text();
  const [script] = page.match(/\/files\/[^"]+\.js/) ?? [];
  const file = await server.fetch(script!);
  expect(file.headers.get("Content-Type")).toContain("javascript");
  expect(file.headers.get("Cache-Control")).toContain("immutable");
});

async function practiceStorage(code: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
  const name = Buffer.from(digest).toString("hex");
  return server.getWorker("euf").getDurableObjectStorage("Practice", { name });
}
