const multer = require("multer");
const path = require("path");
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

function buildFileFilter() {
  return (req, file, cb) => {
    const mime = (file.mimetype || "").toLowerCase();
    const ext = path.extname(file.originalname || "").toLowerCase();

    if (mime === "application/octet-stream") {
      if (ext && !ALLOWED_EXTENSIONS.has(ext)) {
        return cb(new Error("Invalid file type. Only JPEG, PNG, and WebP images are allowed."));
      }
      return cb(null, true);
    }

    if (ALLOWED_MIME_TYPES.has(mime)) {
      return cb(null, true);
    }
    return cb(new Error("Invalid file type. Only JPEG, PNG, and WebP images are allowed."));
  };
}

function createMemoryUploader() {
  return multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_IMAGE_SIZE_BYTES },
    fileFilter: buildFileFilter(),
  });
}

/**
 * Validates all uploaded Multer memory files on req (`req.file` and `req.files`) using magic bytes.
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
    const detected = detectImageMagicTypeFromBytes(f.buffer);
    if (!detected) {
      return "Invalid image file content. Only JPEG, PNG, and WebP images are allowed.";
    }
    f.detectedMimeType = detected.mimeType;
    f.detectedExt = detected.ext;
  }
  return null;
}

function formatMulterError(err) {
  if (!err) return "Upload failed";
  if (err.code === "LIMIT_FILE_SIZE") {
    return "Image is too large. Maximum allowed size is 5 MB.";
  }
  return err.message || "Invalid image upload";
}

/**
 * Wraps a single-file Multer memory middleware with size/MIME error handling and magic-byte validation.
 */
function handleSingleImageUpload(uploader, fieldName, handler) {
  return (req, res) => {
    uploader.single(fieldName)(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: formatMulterError(err) });
      }
      const magicErr = validateRequestImages(req);
      if (magicErr) {
        return res.status(400).json({ success: false, message: magicErr });
      }
      return handler(req, res);
    });
  };
}

async function safeDeleteUploadIfUnreferenced(db, urlPath, r2Bucket) {
  return safeDeleteR2UploadIfUnreferenced(db, r2Bucket || getR2Bucket(), urlPath);
}

const memoryUploader = createMemoryUploader();
const avatarUpload = memoryUploader;
const dishUpload = memoryUploader;
const restaurantUpload = memoryUploader;
const registrationUpload = memoryUploader;

module.exports = {
  MAX_IMAGE_SIZE_BYTES,
  avatarUpload,
  dishUpload,
  restaurantUpload,
  registrationUpload,
  validateRequestImages,
  formatMulterError,
  handleSingleImageUpload,
  safeDeleteUploadIfUnreferenced,
};
