const http = require("http");
const {
  MAX_IMAGE_SIZE_BYTES,
  setR2BucketOverride,
  detectImageMagicTypeFromBytes,
  buildUploadObjectKey,
  uploadImageToR2,
  getImageFromR2,
  resolveSafeUploadKey,
  safeDeleteR2UploadIfUnreferenced,
} = require("../services/r2StorageService");

process.env.PORT = process.env.TEST_R2_PORT || "3497";
require("../server");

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

function createMockR2Bucket() {
  const store = new Map();
  return {
    store,
    async put(key, value, options = {}) {
      const bytes = value instanceof Uint8Array ? Buffer.from(value) : Buffer.from(value);
      store.set(key, {
        body: bytes,
        size: bytes.length,
        httpMetadata: options.httpMetadata || {},
      });
    },
    async head(key) {
      const item = store.get(key);
      if (!item) return null;
      return { key, size: item.size, httpMetadata: item.httpMetadata };
    },
    async get(key) {
      const item = store.get(key);
      if (!item) return null;
      return {
        key,
        size: item.size,
        httpMetadata: item.httpMetadata,
        body: new ReadableStream({
          start(controller) {
            controller.enqueue(new Uint8Array(item.body));
            controller.close();
          },
        }),
      };
    },
    async delete(key) {
      store.delete(key);
    },
  };
}

function makePngBuffer() {
  return Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
}

function makeJpegBuffer() {
  return Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);
}

function makeWebpBuffer() {
  return Buffer.from("RIFF\x24\x00\x00\x00WEBPVP8 ", "binary");
}

function multipartUpload(urlPath, fieldName, filename, fileBuffer, mimeType, token = null) {
  return new Promise((resolve, reject) => {
    const boundary = "----DreamThaliR2Test" + Math.random().toString(36).slice(2);
    const crlf = "\r\n";
    const header = Buffer.from(
      `--${boundary}${crlf}` +
        `Content-Disposition: form-data; name="${fieldName}"; filename="${filename}"${crlf}` +
        `Content-Type: ${mimeType}${crlf}${crlf}`
    );
    const footer = Buffer.from(`${crlf}--${boundary}--${crlf}`);
    const body = Buffer.concat([header, fileBuffer, footer]);

    const headers = {
      "Content-Type": `multipart/form-data; boundary=${boundary}`,
      "Content-Length": body.length,
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const req = http.request(
      {
        hostname: "localhost",
        port: Number(process.env.PORT),
        path: urlPath,
        method: "POST",
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const buf = Buffer.concat(chunks);
          let json = null;
          try {
            json = JSON.parse(buf.toString("utf8"));
          } catch (_) {}
          resolve({ status: res.statusCode, headers: res.headers, buffer: buf, json });
        });
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function httpRequest(method, urlPath) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "localhost",
        port: Number(process.env.PORT),
        path: urlPath,
        method,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const buf = Buffer.concat(chunks);
          let json = null;
          try {
            json = JSON.parse(buf.toString("utf8"));
          } catch (_) {}
          resolve({ status: res.statusCode, headers: res.headers, buffer: buf, json });
        });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

async function run() {
  console.log("\n=== Cloudflare R2 Storage Integration Tests ===\n");

  const mockR2 = createMockR2Bucket();
  setR2BucketOverride(mockR2);

  try {
    // 1. Magic-byte detection for JPEG, PNG, WebP, and rejection of spoofed content
    check(detectImageMagicTypeFromBytes(makeJpegBuffer())?.mimeType === "image/jpeg", "Detects JPEG magic bytes");
    check(detectImageMagicTypeFromBytes(makePngBuffer())?.mimeType === "image/png", "Detects PNG magic bytes");
    check(detectImageMagicTypeFromBytes(makeWebpBuffer())?.mimeType === "image/webp", "Detects WebP magic bytes");
    check(detectImageMagicTypeFromBytes(Buffer.from("not-an-image")) === null, "Rejects invalid magic bytes");

    // 2. Key structure matches spec: uploads/avatars/user_<id>_..., uploads/restaurants/restaurant_<id>_..., uploads/dishes/dish_<id>_...
    const avatarKey = buildUploadObjectKey({ folder: "avatars", entityPrefix: "user", entityId: 42, ext: ".jpg" });
    const restKey = buildUploadObjectKey({ folder: "restaurants", entityPrefix: "restaurant", entityId: 7, ext: ".png" });
    const dishKey = buildUploadObjectKey({ folder: "dishes", entityPrefix: "dish", entityId: 99, ext: ".webp" });
    check(
      avatarKey.key.startsWith("uploads/avatars/user_42_") && avatarKey.url === `/${avatarKey.key}`,
      "Avatar R2 key follows uploads/avatars/user_<id>_<unique>.jpg"
    );
    check(
      restKey.key.startsWith("uploads/restaurants/restaurant_7_") && restKey.url === `/${restKey.key}`,
      "Restaurant R2 key follows uploads/restaurants/restaurant_<id>_<unique>.png"
    );
    check(
      dishKey.key.startsWith("uploads/dishes/dish_99_") && dishKey.url === `/${dishKey.key}`,
      "Dish R2 key follows uploads/dishes/dish_<id>_<unique>.webp"
    );

    // 3. Path traversal prevention
    check(resolveSafeUploadKey("release-app", "app-release.apk") === null, "Blocks access to release-app via /uploads route");
    check(resolveSafeUploadKey("avatars", "../secret.txt") === null, "Blocks parent directory traversal in filename");
    check(resolveSafeUploadKey("avatars", "sub/file.jpg") === null, "Blocks nested slash in filename");

    // 4. Reject > 5 MB upload
    let oversizedRejected = false;
    try {
      await uploadImageToR2(
        mockR2,
        { buffer: Buffer.concat([makePngBuffer(), Buffer.alloc(MAX_IMAGE_SIZE_BYTES)]) },
        { folder: "dishes", entityPrefix: "dish", entityId: 1 }
      );
    } catch (err) {
      oversizedRejected = err.statusCode === 400;
    }
    check(oversizedRejected, "Rejects image larger than 5 MB");

    // 5. Reject spoofed file on POST /api/auth/avatar
    const spoofRes = await multipartUpload(
      "/api/auth/avatar",
      "avatar",
      "evil.jpg",
      Buffer.from("<html><script>alert(1)</script></html>"),
      "image/jpeg"
    );
    check(spoofRes.status === 400, "POST /api/auth/avatar rejects spoofed JPEG with 400");

    // 6. Valid avatar upload to R2 + retrieval via both /uploads/:folder/:file and /api/uploads/:folder/:file
    const pngBytes = makePngBuffer();
    const uploadRes = await multipartUpload("/api/auth/avatar", "avatar", "pic.png", pngBytes, "image/png");
    check(
      uploadRes.status === 201 &&
        uploadRes.json?.success === true &&
        typeof uploadRes.json?.avatar_url === "string" &&
        uploadRes.json.avatar_url.startsWith("/uploads/avatars/user_guest_"),
      "POST /api/auth/avatar uploads valid PNG to R2 and returns /uploads/avatars/... URL"
    );

    const getDirect = await httpRequest("GET", uploadRes.json.avatar_url);
    check(
      getDirect.status === 200 &&
        getDirect.headers["content-type"] === "image/png" &&
        String(getDirect.headers["cache-control"] || "").includes("max-age=") &&
        Buffer.compare(getDirect.buffer, pngBytes) === 0,
      "GET /uploads/avatars/:file retrieves exact image from R2 with Content-Type & Cache-Control"
    );

    const getApiPrefix = await httpRequest("GET", `/api${uploadRes.json.avatar_url}`);
    check(
      getApiPrefix.status === 200 && Buffer.compare(getApiPrefix.buffer, pngBytes) === 0,
      "GET /api/uploads/avatars/:file retrieves exact image from R2"
    );

    // 7. Missing image returns 404
    const missingImg = await httpRequest("GET", "/uploads/dishes/nonexistent_file.jpg");
    check(missingImg.status === 404, "Missing R2 image returns HTTP 404");

    // 8. Unauthorized upload/delete attempts return 401
    const unauthAvatar = await multipartUpload("/api/auth/profile/avatar", "avatar", "a.png", pngBytes, "image/png");
    const unauthOwnerRest = await multipartUpload("/api/owner/restaurant/photo", "photo", "r.png", pngBytes, "image/png");
    const unauthAdminRest = await multipartUpload("/api/admin/restaurants/1/photo", "photo", "r.png", pngBytes, "image/png");
    const unauthDish = await multipartUpload("/api/owner/catalogue/1/photo", "photo", "d.png", pngBytes, "image/png");
    const unauthDelete = await httpRequest("DELETE", "/api/auth/profile/avatar");
    check(
      unauthAvatar.status === 401 &&
        unauthOwnerRest.status === 401 &&
        unauthAdminRest.status === 401 &&
        unauthDish.status === 401 &&
        unauthDelete.status === 401,
      "Unauthenticated upload & delete routes return HTTP 401"
    );

    // 9. Reference-checked R2 deletion does NOT delete if DB still references the URL
    const uploadedKey = uploadRes.json.avatar_url.slice(1);
    const mockDbReferenced = { query: async () => ({ rowCount: 1 }) };
    await safeDeleteR2UploadIfUnreferenced(mockDbReferenced, mockR2, uploadRes.json.avatar_url);
    check(mockR2.store.has(uploadedKey), "safeDeleteR2UploadIfUnreferenced preserves R2 object when still referenced in DB");

    const mockDbUnreferenced = { query: async () => ({ rowCount: 0 }) };
    await safeDeleteR2UploadIfUnreferenced(mockDbUnreferenced, mockR2, uploadRes.json.avatar_url);
    check(!mockR2.store.has(uploadedKey), "safeDeleteR2UploadIfUnreferenced deletes R2 object when unreferenced in DB");

    // 10. Verify getImageFromR2 returns null for deleted object
    const deletedFetch = await getImageFromR2(mockR2, "avatars", uploadedKey.split("/").pop());
    check(deletedFetch === null, "Deleted R2 object is no longer retrievable");
  } finally {
    setR2BucketOverride(null);
  }

  console.log(`\n=== Results: ${passed} passed, ${failed} failed ===\n`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((err) => {
  console.error("Test suite error:", err);
  process.exit(1);
});
