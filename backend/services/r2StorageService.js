const crypto = require("crypto");
const { getEnv } = require("../utils/runtimeEnv");

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_UPLOAD_FOLDERS = new Set(["avatars", "restaurants", "dishes"]);
const SAFE_FILENAME_REGEX = /^[a-zA-Z0-9._-]+$/;
const APK_R2_KEY = "release-app/app-release.apk";

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const EXT_TO_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

let r2BucketOverride = null;

function setR2BucketOverride(bucket) {
  r2BucketOverride = bucket || null;
}

function getR2Bucket(reqOrEnv) {
  if (reqOrEnv && reqOrEnv.R2_BUCKET) return reqOrEnv.R2_BUCKET;
  if (reqOrEnv && reqOrEnv.r2Bucket) return reqOrEnv.r2Bucket;
  if (r2BucketOverride) return r2BucketOverride;
  const runtimeEnv = getEnv();
  if (runtimeEnv && runtimeEnv.R2_BUCKET) return runtimeEnv.R2_BUCKET;
  if (typeof globalThis !== "undefined" && globalThis.__R2_BUCKET__) {
    return globalThis.__R2_BUCKET__;
  }
  return null;
}

/**
 * Inspects file header magic bytes to verify actual image content (JPEG, PNG, WebP).
 * Accepts Uint8Array or Buffer. Returns { mimeType, ext } or null if invalid.
 */
function detectImageMagicTypeFromBytes(bytes) {
  if (!bytes || bytes.length < 3) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { mimeType: "image/jpeg", ext: ".jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { mimeType: "image/png", ext: ".png" };
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { mimeType: "image/webp", ext: ".webp" };
  }

  return null;
}

function generateUniqueSuffix() {
  if (typeof crypto.randomUUID === "function") {
    return `${Date.now()}_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
  }
  return `${Date.now()}_${crypto.randomBytes(6).toString("hex")}`;
}

/**
 * Builds a validated R2 object key and matching /uploads/... URL path.
 */
function buildUploadObjectKey({ folder, entityPrefix, entityId, ext }) {
  if (!ALLOWED_UPLOAD_FOLDERS.has(folder)) {
    throw new Error("Invalid upload folder");
  }
  const safePrefix = String(entityPrefix || "item").replace(/[^a-zA-Z0-9_-]/g, "");
  const safeId =
    entityId !== undefined && entityId !== null && String(entityId).trim() !== ""
      ? String(entityId).replace(/[^a-zA-Z0-9_-]/g, "")
      : "temp";
  const safeExt = MIME_TO_EXT[EXT_TO_MIME[ext]] || ".jpg";
  const filename = `${safePrefix}_${safeId}_${generateUniqueSuffix()}${safeExt}`;
  const key = `uploads/${folder}/${filename}`;
  return { key, filename, url: `/${key}` };
}

/**
 * Converts a Web File/Blob or Multer memory file ({ buffer }) to Uint8Array.
 */
async function extractFileBytes(file) {
  if (!file) return null;
  if (file.buffer) {
    return file.buffer instanceof Uint8Array ? file.buffer : new Uint8Array(file.buffer);
  }
  if (typeof file.arrayBuffer === "function") {
    const ab = await file.arrayBuffer();
    return new Uint8Array(ab);
  }
  return null;
}

/**
 * Validates size & magic bytes, then uploads an image to Cloudflare R2.
 */
async function uploadImageToR2(r2Bucket, file, { folder, entityPrefix, entityId }) {
  if (!r2Bucket) {
    const err = new Error("R2 storage binding (R2_BUCKET) is not configured");
    err.statusCode = 503;
    throw err;
  }

  const bytes = await extractFileBytes(file);
  if (!bytes || bytes.byteLength === 0) {
    const err = new Error("No image file provided");
    err.statusCode = 400;
    throw err;
  }

  if (bytes.byteLength > MAX_IMAGE_SIZE_BYTES) {
    const err = new Error("Image is too large. Maximum allowed size is 5 MB.");
    err.statusCode = 400;
    throw err;
  }

  const detected = detectImageMagicTypeFromBytes(bytes);
  if (!detected) {
    const err = new Error("Invalid image file content. Only JPEG, PNG, and WebP images are allowed.");
    err.statusCode = 400;
    throw err;
  }

  const { key, filename, url } = buildUploadObjectKey({
    folder,
    entityPrefix,
    entityId,
    ext: detected.ext,
  });

  await r2Bucket.put(key, bytes, {
    httpMetadata: {
      contentType: detected.mimeType,
      cacheControl: "public, max-age=31536000, immutable",
    },
  });

  return {
    key,
    filename,
    url,
    contentType: detected.mimeType,
    size: bytes.byteLength,
  };
}

/**
 * Validates folder + filename against path traversal and returns the R2 key, or null if invalid.
 */
function resolveSafeUploadKey(folder, filename) {
  if (!ALLOWED_UPLOAD_FOLDERS.has(folder)) return null;
  if (!filename || typeof filename !== "string") return null;
  if (!SAFE_FILENAME_REGEX.test(filename) || filename.includes("..")) return null;
  return `uploads/${folder}/${filename}`;
}

/**
 * Converts a stored /uploads/<folder>/<filename> URL path into an R2 key safely.
 */
function r2KeyFromUploadUrl(urlPath) {
  if (!urlPath || typeof urlPath !== "string") return null;
  const match = urlPath.match(/^\/uploads\/(avatars|restaurants|dishes)\/([a-zA-Z0-9._-]+)$/);
  if (!match) return null;
  const [, folder, filename] = match;
  return resolveSafeUploadKey(folder, filename);
}

function inferContentTypeFromFilename(filename) {
  const lower = String(filename || "").toLowerCase();
  const dotIdx = lower.lastIndexOf(".");
  if (dotIdx === -1) return "application/octet-stream";
  return EXT_TO_MIME[lower.slice(dotIdx)] || "application/octet-stream";
}

async function getImageFromR2(r2Bucket, folder, filename) {
  const key = resolveSafeUploadKey(folder, filename);
  if (!key || !r2Bucket) return null;
  const obj = await r2Bucket.get(key);
  if (!obj) return null;
  return {
    key,
    object: obj,
    contentType: obj.httpMetadata?.contentType || inferContentTypeFromFilename(filename),
    cacheControl: obj.httpMetadata?.cacheControl || "public, max-age=31536000, immutable",
  };
}

async function deleteR2ObjectByUrl(r2Bucket, urlPath) {
  if (!r2Bucket) return;
  const key = r2KeyFromUploadUrl(urlPath);
  if (!key) return;
  try {
    await r2Bucket.delete(key);
  } catch (err) {
    console.error("R2 delete error:", err.message);
  }
}

/**
 * Deletes an uploaded /uploads/... object from R2 only if no database record still references it.
 */
async function safeDeleteR2UploadIfUnreferenced(db, r2Bucket, urlPath) {
  if (!urlPath || typeof urlPath !== "string" || !urlPath.startsWith("/uploads/")) {
    return;
  }

  try {
    const refCheck = await db.query(
      `SELECT 1 FROM users WHERE avatar_url = $1
       UNION ALL
       SELECT 1 FROM restaurants WHERE photo_url = $1 OR logo_url = $1
       UNION ALL
       SELECT 1 FROM food_items WHERE photo_url = $1
       LIMIT 1`,
      [urlPath]
    );

    if (refCheck.rowCount === 0) {
      await deleteR2ObjectByUrl(r2Bucket, urlPath);
    }
  } catch (err) {
    console.error("safeDeleteR2UploadIfUnreferenced error:", err);
  }
}

async function headApkFromR2(r2Bucket) {
  if (!r2Bucket) return null;
  if (typeof r2Bucket.head === "function") {
    return r2Bucket.head(APK_R2_KEY);
  }
  const obj = await r2Bucket.get(APK_R2_KEY);
  return obj || null;
}

async function getApkFromR2(r2Bucket) {
  if (!r2Bucket) return null;
  return r2Bucket.get(APK_R2_KEY);
}

module.exports = {
  MAX_IMAGE_SIZE_BYTES,
  ALLOWED_UPLOAD_FOLDERS,
  APK_R2_KEY,
  setR2BucketOverride,
  getR2Bucket,
  detectImageMagicTypeFromBytes,
  buildUploadObjectKey,
  uploadImageToR2,
  resolveSafeUploadKey,
  r2KeyFromUploadUrl,
  getImageFromR2,
  deleteR2ObjectByUrl,
  safeDeleteR2UploadIfUnreferenced,
  headApkFromR2,
  getApkFromR2,
};
