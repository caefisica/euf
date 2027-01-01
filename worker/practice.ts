import { DurableObject } from "cloudflare:workers";

import { idOf, type ProgressRecord } from "../src/practice/records.ts";
import { MAX_PAGE, MAX_RECORDS, type SyncAnswer, type SyncRequest } from "../src/sync/protocol.ts";
import { DAILY_PICTURES } from "../src/sync/reading.ts";
import type { Env } from "./env.ts";

const DAY = 24 * 60 * 60 * 1000;

/** How many pictures of handwriting were read on one day. */
type Pictures = { day: string; taken: number };

type Row = { seq: number; body: string };

type OldRow = {
  seq: number;
  question: string;
  right: number;
  at: number;
  hints: number | null;
  seconds: number | null;
};

/** The records of one practice, in the order in which they reached the server. */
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
    this.convert();

    const after = request.epoch === epoch ? request.after : 0;
    const page = this.read(after);
    if (!this.add(request.records)) return "full";
    await this.keep();

    const more = page.length === MAX_PAGE;
    return {
      epoch,
      after: more ? page.at(-1)!.seq : this.last(),
      more,
      records: page.map(({ body }) => JSON.parse(body) as ProgressRecord),
    };
  }

  override async alarm(): Promise<void> {
    await this.ctx.storage.deleteAll();
  }

  /** Takes one of the pictures that the account can have read today, if one is left. */
  takePicture(epoch: string): "taken" | "signed-out" | "spent" {
    if (epoch !== this.epoch()) return "signed-out";
    const taken = this.picturesTaken();
    if (taken >= DAILY_PICTURES) return "spent";

    this.ctx.storage.kv.put<Pictures>("pictures", { day: utcDay(), taken: taken + 1 });
    return "taken";
  }

  /** Nobody pays for a picture that was not read. */
  giveBackPicture(epoch: string): void {
    const taken = this.picturesTaken();
    if (epoch !== this.epoch() || !taken) return;
    this.ctx.storage.kv.put<Pictures>("pictures", { day: utcDay(), taken: taken - 1 });
  }

  private picturesTaken(): number {
    const pictures = this.ctx.storage.kv.get<Pictures>("pictures");
    return pictures?.day === utcDay() ? pictures.taken : 0;
  }

  private epoch(): string | undefined {
    return this.ctx.storage.kv.get<string>("epoch");
  }

  private start(): string {
    const epoch = crypto.randomUUID();
    this.createRecords();
    this.ctx.storage.kv.put("epoch", epoch);
    return epoch;
  }

  private createRecords(): void {
    this.ctx.storage.sql.exec(`
      CREATE TABLE records (
        seq INTEGER PRIMARY KEY,
        id TEXT NOT NULL UNIQUE,
        body TEXT NOT NULL
      )
    `);
  }

  /**
   * Turns a practice saved before there were records into them, all or nothing.
   * Each keeps its place, so no device has to read the practice again.
   */
  private convert(): void {
    const { sql } = this.ctx.storage;
    const query = "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'attempts'";
    if (!sql.exec(query).toArray().length) return;

    this.ctx.storage.transactionSync(() => {
      this.createRecords();
      const rows = sql
        .exec<OldRow>("SELECT seq, question, right, at, hints, seconds FROM attempts ORDER BY seq")
        .toArray();
      for (const row of rows) this.insert(toRecord(row), row.seq);
      sql.exec("DROP TABLE attempts");
    });
  }

  private read(after: number): Row[] {
    const query = "SELECT seq, body FROM records WHERE seq > ? ORDER BY seq LIMIT ?";
    return this.ctx.storage.sql.exec<Row>(query, after, MAX_PAGE).toArray();
  }

  /** Adds the records that are new, or none of them when they do not fit. */
  private add(records: ProgressRecord[]): boolean {
    const unseen = records.filter((record) => !this.has(record));
    if (unseen.length && this.last() + unseen.length > MAX_RECORDS) return false;

    for (const record of unseen) this.insert(record);
    return true;
  }

  /** A batch may repeat a record within itself, and the second one is dropped. */
  private insert(record: ProgressRecord, seq: number | null = null): void {
    const insert = "INSERT OR IGNORE INTO records (seq, id, body) VALUES (?, ?, ?)";
    this.ctx.storage.sql.exec(insert, seq, idOf(record), JSON.stringify(record));
  }

  private has(record: ProgressRecord): boolean {
    const query = "SELECT 1 FROM records WHERE id = ?";
    return this.ctx.storage.sql.exec(query, idOf(record)).toArray().length > 0;
  }

  /** Rows are never deleted one by one, so this is also how many there are. */
  private last(): number {
    const query = "SELECT coalesce(max(seq), 0) AS last FROM records";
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

const utcDay = () => new Date().toISOString().slice(0, 10);

const toRecord = ({ question, right, at, hints, seconds }: OldRow): ProgressRecord => ({
  kind: "answer",
  question,
  right: right === 1,
  at,
  ...(hints !== null && { hints }),
  ...(seconds !== null && { seconds }),
});
