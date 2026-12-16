const {
  MAX_IMAGE_SIZE_BYTES,
  detectImageMagicTypeFromBytes,
  getR2Bucket,
  safeDeleteR2UploadIfUnreferenced,
} = require("../services/r2StorageService");

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/octet-stream",
]);
const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function getExtension(filename = "") {
  const idx = String(filename).lastIndexOf(".");
  return idx === -1 ? "" : String(filename).slice(idx).toLowerCase();
}

/**
 * Validates a single uploaded file (size, preliminary MIME/extension, and magic bytes).
 */
function validateUploadedFile(file) {
  if (!file) return null;

  const size = file.size ?? file.buffer?.byteLength ?? 0;
  if (size > MAX_IMAGE_SIZE_BYTES) {
    return "Image is too large. Maximum allowed size is 5 MB.";
  }

  const mime = (file.mimetype || "").toLowerCase();
  const ext = getExtension(file.originalname || "");
  if (mime === "application/octet-stream") {
    if (ext && !ALLOWED_EXTENSIONS.has(ext)) {
      return "Invalid file type. Only JPEG, PNG, and WebP images are allowed.";
    }
  } else if (mime && !ALLOWED_MIME_TYPES.has(mime)) {
    return "Invalid file type. Only JPEG, PNG, and WebP images are allowed.";
  }

  const detected = detectImageMagicTypeFromBytes(file.buffer);
  if (!detected) {
    return "Invalid image file content. Only JPEG, PNG, and WebP images are allowed.";
  }

  file.detectedMimeType = detected.mimeType;
  file.detectedExt = detected.ext;
  return null;
}

/**
 * Validates all uploaded files on req (`req.file` and `req.files`) using magic bytes.
 * Returns null if valid, or an error string.
 */
function validateRequestImages(req) {
  const files = [];
  if (req.file) files.push(req.file);
  if (req.files) {
    if (Array.isArray(req.files)) {
      files.push(...req.files);
    } else {
      for (const arr of Object.values(req.files)) {
        if (Array.isArray(arr)) files.push(...arr);
      }
    }
  }

  for (const f of files) {
    const err = validateUploadedFile(f);
    if (err) return err;
  }
  return null;
}

/**
 * Middleware factory for single-field multipart image upload + magic-byte validation.
 * Multipart parsing is handled by the Hono request adapter into `req.files` / `req.file`.
 */
function handleSingleImageUpload(_uploader, fieldName, handler) {
  return (req, res) => {
    if (!req.file && req.files && !Array.isArray(req.files) && req.files[fieldName]?.[0]) {
      req.file = req.files[fieldName][0];
    }
    const magicErr = validateRequestImages(req);
    if (magicErr) {
      return res.status(400).json({ success: false, message: magicErr });
    }
    return handler(req, res);
  };
}

async function safeDeleteUploadIfUnreferenced(db, urlPath, r2Bucket) {
  return safeDeleteR2UploadIfUnreferenced(db, r2Bucket || getR2Bucket(), urlPath);
}

module.exports = {
  MAX_IMAGE_SIZE_BYTES,
  validateUploadedFile,
  validateRequestImages,
  handleSingleImageUpload,
  safeDeleteUploadIfUnreferenced,
};
