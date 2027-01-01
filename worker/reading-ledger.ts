import { DurableObject } from "cloudflare:workers";

import {
  DAILY_PICTURES,
  NEW_ACCOUNT_PICTURES,
  SEASONED_ANSWERS,
  type ReadingLimit,
} from "../src/sync/reading.ts";
import type { Env } from "./env.ts";
import { MAX_NEURONS } from "./reader.ts";

/** A classroom may share one network, and a person with many accounts has one too. */
const NETWORK_PICTURES = 80;
/** How long the use of each account stays, to recognise one that abuses. */
const KEPT_DAYS = 30;

const DAY = 24 * 60 * 60 * 1000;

/** Everyone together. */
const SITE = "site";

/** Who asks for a picture, each as a digest, and how many records the account has. */
export type Reader = { account: string; network: string; records: number };

/** A reading under way: who pays for it, and on which day. */
export type Receipt = { day: string; payers: string[] };

type Use = { pictures: number; neurons: number };

/**
 * What the whole site has had read each day. There is only one, so nobody gets
 * past a limit by asking in many places at once, or by deleting their account.
 */
export class ReadingLedger extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS use (
        day TEXT NOT NULL,
        payer TEXT NOT NULL,
        pictures INTEGER NOT NULL,
        neurons REAL NOT NULL,
        PRIMARY KEY (day, payer)
      ) WITHOUT ROWID
    `);
  }

  /** Charges the most that a picture can cost, until `settle` knows what it did. */
  take({ account, network, records }: Reader): Receipt | ReadingLimit {
    const day = dayOf(Date.now());
    const [accountPayer, networkPayer] = [`account:${account}`, `network:${network}`];

    const pictures = this.useOf(day, accountPayer).pictures;
    if (pictures >= DAILY_PICTURES) return "spent";
    if (records < SEASONED_ANSWERS && pictures >= NEW_ACCOUNT_PICTURES) return "new-account";
    if (this.useOf(day, networkPayer).pictures >= NETWORK_PICTURES) return "network-spent";
    if (this.useOf(day, SITE).neurons + MAX_NEURONS > this.env.DAILY_NEURONS) return "site-spent";

    this.forgetBefore(dayOf(Date.now() - KEPT_DAYS * DAY));
    const payers = [SITE, accountPayer, networkPayer];
    this.charge({ day, payers }, { pictures: 1, neurons: MAX_NEURONS });
    return { day, payers };
  }

  /** A picture that nobody could read does not count, but what it cost does. */
  settle(receipt: Receipt, { wasRead, neurons }: { wasRead: boolean; neurons: number }): void {
    this.charge(receipt, { pictures: wasRead ? 0 : -1, neurons: neurons - MAX_NEURONS });
  }

  private useOf(day: string, payer: string): Use {
    const query = "SELECT pictures, neurons FROM use WHERE day = ? AND payer = ?";
    const [use] = this.ctx.storage.sql.exec<Use>(query, day, payer).toArray();
    return use ?? { pictures: 0, neurons: 0 };
  }

  private charge({ day, payers }: Receipt, { pictures, neurons }: Use): void {
    const change = `
      INSERT INTO use (day, payer, pictures, neurons) VALUES (?, ?, ?, ?)
      ON CONFLICT DO UPDATE SET
        pictures = pictures + excluded.pictures,
        neurons = neurons + excluded.neurons
    `;
    for (const payer of payers) this.ctx.storage.sql.exec(change, day, payer, pictures, neurons);
  }

  private forgetBefore(day: string): void {
    this.ctx.storage.sql.exec("DELETE FROM use WHERE day < ?", day);
  }
}

/** In UTC, when Cloudflare starts to count again. */
const dayOf = (time: number) => new Date(time).toISOString().slice(0, 10);
