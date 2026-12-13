import crypto from "node:crypto";

/**
 * Verifies a PayStreamer outbound webhook signature (HMAC-SHA256).
 * @param {string|Buffer} rawBody
 * @param {string} signatureHeader
 * @param {string} webhookSecret
 */
export function verifyPayStreamerWebhook(rawBody, signatureHeader, webhookSecret) {
  if (!signatureHeader || !webhookSecret) return false;
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  const actual = signatureHeader.replace(/^sha256=/i, "").trim();
  if (actual.length !== expected.length) return false;

  return crypto.timingSafeEqual(Buffer.from(actual, "utf8"), Buffer.from(expected, "utf8"));
}
