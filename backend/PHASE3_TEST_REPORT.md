# Dream Thali – Phase 3 Test Report

**Date:** 2026-12-16  
**Local Environment:** Node.js + Hono Worker (`app.fetch`) & `wrangler dev`  
**Staging Worker:** `https://dream-thali-api-staging.daivikmodh9.workers.dev` (Version `6b46fd93-06cc-4b49-a6ae-68eed762bd4f`)

---

## 1. Automated Local Worker, R2, APK & Mail Suites

| Test Name | Endpoint / Feature | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| PBKDF2 hashing & verification | `utils/password.js` | Versioned `pbkdf2_sha256$100000$...` hash verifies valid & rejects invalid passwords | Verified valid & rejected invalid passwords | **PASS** |
| Legacy bcrypt verification & rehash flag | `utils/password.js` | Verifies `$2b$` hashes and flags `needsRehash() === true` | Verified & flagged for PBKDF2 upgrade | **PASS** |
| JWT signing & verification (`jose`) | `utils/jwt.js` | Fails closed without `JWT_SECRET`; preserves `{ userId, role, tokenVersion }` | 500 without secret; exact claims preserved | **PASS** |
| Hyperdrive config & OID parsers | `config/db.js` | Uses `HYPERDRIVE.connectionString`; OID `1700`→float, `20`→int, `1082`→`YYYY-MM-DD` | All 3 parsers & Hyperdrive URI verified | **PASS** |
| Distributed rate limiting | `middlewares/rateLimit.js` | Enforces limits via `RATE_LIMITER` and `RATE_LIMIT_KV` | Limits enforced on both bindings | **PASS** |
| Health, Mail Diag, DB error safety & Recovery | `/api/health`, `/api/health/mail`, `/api/health/db`, `/recovery` | Safe `200`/`503` responses without leaking credentials | All assertions passed | **PASS** |
| Gmail API `fetch()` OAuth2 & send | `services/mailService.js` | Token refresh + Gmail send via `fetch()` without `googleapis` | Verified mocked OAuth2 + Gmail REST calls | **PASS** |
| R2 image upload, retrieval, deletion & security | `r2Storage.test.js` (20 checks) | Magic bytes, 5 MB limit, path traversal blocks, auth 401, ref-checked delete | 20 passed, 0 failed | **PASS** |
| R2 APK version & download | `appRelease.test.js` (11 checks) | Streams R2 APK, one-shot browser HTML, `?direct=1`, `APP_RELEASE_URL` fallback, `404` | 11 passed, 0 failed | **PASS** |
| Staging Wrangler bundle check | `npx wrangler deploy --env staging --dry-run` | Clean bundle under Worker size limits | `889.66 KiB` / `167.86 KiB` gzip | **PASS** |

---

## 2. Live Staging Verification (`dream-thali-api-staging.daivikmodh9.workers.dev`)

| Test Name | Endpoint / Feature | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| Staging health check | `GET /api/health` | `200` `{"status":"healthy"}` | `200` `{"status":"healthy"}` | **PASS** |
| Live Supabase `SELECT 1` via Hyperdrive | `GET /api/health/db` | `200` `{"success":true,"database":"connected"}` | `200` `{"success":true,"database":"connected"}` | **PASS** |
| Live Gmail API config diagnostic | `GET /api/health/mail` | `200` `provider: "gmail_api"`, `configured: true` | `200` `provider: "gmail_api"`, `configured: true` | **PASS** |
| Live R2 APK version metadata | `GET /api/app/version` | `200` `available: true`, `fileSize: 58677148` | `200` `available: true`, `fileSize: 58677148` | **PASS** |
| Live R2 APK direct stream | `GET /api/app/download?direct=1` | `200` `application/vnd.android.package-archive`, `Content-Length: 58677148` | `200` with exact headers & size | **PASS** |
| Live APK one-shot browser page | `GET /api/app/download` (`Accept: text/html`) | `200` HTML with `sessionStorage` + `window.close()` | `200` HTML with one-shot guard | **PASS** |
| Live R2 missing image handling | `GET /uploads/avatars/nonexistent.png` | `404` JSON without crashing | `404` | **PASS** |
| Live recovery page | `GET /recovery` | `200` HTML | `200` | **PASS** |
| Live auth guard & read-only DB login query | `GET /api/auth/me`, `POST /api/auth/login` (nonexistent phone) | `401` on both (verifies Hyperdrive `users` query) | `401` on both | **PASS** |
| Live spoofed image rejection | `POST /api/auth/avatar` (invalid bytes) | `400` rejected before R2 write | `400` | **PASS** |

---

## 3. Live Write / Email / Business-Flow Tests Requiring User Approval or Dedicated Test Account

| Test Name | Endpoint / Feature | Status | Reason / Next Step |
| :--- | :--- | :--- | :--- |
| Live Gmail email delivery | `GET /api/health/test-email?email=<your_email>` | **NOT TESTED** | Requires specifying a target recipient inbox to avoid sending unsolicited email. |
| Live R2 image upload & retrieval write test | `POST /api/auth/avatar` (valid image) / authenticated avatar/restaurant/dish photo | **NOT TESTED** | Avoided writing unreferenced test objects to the shared `dream-thali-bucket` without approval. |
| Full DB write flows (Register, Order, Menu Publish, Admin Approval) | `/api/auth/register`, `/api/customer/orders`, `/api/owner/*`, `/api/admin/*` | **NOT TESTED** | `HYPERDRIVE` points to the live Supabase database; skipped write tests to avoid creating/modifying production customer, restaurant, or order records without approval. |
