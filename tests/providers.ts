// Stands in for Google and GitHub, and puts a fake AI beside the Worker. The code that signs someone in is their
// address, and one that starts with "unverified" is an address nobody checked.
import { createHash } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { createTestHarness } from "wrangler";

const GOOGLE_CLIENT_ID = "google-client";
/** This one may not have handwriting read. */
export const BLOCKED_PERSON = "blocked@example.com";

type Settings = { vars: Record<string, string | number>; secrets: Record<string, string> };

/** The Worker with the fake AI as its own. */
export const startWorker = (settings: Settings) =>
  createTestHarness({
    workers: [
      { configPath: "wrangler.toml", ...settings, bindingOverrides: { AI: "fake-ai" } },
      { configPath: "tests/fake-ai/wrangler.toml" },
    ],
  });

export async function startProviders() {
  const server = createServer((request, response) => void answer(request, response));
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  return {
    vars: {
      GOOGLE_TOKEN_URL: `${origin}/google/token`,
      GITHUB_TOKEN_URL: `${origin}/github/token`,
      GITHUB_EMAILS_URL: `${origin}/github/emails`,
    },
    secrets: {
      GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET: "google-secret",
      GITHUB_CLIENT_ID: "github-client",
      GITHUB_CLIENT_SECRET: "github-secret",
      SESSION_SECRET: "session-secret",
      BLOCKED_READERS: `someone-else ${accountOf(BLOCKED_PERSON)}`,
    },
    close: () => server.close(),
  };
}

async function answer(request: IncomingMessage, response: ServerResponse) {
  const body = await bodyOf(request);
  const code = new URLSearchParams(body).get("code");
  const token = request.headers.authorization?.replace("Bearer ", "");

  const answers: Record<string, () => unknown> = {
    "/google/token": () => ({ id_token: idToken(code!) }),
    "/github/token": () => ({ access_token: code }),
    "/github/emails": () => [
      { email: "other@example.com", primary: false, verified: true },
      { email: token, primary: true, verified: isVerified(token!) },
    ],
  };
  const found = answers[request.url!]!();
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(found));
}

/** How the Worker names the account of an address. */
export const accountOf = (email: string): string =>
  createHash("sha256").update(`email:${email}`).digest("base64url");

function idToken(email: string): string {
  const claims = {
    iss: "https://accounts.google.com",
    aud: GOOGLE_CLIENT_ID,
    exp: Date.now() / 1000 + 3600,
    email,
    email_verified: isVerified(email),
  };
  return `header.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.signature`;
}

const isVerified = (email: string) => !email.startsWith("unverified");

async function bodyOf(request: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString();
}
