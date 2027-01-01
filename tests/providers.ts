// Stands in for Google, GitHub and Claude. The code that signs someone in is their
// address, and one that starts with "unverified" is an address nobody checked.
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";

const GOOGLE_CLIENT_ID = "google-client";
const CLAUDE_API_KEY = "claude-key";
/** Claude does not answer for a picture of this width. */
export const REFUSED_WIDTH = 13;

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
      CLAUDE_URL: `${origin}/claude`,
    },
    secrets: {
      GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET: "google-secret",
      GITHUB_CLIENT_ID: "github-client",
      GITHUB_CLIENT_SECRET: "github-secret",
      SESSION_SECRET: "session-secret",
      CLAUDE_API_KEY,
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
    "/claude": () => {
      const isRead = request.headers["x-api-key"] === CLAUDE_API_KEY && canRead(body);
      response.statusCode = isRead ? 200 : 400;
      return isRead ? { content: [{ type: "text", text: TRANSCRIPTION }] } : {};
    },
  };
  const found = answers[request.url!]!();
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(found));
}

/** It leaves out the second row, which is a drawing, and adds one that is not there. */
const TRANSCRIPTION = "Here it is:\n1: x^2 = 4\n3: x = 2\n9: y";

function canRead(body: string): boolean {
  const [image] = JSON.parse(body).messages[0].content;
  return Buffer.from(image.source.data, "base64").readUInt32BE(16) !== REFUSED_WIDTH;
}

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
