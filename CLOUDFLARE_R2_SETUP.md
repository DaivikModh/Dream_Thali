# Dream Thali – Cloudflare R2 Storage Setup Guide

This guide explains how to create your Cloudflare R2 bucket, bind it to the Dream Thali Worker, upload the Android APK, and test image uploads.

---

## 1. Create the R2 Bucket in Cloudflare

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. In the left sidebar, go to **R2 Object Storage** → **Overview**.
3. Click **Create bucket**.
4. Enter the bucket name: `dream-thali-bucket` (matching `backend/wrangler.toml`).
5. Choose **Automatic** location (or the region closest to your Supabase database) and click **Create bucket**.
6. Keep **Public Access** disabled — the bucket stays private by default, and the Worker serves `/uploads/*` and `/api/app/download` securely.

*(Alternative via Wrangler CLI)*:

```bash
cd backend
npx wrangler r2 bucket create dream-thali-bucket
```

---

## 2. Verify the `R2_BUCKET` Binding in Wrangler

`backend/wrangler.toml` is already configured with:

```toml
[[r2_buckets]]
binding = "R2_BUCKET"
bucket_name = "dream-thali-bucket"
```

The Worker accesses the bucket via `env.R2_BUCKET` with no hardcoded credentials or S3 keys.

---

## 3. Configure Wrangler & Authenticate

1. Install Wrangler (if not already installed globally) or use `npx wrangler`:

```bash
cd backend
npx wrangler login
```

2. Configure runtime secrets (do **not** put secrets in `wrangler.toml`):

```bash
npx wrangler secret put JWT_SECRET
npx wrangler secret put OTP_HMAC_SECRET
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
npx wrangler secret put GOOGLE_REFRESH_TOKEN
```

3. Optionally set `APP_RELEASE_URL` in `backend/wrangler.toml` under `[vars]` as a fallback if `release-app/app-release.apk` is not in R2.

---

## 4. Upload the Android APK to R2

Upload `backend/release app/app-release.apk` to the R2 key `release-app/app-release.apk` (note the `--remote` flag so it uploads to your live Cloudflare R2 bucket rather than local Wrangler dev storage):

```bash
cd backend
npx wrangler r2 object put "dream-thali-bucket/release-app/app-release.apk" --file="release app/app-release.apk" --content-type="application/vnd.android.package-archive" --remote
```

Verify it is available:

- `GET /api/app/version` → returns `"available": true`, `"fileName": "app-release.apk"`, and `"fileSize"`.
- `GET /api/app/download?direct=1` → streams `app-release.apk` directly from R2.

---

## 5. Test Image Uploads & Retrieval

Run the local automated R2 storage & Worker test suite:

```bash
cd backend
node tests/r2Storage.test.js
node tests/appRelease.test.js
```

To test locally with Wrangler dev:

```bash
cd backend
npx wrangler dev
```

Then test image retrieval or APK download against `http://127.0.0.1:8787`:

```bash
curl -i http://127.0.0.1:8787/api/health
curl -i http://127.0.0.1:8787/api/app/version
```

---

## 6. Deploy the Worker

> **Note:** Before deploying the full API to Cloudflare Workers in production, complete Phase 2 (migrating `bcrypt` and `googleapis` and connecting `HYPERDRIVE` in `wrangler.toml`).

When ready to deploy the Worker:

```bash
cd backend
npx wrangler deploy
```
