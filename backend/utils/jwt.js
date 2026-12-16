const { SignJWT, jwtVerify } = require("jose");
const { getEnvVar } = require("./runtimeEnv");

const DEFAULT_EXPIRES_IN = "30d";

function getJwtSecretBytes() {
  const secret = getEnvVar("JWT_SECRET");
  if (!secret) {
    const err = new Error("JWT_SECRET is not configured on the server");
    err.statusCode = 500;
    throw err;
  }
  return new TextEncoder().encode(String(secret));
}

async function signAuthToken(payload, expiresIn = DEFAULT_EXPIRES_IN) {
  const secretKey = getJwtSecretBytes();
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(secretKey);
}

async function verifyAuthToken(token) {
  const secretKey = getJwtSecretBytes();
  const { payload } = await jwtVerify(token, secretKey, {
    algorithms: ["HS256"],
  });
  return payload;
}

module.exports = {
  signAuthToken,
  verifyAuthToken,
};
