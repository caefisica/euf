// Signing in with Google or GitHub, by OAuth's authorization code with PKCE. All
// that we ask of either is an email address that it has verified.

import { RETURN_PATH, textField, type Provider } from "../src/sync/sign-in.ts";
import { fromBase64Url, sha256 } from "./encoding.ts";
import type { Env } from "./env.ts";

const GOOGLE_ISSUERS = new Set<unknown>(["https://accounts.google.com", "accounts.google.com"]);

/** What the server has to remember while the person is at the provider's page. */
export type Handshake = { provider: Provider; state: string; verifier: string };

type Settings = {
  authorizeUrl: string;
  scope: string;
  client: (env: Env) => { id: string; secret: string; tokenUrl: string };
  /** The verified address behind the answer to the code, or undefined. */
  email: (answer: unknown, env: Env) => Promise<string | undefined> | string | undefined;
};

const PROVIDERS: Record<Provider, Settings> = {
  google: {
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    scope: "openid email",
    client: (env) => ({
      id: env.GOOGLE_CLIENT_ID,
      secret: env.GOOGLE_CLIENT_SECRET,
      tokenUrl: env.GOOGLE_TOKEN_URL,
    }),
    email: googleEmail,
  },
  github: {
    authorizeUrl: "https://github.com/login/oauth/authorize",
    scope: "user:email",
    client: (env) => ({
      id: env.GITHUB_CLIENT_ID,
      secret: env.GITHUB_CLIENT_SECRET,
      tokenUrl: env.GITHUB_TOKEN_URL,
    }),
    email: githubEmail,
  },
};

/** The provider's page where the person agrees. */
export async function authorizeUrl(
  env: Env,
  origin: string,
  { provider, state, verifier }: Handshake,
): Promise<string> {
  const settings = PROVIDERS[provider];
  const url = new URL(settings.authorizeUrl);
  url.search = new URLSearchParams({
    client_id: settings.client(env).id,
    redirect_uri: origin + RETURN_PATH,
    response_type: "code",
    scope: settings.scope,
    state,
    code_challenge: await sha256(verifier),
    code_challenge_method: "S256",
    prompt: "select_account",
  }).toString();
  return url.href;
}

/** Trades the code for the person's address, in lower case, or undefined when the provider refuses. */
export async function identify(
  env: Env,
  origin: string,
  { provider, verifier }: Handshake,
  code: string,
): Promise<string | undefined> {
  const settings = PROVIDERS[provider];
  const { id, secret, tokenUrl } = settings.client(env);
  const response = await fetch(tokenUrl, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new URLSearchParams({
      client_id: id,
      client_secret: secret,
      redirect_uri: origin + RETURN_PATH,
      grant_type: "authorization_code",
      code,
      code_verifier: verifier,
    }),
  });
  if (!response.ok) {
    console.warn(`${provider} refused a code with status ${response.status}`);
    return undefined;
  }

  const email = await settings.email(await response.json(), env);
  return email?.trim().toLowerCase();
}

/** The token comes from Google itself over TLS, so its signature adds nothing. */
function googleEmail(answer: unknown, env: Env): string | undefined {
  const payload = textField(answer, "id_token")?.split(".")[1];
  if (!payload) return undefined;

  const claims = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
  const isValid =
    claims.aud === env.GOOGLE_CLIENT_ID &&
    GOOGLE_ISSUERS.has(claims.iss) &&
    claims.exp > Date.now() / 1000 &&
    claims.email_verified === true;
  return isValid ? textField(claims, "email") : undefined;
}

async function githubEmail(answer: unknown, env: Env): Promise<string | undefined> {
  // GitHub refuses a code with status 200 and no token.
  const token = textField(answer, "access_token");
  if (!token) return undefined;

  const response = await fetch(env.GITHUB_EMAILS_URL, {
    // GitHub refuses requests that do not name their sender.
    headers: { Authorization: `Bearer ${token}`, "User-Agent": "euf" },
  });
  if (!response.ok) return undefined;

  const emails: { email: string; primary: boolean; verified: boolean }[] = await response.json();
  return emails.find(({ primary, verified }) => primary && verified)?.email;
}
