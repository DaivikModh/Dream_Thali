# Dream Thali – Cloudflare Workers Deployment & Troubleshooting Guide

This guide covers Cloudflare account setup, Wrangler CLI, R2, Hyperdrive (Supabase PostgreSQL), secrets, local testing, staging deployment (`dream-thali-api-staging`), log viewing, and troubleshooting.

---

## 1. Cloudflare Account Setup

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Enable **Workers** (Workers Paid plan recommended for PBKDF2/bcrypt CPU headroom) and **R2 Object Storage**.

---

## 2. Wrangler Installation

Wrangler is available via `npx wrangler` (already tested with `4.174.0`):

```bash
cd backend
npm install
npx wrangler --version
```

---

## 3. Wrangler Login

Authenticate Wrangler with your Cloudflare account:

```bash
cd backend
npx wrangler login
npx wrangler whoami
```

---

## 4. R2 Bucket Configuration

`dream-thali-bucket` is already configured in `backend/wrangler.jsonc` under `R2_BUCKET`.

If you ever need to create or verify the bucket:

```bash
cd backend
npx wrangler r2 bucket list
# If missing:
npx wrangler r2 bucket create dream-thali-bucket
```

---

## 5. Hyperdrive Configuration (Existing Supabase PostgreSQL)

Hyperdrive config `dream-thali-db` (`6028cc63d582409b8001549f2d5604da`) is already created and bound in `backend/wrangler.jsonc` for both production and staging.

If you ever need to inspect or recreate it:

```bash
cd backend
npx wrangler hyperdrive list
npx wrangler hyperdrive create dream-thali-db --connection-string="postgresql://postgres.<ref>:<password>@<host>:5432/postgres"
```

---

## 6. Secret Configuration

Staging secrets (`JWT_SECRET`, `OTP_HMAC_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`) are already configured on `dream-thali-api-staging`, along with `RATE_LIMIT_KV` (`620ed2b3870b439ca194a7d8e97f220f`).

When ready for **production** (`dream-thali-api`) in Phase 4, run:

```bash
cd backend
npx wrangler kv namespace create RATE_LIMIT_KV
npx wrangler secret put JWT_SECRET
npx wrangler secret put OTP_HMAC_SECRET
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
npx wrangler secret put GOOGLE_REFRESH_TOKEN
```

---

## 7. Local Development

Provide a local PostgreSQL connection string so Wrangler can emulate Hyperdrive:

```powershell
# PowerShell
cd backend
$env:CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="postgres://postgres:your_password@127.0.0.1:5432/tiffin_db"
npx wrangler dev --port 8787
```

---

## 8. Local Testing

Run all automated test suites:

```bash
cd backend
npm run test:worker
npm run test:r2
npm run test:app
npm run test:mail
```

Smoke-test the local Worker:

```bash
curl -i http://127.0.0.1:8787/api/health
curl -i http://127.0.0.1:8787/api/health/db
curl -i http://127.0.0.1:8787/api/health/mail
curl -i http://127.0.0.1:8787/api/app/version
```

---

## 9. Staging Deployment

1. Verify the staging bundle compiles cleanly:

```bash
cd backend
npx wrangler deploy --env staging --dry-run
```

2. Deploy to staging (`dream-thali-api-staging`):

```bash
cd backend
npx wrangler deploy --env staging
```

3. Verify the deployed staging URL (`https://dream-thali-api-staging.<your-subdomain>.workers.dev`):

```bash
curl -i https://dream-thali-api-staging.<your-subdomain>.workers.dev/api/health
curl -i https://dream-thali-api-staging.<your-subdomain>.workers.dev/api/health/db
curl -i https://dream-thali-api-staging.<your-subdomain>.workers.dev/api/health/mail
curl -i https://dream-thali-api-staging.<your-subdomain>.workers.dev/api/app/version
```

---

## 10. How to View Worker Logs

Stream real-time logs from the staging Worker:

```bash
cd backend
npx wrangler tail --env staging
```

---

## 11. Common Deployment Errors

- **`When developing locally, you should use a local Postgres connection string to emulate Hyperdrive`**: Set `$env:CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE` before running `npx wrangler dev`.
- **Hyperdrive deploy error (`REPLACE_WITH_YOUR_HYPERDRIVE_CONFIG_ID`)**: Run `npx wrangler hyperdrive create ...` and replace the placeholder ID in `backend/wrangler.jsonc`.
- **503 on `/api/health/db`**: Check that your Supabase connection string in Hyperdrive is valid and SSL/IPv4 is reachable.
- **503 on `/api/health/mail`**: Ensure `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REFRESH_TOKEN` are set via `wrangler secret put`.
- **CPU limit exceeded on legacy `$2b$` login**: Upgrade to the Workers Paid plan (30s CPU) or reset the legacy user's password once to store a PBKDF2 hash.

---

## 12. How to Update the APK

Upload `backend/release app/app-release.apk` to `dream-thali-bucket`:

```bash
cd backend
npx wrangler r2 object put "dream-thali-bucket/release-app/app-release.apk" --file="release app/app-release.apk" --content-type="application/vnd.android.package-archive" --remote
```
