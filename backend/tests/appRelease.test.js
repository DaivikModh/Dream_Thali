const http = require("http");
const crypto = require("crypto");

// Use an isolated port so tests never collide with a running dev server
process.env.PORT = process.env.TEST_APP_PORT || "3499";

const app = require("../server");
const { setR2BucketOverride, APK_R2_KEY } = require("../services/r2StorageService");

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

function httpGet(urlPath, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.get(
      {
        hostname: "localhost",
        port: Number(process.env.PORT),
        path: urlPath,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const buffer = Buffer.concat(chunks);
          let json = null;
          try {
            json = JSON.parse(buffer.toString("utf8"));
          } catch (_) {}
          resolve({
            status: res.statusCode,
            headers: res.headers,
            buffer,
            json,
          });
        });
      }
    );
    req.on("error", reject);
  });
}

async function run() {
  console.log("\n=== R2-Backed Public APK Download & Version Endpoint Tests ===\n");

  const origReleaseUrl = process.env.APP_RELEASE_URL;
  delete process.env.APP_RELEASE_URL;
  const mockR2 = createMockR2Bucket();
  setR2BucketOverride(mockR2);

  try {
    // 1. Existing API health check still works
    const healthRes = await httpGet("/api/health");
    check(
      healthRes.status === 200 && healthRes.json?.status === "healthy",
      "Existing /api/health endpoint continues working"
    );

    // 2. Missing APK in R2 & no APP_RELEASE_URL: /api/app/version reports unavailable
    const versionMissing = await httpGet("/api/app/version");
    check(
      versionMissing.status === 200 &&
        versionMissing.json?.success === true &&
        versionMissing.json?.available === false &&
        versionMissing.json?.message === "No app release is currently available.",
      "GET /api/app/version reports unavailable when APK is missing from R2"
    );

    // 3. Missing APK: /api/app/download returns 404 without leaking paths
    const downloadMissing = await httpGet("/api/app/download");
    check(
      downloadMissing.status === 404 &&
        downloadMissing.json?.success === false &&
        downloadMissing.json?.message === "The latest app release is currently unavailable.",
      "GET /api/app/download returns 404 when APK is missing from R2"
    );

    // 3b. Missing R2 APK + valid APP_RELEASE_URL -> redirects & reports available
    process.env.APP_RELEASE_URL = "https://github.com/example/snaporder/releases/download/v1.0.0/app-release.apk";
    const versionRemote = await httpGet("/api/app/version");
    check(
      versionRemote.status === 200 &&
        versionRemote.json?.success === true &&
        versionRemote.json?.available === true &&
        versionRemote.json?.fileName === "app-release.apk" &&
        versionRemote.json?.downloadUrl === "/api/app/download",
      "GET /api/app/version reports available when APP_RELEASE_URL fallback is set"
    );

    const downloadRemote = await httpGet("/api/app/download");
    check(
      downloadRemote.status === 302 &&
        downloadRemote.headers["location"] === process.env.APP_RELEASE_URL,
      "GET /api/app/download redirects (302) to APP_RELEASE_URL when R2 does not contain APK"
    );

    // 3c. Invalid APP_RELEASE_URL is ignored safely
    process.env.APP_RELEASE_URL = "javascript:alert(1)";
    const downloadInvalidUrl = await httpGet("/api/app/download");
    check(
      downloadInvalidUrl.status === 404,
      "GET /api/app/download rejects non-http(s) APP_RELEASE_URL and returns 404"
    );

    // 3d. Browser navigation (Accept: text/html) with APP_RELEASE_URL serves one-shot auto-close page
    process.env.APP_RELEASE_URL = "https://github.com/example/snaporder/releases/download/v1.0.0/app-release.apk";
    const browserPage = await httpGet("/api/app/download", {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    });
    const browserHtml = browserPage.buffer.toString("utf8");
    check(
      browserPage.status === 200 &&
        String(browserPage.headers["content-type"] || "").includes("text/html") &&
        browserPage.headers["cache-control"] === "no-store" &&
        browserHtml.includes("sessionStorage") &&
        browserHtml.includes("window.close()") &&
        browserHtml.includes("/api/app/download?direct=1"),
      "Browser navigation to /api/app/download serves one-shot HTML page with sessionStorage guard and window.close()"
    );

    const browserDirect = await httpGet("/api/app/download?direct=1", {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    });
    check(
      browserDirect.status === 302 &&
        browserDirect.headers["location"] === process.env.APP_RELEASE_URL,
      "GET /api/app/download?direct=1 bypasses HTML wrapper and redirects to APP_RELEASE_URL"
    );
    delete process.env.APP_RELEASE_URL;

    // 4. Upload a 2MB APK into mock R2 under release-app/app-release.apk
    const sampleSize = 2 * 1024 * 1024;
    const sampleBytes = crypto.randomBytes(sampleSize);
    await mockR2.put(APK_R2_KEY, sampleBytes, {
      httpMetadata: { contentType: "application/vnd.android.package-archive" },
    });

    // 5. Available APK in R2: /api/app/version
    const versionAvail = await httpGet("/api/app/version");
    check(
      versionAvail.status === 200 &&
        versionAvail.json?.success === true &&
        versionAvail.json?.available === true &&
        versionAvail.json?.fileName === "app-release.apk" &&
        versionAvail.json?.fileSize === sampleSize &&
        versionAvail.json?.downloadUrl === "/api/app/download" &&
        versionAvail.json?.version === undefined,
      "GET /api/app/version reports available R2 APK metadata without inventing version"
    );

    // 6. Available APK in R2: /api/app/download streams exact bytes without auth
    const downloadOk = await httpGet("/api/app/download");
    check(
      downloadOk.status === 200 &&
        downloadOk.headers["content-type"] === "application/vnd.android.package-archive" &&
        downloadOk.headers["content-disposition"] === 'attachment; filename="app-release.apk"' &&
        Number(downloadOk.headers["content-length"]) === sampleSize &&
        Buffer.compare(downloadOk.buffer, sampleBytes) === 0,
      "GET /api/app/download streams exact R2 APK with required headers and no auth"
    );

    // 7. Query parameter / path traversal attempt cannot serve another R2 key
    const traversalAttempt = await httpGet("/api/app/download?file=../../.env&path=../server.js");
    check(
      traversalAttempt.status === 200 &&
        Buffer.compare(traversalAttempt.buffer, sampleBytes) === 0,
      "Query/path parameters are ignored and only fixed release-app/app-release.apk is served"
    );
  } finally {
    setR2BucketOverride(null);
    if (origReleaseUrl !== undefined) {
      process.env.APP_RELEASE_URL = origReleaseUrl;
    } else {
      delete process.env.APP_RELEASE_URL;
    }
  }

  console.log(`\n=== Results: ${passed} passed, ${failed} failed ===\n`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((err) => {
  console.error("Test suite error:", err);
  process.exit(1);
});
