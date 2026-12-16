# Dream Thali – Flutter API Compatibility Report

This report compares the original Render (Node.js + Express) backend API contracts against the migrated Cloudflare Workers (Hono + Hyperdrive + R2) backend in `backend/src/honoApp.js`.

---

## 1. Summary

**Result: 100% Flutter API-compatible.** No changes to `mobile_frontend/` are required other than switching `API_BASE_URL` when ready in Phase 4.

- All HTTP methods, endpoint paths, request body fields, multipart field names (`avatar`, `photo`, `restaurant_photo`), Authorization headers (`Bearer <jwt>`), JSON response shapes, HTTP status codes, image URL paths (`/uploads/...`), and APK download routes remain unchanged.

---

## 2. Endpoint-by-Endpoint Comparison

| Area | Endpoint(s) | Method(s) | Auth / Role | Migrated Status & Contract Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Health & Diagnostics** | `/api/health`, `/api/health/mail`, `/api/health/test-email`, `/api/test-email` | `GET` | Public | Preserved identically. Added `GET /api/health/db` for Hyperdrive + Supabase connectivity verification. |
| **Recovery Page** | `/recovery` | `GET` | Public | Preserved identical HTML response. |
| **App Release (APK)** | `/api/app/version`, `/api/app/download` | `GET` | Public | Preserved identical JSON/headers/one-shot browser HTML + `?direct=1` behavior; backed by R2 `release-app/app-release.apk` with `APP_RELEASE_URL` redirect fallback. |
| **Image Retrieval** | `/uploads/:folder/:file`, `/api/uploads/:folder/:file` | `GET` | Public | Preserved identical URL paths; served from R2 `uploads/<folder>/<file>` with `Content-Type`, `Cache-Control`, and `404` on missing objects. |
| **Auth & Profile** | `/api/auth/register`, `/api/auth/register-owner`, `/api/auth/login`, `/api/auth/me`, `/api/auth/profile`, `/api/auth/avatar`, `/api/auth/profile/avatar`, `/api/auth/email/send-otp`, `/api/auth/email/verify-otp`, `/api/auth/forgot-password`, `/api/auth/reset-password` | `GET`, `POST`, `PUT`, `DELETE` | Public / JWT | Preserved all paths, multipart field names (`avatar`, `restaurant_photo`), JWT claims (`{ userId, role, tokenVersion }`), `token_version` checks, and `is_active` checks. |
| **Admin** | `/api/admin/restaurants`, `/api/admin/restaurants/:id`, `/api/admin/restaurants/:id/photo`, `/api/admin/restaurants/:id/reset-owner-password`, `/api/admin/restaurants/:id/approve`, `/api/admin/restaurants/:id/status`, `/api/admin/restaurants/:id/verify-upi`, `/api/admin/stats` | `GET`, `POST`, `PUT`, `DELETE` | JWT + `admin` | Preserved identically; restaurant photo uploads/deletions use R2 (`photo` field). |
| **Owner & Staff** | `/api/owner/restaurant*`, `/api/owner/addon-categories*`, `/api/owner/categories*`, `/api/owner/catalogue*`, `/api/owner/templates*`, `/api/owner/menus*`, `/api/owner/customers*`, `/api/owner/orders*`, `/api/owner/upi-notification-event`, `/api/owner/staff*`, `/api/owner/reports*` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` | JWT + `owner`/`manager`/`rider` | Preserved all 40+ routes, role guards, transactions, and R2 dish/restaurant photo handling (`photo` field). |
| **Customer** | `/api/customer/restaurant`, `/api/customer/approved-restaurants`, `/api/customer/link-restaurant`, `/api/customer/addresses*`, `/api/customer/menu/today`, `/api/customer/orders*` | `GET`, `POST`, `PUT`, `DELETE` | JWT + `customer` | Preserved identically. |
| **Notifications** | `/api/notifications`, `/api/notifications/:id/read`, `/api/notifications/read-all`, `/api/notifications/device-token` | `GET`, `POST`, `PATCH` | JWT | Preserved identically. |

---

## 3. Unavoidable Infrastructure Differences

1. **Old Render Local Images**: Any `/uploads/...` images created on Render's ephemeral disk prior to R2 migration are not automatically present in `dream-thali-bucket`. Requesting them returns a clean `404` JSON response (`{ "success": false, "message": "Image not found" }`) so the Flutter app falls back to its default placeholder without crashing.
2. **Legacy `$2b$` Password Upgrade**: Existing users with `$2b$` bcrypt hashes are verified via `bcryptjs` and transparently upgraded to `pbkdf2_sha256$100000$...` on successful login. On the Workers Free plan (10ms CPU limit), cost-12 bcrypt verification may hit CPU limits; Workers Paid plan (30s CPU limit) or a one-time password reset resolves this.
3. **Distributed Rate Limiting**: Production rate limiting on `/api/auth/forgot-password`, `/api/auth/reset-password`, `/api/test-email`, and `/api/health/test-email` requires binding `RATE_LIMIT_KV` or `RATE_LIMITER` in `backend/wrangler.jsonc`.
