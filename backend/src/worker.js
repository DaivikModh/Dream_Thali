const {
  getImageFromR2,
  headApkFromR2,
  getApkFromR2,
} = require("../services/r2StorageService");
const {
  APK_FILENAME,
  getConfiguredReleaseUrl,
  renderOneShotDownloadPage,
} = require("../controllers/appController");

function withCors(headers = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    ...headers,
  };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: withCors({ "Content-Type": "application/json; charset=utf-8" }),
  });
}

function isWorkerBrowserPageRequest(request, url) {
  if (url.searchParams.get("direct") === "1" || url.searchParams.get("raw") === "1") {
    return false;
  }
  const accept = request.headers.get("accept") || "";
  return accept.includes("text/html");
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: withCors() });
    }

    const url = new URL(request.url);
    const pathname = url.pathname;

    // 1. Health check
    if (request.method === "GET" && pathname === "/api/health") {
      return jsonResponse({
        status: "healthy",
        timestamp: new Date().toISOString(),
        service: "Dream Thali API (Cloudflare Workers)",
      });
    }

    // 2. R2-backed image retrieval: GET /uploads/:folder/:file and GET /api/uploads/:folder/:file
    if (request.method === "GET") {
      const uploadMatch = pathname.match(/^\/(?:api\/)?uploads\/([^/]+)\/([^/]+)$/);
      if (uploadMatch) {
        const folder = decodeURIComponent(uploadMatch[1]);
        const file = decodeURIComponent(uploadMatch[2]);
        const result = await getImageFromR2(env.R2_BUCKET, folder, file);
        if (!result || !result.object) {
          return jsonResponse({ success: false, message: "Image not found" }, 404);
        }

        const headers = withCors({
          "Content-Type": result.contentType,
          "Cache-Control": result.cacheControl,
        });
        if (typeof result.object.size === "number") {
          headers["Content-Length"] = String(result.object.size);
        }
        return new Response(result.object.body, { status: 200, headers });
      }
    }

    // 3. Public APK version check: GET /api/app/version
    if (request.method === "GET" && pathname === "/api/app/version") {
      const r2Head = await headApkFromR2(env.R2_BUCKET);
      if (r2Head) {
        return jsonResponse({
          success: true,
          available: true,
          fileName: APK_FILENAME,
          fileSize: r2Head.size,
          downloadUrl: "/api/app/download",
        });
      }

      const releaseUrl = getConfiguredReleaseUrl(env);
      if (releaseUrl) {
        return jsonResponse({
          success: true,
          available: true,
          fileName: APK_FILENAME,
          downloadUrl: "/api/app/download",
        });
      }

      return jsonResponse({
        success: true,
        available: false,
        message: "No app release is currently available.",
      });
    }

    // 4. Public APK download: GET /api/app/download
    if (request.method === "GET" && pathname === "/api/app/download") {
      const r2Head = await headApkFromR2(env.R2_BUCKET);
      const releaseUrl = !r2Head ? getConfiguredReleaseUrl(env) : null;

      if (!r2Head && !releaseUrl) {
        return jsonResponse(
          { success: false, message: "The latest app release is currently unavailable." },
          404
        );
      }

      if (isWorkerBrowserPageRequest(request, url)) {
        return new Response(renderOneShotDownloadPage(), {
          status: 200,
          headers: withCors({
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
          }),
        });
      }

      if (!r2Head && releaseUrl) {
        return Response.redirect(releaseUrl, 302);
      }

      const r2Obj = await getApkFromR2(env.R2_BUCKET);
      if (!r2Obj || !r2Obj.body) {
        return jsonResponse(
          { success: false, message: "The latest app release is currently unavailable." },
          404
        );
      }

      const headers = withCors({
        "Content-Type": "application/vnd.android.package-archive",
        "Content-Disposition": `attachment; filename="${APK_FILENAME}"`,
      });
      if (typeof r2Obj.size === "number") {
        headers["Content-Length"] = String(r2Obj.size);
      }
      return new Response(r2Obj.body, { status: 200, headers });
    }

    return jsonResponse(
      {
        success: false,
        message: "Route not yet migrated to Cloudflare Workers entry point (Phase 2).",
      },
      501
    );
  },
};
