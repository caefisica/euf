import { DurableObject } from "cloudflare:workers";

import type { Attempt } from "../src/practice/progress.ts";
import { MAX_ATTEMPTS, MAX_PAGE, type SyncAnswer, type SyncRequest } from "../src/sync/protocol.ts";
import type { Env } from "./env.ts";

const DAY = 24 * 60 * 60 * 1000;

type Row = {
  seq: number;
  question: string;
  right: number;
  at: number;
  hints: number | null;
  seconds: number | null;
};

/** The attempts of one practice, in the order in which they reached the server. */
export class Practice extends DurableObject<Env> {
  /** Starts the practice if it is not there. Returns the epoch that a session carries. */
  async open(): Promise<string> {
    const epoch = this.epoch() ?? this.start();
    await this.keep();
    return epoch;
  }

  /** Deletes everything, and with it every session that carries this epoch. */
  async close(epoch: string): Promise<void> {
    if (epoch === this.epoch()) await this.ctx.storage.deleteAll();
  }

  async sync(epoch: string, request: SyncRequest): Promise<SyncAnswer | "signed-out" | "full"> {
    if (epoch !== this.epoch()) return "signed-out";

    const after = request.epoch === epoch ? request.after : 0;
    const page = this.read(after);
    if (!this.add(request.attempts)) return "full";
    await this.keep();

    const more = page.length === MAX_PAGE;
    return {
      epoch,
      after: more ? page.at(-1)!.seq : this.last(),
      more,
      attempts: page.map(toAttempt),
    };
  }

  override async alarm(): Promise<void> {
    await this.ctx.storage.deleteAll();
  }

  private epoch(): string | undefined {
    return this.ctx.storage.kv.get<string>("epoch");
  }

  private start(): string {
    const epoch = crypto.randomUUID();
    this.ctx.storage.sql.exec(`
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
    this.ctx.storage.kv.put("epoch", epoch);
    return epoch;
  }

  private read(after: number): Row[] {
    const query =
      "SELECT seq, question, right, at, hints, seconds FROM attempts WHERE seq > ? ORDER BY seq LIMIT ?";
    return this.ctx.storage.sql.exec<Row>(query, after, MAX_PAGE).toArray();
  }

  /** Adds the attempts that are new, or none of them when they do not fit. */
  private add(attempts: Attempt[]): boolean {
    const unseen = attempts.filter((attempt) => !this.has(attempt));
    if (unseen.length && this.last() + unseen.length > MAX_ATTEMPTS) return false;

    // A batch may repeat an attempt within itself.
    const insert =
      "INSERT OR IGNORE INTO attempts (question, right, at, hints, seconds) VALUES (?, ?, ?, ?, ?)";
    for (const { question, right, at, hints, seconds } of unseen) {
      const values = [question, Number(right), at, hints ?? null, seconds ?? null];
      this.ctx.storage.sql.exec(insert, ...values);
    }
    return true;
  }

  private has({ question, right, at }: Attempt): boolean {
    const query = "SELECT 1 FROM attempts WHERE at = ? AND question = ? AND right = ?";
    return this.ctx.storage.sql.exec(query, at, question, Number(right)).toArray().length > 0;
  }

  /** Rows are never deleted one by one, so this is also how many there are. */
  private last(): number {
    const query = "SELECT coalesce(max(seq), 0) AS last FROM attempts";
    return this.ctx.storage.sql.exec<{ last: number }>(query).one().last;
  }

  /** Puts off the expiry. Each change is a row written, so once a day is enough. */
  private async keep(): Promise<void> {
    const life = this.env.KEEP_DAYS * DAY;
    const expiry = await this.ctx.storage.getAlarm();
    if (expiry === null || expiry - Date.now() < life - DAY) {
      await this.ctx.storage.setAlarm(Date.now() + life);
    }
  }
}

const toAttempt = ({ question, right, at, hints, seconds }: Row): Attempt => ({
  question,
  right: right === 1,
  at,
  ...(hints !== null && { hints }),
  ...(seconds !== null && { seconds }),
});
