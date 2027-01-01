import type { Practice } from "./practice.ts";

/** The bindings of wrangler.toml, and the secrets that docs/development.md lists. */
export type Env = {
  ASSETS: Fetcher;
  PRACTICES: DurableObjectNamespace<Practice>;
  REQUESTS: RateLimit;
  KEEP_DAYS: number;

  GOOGLE_TOKEN_URL: string;
  GITHUB_TOKEN_URL: string;
  GITHUB_EMAILS_URL: string;
  CLAUDE_URL: string;

  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GITHUB_CLIENT_ID: string;
  GITHUB_CLIENT_SECRET: string;
  /** Reads handwriting. Its workspace has the month's spending limit. */
  CLAUDE_API_KEY: string;
  /** Signs the cookies. A new one signs everybody out and loses nothing. */
  SESSION_SECRET: string;
};
