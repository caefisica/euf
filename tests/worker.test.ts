// Runs the Worker of wrangler.toml in Cloudflare's runtime: `bun run build`
// comes first, because it also serves the site.
import { afterAll, beforeAll, expect, test } from "vitest";

import type { AnswerRecord, MockRecord } from "../src/practice/records.ts";
import {
  MAX_BATCH,
  MAX_BYTES,
  MAX_PAGE,
  MAX_RECORDS,
  SYNC_PATH,
  type SyncAnswer,
  type SyncRequest,
} from "../src/sync/protocol.ts";
import {
  DAILY_PICTURES,
  MAX_SIDE,
  NEW_ACCOUNT_PICTURES,
  READ_PATH,
  SEASONED_ANSWERS,
} from "../src/sync/reading.ts";
import { DELETE_PATH, type Provider, type SignInAnswer } from "../src/sync/sign-in.ts";
import { NEURONS, REFUSED_WIDTH } from "./fake-ai/answers.ts";
import { accountOf, BLOCKED_PERSON, startProviders, startWorker } from "./providers.ts";

type Harness = ReturnType<typeof startWorker>;

const NOW = Date.UTC(2027, 0, 10, 12);

const providers = await startProviders();
const { vars, secrets } = providers;
const server = startWorker({ vars, secrets });

beforeAll(async () => {
  await server.listen();
});

afterAll(async () => {
  await server.close();
  providers.close();
});

type PostOptions = { cookie?: string; headers?: Record<string, string>; to?: Harness };

async function post(
  path: string,
  body: unknown,
  { cookie = "", headers, to = server }: PostOptions = {},
) {
  const { url } = await to.listen();
  return to.fetch(path, {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: {
      Origin: url.origin,
      "CF-Connecting-IP": "203.0.113.1",
      Cookie: cookie,
      ...headers,
    },
  });
}

type Cookies = { headers: { getSetCookie(): string[] } };

/** What a browser would send back of the cookies in an answer. */
const cookiesOf = (response: Cookies) =>
  response.headers
    .getSetCookie()
    .map((cookie) => cookie.split(";")[0]!)
    .filter((cookie) => !cookie.endsWith("="))
    .join("; ");

async function startSignIn(provider: Provider, to?: Harness) {
  const response = await post("/api/sign-in", { provider }, { to });
  expect(response.status).toBe(200);
  const { url } = (await response.json()) as SignInAnswer;
  return { cookie: cookiesOf(response), page: new URL(url).searchParams };
}

/** Signs someone in. Returns the cookie of the session. */
async function signIn(email: string, provider: Provider = "google", to?: Harness) {
  const { cookie, page } = await startSignIn(provider, to);
  const wanted = { code: email, state: page.get("state") };
  const response = await post("/api/sign-in/finish", wanted, { cookie, to });
  expect(response.status).toBe(200);
  return cookiesOf(response);
}

let people = 0;
const newPerson = () => `person${++people}@example.com`;

const send = (cookie: string, request: Partial<SyncRequest> = {}, to?: Harness) =>
  post(SYNC_PATH, { after: 0, records: [], ...request }, { cookie, to });

const sync = async (cookie: string, request?: Partial<SyncRequest>) => {
  const response = await send(cookie, request);
  expect(response.status).toBe(200);
  return (await response.json()) as SyncAnswer;
};

const answer = (code: string, minute: number, right = true): AnswerRecord => ({
  kind: "answer",
  question: `2025-1/${code}`,
  right,
  at: NOW + minute * 60_000,
});

const mock: MockRecord = {
  kind: "mock",
  at: NOW,
  startedAt: NOW - 60_000,
  paper: "2025-1",
  answers: { "2025-1/mc1a": 4 },
  seconds: { "2025-1/mc1a": 60 },
  marked: ["2025-1/mc1a"],
};

const batch = (size: number) => Array.from({ length: size }, (_, i) => answer("mc1a", i));

test("two devices end with the records of both, and a repeat changes nothing", async () => {
  const email = newPerson();
  const mine = answer("mc1a", 1);
  const other = { ...answer("em2", 0, false), parts: [true, false] };

  const phone = await signIn(email, "google");
  const first = await sync(phone, { records: [mine, mock] });
  expect(first.records).toEqual([]);

  const laptop = await signIn(email.toUpperCase(), "github");
  const second = await sync(laptop, { records: [other] });
  expect(second.records).toEqual([mine, mock]);

  const { epoch, after } = first;
  const caughtUp = await sync(phone, { epoch, after, records: [mine, mock] });
  expect(caughtUp).toEqual({ epoch, after: second.after, more: false, records: [other] });

  expect((await sync(laptop)).records).toEqual([mine, mock, other]);
  expect((await sync(await signIn(newPerson()))).records).toEqual([]);
});

test.each(["google", "github"] as const)(
  "%s gets the page to return to, and only vouches for an address it verified",
  async (provider) => {
    const { cookie, page } = await startSignIn(provider);
    const { url } = await server.listen();
    expect(page.get("redirect_uri")).toBe(`${url.origin}/cuenta`);
    expect(page.get("client_id")).toBe(`${provider}-client`);

    const wanted = { code: "unverified@example.com", state: page.get("state") };
    const refused = await post("/api/sign-in/finish", wanted, { cookie });
    expect(refused.status).toBe(401);
    expect(refused.headers.getSetCookie()).toEqual([]);
  },
);

const finish = (wanted: object, cookie: string) =>
  post("/api/sign-in/finish", { code: newPerson(), ...wanted }, { cookie });

test("a sign-in only ends in the browser that started it", async () => {
  const { cookie, page } = await startSignIn("google");
  const state = page.get("state");

  expect((await finish({ state }, "")).status).toBe(401);
  expect((await finish({ state: "another" }, cookie)).status).toBe(401);
  expect((await finish({ state }, cookie)).status).toBe(200);
});

test("scripts cannot read the session, and nobody can write one", async () => {
  const { cookie, page } = await startSignIn("google");
  const wanted = { code: newPerson(), state: page.get("state") };
  const response = await post("/api/sign-in/finish", wanted, { cookie });
  expect(response.headers.getSetCookie()[0]).toMatch(/HttpOnly; Secure; SameSite=Strict/);

  const session = cookiesOf(response);
  const [name, value] = session.split("=") as [string, string];
  const [payload, signature] = value.split(".") as [string, string];
  const content = JSON.parse(Buffer.from(payload, "base64url").toString());
  content.value.email = newPerson();
  const forged = Buffer.from(JSON.stringify(content)).toString("base64url");

  expect((await send(session)).status).toBe(200);
  expect((await send(`${name}=${forged}.${signature}`)).status).toBe(401);
  expect((await send(cookie.replace("handshake", "session"))).status).toBe(401);
  expect((await send("")).status).toBe(401);
});

test("deleting the account deletes its records and ends its other sessions", async () => {
  const email = newPerson();
  const phone = await signIn(email);
  const laptop = await signIn(email);
  await sync(phone, { records: batch(1) });

  const deleted = await post(DELETE_PATH, {}, { cookie: laptop });
  expect(deleted.status).toBe(200);
  expect(deleted.headers.getSetCookie()[0]).toContain("Max-Age=0");
  expect((await send(phone, { records: batch(1) })).status).toBe(401);

  expect((await sync(await signIn(email))).records).toEqual([]);
  expect((await send(phone)).status).toBe(401);
});

test("signing out removes the session from the browser", async () => {
  const response = await post("/api/sign-out", {}, { cookie: await signIn(newPerson()) });
  expect(response.status).toBe(200);
  expect(response.headers.getSetCookie()[0]).toMatch(/session=;.*Max-Age=0/);
});

test("a long practice comes in pages, and what is sent meanwhile is not skipped", async () => {
  const session = await signIn(newPerson());
  const records = batch(MAX_PAGE + 1);
  await sync(session, { records: records.slice(0, MAX_BATCH) });
  await sync(session, { records: records.slice(MAX_BATCH, 2 * MAX_BATCH) });

  const first = await sync(session, { records: records.slice(2 * MAX_BATCH) });
  expect(first).toMatchObject({ more: true, records: records.slice(0, MAX_PAGE) });

  const { epoch, after } = first;
  const second = await sync(session, { epoch, after });
  expect(second).toMatchObject({ more: false, records: records.slice(MAX_PAGE) });
});

test("a full practice refuses new records and still answers with its own", async () => {
  const email = newPerson();
  const session = await signIn(email);
  const { epoch } = await sync(session, { records: batch(1) });
  const storage = await practiceStorage(email);
  await storage.exec("UPDATE records SET seq = ?", MAX_RECORDS);

  expect((await send(session, { records: [answer("em1a", 1)] })).status).toBe(409);
  expect((await sync(session, { epoch, records: batch(1) })).records).toEqual(batch(1));
});

test("a practice saved before the records keeps its answers, each in its place", async () => {
  const email = newPerson();
  const session = await signIn(email);
  const storage = await practiceStorage(email);
  await storage.exec("DROP TABLE records");
  await storage.exec(`
    CREATE TABLE attempts (
      seq INTEGER PRIMARY KEY,
      question TEXT NOT NULL,
      right INTEGER NOT NULL,
      at INTEGER NOT NULL,
      hints INTEGER,
      seconds INTEGER,
      UNIQUE (at, question, right)
    )
  `);
  const [read, unread] = [
    answer("mc1a", 0),
    { ...answer("em1a", 1, false), hints: 2, seconds: 90 },
  ];
  const insert = "INSERT INTO attempts VALUES (?, ?, ?, ?, ?, ?)";
  await storage.exec(insert, 4, read.question, 1, read.at, null, null);
  await storage.exec(insert, 7, unread.question, 0, unread.at, unread.hints, unread.seconds);

  const { epoch } = await sync(session, { after: 7 });
  const caughtUp = await sync(session, { epoch, after: 4, records: [read] });
  expect(caughtUp).toEqual({ epoch, after: 7, more: false, records: [unread] });
  expect((await sync(session)).records).toEqual([read, unread]);
});

test("a practice that nobody uses expires, and with it the session", async () => {
  // Four seconds instead of a year: longer than a sign-in takes on a busy machine.
  // Each request may renew the life, so the poll waits longer than that.
  const brief = startWorker({ vars: { ...vars, KEEP_DAYS: 4 / 86_400 }, secrets });
  try {
    const session = await signIn(newPerson(), "google", brief);
    const status = async () => (await send(session, {}, brief)).status;
    await expect.poll(status, { interval: 5000, timeout: 20_000 }).toBe(401);
  } finally {
    await brief.close();
  }
}, 30_000);

const valid = { after: 0, records: batch(1) };

test.each([
  ["no JSON", "{"],
  ["a place that is not a count", { ...valid, after: -1 }],
  ["an epoch that is not one", { ...valid, epoch: "mine" }],
  ["a record of no known kind", { ...valid, records: [{ ...batch(1)[0], kind: "other" }] }],
  ["a question that is not an id", { ...valid, records: [{ ...batch(1)[0], question: "Ana" }] }],
  ["an outcome that is not one", { ...valid, records: [{ ...batch(1)[0], right: "yes" }] }],
  ["a time that is not one", { ...valid, records: [{ ...batch(1)[0], at: 1.5 }] }],
  ["hints that are not a count", { ...valid, records: [{ ...batch(1)[0], hints: -1 }] }],
  ["an answer of a sixth option", { ...valid, records: [{ ...batch(1)[0], option: 5 }] }],
  ["a mock that ends before it starts", { ...valid, records: [{ ...mock, at: 0 }] }],
  ["a mock of a sixth option", { ...valid, records: [{ ...mock, answers: { "p/mc1a": 5 } }] }],
  ["a batch that is too long", { ...valid, records: batch(MAX_BATCH + 1) }],
  ["a body that is too long", { ...valid, padding: " ".repeat(MAX_BYTES) }],
])("refuses %s", async (_, body) => {
  expect((await post(SYNC_PATH, body)).status).toBe(400);
});

test.each([
  ["a provider that we do not have", "/api/sign-in", { provider: "other" }],
  ["a return without a code", "/api/sign-in/finish", { state: "some" }],
])("refuses %s", async (_, path, body) => {
  expect((await post(path, body)).status).toBe(400);
});

test("a full batch of the longest records fits in a body", async () => {
  const question = `${"a".repeat(16)}/${"b".repeat(8)}`;
  const records = batch(MAX_BATCH).map(({ at }) => ({
    kind: "answer" as const,
    question,
    right: false,
    at,
    hints: 9,
    seconds: 24 * 60 * 60,
    option: null,
    values: 99,
  }));
  await sync(await signIn(newPerson()), { records });
});

/** The start of a PNG, which says its size. */
function pictureOf(width: number): string {
  const start = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAAAAABk", "base64");
  start.writeUInt32BE(width, 16);
  return start.toString("base64");
}

type ReadOptions = { width?: number; network?: string };

const read = (cookie: string, { width = 800, network = "203.0.113.2" }: ReadOptions = {}) =>
  post(
    READ_PATH,
    { picture: pictureOf(width), rows: 3 },
    { cookie, headers: { "CF-Connecting-IP": network } },
  );

const refusalOf = async (response: Awaited<ReturnType<typeof read>>) =>
  ((await response.json()) as { error?: string }).error;

/** Someone who has answered enough to have every picture of a day. */
async function signInSeasoned(email = newPerson()) {
  const session = await signIn(email);
  await sync(session, { records: batch(SEASONED_ANSWERS) });
  return session;
}

/** Reads so many pictures at once. Returns how many were read. */
async function readMany(count: number, session: string, options?: ReadOptions) {
  const answers = await Promise.all(Array.from({ length: count }, () => read(session, options)));
  return answers.filter(({ status }) => status === 200).length;
}

test("a row is sure only when both readers see the same formula", async () => {
  const response = await read(await signIn(newPerson()));
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    rows: [
      { tex: "x^2 = 4", isSure: true },
      { tex: "", isSure: true },
      { tex: "x = 2", isSure: false, other: "x = 7" },
    ],
  });
});

test("only someone with an account can have a picture read, and only a small one", async () => {
  expect((await read("")).status).toBe(401);

  const session = await signIn(newPerson());
  expect((await read(session, { width: MAX_SIDE + 1 })).status).toBe(400);
  const text = { picture: "AAAA", rows: 3 };
  expect((await post(READ_PATH, text, { cookie: session })).status).toBe(400);
});

test("a new account has few pictures a day until it answers questions", async () => {
  const email = newPerson();
  const session = await signIn(email);
  expect((await read(session, { width: REFUSED_WIDTH })).status).toBe(503);

  expect(await readMany(DAILY_PICTURES, session)).toBe(NEW_ACCOUNT_PICTURES);
  expect(await refusalOf(await read(session))).toBe("new-account");

  await sync(session, { records: batch(SEASONED_ANSWERS) });
  expect(await readMany(DAILY_PICTURES, session)).toBe(DAILY_PICTURES - NEW_ACCOUNT_PICTURES);
  expect(await refusalOf(await read(session))).toBe("spent");

  await post(DELETE_PATH, {}, { cookie: session });
  expect(await refusalOf(await read(await signInSeasoned(email)))).toBe("spent");
});

test("many accounts on one network share its pictures", async () => {
  const network = "198.51.100.7";
  for (let account = 0; account < 4; account++) {
    // One after another, because pictures under way count as the dearest ones.
    // oxlint-disable-next-line no-await-in-loop
    expect(await readMany(DAILY_PICTURES, await signInSeasoned(), { network })).toBe(
      DAILY_PICTURES,
    );
  }
  const session = await signInSeasoned();
  expect(await refusalOf(await read(session, { network }))).toBe("network-spent");
  expect((await read(session)).status).toBe(200);
});

test("a blocked account has nothing read", async () => {
  expect(await refusalOf(await read(await signIn(BLOCKED_PERSON)))).toBe("blocked");
});

test("nobody has anything read once the site has spent the day", async () => {
  const ledger = await server
    .getWorker("euf")
    .getDurableObjectStorage("ReadingLedger", { name: "site" });
  const session = await signInSeasoned();
  const spent = async () => {
    const [row] = await ledger.exec("SELECT sum(neurons) AS neurons FROM use WHERE payer = 'site'");
    return Number(row!["neurons"]);
  };

  const before = await spent();
  await read(session);
  expect((await spent()) - before).toBe(NEURONS);

  await ledger.exec("UPDATE use SET neurons = neurons + 9500 WHERE payer = 'site'");
  expect(await refusalOf(await read(session))).toBe("site-spent");
  await ledger.exec("UPDATE use SET neurons = neurons - 9500 WHERE payer = 'site'");
});

test("another site cannot use the API", async () => {
  const headers = { Origin: "https://example.com" };
  expect((await post(SYNC_PATH, valid, { headers })).status).toBe(403);
});

const askFrom = async (network: string) => {
  const headers = { "CF-Connecting-IP": network };
  return (await post("/api/sign-out", {}, { headers })).status;
};

test("one network can only ask so many times a minute", async () => {
  const allowance = 300;
  // The count restarts with each clock minute, so a run can meet two allowances.
  const requests = Array.from({ length: 2 * allowance + 1 }, () => askFrom("198.51.100.1"));
  expect(await Promise.all(requests)).toContain(429);
  expect(await askFrom("198.51.100.2")).toBe(200);
}, 60_000);

test.each([
  ["a browser that says so", { "Sec-Fetch-Mode": "navigate" }],
  ["an old browser", {}],
])("the site opens at the address of a question in %s", async (_, headers) => {
  const page = await server.fetch("/pruebas/2025-1/mc1a", { headers });
  expect(page.status).toBe(200);
  expect(await page.text()).toContain("pregunta 1 del EUF 2025-1</title>");
});

test.each([
  ["a browser that says so", { "Sec-Fetch-Mode": "navigate" }],
  ["an old browser", {}],
])("an address without a page gets the app, and is reported missing to %s", async (_, headers) => {
  const page = await server.fetch("/pruebas/2025-1/zz9", { headers });
  expect(page.status).toBe(404);
  expect(await page.text()).toContain('<script type="module"');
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

async function practiceStorage(email: string) {
  return server.getWorker("euf").getDurableObjectStorage("Practice", { name: accountOf(email) });
}
