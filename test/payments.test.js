process.env.PAYMENT_MODE = 'razorpay';
process.env.RAZORPAY_KEY_ID = 'rzp_test_key';
process.env.RAZORPAY_KEY_SECRET = 'secret_abc';
process.env.RAZORPAY_WEBHOOK_SECRET = 'whsec_xyz';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stubFetch, jsonResponse } = require('./helpers');
const { hmac } = require('../server/payments');

let srv;
let restore;
let rzCalls;
let counter = 0;

test.before(async () => {
  restore = stubFetch('api.razorpay.com', (url, opts) => {
    const body = JSON.parse(opts.body);
    rzCalls.push({ url, body, auth: opts.headers.Authorization });
    return jsonResponse({ id: `order_RZ${++counter}`, amount: body.amount, currency: 'INR' });
  });
  srv = await start();
});
test.after(async () => { restore(); await srv.close(); });
test.beforeEach(() => { rzCalls = []; });

async function newOrder(client, skus, coupon) {
  const r = await client.post('/api/orders', { skus, coupon });
  assert.equal(r.status, 200, r.text);
  return r.json;
}
const checkoutSig = (orderId, paymentId) => hmac('secret_abc', `${orderId}|${paymentId}`);
const hook = (client, event, signature, raw) =>
  client.request('POST', '/api/webhooks/razorpay', raw, { 'Content-Type': 'application/json', ...(signature ? { 'X-Razorpay-Signature': signature } : {}) });
const capturedEvent = (order, paymentId, amount, type = 'payment.captured') =>
  Buffer.from(JSON.stringify({ event: type, payload: { payment: { entity: { id: paymentId, order_id: order.razorpayOrderId, amount, status: 'captured' } } } }));
const owns = async (client, id) => (await client.get('/api/me')).json.user.entitlements.some((e) => e.target === id);

test('creates a Razorpay order in paise with Basic auth and returns the public key id only', async () => {
  const c = srv.client();
  await c.login('rz1@example.com');
  const o = await newOrder(c, ['item:hb-rag']);
  assert.equal(o.mode, 'razorpay');
  assert.equal(o.keyId, 'rzp_test_key');
  assert.match(o.razorpayOrderId, /^order_RZ/);
  assert.equal(o.total, 299);
  assert.equal(rzCalls[0].body.amount, 29900);
  assert.equal(rzCalls[0].auth, 'Basic ' + Buffer.from('rzp_test_key:secret_abc').toString('base64'));
  assert.ok(!JSON.stringify(o).includes('secret_abc'));
  assert.equal((await c.post(`/api/orders/${o.orderId}/pay-mock`, {})).status, 404); // mock path disabled
});

test('a valid checkout signature unlocks access; a tampered one is rejected', async () => {
  const c = srv.client();
  await c.login('rz2@example.com');
  const o = await newOrder(c, ['item:hb-mcp']);
  const bad = await c.post(`/api/orders/${o.orderId}/verify`, { razorpay_order_id: o.razorpayOrderId, razorpay_payment_id: 'pay_1', razorpay_signature: checkoutSig(o.razorpayOrderId, 'pay_OTHER') });
  assert.equal(bad.status, 400);
  assert.equal(await owns(c, 'hb-mcp'), false);

  const wrongOrder = await c.post(`/api/orders/${o.orderId}/verify`, { razorpay_order_id: 'order_FAKE', razorpay_payment_id: 'pay_1', razorpay_signature: checkoutSig('order_FAKE', 'pay_1') });
  assert.equal(wrongOrder.status, 400);

  const ok = await c.post(`/api/orders/${o.orderId}/verify`, { razorpay_order_id: o.razorpayOrderId, razorpay_payment_id: 'pay_1', razorpay_signature: checkoutSig(o.razorpayOrderId, 'pay_1') });
  assert.equal(ok.status, 200);
  assert.equal(await owns(c, 'hb-mcp'), true);
  assert.equal((await c.get(`/api/orders/${o.orderId}/status`)).json.status, 'paid');
});

test("another user cannot verify someone else's order", async () => {
  const a = srv.client(), b = srv.client();
  await a.login('rz3a@example.com');
  await b.login('rz3b@example.com');
  const o = await newOrder(a, ['item:hb-agentic']);
  const r = await b.post(`/api/orders/${o.orderId}/verify`, { razorpay_order_id: o.razorpayOrderId, razorpay_payment_id: 'pay_9', razorpay_signature: checkoutSig(o.razorpayOrderId, 'pay_9') });
  assert.equal(r.status, 404);
});

test('webhook grants access once; replaying it does not double-grant or send a second receipt', async () => {
  const c = srv.client();
  const user = await c.login('rz4@example.com');
  const o = await newOrder(c, ['item:hb-finetuning']);
  const raw = capturedEvent(o, 'pay_w1', 29900);
  const sig = hmac('whsec_xyz', raw);
  assert.equal((await hook(c, null, sig, raw)).status, 200);
  assert.equal(await owns(c, 'hb-finetuning'), true);

  const { db } = require('../server/db');
  const count = () => db.prepare("SELECT COUNT(*) AS n FROM entitlements WHERE user_id = ? AND target = 'hb-finetuning'").get(user.id).n;
  const paidAt = db.prepare('SELECT paid_at FROM orders WHERE id = ?').get(o.orderId).paid_at;
  for (let i = 0; i < 3; i++) assert.equal((await hook(c, null, sig, raw)).status, 200);
  assert.equal(count(), 1);
  assert.equal(db.prepare('SELECT paid_at FROM orders WHERE id = ?').get(o.orderId).paid_at, paidAt);

  // client verify arriving after the webhook is also harmless
  const v = await c.post(`/api/orders/${o.orderId}/verify`, { razorpay_order_id: o.razorpayOrderId, razorpay_payment_id: 'pay_w1', razorpay_signature: checkoutSig(o.razorpayOrderId, 'pay_w1') });
  assert.equal(v.status, 200);
  assert.equal(count(), 1);
});

test('webhook with a bad or missing signature is rejected and grants nothing', async () => {
  const c = srv.client();
  await c.login('rz5@example.com');
  const o = await newOrder(c, ['item:hb-evals-llmops']);
  const raw = capturedEvent(o, 'pay_x', 29900);
  assert.equal((await hook(c, null, hmac('wrong', raw), raw)).status, 400);
  assert.equal((await hook(c, null, null, raw)).status, 400);
  // signature over different bytes (body tampered after signing)
  const tampered = Buffer.from(raw.toString().replace('29900', '1'));
  assert.equal((await hook(c, null, hmac('whsec_xyz', raw), tampered)).status, 400);
  assert.equal(await owns(c, 'hb-evals-llmops'), false);
});

test('a captured payment for the wrong amount does not unlock access', async () => {
  const c = srv.client();
  await c.login('rz6@example.com');
  const o = await newOrder(c, ['item:hb-system-design']);
  const raw = capturedEvent(o, 'pay_low', 100);
  assert.equal((await hook(c, null, hmac('whsec_xyz', raw), raw)).status, 200);
  assert.equal(await owns(c, 'hb-system-design'), false);
});

test('failed payments are recorded and the same order can still be paid afterwards', async () => {
  const c = srv.client();
  await c.login('rz7@example.com');
  const o = await newOrder(c, ['item:pj-pdf-rag']);
  const failedRaw = capturedEvent(o, 'pay_f', 19900, 'payment.failed');
  assert.equal((await hook(c, null, hmac('whsec_xyz', failedRaw), failedRaw)).status, 200);
  assert.equal((await c.get(`/api/orders/${o.orderId}/status`)).json.status, 'failed');
  assert.equal(await owns(c, 'pj-pdf-rag'), false);

  const okRaw = capturedEvent(o, 'pay_retry', 19900);
  assert.equal((await hook(c, null, hmac('whsec_xyz', okRaw), okRaw)).status, 200);
  assert.equal(await owns(c, 'pj-pdf-rag'), true);
});

test('events for unknown orders are acknowledged and ignored', async () => {
  const raw = Buffer.from(JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: { id: 'p', order_id: 'order_unknown', amount: 100 } } } }));
  const r = await hook(srv.client(), null, hmac('whsec_xyz', raw), raw);
  assert.equal(r.status, 200);
  assert.equal(r.json.ignored, true);
});

test('gateway failure marks the order failed and returns a friendly error', async () => {
  const c = srv.client();
  await c.login('rz8@example.com');
  const prev = globalThis.fetch;
  globalThis.fetch = async (url, opts) => (String(url).includes('api.razorpay.com') ? jsonResponse({ error: { description: 'bad' } }, 400) : prev(url, opts));
  try {
    const r = await c.post('/api/orders', { skus: ['item:hb-python'] });
    assert.equal(r.status, 502);
    const { db } = require('../server/db');
    assert.equal(db.prepare('SELECT status FROM orders ORDER BY id DESC LIMIT 1').get().status, 'failed');
  } finally { globalThis.fetch = prev; }
});

test('a 100% coupon makes the order free and unlocks it without the gateway', async () => {
  const { saveCoupon } = require('../server/coupons');
  saveCoupon({ code: 'FREE100', percent: 100 });
  const c = srv.client();
  await c.login('rz9@example.com');
  const o = await newOrder(c, ['item:hb-genai'], 'FREE100');
  assert.equal(o.paid, true);
  assert.equal(rzCalls.length, 0);
  assert.equal(await owns(c, 'hb-genai'), true);
});

test('stale unpaid orders are flagged abandoned by the cleanup job', async () => {
  const { db } = require('../server/db');
  const { cleanup } = require('../server/jobs');
  const c = srv.client();
  await c.login('rz10@example.com');
  const o = await newOrder(c, ['item:hb-agentic']);
  db.prepare('UPDATE orders SET created_at = ? WHERE id = ?').run(Date.now() - 2 * 86_400_000, o.orderId);
  cleanup();
  assert.equal((await c.get(`/api/orders/${o.orderId}/status`)).json.status, 'abandoned');
});
