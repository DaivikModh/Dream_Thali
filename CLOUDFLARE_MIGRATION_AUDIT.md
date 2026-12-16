# Dream Thali – Cloudflare Migration: Phase 1 (Backend Audit)

> **Audit Scope & Safety Notice:** This is a read-only architectural and compatibility audit of `backend/` for migrating from **Render (Node.js + Express)** to **Cloudflare Workers**, **Cloudflare Hyperdrive (Supabase PostgreSQL)**, and **Cloudflare R2**. No code, dependencies, database records, schemas, or production configurations were modified.

---

## Classification Legend

- **Compatible**: Works in Cloudflare Workers as-is (or with `nodejs_compat` enabled).
- **Requires configuration**: Works with Cloudflare/Wrangler bindings, secrets, or compatibility flags (`nodejs_compat`) without major code rewrites.
- **Requires code changes**: Requires targeted refactoring in existing JS modules to replace Node-only APIs or runtime assumptions.
- **Requires architectural changes**: Cannot run on Cloudflare Workers in its current form; requires replacing a subsystem or deployment pattern (e.g., native C++ addons, local disk storage, in-memory state, startup-only background work).
- **Needs further investigation**: Depends on runtime limits, existing production DB contents, or Cloudflare plan constraints to be verified before Phase 2.

---

## 1. Existing Backend Architecture

### Entry Point & Startup (`backend/server.js`)
- **Framework**: Express `^5.2.1` initialized in `backend/server.js`, listening via `app.listen(PORT)` (`process.env.PORT || 3000`).
- **Startup Side Effects**:
  - Creates local directories `backend/uploads/` and `backend/release app/` via `fs.mkdirSync(..., { recursive: true })`.
  - Mounts static file middleware at both `/uploads` and `/api/uploads` using `express.static(uploadsDir)`.
  - Calls `translationService.backfillTranslations(db)` asynchronously at module load (queries `food_items`, `thali_templates`, `daily_menu_items`, `daily_menu_item_components` and upserts rows into `content_translations`).
- **Middlewares**:
  - `cors()` (open CORS)
  - `express.json()` and `express.urlencoded({ extended: true })`
  - Centralized 4-argument Express error handler
- **Mounted Route Modules**:
  - `/api/auth` → `routes/auth.js` (registration, login, profile, avatar upload/delete, email OTP verification, password recovery with in-memory IP rate limiter `recoveryHits`)
  - `/api/admin` → `routes/admin.js` (protected by `authenticate`, `requireAdmin`)
  - `/api/owner` → `routes/owner.js` (protected by `authenticate`, `requireOwnerOrStaff` + role guards)
  - `/api/customer` → `routes/customer.js` (protected by `authenticate`, `requireCustomer`)
  - `/api/notifications` → `routes/notifications.js` (protected by `authenticate`)
  - `/api/app` → `routes/app.js` (public `GET /download` and `GET /version`)
  - Inline routes in `server.js`: `GET /api/health`, `GET /api/test-email` (with in-memory IP rate limiter `testEmailRateMap`), `GET /api/health/test-email`, `GET /api/health/mail`, `GET /recovery`.
  - *(Note: `routes/user.js`, `controllers/userController.js`, `models/user.js`, and `database.js` exist in the repo as legacy/unused files not mounted in `server.js`.)*

### Authentication & Authorization (`middlewares/auth.js`, `middlewares/roles.js`)
- **Auth**: Stateless Bearer JWT verified via `jsonwebtoken` (`process.env.JWT_SECRET`), followed by a PostgreSQL lookup on `users` checking `is_active` and `token_version` (session invalidation).
- **RBAC & Multi-Tenancy**: `requireAdmin`, `requireOwner`, `requireOwnerOrStaff`, `requireOwnerOnly`, `requireManagerOrAbove`, `requireRiderOrAbove`, `requireCustomer` query `restaurants`, `restaurant_staff`, or `customer_profiles` per request.

### Database Access (`config/db.js`)
- Uses `pg` (`Pool` and `types`) with `dns.setDefaultResultOrder("ipv4first")`.
- Registers custom `pg` OID type parsers:
  - OID `1700` (`NUMERIC`) → `parseFloat`
  - OID `20` (`BIGINT`) → `parseInt(..., 10)`
  - OID `1082` (`DATE`) → raw `YYYY-MM-DD` string
- Exports `pool`, `query(text, params)`, and `getClient()` (used heavily for multi-statement SQL transactions `BEGIN` / `COMMIT` / `ROLLBACK` across `authController.js`, `customerController.js`, `ownerController.js`, `adminController.js`, and `translationService.js`).

### Email & OTP (`services/mailService.js`, `utils/validation.js`)
- Uses `googleapis` (`google.auth.OAuth2` + `google.gmail({ version: "v1" })`) to send RFC 2822 Base64URL MIME emails over HTTPS (no SMTP).
- OTP generation and verification in `utils/validation.js` use Node's `crypto.randomInt`, `crypto.createHmac("sha256", ...)`, and `crypto.timingSafeEqual`.

---

## 2. Complete Dependency Compatibility Analysis (`backend/package.json`)

| Dependency | Version | Role in Backend | Classification | Analysis & Workers Alternative |
| :--- | :--- | :--- | :--- | :--- |
| `bcrypt` | `^6.0.0` | Password hashing & verification (`authController`, `adminController`, `ownerController`, `models/user`) | **Requires architectural changes** | Native C++ N-API addon (`node-gyp`). **Will not run** in Cloudflare Workers V8 isolates. Replace with pure-JS `bcryptjs` (if CPU budget permits; see Section 9) or Web Crypto `PBKDF2`/Workers-compatible hashing with a dual-verify migration path for existing `$2b$` hashes. |
| `express` | `^5.2.1` | HTTP routing, JSON/urlencoded parsing, `express.static` | **Requires code changes** | Express relies on Node `http.IncomingMessage`/`ServerResponse` and `app.listen()`. Even with `nodejs_compat`, `express.static` and `multer` disk storage cannot serve/write local files. Migrate routes to a Workers-native router (e.g., **Hono** or **itty-router**) or adapt via `cloudflare:node` `httpServerHandler` (after removing `fs`/Multer/native dependencies). |
| `pg` | `^8.23.1` | PostgreSQL pool, queries, transactions, custom type parsers | **Requires configuration** + **Requires code changes** | Supported in Cloudflare Workers with `nodejs_compat` + **Hyperdrive** (`env.HYPERDRIVE.connectionString`). However, module-level global `Pool` across requests is unsafe in Workers; instantiate per-request `Client`/`Pool` using the Hyperdrive connection string and remove `dns.setDefaultResultOrder`. |
| `googleapis` | `^191.0.0` | Gmail API OAuth 2.0 email sending (`services/mailService.js`) | **Requires code changes** | Very large package (~100+ MB unpacked in `node_modules`) using Node HTTP/stream internals (`gaxios`, `agent-base`, `fs` auth helpers) that risk exceeding Worker bundle size limits (3 MB free / 10 MB paid compressed) and compatibility issues. Replace with direct `fetch()` calls to `https://oauth2.googleapis.com/token` and `https://gmail.googleapis.com/gmail/v1/users/me/messages/send`. |
| `multer` | `^2.4.0` | Multipart image upload parsing & disk storage (`middlewares/upload.js`) | **Requires architectural changes** | Uses `multer.diskStorage` + Node streams + `fs`. **Incompatible** with Workers (no writable persistent filesystem). Replace with Web Standard `await request.formData()` (`File`/`Blob` `.arrayBuffer()`) and upload directly to **Cloudflare R2**. |
| `jsonwebtoken` | `^9.0.3` | JWT signing & verification (`authController`, `middlewares/auth`) | **Requires code changes** | Depends on Node `crypto` and `jwa`/`buffer`. Can work with `nodejs_compat`, or cleanly replace with Web Crypto-based **`jose`** (recommended for zero-overhead Workers compatibility, keeping identical HS256 claims `{ userId, role, tokenVersion }`). |
| `cors` | `^2.8.6` | CORS middleware | **Requires code changes** | Express-specific middleware (`(req, res, next)`). Replace with Hono `cors()` middleware or standard Workers `Response` CORS headers. |
| `cros` | `^1.1.0` | Unused package in `package.json` (likely typo for `cors`) | **Requires code changes** | Not imported anywhere in `backend/`. Remove during cleanup. |
| `dotenv` | `^18.0.5` | Loads `.env` from disk (`server.js`, `config/db.js`, `database.js`) | **Requires code changes** | Workers do not read `.env` files from disk at runtime; environment variables and secrets are injected via `env` bindings (`wrangler.toml` / `wrangler secret`). |
| `nodemon` | `^1.14.10` | Local dev file watcher (`npm run dev`) | **Compatible** (dev-only) | Replace with `wrangler dev` for local Workers development; move out of production dependencies (`devDependencies`). |

---

## 3. Files That Require Changes

| File | Classification | Required Changes |
| :--- | :--- | :--- |
| `backend/server.js` | **Requires architectural changes** | Replace `app.listen()`, `fs.mkdirSync`, `express.static`, `dotenv`, and startup `backfillTranslations(db)` with a Workers `fetch(request, env, ctx)` handler; replace in-memory `testEmailRateMap` rate limiter. |
| `backend/config/db.js` | **Requires code changes** | Remove `dotenv` and `dns.setDefaultResultOrder`; accept Hyperdrive binding (`env.HYPERDRIVE.connectionString`) and create/close DB connections within request scope while preserving OID parsers (`1700`, `20`, `1082`). |
| `backend/middlewares/upload.js` | **Requires architectural changes** | Replace `multer.diskStorage`, `fs.openSync`/`fs.readSync` magic-byte checks, and `fs.unlinkSync` with Web `FormData` parsing, `Uint8Array` magic-byte inspection, and R2 `put`/`delete` operations. |
| `backend/middlewares/auth.js` | **Requires code changes** | Replace `process.env.JWT_SECRET` with `env.JWT_SECRET`; use `jose` (or `nodejs_compat` `jsonwebtoken`) and request-scoped `db`. |
| `backend/middlewares/roles.js` | **Requires code changes** | Pass request-scoped `db` (from `env.HYPERDRIVE`) instead of module-global `db`. |
| `backend/controllers/authController.js` | **Requires architectural changes** | Replace `bcrypt` (`hash`/`compare`), `req.file`/`req.files` disk paths, `safeUnlinkDiskPath`, and `process.env.*` with Workers-compatible password hashing, R2 object keys, and `env` bindings. |
| `backend/controllers/adminController.js` | **Requires architectural changes** | Replace `bcrypt.hash`, `req.file` disk handling, and `safeUnlinkDiskPath` with R2 upload/delete and Workers-compatible hashing. |
| `backend/controllers/ownerController.js` | **Requires architectural changes** | Replace `bcrypt.hash` (cost 12 on lines 3075 & 3292), direct `fs.existsSync`/`fs.unlinkSync` (lines 403–458), and `req.file` disk handling with R2 operations and Workers-compatible hashing. |
| `backend/controllers/appController.js` | **Requires code changes** | Remove `fs.promises.stat`, `fs.createReadStream`, and local `release app/app-release.apk` path checks; serve APK from **R2** (`env.BUCKET.get(...)`) or redirect to `env.APP_RELEASE_URL`. |
| `backend/controllers/customerController.js` | **Requires code changes** | Pass request-scoped `db` (no `fs`, `bcrypt`, or uploads used here). |
| `backend/controllers/notificationController.js` | **Requires code changes** | Pass request-scoped `db`. |
| `backend/routes/auth.js` | **Requires architectural changes** | Replace Multer route wrappers and in-memory `recoveryHits` `Map` rate limiter (use Cloudflare Rate Limiting binding or KV/Durable Object). |
| `backend/routes/*.js` | **Requires code changes** | Adapt Express `Router` definitions to Workers router (e.g., Hono). |
| `backend/services/mailService.js` | **Requires code changes** | Replace `googleapis` and `process.env` with direct `fetch()` to Google OAuth2 + Gmail REST API using `env` bindings. |
| `backend/services/translationService.js` | **Requires code changes** | Remove automatic startup execution from `server.js`; run `backfillTranslations` via a one-off admin/CLI script or Cloudflare Cron Trigger. |
| `backend/services/notificationService.js` | **Compatible** (minor) | Pure SQL + JS templates; only needs request-scoped `db` passed in. |
| `backend/utils/validation.js` | **Requires configuration** / **code changes** | `crypto.randomInt`, `createHmac`, `timingSafeEqual` work under `nodejs_compat` (or can use Web Crypto `crypto.getRandomValues` / `subtle`), and `process.env` → `env`. |
| `backend/database.js`, `routes/user.js`, `controllers/userController.js`, `models/user.js` | **Compatible** (unused) | Legacy unused files not mounted in `server.js`; exclude from Worker bundle. |

---

## 4. Express-to-Workers Adaptation Requirements

- **Runtime Entry Point (`Requires architectural changes`)**:
  - Workers do not bind TCP ports (`app.listen(PORT)` is invalid). Export `export default { fetch(request, env, ctx) { ... } }`.
  - Recommended approach: Adopt **Hono** (`hono`) for routing, CORS, and middleware composition, keeping all existing URL paths (`/api/auth/*`, `/api/admin/*`, `/api/owner/*`, `/api/customer/*`, `/api/notifications/*`, `/api/app/*`, `/api/health*`, `/recovery`, `/uploads/*`, `/api/uploads/*`) identical so the Flutter app requires zero route changes.
- **Environment & Request Context (`Requires code changes`)**:
  - In Workers, secrets, Hyperdrive, and R2 buckets are passed per-request on `env` rather than `process.env`. Attach `env` (and request-scoped `db`) to request context (e.g., Hono `c.env`).
- **Node.js Compatibility Flag (`Requires configuration`)**:
  - Enable `compatibility_flags = ["nodejs_compat"]` in `wrangler.toml` so `pg`, `Buffer`, and `node:crypto` APIs function.
- **Rate Limiting (`Requires architectural changes`)**:
  - `server.js` (`testEmailRateMap`) and `routes/auth.js` (`recoveryHits`) use in-memory `Map`s. In Workers, isolates are ephemeral and distributed across edge PoPs, so in-memory `Map`s reset unpredictably and are not shared globally. Replace with Cloudflare's native **Rate Limiting API** binding or **Cloudflare KV / Durable Objects**.

---

## 5. Supabase Hyperdrive Integration Requirements

- **Preserving Existing Supabase Data (`Compatible` / `Requires configuration`)**:
  - Hyperdrive connects directly to the existing Supabase PostgreSQL connection string (`DATABASE_URL` via Supabase pooler or direct connection with SSL) without altering any tables, rows, or schemas.
- **Connection Pooling Changes (`Requires code changes`)**:
  - `config/db.js` currently creates a module-level `new Pool({ max: 20, idleTimeoutMillis: 30000 })` and calls `dns.setDefaultResultOrder("ipv4first")`.
  - In Cloudflare Workers, I/O objects (sockets/pools) **cannot be shared across requests**. Create a per-request `Pool` (or `Client`) inside the request lifecycle using `env.HYPERDRIVE.connectionString` (with `max: 5` or `Client` + `ctx.waitUntil(client.end())` / `pool.end()`), since Hyperdrive itself manages the persistent connection pool to Supabase.
- **Type Parsers (`Compatible` with `Requires code changes`)**:
  - Keep the exact three `pg.types.setTypeParser` registrations (`1700` float, `20` int, `1082` raw `YYYY-MM-DD` string) so JSON serialization matches the current API responses identically.
- **Transactions (`Compatible`)**:
  - Existing `BEGIN` / `COMMIT` / `ROLLBACK` blocks using `db.getClient()` work through Hyperdrive in transaction mode as long as the client is acquired and released/closed within the same request.

---

## 6. R2 Migration Requirements

### Current Local Storage Locations
1. **Profile pictures (Avatars)**:
   - Local folder: `backend/uploads/avatars/`
   - DB column: `users.avatar_url` → stored as `/uploads/avatars/<filename>`
   - Routes: `POST /api/auth/avatar`, `POST /api/auth/profile/avatar`, `DELETE /api/auth/profile/avatar`, `POST /api/auth/register-owner` (`avatar` field).
2. **Restaurant registration & profile images**:
   - Local folder: `backend/uploads/restaurants/`
   - DB columns: `restaurants.photo_url`, `restaurants.logo_url` → stored as `/uploads/restaurants/<filename>`
   - Routes: `POST /api/auth/register-owner` (`restaurant_photo` field), `POST/DELETE /api/owner/restaurant/photo`, `POST/DELETE /api/admin/restaurants/:id/photo`.
3. **Menu / Dish images**:
   - Local folder: `backend/uploads/dishes/`
   - DB column: `food_items.photo_url` → stored as `/uploads/dishes/<filename>`
   - Routes: `POST/DELETE /api/owner/catalogue/:id/photo`.
   - *(Note: `ownerController.js` lines 403–458 also delete old dish photos directly using `fs.existsSync` / `fs.unlinkSync` instead of `safeDeleteUploadIfUnreferenced`.)*
4. **Android APK release file**:
   - Local folder: `backend/release app/app-release.apk` (58,677,148 bytes currently on disk; gitignored).
   - Route: `GET /api/app/download` and `GET /api/app/version` (currently falls back to `APP_RELEASE_URL` redirect when local file is absent).
5. **Existing files check**:
   - Currently `backend/uploads/avatars/`, `dishes/`, and `restaurants/` contain only `.gitkeep` locally. **Needs further investigation**: verify whether any production `/uploads/...` URLs exist in the live Supabase `users`, `restaurants`, or `food_items` tables (or on Render's disk) that need to be copied into R2 before cutover.

### Preserving Existing URLs & DB References (`Requires architectural changes`)
- **R2 Key Structure**: Store objects in R2 using keys matching the existing relative paths:
  - `uploads/avatars/<filename>`
  - `uploads/restaurants/<filename>`
  - `uploads/dishes/<filename>`
  - `release-app/app-release.apk` (optional if migrating APK from GitHub Releases to R2)
- **Serving Images Without Breaking DB Values**:
  - Keep storing `/uploads/avatars/...`, `/uploads/restaurants/...`, and `/uploads/dishes/...` in PostgreSQL.
  - Replace `app.use("/uploads", express.static(...))` and `app.use("/api/uploads", express.static(...))` with Worker `GET /uploads/:folder/:file` and `GET /api/uploads/:folder/:file` handlers that fetch `env.R2_BUCKET.get("uploads/" + folder + "/" + file)` and return it with proper `Content-Type` and `Cache-Control` headers.
- **Upload & Validation Replacement**:
  - Parse `await req.formData()`, enforce the `5 MB` limit, check magic bytes (`FF D8 FF`, `89 50 4E 47`, `RIFF....WEBP`) on the `Uint8Array` buffer in memory, and call `await env.R2_BUCKET.put(key, buffer, { httpMetadata: { contentType } })`.
  - Update `safeDeleteUploadIfUnreferenced` (and `ownerController.js` dish photo cleanup) to call `await env.R2_BUCKET.delete(key)` instead of `fs.unlinkSync`.

---

## 7. Environment Variable and Secrets Migration

| Variable | Current Location | Classification | Cloudflare Target |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` / `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_SSL` | `.env` / Render Env | **Requires configuration** | Replaced by **Hyperdrive binding** (`[[hyperdrive]] binding = "HYPERDRIVE"` in `wrangler.toml` pointing to Supabase). |
| `JWT_SECRET` | `.env` / Render Env | **Requires configuration** | `wrangler secret put JWT_SECRET` (remove `"fallback_secret"` fallback in production). |
| `OTP_HMAC_SECRET` | `.env` / Render Env | **Requires configuration** | `wrangler secret put OTP_HMAC_SECRET` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` | `.env` / Render Env | **Requires configuration** | `wrangler secret put ...` |
| `GMAIL_USER`, `GOOGLE_REDIRECT_URI` | `.env` / Render Env | **Requires configuration** | `wrangler.toml` `[vars]` (or `wrangler secret put`). |
| `APP_PUBLIC_URL` | Render Env | **Requires configuration** | Update to the new Workers custom domain/URL in `wrangler.toml` `[vars]`. |
| `APP_RELEASE_URL` | Render Env | **Requires configuration** | `wrangler.toml` `[vars]` (or serve directly from R2). |
| `PORT`, `NODE_ENV` | `.env` / Render Env | **Compatible** (obsolete) | Not needed in Cloudflare Workers (`PORT` is unused without `app.listen`). |

---

## 8. Background Task and WebSocket Compatibility

- **WebSockets / Socket.IO (`Compatible` — Not Used)**:
  - No WebSocket, `ws`, or `socket.io` usage exists anywhere in `backend/`.
- **Scheduled Jobs & Timers (`Compatible` — Not Used)**:
  - No `node-cron`, `setInterval`, or backend `setTimeout` jobs exist (`setTimeout` in `appController.js` is client-side browser `<script>` only).
- **Startup Background Task (`Requires architectural changes`)**:
  - `server.js` line 35 calls `translationService.backfillTranslations(db)` on startup, scanning 4 tables and upserting into `content_translations`. Running this on every Worker cold start would waste CPU/DB resources and could exceed Worker execution limits.
  - **Recommendation**: Move `backfillTranslations` to a standalone CLI script (run manually/CI when needed) or a dedicated **Cloudflare Cron Trigger** if periodic sync is desired.

---

## 9. Potential Production Risks

1. **CPU Time Limit with `bcrypt` (`Requires architectural changes` / `Needs further investigation`)**:
   - `ownerController.js` uses `bcrypt` cost factor `12` (lines 3075, 3292), and `authController.js`/`adminController.js` use cost `10`. Native `bcrypt` cannot run in Workers, and pure-JS `bcryptjs` at cost `12` can consume ~250–400ms+ of CPU time per hash/compare, risking Cloudflare Workers' **CPU time limit** (especially on the Workers Free plan: **10ms CPU**, Paid plan: **30s CPU**).
   - **Mitigation**: Workers Paid plan is strongly recommended if keeping `bcryptjs` at cost 10–12, or migrate new hashes to Web Crypto `PBKDF2` while supporting `bcryptjs` verification for existing Supabase `password_hash` values.
2. **Worker Bundle Size (`Requires code changes`)**:
   - `googleapis` is too large for Workers. Replacing it with `fetch()` to the Gmail REST API eliminates both bundle bloat and Node stream incompatibilities.
3. **Production Uploaded Images in Supabase (`Needs further investigation`)**:
   - If any live `users.avatar_url`, `restaurants.photo_url`, or `food_items.photo_url` rows in Supabase currently point to `/uploads/...` files stored on Render's filesystem, those files must be backed up and uploaded to R2 before switching DNS/API URLs.
4. **In-Memory Rate Limiters (`Requires architectural changes`)**:
   - `recoveryHits` and `testEmailRateMap` will not enforce cross-edge limits if left as JS `Map`s.
5. **58.6 MB APK Distribution (`Requires configuration`)**:
   - `app-release.apk` (~56 MB) cannot be bundled in a Worker script. Keep it in **GitHub Releases** (`APP_RELEASE_URL`) or upload it to **Cloudflare R2** and stream/redirect from there.

---

## 10. Recommended Migration Sequence

1. **Provision Cloudflare Infrastructure (No Production Impact)**:
   - Create Cloudflare R2 bucket (e.g., `dream-thali-uploads`).
   - Create Cloudflare Hyperdrive config pointing to the existing Supabase PostgreSQL database.
   - Audit live Supabase rows for any `/uploads/...` references and copy any existing Render disk images into R2 under matching keys (`uploads/...`).
2. **Replace Incompatible Subsystems in a Workers Branch**:
   - Swap `googleapis` → `fetch()` Gmail API client in `services/mailService.js`.
   - Swap `bcrypt` → `bcryptjs` (on Workers Paid plan) or Web Crypto `PBKDF2` + legacy `bcryptjs` verify.
   - Swap `jsonwebtoken` → `jose` (preserving exact payload & `tokenVersion` checks).
   - Swap `multer` + `fs` → Web `FormData` + `Uint8Array` magic-byte validation + R2 `put`/`get`/`delete`.
   - Replace Express routing in `server.js` + `routes/*` with Hono + request-scoped Hyperdrive `pg` helper.
   - Remove startup `backfillTranslations(db)` from request handler; keep as a standalone script.
   - Replace in-memory rate limiters with Cloudflare Rate Limiting / KV.
3. **Configure Secrets & Local Testing**:
   - Set all secrets via `wrangler secret put` and test locally with `wrangler dev` against a non-production database or read-only checks.
4. **Staging Verification & Cutover**:
   - Deploy to a `workers.dev` staging URL, run end-to-end API + upload + email + APK download tests, then switch traffic/DNS from Render to Cloudflare Workers.

---

## 11. Testing Plan

- **Unit & Integration Tests (Local `wrangler dev`)**:
  - `GET /api/health` and `GET /api/health/mail`
  - Auth flow: `POST /api/auth/register`, `POST /api/auth/login` (verifying existing Supabase `$2b$` password hashes), `GET /api/auth/me`, `POST /api/auth/forgot-password` (Gmail API via `fetch()`), `POST /api/auth/reset-password`
  - R2 Image Uploads & Retrieval:
    - Upload avatar (`POST /api/auth/profile/avatar`), restaurant photo (`POST /api/owner/restaurant/photo`, `POST /api/admin/restaurants/:id/photo`), dish photo (`POST /api/owner/catalogue/:id/photo`), and dual-file `POST /api/auth/register-owner`
    - Reject spoofed/non-image files via magic-byte validation and >5 MB files
    - Fetch uploaded images via `GET /uploads/...` and `GET /api/uploads/...`
    - Delete/replace images and verify `safeDeleteUploadIfUnreferenced` removes unreferenced R2 objects
  - Hyperdrive Transactions:
    - Customer order placement (`POST /api/customer/orders`), owner delivery/settlement (`POST /api/owner/orders/:id/deliver-cod`), and admin approval (`POST /api/admin/restaurants/:id/approve`)
  - APK Download:
    - `GET /api/app/version` and `GET /api/app/download` (one-shot HTML page + `?direct=1` R2 stream or `APP_RELEASE_URL` redirect)

---

## 12. Features That Cannot Safely Be Migrated Without Architectural Changes

1. **Multer Disk Uploads & Local Static File Serving** (`middlewares/upload.js`, `server.js` `/uploads`, `ownerController.js` `fs.unlinkSync`): Workers have no persistent local filesystem; must be re-architected to stream `FormData` buffers into **Cloudflare R2** and serve `/uploads/*` from R2.
2. **Native `bcrypt` C++ Password Hashing** (`authController.js`, `adminController.js`, `ownerController.js`): Native bindings do not run in Workers V8 isolates; must be replaced with `bcryptjs` (with Workers Paid CPU limits) or Web Crypto `PBKDF2` + legacy `$2b$` verification.
3. **In-Memory IP Rate Limiters** (`server.js` `testEmailRateMap`, `routes/auth.js` `recoveryHits`): Process-local `Map`s are not shared across Cloudflare edge isolates; must be moved to Cloudflare Rate Limiting bindings, KV, or Durable Objects.
4. **Module-Startup Translation Backfill** (`server.js` `translationService.backfillTranslations(db)`): Running a full-table scan and upsert at module initialization is unsafe in serverless request isolates; must be extracted to a standalone script or Cron Trigger.
5. **`googleapis` Heavy Client** (`services/mailService.js`): Must be replaced with lightweight `fetch()` calls to Google's OAuth 2.0 and Gmail REST endpoints to fit Workers bundle and runtime constraints.
