const { Client, Pool, types } = require("pg");
const { getRequestStore, getEnv } = require("../utils/runtimeEnv");

// Parse numeric types to float for JSON output
types.setTypeParser(1700, (val) => (val === null ? null : parseFloat(val)));

// Parse BIGINT (OID 20) as integer for JSON output
types.setTypeParser(20, (val) => (val === null ? null : parseInt(val, 10)));

// Parse DATE (OID 1082) as raw YYYY-MM-DD string directly instead of converting to JS Date
types.setTypeParser(1082, (val) => val);

function buildConnectionConfig(env) {
  if (env && env.HYPERDRIVE && env.HYPERDRIVE.connectionString) {
    // Hyperdrive manages connection pooling and TLS to Supabase
    return {
      connectionString: env.HYPERDRIVE.connectionString,
    };
  }

  if (env && env.DATABASE_URL) {
    return {
      connectionString: env.DATABASE_URL,
      ssl: env.DB_SSL === "false" ? false : { rejectUnauthorized: false },
    };
  }

  const isRemoteDb =
    env?.DB_SSL === "true" ||
    (env?.DB_HOST && env.DB_HOST !== "127.0.0.1" && env.DB_HOST !== "localhost");

  return {
    host: env?.DB_HOST || "127.0.0.1",
    port: parseInt(env?.DB_PORT || "5432", 10),
    user: env?.DB_USER || "postgres",
    password: env?.DB_PASSWORD,
    database: env?.DB_NAME || "tiffin_db",
    ssl: isRemoteDb ? { rejectUnauthorized: false } : false,
  };
}

/**
 * Creates a request-scoped database helper that never shares live connections across requests.
 * Hyperdrive handles pooling; each Worker request opens and cleanly closes its own Client(s).
 */
function createRequestDb(env) {
  let sharedQueryClient = null;
  const openedClients = new Set();

  async function openClient() {
    const client = new Client(buildConnectionConfig(env));
    await client.connect();
    openedClients.add(client);
    return client;
  }

  async function query(text, params) {
    if (!sharedQueryClient) {
      sharedQueryClient = await openClient();
    }
    return sharedQueryClient.query(text, params);
  }

  async function getClient() {
    const client = await openClient();
    let released = false;
    const origEnd = client.end.bind(client);

    client.release = async () => {
      if (released) return;
      released = true;
      openedClients.delete(client);
      try {
        await origEnd();
      } catch (_) {}
    };

    return client;
  }

  async function close() {
    sharedQueryClient = null;
    const closing = [];
    for (const client of openedClients) {
      openedClients.delete(client);
      closing.push(
        client.end().catch(() => {
          // Ignore errors when closing already-terminated sockets
        })
      );
    }
    await Promise.all(closing);
  }

  return {
    query,
    getClient,
    close,
  };
}

// Fallback pool for standalone Node CLI scripts (migrate.js, seed.js, backfillTranslations.js)
let cliPool = null;
function getCliPool() {
  if (!cliPool) {
    const env = getEnv();
    cliPool = new Pool({
      ...buildConnectionConfig(env),
      max: 10,
      idleTimeoutMillis: 30000,
    });
    cliPool.on("error", (err) => {
      console.error("Unexpected error on idle PostgreSQL client", err);
    });
  }
  return cliPool;
}

function getActiveDb() {
  const store = getRequestStore();
  if (store && store.db) {
    return store.db;
  }
  return getCliPool();
}

module.exports = {
  createRequestDb,
  buildConnectionConfig,
  query: (text, params) => getActiveDb().query(text, params),
  getClient: () => {
    const active = getActiveDb();
    return active.getClient ? active.getClient() : active.connect();
  },
};
