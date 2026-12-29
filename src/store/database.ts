// The part of IndexedDB that the stores share: one connection for each database,
// opened again when the browser drops it, as phones do with a page left behind.

export type Work<T> = (change: IDBTransaction) => T | Promise<T>;

/**
 * Opens a database with these stores, whose keys are given apart from the values.
 * To add a store, use another database: an upgrade waits for every open tab.
 */
export function databaseNamed(name: string, stores: string[]) {
  let connection: IDBDatabase | undefined;
  let opening: Promise<IDBDatabase> | undefined;

  const forget = () => {
    connection = undefined;
    opening = undefined;
  };

  const connect = async (): Promise<IDBDatabase> => {
    opening ??= open(name, stores);
    try {
      connection = await opening;
    } catch (error) {
      forget();
      throw error;
    }
    connection.addEventListener("close", forget);
    return connection;
  };

  const begin = async (mode: IDBTransactionMode): Promise<IDBTransaction> => {
    try {
      return (await connect()).transaction(stores, mode);
    } catch {
      forget();
      return (await connect()).transaction(stores, mode);
    }
  };

  /**
   * Does the work in one transaction: all of it is saved, or none. With the
   * database open it starts at once, so closing the page does not cut it short.
   */
  const run = async <T>(mode: IDBTransactionMode, work: Work<T>): Promise<T> => {
    const change = startedOn(connection, stores, mode) ?? (await begin(mode));
    const saved = completed(change);
    // Failed work is reported by the work itself.
    saved.catch(() => undefined);

    try {
      const result = await work(change);
      change.commit();
      await saved;
      return result;
    } catch (error) {
      cancel(change);
      throw error;
    }
  };

  return {
    read: <T>(work: Work<T>) => run("readonly", work),
    write: <T>(work: Work<T>) => run("readwrite", work),
  };
}

export const settled = <T>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });

/** A connection that the browser dropped can still look open until it is used. */
function startedOn(
  connection: IDBDatabase | undefined,
  stores: string[],
  mode: IDBTransactionMode,
): IDBTransaction | undefined {
  try {
    return connection?.transaction(stores, mode);
  } catch {
    return undefined;
  }
}

/** Without this, the browser would save the part of the work that came before the failure. */
function cancel(change: IDBTransaction): void {
  try {
    change.abort();
  } catch {
    // It had already ended.
  }
}

const open = (name: string, stores: string[]) =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.addEventListener("upgradeneeded", () => {
      for (const store of stores) request.result.createObjectStore(store);
    });
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });

/** A full disk can still abort a change after its requests succeed. */
const completed = (change: IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    change.addEventListener("complete", () => resolve());
    change.addEventListener("abort", () => reject(change.error));
  });
