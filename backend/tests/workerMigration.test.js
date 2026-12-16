const bcrypt = require("bcryptjs");
const { types } = require("pg");
const { createHonoApp } = require("../src/honoApp");
const { hashPassword, verifyPassword, needsRehash } = require("../utils/password");
const { signAuthToken, verifyAuthToken } = require("../utils/jwt");
const { runWithRequestContext } = require("../utils/runtimeEnv");
const { buildConnectionConfig } = require("../config/db");
const { checkRateLimit } = require("../middlewares/rateLimit");
const MailService = require("../services/mailService");

let passed = 0;
let failed = 0;

function check(cond, name) {
  if (cond) {
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${name}`);
    failed++;
  }
}

async function run() {
  console.log("\n=== Phase 2 Cloudflare Workers Migration Tests ===\n");

  const app = createHonoApp();

  // 1. PBKDF2 password hashing & verification
  const pbkdf2Hash = await hashPassword("DreamThali@2026");
  check(
    pbkdf2Hash.startsWith("pbkdf2_sha256$100000$") && pbkdf2Hash.split("$").length === 4,
    "hashPassword() produces versioned PBKDF2-SHA256 hash"
  );
  check((await verifyPassword("DreamThali@2026", pbkdf2Hash)) === true, "verifyPassword() accepts valid PBKDF2 password");
  check((await verifyPassword("WrongPassword", pbkdf2Hash)) === false, "verifyPassword() rejects wrong PBKDF2 password");
  check(needsRehash(pbkdf2Hash) === false, "needsRehash() returns false for PBKDF2 hash");

  // 2. Legacy bcrypt hash verification & rehash detection
  const legacyBcrypt = await bcrypt.hash("legacyPass123", 10);
  check((await verifyPassword("legacyPass123", legacyBcrypt)) === true, "verifyPassword() verifies legacy $2b$ bcrypt hash");
  check((await verifyPassword("bad", legacyBcrypt)) === false, "verifyPassword() rejects wrong password on legacy bcrypt hash");
  check(needsRehash(legacyBcrypt) === true, "needsRehash() flags legacy bcrypt hash for PBKDF2 upgrade");

  // 3. jose JWT signing & verification (no fallback_secret)
  let missingSecretRejected = false;
  await runWithRequestContext({ env: {} }, async () => {
    try {
      await signAuthToken({ userId: 1, role: "customer", tokenVersion: 0 });
    } catch (err) {
      missingSecretRejected = err.statusCode === 500;
    }
  });
  check(missingSecretRejected, "signAuthToken() fails closed when JWT_SECRET is missing (no fallback_secret)");

  await runWithRequestContext({ env: { JWT_SECRET: "super-secret-worker-key" } }, async () => {
    const token = await signAuthToken({ userId: 42, role: "owner", tokenVersion: 3 });
    const decoded = await verifyAuthToken(token);
    check(
      decoded.userId === 42 && decoded.role === "owner" && decoded.tokenVersion === 3,
      "jose signAuthToken/verifyAuthToken preserves userId, role, tokenVersion"
    );
  });

  // 4. Hyperdrive connection config & pg OID type parsers
  const hdConfig = buildConnectionConfig({
    HYPERDRIVE: { connectionString: "postgres://user:pass@hyperdrive.internal:5432/postgres" },
  });
  check(
    hdConfig.connectionString === "postgres://user:pass@hyperdrive.internal:5432/postgres",
    "buildConnectionConfig() uses env.HYPERDRIVE.connectionString"
  );
  check(types.getTypeParser(1700)("123.45") === 123.45, "OID 1700 (NUMERIC) parses to float");
  check(types.getTypeParser(20)("900719925474099") === 900719925474099, "OID 20 (BIGINT) parses to int");
  check(types.getTypeParser(1082)("2026-12-16") === "2026-12-16", "OID 1082 (DATE) preserves YYYY-MM-DD string");

  // 5. Distributed Rate Limiting (Rate Limiter binding & KV binding)
  let rlCalls = 0;
  const mockRateLimiter = {
    async limit() {
      rlCalls += 1;
      return { success: rlCalls <= 2 };
    },
  };
  await runWithRequestContext({ env: { RATE_LIMITER: mockRateLimiter } }, async () => {
    const r1 = await checkRateLimit({ keyPrefix: "test", ip: "1.2.3.4" });
    const r2 = await checkRateLimit({ keyPrefix: "test", ip: "1.2.3.4" });
    const r3 = await checkRateLimit({ keyPrefix: "test", ip: "1.2.3.4" });
    check(r1.allowed && r2.allowed && !r3.allowed, "Rate limiter enforces limits via env.RATE_LIMITER binding");
  });

  const kvStore = new Map();
  const mockKv = {
    async get(k) {
      return kvStore.get(k) ?? null;
    },
    async put(k, v) {
      kvStore.set(k, v);
    },
  };
  await runWithRequestContext({ env: { RATE_LIMIT_KV: mockKv } }, async () => {
    const k1 = await checkRateLimit({ keyPrefix: "kv_test", ip: "5.6.7.8", maxHits: 1, windowSeconds: 60 });
    const k2 = await checkRateLimit({ keyPrefix: "kv_test", ip: "5.6.7.8", maxHits: 1, windowSeconds: 60 });
    check(k1.allowed && !k2.allowed, "Rate limiter enforces limits via env.RATE_LIMIT_KV fallback");
  });

  // 6. Hono Worker HTTP routes (/api/health, /api/health/mail, /recovery, CORS)
  const healthRes = await app.fetch(new Request("http://localhost/api/health"), {}, { waitUntil() {} });
  const healthJson = await healthRes.json();
  check(
    healthRes.status === 200 &&
      healthJson.status === "healthy" &&
      healthRes.headers.get("access-control-allow-origin") === "*",
    "GET /api/health returns 200 with CORS headers"
  );

  const mailDiagRes = await app.fetch(
    new Request("http://localhost/api/health/mail"),
    { GMAIL_USER: "dreamthali.info@gmail.com" },
    { waitUntil() {} }
  );
  check(mailDiagRes.status === 503, "GET /api/health/mail reports 503 when OAuth secrets are absent");

  const recoveryRes = await app.fetch(new Request("http://localhost/recovery"), {}, { waitUntil() {} });
  const recoveryHtml = await recoveryRes.text();
  check(
    recoveryRes.status === 200 && recoveryHtml.includes("Dream Thali Password Recovery"),
    "GET /recovery serves recovery helper HTML"
  );

  // 6b. GET /api/health/db safely returns 503 without leaking credentials when DB is unreachable
  const dbHealthFail = await app.fetch(
    new Request("http://localhost/api/health/db"),
    { HYPERDRIVE: { connectionString: "postgres://secretuser:secretpass@127.0.0.1:59999/nonexistent" } },
    { waitUntil() {} }
  );
  const dbHealthText = await dbHealthFail.text();
  check(
    dbHealthFail.status === 503 &&
      !dbHealthText.includes("secretpass") &&
      !dbHealthText.includes("secretuser") &&
      !dbHealthText.includes("59999"),
    "GET /api/health/db returns 503 on DB error without exposing credentials or connection strings"
  );

  // 7. Gmail API via fetch()
  const origFetch = globalThis.fetch;
  const fetchCalls = [];
  globalThis.fetch = async (url, opts) => {
    fetchCalls.push({ url: String(url), opts });
    if (String(url).includes("oauth2.googleapis.com/token")) {
      return new Response(JSON.stringify({ access_token: "mock-access-token" }), { status: 200 });
    }
    if (String(url).includes("gmail.googleapis.com/gmail/v1/users/me/messages/send")) {
      return new Response(JSON.stringify({ id: "msg-123", threadId: "thr-456" }), { status: 200 });
    }
    return new Response("Not Found", { status: 404 });
  };

  try {
    await runWithRequestContext(
      {
        env: {
          GMAIL_USER: "dreamthali.info@gmail.com",
          GOOGLE_CLIENT_ID: "cid",
          GOOGLE_CLIENT_SECRET: "csec",
          GOOGLE_REFRESH_TOKEN: "rtok",
        },
      },
      async () => {
        const sent = await MailService.sendMail({
          to: "customer@example.com",
          subject: "Test",
          text: "Hello",
          html: "<p>Hello</p>",
        });
        check(
          sent.messageId === "msg-123" &&
            fetchCalls.length === 2 &&
            fetchCalls[0].url.includes("oauth2.googleapis.com/token") &&
            fetchCalls[1].url.includes("gmail.googleapis.com/gmail/v1/users/me/messages/send"),
          "MailService.sendMail() uses fetch() for OAuth2 token refresh and Gmail REST API"
        );
      }
    );
  } finally {
    globalThis.fetch = origFetch;
  }

  console.log(`\n=== Results: ${passed} passed, ${failed} failed ===\n`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((err) => {
  console.error("Test suite error:", err);
  process.exit(1);
});
