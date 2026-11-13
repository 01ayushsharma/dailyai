const crypto = require('node:crypto');
const config = require('./config');

const { fail } = require('./errors');

const hmac = (secret, data) => crypto.createHmac('sha256', secret).update(data).digest('hex');

function safeEqualHex(a, b) {
  const x = Buffer.from(String(a || ''), 'utf8');
  const y = Buffer.from(String(b || ''), 'utf8');
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// Razorpay Checkout returns signature = HMAC_SHA256(order_id + "|" + payment_id, key_secret).
function verifyCheckoutSignature(razorpayOrderId, paymentId, signature) {
  if (!config.razorpay.keySecret || !razorpayOrderId || !paymentId || !signature) return false;
  return safeEqualHex(hmac(config.razorpay.keySecret, `${razorpayOrderId}|${paymentId}`), signature);
}

// Webhooks are signed over the exact raw request body with the webhook secret.
function verifyWebhookSignature(rawBody, signature) {
  if (!config.razorpay.webhookSecret || !signature) return false;
  return safeEqualHex(hmac(config.razorpay.webhookSecret, rawBody), signature);
}

// Creates the gateway-side order. Amount is in paise; the receipt ties it back to our order id.
async function createRazorpayOrder({ orderId, totalRupees }) {
  const { keyId, keySecret } = config.razorpay;
  if (!keyId || !keySecret) throw fail(500, 'Payments are not configured.');
  let res;
  try {
    res = await fetch(`${config.razorpay.apiBase}/v1/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64') },
      body: JSON.stringify({ amount: totalRupees * 100, currency: 'INR', receipt: `order_${orderId}`, notes: { order_id: String(orderId) } }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw fail(502, 'Could not reach the payment gateway. Please try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.id) throw fail(502, 'The payment gateway rejected the order. Please try again.');
  return data;
}

module.exports = { verifyCheckoutSignature, verifyWebhookSignature, createRazorpayOrder, hmac };
