import hmac
import hashlib


def verify_paystreamer_webhook(raw_body: bytes, signature_header: str, webhook_secret: str) -> bool:
    if not signature_header or not webhook_secret:
        return False
    expected = hmac.new(
        webhook_secret.encode("utf-8"),
        raw_body,
        hashlib.sha256,
    ).hexdigest()
    actual = signature_header.removeprefix("sha256=").strip()
    return hmac.compare_digest(actual, expected)
