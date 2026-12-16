const crypto = require("crypto");
const { getEnvVar } = require("./runtimeEnv");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizeEmail(email) {
  if (typeof email !== "string") return "";
  return email.trim().toLowerCase();
}

function isValidEmail(email) {
  const normalized = normalizeEmail(email);
  if (!normalized || normalized.length > 254) return false;
  return EMAIL_REGEX.test(normalized);
}

/**
 * Generates a cryptographically unpredictable 6-digit numeric OTP.
 */
function generateSecureOtp() {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(100000 + (arr[0] % 900000));
}

function getOtpHmacSecret() {
  const secret = getEnvVar("OTP_HMAC_SECRET") || getEnvVar("JWT_SECRET");
  if (!secret) {
    throw new Error("OTP_HMAC_SECRET or JWT_SECRET must be configured");
  }
  return String(secret);
}

function hashOtp(otp) {
  return crypto
    .createHmac("sha256", getOtpHmacSecret())
    .update(String(otp).trim())
    .digest("hex");
}

function verifyOtpHash(otp, storedHash) {
  if (!otp || !storedHash) return false;
  const candidate = hashOtp(otp);
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(String(storedHash), "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

module.exports = {
  normalizeEmail,
  isValidEmail,
  generateSecureOtp,
  hashOtp,
  verifyOtpHash,
};
