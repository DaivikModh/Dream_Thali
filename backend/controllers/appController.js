const path = require("path");
const fs = require("fs");

const RELEASE_DIR = path.resolve(__dirname, "..", "release app");
const APK_FILENAME = "app-release.apk";
const APK_PATH = path.join(RELEASE_DIR, APK_FILENAME);

/**
 * Inspects the fixed release APK file without exposing filesystem paths.
 * Returns fs.Stats if the file exists and is a regular file, or null if absent.
 */
async function getApkStats() {
  try {
    const stats = await fs.promises.stat(APK_PATH);
    if (!stats.isFile()) {
      return null;
    }
    await fs.promises.access(APK_PATH, fs.constants.R_OK);
    return stats;
  } catch (err) {
    if (err && (err.code === "ENOENT" || err.code === "ENOTDIR")) {
      return null;
    }
    throw err;
  }
}

/**
 * Reads and validates an optional external APK release URL (e.g. GitHub Release asset).
 * Returns a normalized http/https URL string, or null if unset/invalid.
 */
function getConfiguredReleaseUrl() {
  const raw = String(process.env.APP_RELEASE_URL || "").trim();
  if (!raw) {
    return null;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.toString();
  } catch (_) {
    return null;
  }
}

/**
 * GET /api/app/version
 * Public endpoint returning availability and metadata for the latest APK release.
 */
exports.getAppVersion = async (req, res) => {
  try {
    const stats = await getApkStats();
    if (stats) {
      return res.status(200).json({
        success: true,
        available: true,
        fileName: APK_FILENAME,
        fileSize: stats.size,
        downloadUrl: "/api/app/download",
      });
    }

    const releaseUrl = getConfiguredReleaseUrl();
    if (releaseUrl) {
      return res.status(200).json({
        success: true,
        available: true,
        fileName: APK_FILENAME,
        downloadUrl: "/api/app/download",
      });
    }

    return res.status(200).json({
      success: true,
      available: false,
      message: "No app release is currently available.",
    });
  } catch (err) {
    console.error("Failed to check app release status:", err.code || err.message);
    return res.status(500).json({
      success: false,
      message: "Unable to check app release status.",
    });
  }
};

/**
 * Returns true when the request is a browser page navigation (prefers text/html)
 * rather than a direct/programmatic download request (?direct=1 or non-HTML client).
 */
function isBrowserPageRequest(req) {
  if (req.query.direct === "1" || req.query.raw === "1") {
    return false;
  }
  const accept = String(req.headers.accept || "");
  return accept.includes("text/html");
}

/**
 * Renders a lightweight one-shot download page that:
 * 1. Triggers the APK download exactly once per tab session (via sessionStorage)
 * 2. Attempts to auto-close the tab once the download starts
 * 3. Shows a clean fallback message + manual retry button if the browser blocks window.close()
 */
function renderOneShotDownloadPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dream Thali — Downloading App</title>
  <style>
    body { font-family: Arial, sans-serif; background: #fff9f6; color: #222; margin: 0; padding: 32px 16px; display: flex; justify-content: center; align-items: center; min-height: 85vh; }
    .card { max-width: 440px; width: 100%; background: #fff; border: 1px solid #f0dfd6; border-radius: 14px; padding: 28px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); text-align: center; }
    h1 { color: #FF6B2C; font-size: 22px; margin-top: 0; }
    p { line-height: 1.5; color: #444; font-size: 15px; }
    .btn { display: inline-block; margin-top: 14px; padding: 12px 22px; background: #FF6B2C; color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; }
    .note { margin-top: 16px; font-size: 13px; color: #777; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Dream Thali App</h1>
    <p id="status">Starting your download...</p>
    <a id="manual-link" class="btn" href="/api/app/download?direct=1" download="app-release.apk">Download APK</a>
    <p class="note">Once the download begins, you can safely close this tab.</p>
  </div>
  <script>
    (function () {
      var key = "dream_thali_apk_download_started";
      var statusEl = document.getElementById("status");
      var directUrl = "/api/app/download?direct=1";

      function startDownloadOnce() {
        var link = document.createElement("a");
        link.href = directUrl;
        link.setAttribute("download", "app-release.apk");
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        startDownloadOnce();
        statusEl.textContent = "Your download has started. Open app-release.apk from your notifications or Downloads folder to install.";
        setTimeout(function () {
          try {
            window.close();
          } catch (_) {}
        }, 1500);
      } else {
        statusEl.textContent = "Download was already started in this tab. Tap below only if you need to download it again.";
      }
    })();
  </script>
</body>
</html>`;
}

/**
 * GET /api/app/download
 * Public endpoint that streams the latest release APK directly to the client,
 * or redirects to APP_RELEASE_URL (e.g. a GitHub Release asset) when no local APK is present.
 * For browser navigations, serves a one-shot page that starts the download once and closes the tab.
 */
exports.downloadApp = async (req, res) => {
  try {
    const stats = await getApkStats();
    const releaseUrl = !stats ? getConfiguredReleaseUrl() : null;

    if (!stats && !releaseUrl) {
      return res.status(404).json({
        success: false,
        message: "The latest app release is currently unavailable.",
      });
    }

    if (isBrowserPageRequest(req)) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).send(renderOneShotDownloadPage());
    }

    if (!stats && releaseUrl) {
      return res.redirect(302, releaseUrl);
    }

    res.setHeader("Content-Type", "application/vnd.android.package-archive");
    res.setHeader("Content-Disposition", `attachment; filename="${APK_FILENAME}"`);
    res.setHeader("Content-Length", stats.size);

    const stream = fs.createReadStream(APK_PATH);

    const cleanup = () => {
      if (!stream.destroyed) {
        stream.destroy();
      }
    };

    req.on("aborted", cleanup);
    res.on("close", () => {
      if (!res.writableEnded) {
        cleanup();
      }
    });

    stream.on("error", (err) => {
      console.error("Error streaming app release:", err.code || err.message);
      cleanup();
      if (!res.headersSent) {
        return res.status(500).json({
          success: false,
          message: "Failed to download the latest app release.",
        });
      }
      if (!res.destroyed) {
        res.destroy();
      }
    });

    stream.pipe(res);
  } catch (err) {
    console.error("Failed to initiate app download:", err.code || err.message);
    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to download the latest app release.",
      });
    }
  }
};
