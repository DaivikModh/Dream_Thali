const { getEnv } = require("../utils/runtimeEnv");

/**
 * Distributed rate limiter for Cloudflare Workers.
 * Uses Cloudflare Rate Limiting binding (env.RATE_LIMITER) or KV (env.RATE_LIMIT_KV).
 */
async function checkRateLimit({ keyPrefix, ip, maxHits = 15, windowSeconds = 15 * 60 }) {
  const env = getEnv();
  const key = `${keyPrefix}:${ip || "unknown"}`;

  // 1. Cloudflare native Rate Limiting binding (recommended)
  if (env && env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === "function") {
    const { success } = await env.RATE_LIMITER.limit({ key });
    return { allowed: Boolean(success) };
  }

  // 2. Cloudflare KV fallback counter
  if (env && env.RATE_LIMIT_KV && typeof env.RATE_LIMIT_KV.get === "function") {
    const windowBucket = Math.floor(Date.now() / (windowSeconds * 1000));
    const kvKey = `rl:${key}:${windowBucket}`;
    const currentRaw = await env.RATE_LIMIT_KV.get(kvKey);
    const currentCount = currentRaw ? parseInt(currentRaw, 10) : 0;
    if (currentCount >= maxHits) {
      return { allowed: false };
    }
    await env.RATE_LIMIT_KV.put(kvKey, String(currentCount + 1), {
      expirationTtl: windowSeconds + 60,
    });
    return { allowed: true };
  }

  // No distributed rate-limit binding configured (e.g., local wrangler dev without KV/RateLimiter)
  return { allowed: true };
}

function createRateLimitMiddleware({ keyPrefix, maxHits = 15, windowMs = 15 * 60 * 1000, message }) {
  const windowSeconds = Math.max(60, Math.ceil(windowMs / 1000));
  return async (req, res, next) => {
    try {
      const ip =
        req.headers?.["cf-connecting-ip"] ||
        req.ip ||
        req.socket?.remoteAddress ||
        "unknown";

      const result = await checkRateLimit({
        keyPrefix,
        ip,
        maxHits,
        windowSeconds,
      });

      if (!result.allowed) {
        return res.status(429).json({
          success: false,
          message: message || "Too many requests. Please try again later.",
        });
      }
      return next();
    } catch (err) {
      console.error("Rate limit check error:", err.message);
      return next();
    }
  };
}

module.exports = {
  checkRateLimit,
  createRateLimitMiddleware,
};
