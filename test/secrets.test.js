// Secrets and login codes must never end up in logs, invoices or error responses.
process.env.SHOW_DEV_OTP = 'true'; // the API hands the code to the test, so we can look for it in the logs
process.env.PAYMENT_MODE = 'razorpay';
process.env.RAZORPAY_KEY_ID = 'rzp_test_redact';
process.env.RAZORPAY_KEY_SECRET = 'ks_never_log_me_123';
process.env.RAZORPAY_WEBHOOK_SECRET = 'wh_never_log_me_456';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stubFetch, jsonResponse } = require('./helpers');
const { hmac } = require('../server/payments');
const { redact, redactText } = require('../server/logger');

let srv, restore;
const lines = [];
const original = { log: console.log, error: console.error };

test.before(async () => {
  restore = stubFetch('api.razorpay.com', (_url, opts) => jsonResponse({ id: 'order_REDACT1', amount: JSON.parse(opts.body).amount, currency: 'INR' }));
  srv = await start();
  process.env.LOG_LEVEL = 'info'; // helpers silences the logger; this file inspects what it writes
  console.log = (...a) => lines.push(a.join(' '));
  console.error = (...a) => lines.push(a.join(' '));
});
test.after(async () => {
  Object.assign(console, original);
  process.env.LOG_LEVEL = 'silent';
  restore();
  await srv.close();
});

test('the logger masks secrets by key name and inside text', () => {
  const out = redact({
    code: '123456', devOtp: '654321', token: 'abc', authorization: 'Basic eHl6OnNlY3JldA==', password: 'p', cookie: 'sid=1',
    nested: { apiKey: 'k1', keySecret: 's1', webhook_secret: 's2' }, devOtpShown: true, otps: 3, orderId: 12,
    text: 'Your DailyAI verification code is 482913. It expires in 10 minutes.',
  });
  for (const k of ['code', 'devOtp', 'token', 'authorization', 'password', 'cookie']) assert.equal(out[k], '[redacted]', k);
  assert.deepEqual(out.nested, { apiKey: '[redacted]', keySecret: '[redacted]', webhook_secret: '[redacted]' });
  assert.equal(out.devOtpShown, true);
  assert.equal(out.otps, 3);
  assert.equal(out.orderId, 12);
  assert.equal(out.text, 'Your DailyAI verification code is ******. It expires in 10 minutes.');

  assert.equal(redactText('Authorization: Bearer abc.def.ghi-123'), 'Authorization: Bearer [redacted]');
  assert.equal(redactText(`Cookie: sid=${'a1'.repeat(32)}; theme=dark`), 'Cookie: sid=[redacted]; theme=dark');
  assert.equal(redactText(`token ${'f'.repeat(64)}`), 'token [redacted]');
  assert.equal(redactText('OTP: 1234'), 'OTP: ******');
  assert.ok(!redactText('provider said ks_never_log_me_123').includes('ks_never_log_me_123'), 'configured secrets are masked');
  assert.equal(redactText('provider returned status code 502 for order 4521'), 'provider returned status code 502 for order 4521');
});

test('login codes, session tokens and payment secrets never reach the logs, invoices or error responses', async () => {
  lines.length = 0;
  const c = srv.client();
  const sms = await c.post('/api/auth/request', { identifier: '9876501234' });
  const mail = await c.post('/api/auth/request', { identifier: 'redact@example.com' });
  const codes = [sms.json.devOtp, mail.json.devOtp];
  assert.ok(codes.every((x) => /^\d{6}$/.test(x)));
  assert.ok(lines.some((l) => l.includes('sms (console fallback)') && l.includes('code is ******')), 'the console fallback still records the message, masked');
  assert.equal((await c.post('/api/auth/verify', { identifier: 'redact@example.com', code: mail.json.devOtp, name: 'Redact Test' })).status, 200);
  const token = c.cookie.replace('sid=', '');
  assert.ok(token.length >= 32);

  // a paid Razorpay order, its invoice, a forged webhook and a malformed request body
  const o = (await c.post('/api/orders', { skus: ['item:hb-rag'] })).json;
  const sig = hmac('ks_never_log_me_123', `${o.razorpayOrderId}|pay_REDACT1`);
  assert.equal((await c.post(`/api/orders/${o.orderId}/verify`, { razorpay_order_id: o.razorpayOrderId, razorpay_payment_id: 'pay_REDACT1', razorpay_signature: sig })).status, 200);
  const invoice = await c.get(`/api/orders/${o.orderId}/invoice.pdf`);
  assert.equal(invoice.status, 200);
  const forged = await c.request('POST', '/api/webhooks/razorpay', Buffer.from('{"event":"order.paid"}'), { 'Content-Type': 'application/json', 'X-Razorpay-Signature': sig });
  assert.equal(forged.status, 400);
  const broken = await c.request('POST', '/api/quote', Buffer.from('{"skus": [ks_never_log_me_123'), { 'Content-Type': 'application/json' });
  assert.equal(broken.status, 400);
  assert.equal(broken.json.error, 'The request body is not valid JSON.');

  const logs = lines.join('\n');
  assert.ok(lines.filter((l) => l.includes('request')).length >= 6, 'requests were logged');
  for (const secret of [...codes, token, 'ks_never_log_me_123', 'wh_never_log_me_456', sig]) {
    assert.ok(!logs.includes(secret), `the log leaks ${secret.slice(0, 4)}...`);
    for (const r of [invoice, forged, broken]) assert.ok(!r.text.includes(secret), `a response leaks ${secret.slice(0, 4)}...`);
  }
});

test('server errors return a generic message and keep details out of the response', async () => {
  const restoreFail = stubFetch('api.razorpay.com', () => { throw new Error('connect ECONNREFUSED ks_never_log_me_123'); });
  try {
    const c = srv.client();
    await c.login('gateway-down@example.com');
    const r = await c.post('/api/orders', { skus: ['item:hb-mcp'] });
    assert.equal(r.status, 502);
    assert.ok(!/ECONNREFUSED|ks_never_log_me_123|at \w+ \(/.test(r.text), r.text);
  } finally { restoreFail(); }
});
