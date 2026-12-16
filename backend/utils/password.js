const bcrypt = require("bcryptjs");

const PBKDF2_PREFIX = "pbkdf2_sha256";
const PBKDF2_ITERATIONS = 100000;
const SALT_BYTES = 16;
const DERIVED_BITS = 256;

function toHex(uint8) {
  let out = "";
  for (let i = 0; i < uint8.length; i++) {
    out += uint8[i].toString(16).padStart(2, "0");
  }
  return out;
}

function fromHex(hex) {
  if (typeof hex !== "string" || hex.length % 2 !== 0) return null;
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    const parsed = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    if (Number.isNaN(parsed)) return null;
    bytes[i] = parsed;
  }
  return bytes;
}

function timingSafeEqualBytes(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function derivePbkdf2Bits(password, saltBytes, iterations) {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(String(password)),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    DERIVED_BITS
  );
  return new Uint8Array(derived);
}

/**
 * Hashes a password using Web Crypto PBKDF2-HMAC-SHA256 with a random 16-byte salt.
 * Format: pbkdf2_sha256$<iterations>$<salt_hex>$<hash_hex>
 */
async function hashPassword(password) {
  if (typeof password !== "string" || password.length === 0) {
    throw new Error("Password must be a non-empty string");
  }
  const saltBytes = new Uint8Array(SALT_BYTES);
  crypto.getRandomValues(saltBytes);
  const derived = await derivePbkdf2Bits(password, saltBytes, PBKDF2_ITERATIONS);
  return `${PBKDF2_PREFIX}$${PBKDF2_ITERATIONS}$${toHex(saltBytes)}$${toHex(derived)}`;
}

/**
 * Verifies a password against either a PBKDF2 hash or a legacy bcrypt ($2a$/$2b$/$2y$) hash.
 */
async function verifyPassword(password, storedHash) {
  if (!password || !storedHash || typeof storedHash !== "string") {
    return false;
  }

  if (storedHash.startsWith(`${PBKDF2_PREFIX}$`)) {
    const parts = storedHash.split("$");
    if (parts.length !== 4) return false;
    const iterations = parseInt(parts[1], 10);
    const saltBytes = fromHex(parts[2]);
    const expectedBytes = fromHex(parts[3]);
    if (!iterations || iterations < 1000 || !saltBytes || !expectedBytes) {
      return false;
    }
    const candidateBytes = await derivePbkdf2Bits(password, saltBytes, iterations);
    return timingSafeEqualBytes(candidateBytes, expectedBytes);
  }

  if (/^\$2[aby]\$\d{2}\$/.test(storedHash)) {
    try {
      return await bcrypt.compare(String(password), storedHash);
    } catch (_) {
      return false;
    }
  }

  return false;
}

/**
 * Returns true if the stored hash uses a legacy format (e.g. bcrypt) and should be upgraded to PBKDF2.
 */
function needsRehash(storedHash) {
  if (!storedHash || typeof storedHash !== "string") return false;
  return !storedHash.startsWith(`${PBKDF2_PREFIX}$`);
}

module.exports = {
  PBKDF2_PREFIX,
  PBKDF2_ITERATIONS,
  hashPassword,
  verifyPassword,
  needsRehash,
};
