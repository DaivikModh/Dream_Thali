const { getEnvVar } = require("../utils/runtimeEnv");

let customTransportOverride = null;

function isPlaceholder(val) {
  if (!val) return true;
  const lower = String(val).trim().toLowerCase();
  return (
    !lower ||
    lower.includes("your_google_") ||
    lower.includes("your_email") ||
    lower.includes("your_app_password") ||
    lower.includes("re_your_api_key_here")
  );
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getMailConfig(envOverride = null) {
  const read = (key) =>
    envOverride && envOverride[key] !== undefined ? envOverride[key] : getEnvVar(key, "");

  return {
    gmailUser: String(read("GMAIL_USER") || "").trim(),
    clientId: String(read("GOOGLE_CLIENT_ID") || "").trim(),
    clientSecret: String(read("GOOGLE_CLIENT_SECRET") || "").trim(),
    redirectUri: String(read("GOOGLE_REDIRECT_URI") || "").trim(),
    refreshToken: String(read("GOOGLE_REFRESH_TOKEN") || "").trim(),
  };
}

function isConfigured(envOverride = null) {
  if (customTransportOverride) return true;
  const cfg = getMailConfig(envOverride);
  return (
    !isPlaceholder(cfg.gmailUser) &&
    !isPlaceholder(cfg.clientId) &&
    !isPlaceholder(cfg.clientSecret) &&
    !isPlaceholder(cfg.refreshToken)
  );
}

function getDiagnosticSummary(envOverride = null) {
  const cfg = getMailConfig(envOverride);
  return {
    provider: "gmail_api",
    configured: isConfigured(envOverride),
    gmailUser: isPlaceholder(cfg.gmailUser) ? null : cfg.gmailUser,
    clientIdConfigured: !isPlaceholder(cfg.clientId),
    clientSecretConfigured: !isPlaceholder(cfg.clientSecret),
    redirectUriConfigured: !isPlaceholder(cfg.redirectUri),
    refreshTokenConfigured: !isPlaceholder(cfg.refreshToken),
  };
}

function getRecoveryPageUrl(envOverride = null) {
  const rawBase =
    (envOverride && envOverride.APP_PUBLIC_URL) ||
    getEnvVar("APP_PUBLIC_URL", "https://api-snaporder.onrender.com");
  const base = String(rawBase).replace(/\/+$/, "");
  return `${base}/recovery`;
}

function encodeBase64Url(str) {
  return Buffer.from(str, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function buildRawMimeMessage({ from, to, subject, text, html }) {
  const boundary = `----=_DreamThali_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const encodedSubject = `=?UTF-8?B?${Buffer.from(String(subject || ""), "utf8").toString("base64")}?=`;

  const lines = [
    `From: ${from}`,
    `To: ${to}`,
    `Subject: ${encodedSubject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 7bit",
    "",
    text || "",
    "",
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: 7bit",
    "",
    html || text || "",
    "",
    `--${boundary}--`,
  ];

  return encodeBase64Url(lines.join("\r\n"));
}

async function fetchGoogleAccessToken(cfg) {
  const body = new URLSearchParams({
    client_id: cfg.clientId,
    client_secret: cfg.clientSecret,
    refresh_token: cfg.refreshToken,
    grant_type: "refresh_token",
  });

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  const tokenData = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !tokenData.access_token) {
    const errMsg =
      tokenData.error_description ||
      tokenData.error ||
      `HTTP ${tokenRes.status} from Google OAuth token endpoint`;
    throw new Error(`Gmail OAuth token refresh failed: ${errMsg}`);
  }

  return tokenData.access_token;
}

async function sendMail({ to, subject, text, html }) {
  const recipient = String(to || "").trim();
  if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(recipient)) {
    throw new Error("Invalid recipient email address.");
  }

  const cfg = getMailConfig();
  const fromEmail = !isPlaceholder(cfg.gmailUser) ? cfg.gmailUser : "dreamthali.info@gmail.com";
  const fromHeader = `"Dream Thali" <${fromEmail}>`;

  if (customTransportOverride) {
    return customTransportOverride.sendMail({
      from: fromHeader,
      to: recipient,
      subject,
      text,
      html,
    });
  }

  if (isPlaceholder(cfg.gmailUser)) {
    throw new Error("GMAIL_USER is missing or not configured on the server.");
  }
  if (isPlaceholder(cfg.clientId)) {
    throw new Error("GOOGLE_CLIENT_ID is missing or not configured on the server.");
  }
  if (isPlaceholder(cfg.clientSecret)) {
    throw new Error("GOOGLE_CLIENT_SECRET is missing or not configured on the server.");
  }
  if (isPlaceholder(cfg.refreshToken)) {
    throw new Error("GOOGLE_REFRESH_TOKEN is missing or not configured on the server.");
  }

  const raw = buildRawMimeMessage({
    from: fromHeader,
    to: recipient,
    subject,
    text,
    html,
  });

  try {
    const accessToken = await fetchGoogleAccessToken(cfg);
    const gmailRes = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ raw }),
    });

    const responseData = await gmailRes.json().catch(() => ({}));
    if (!gmailRes.ok) {
      const apiErr = responseData?.error?.message || `HTTP ${gmailRes.status}`;
      throw new Error(apiErr);
    }

    const messageId = responseData?.id;
    if (!messageId) {
      throw new Error("Gmail API did not return a message ID.");
    }

    return {
      accepted: [recipient],
      messageId,
      threadId: responseData?.threadId || null,
      provider: "gmail_api",
    };
  } catch (err) {
    console.error("Gmail API sendMail error:", err.message);
    throw new Error(`Gmail API delivery failed: ${err.message}`);
  }
}

async function sendVerificationOtpEmail({ to, name, otp, expiryMinutes = 10 }) {
  const safeName = escapeHtml(name || "User");
  const safeOtp = escapeHtml(otp);
  const recoveryUrl = getRecoveryPageUrl();
  const subject = "Dream Thali — Email Verification Code";
  const text = `Hello ${name || "User"},

Your Dream Thali email verification code is: ${otp}

This code expires in ${expiryMinutes} minutes. If you did not request this, please ignore this email.

— Dream Thali (${recoveryUrl})`;

  const html = `<div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #f0e4dc; border-radius: 12px; background: #ffffff;">
    <h2 style="color: #FF6B2C; margin: 0 0 12px;">Dream Thali</h2>
    <p style="color: #333; line-height: 1.5;">Hello ${safeName},</p>
    <p style="color: #333; line-height: 1.5;">Use the verification code below to confirm your email address:</p>
    <div style="margin: 20px 0; padding: 16px; background: #FFF4EE; border-radius: 10px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #FF6B2C;">
      ${safeOtp}
    </div>
    <p style="color: #666; font-size: 13px;">This code expires in ${expiryMinutes} minutes. Never share it with anyone.</p>
    <hr style="border: none; border-top: 1px solid #f2e8e2; margin: 20px 0;" />
    <p style="color: #888; font-size: 12px; margin: 0;">Sent by Dream Thali (dreamthali.info@gmail.com). <a href="${recoveryUrl}" style="color: #FF6B2C;">Account Recovery Help</a></p>
  </div>`;

  return sendMail({ to, subject, text, html });
}

async function sendPasswordResetOtpEmail({ to, name, otp, expiryMinutes = 10 }) {
  const safeName = escapeHtml(name || "User");
  const safeOtp = escapeHtml(otp);
  const recoveryUrl = getRecoveryPageUrl();
  const subject = "Dream Thali — Password Reset Code";
  const text = `Hello ${name || "User"},

We received a request to reset your Dream Thali password.

Your password reset code is: ${otp}

Enter this 6-digit code inside the Dream Thali app to set a new password. The code expires in ${expiryMinutes} minutes.
If you did not request a password reset, you can safely ignore this email.

Recovery instructions: ${recoveryUrl}`;

  const html = `<div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #f0e4dc; border-radius: 12px; background: #ffffff;">
    <h2 style="color: #FF6B2C; margin: 0 0 12px;">Dream Thali Password Reset</h2>
    <p style="color: #333; line-height: 1.5;">Hello ${safeName},</p>
    <p style="color: #333; line-height: 1.5;">Use the 6-digit code below inside the Dream Thali app to reset your password:</p>
    <div style="margin: 20px 0; padding: 16px; background: #FFF4EE; border-radius: 10px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #FF6B2C;">
      ${safeOtp}
    </div>
    <p style="color: #666; font-size: 13px;">This code expires in ${expiryMinutes} minutes. If you did not request this reset, ignore this email.</p>
    <hr style="border: none; border-top: 1px solid #f2e8e2; margin: 20px 0;" />
    <p style="color: #888; font-size: 12px; margin: 0;">Sent by Dream Thali (dreamthali.info@gmail.com). <a href="${recoveryUrl}" style="color: #FF6B2C;">Need help?</a></p>
  </div>`;

  return sendMail({ to, subject, text, html });
}

function setCustomTransportForTests(transport) {
  customTransportOverride = transport || null;
}

module.exports = {
  isConfigured,
  getDiagnosticSummary,
  buildRawMimeMessage,
  sendMail,
  sendVerificationOtpEmail,
  sendEmailVerificationOtp: sendVerificationOtpEmail,
  sendPasswordResetOtpEmail,
  sendPasswordResetOtp: sendPasswordResetOtpEmail,
  setCustomTransportForTests,
  setTestTransport: setCustomTransportForTests,
};
