const express = require('express');
const config = require('./config');
const catalog = require('./catalog');
const coupons = require('./coupons');
const payments = require('./payments');
const { db, tx } = require('./db');
const { requireUser, entitlementsOf, cleanUtm } = require('./auth');
const { mail } = require('./notify');
const { logger } = require('./logger');
const { buildInvoice } = require('./invoice');

const router = express.Router();
const { fail } = require('./errors');

// ------------------------------------------------------------------ pricing helpers
// What this user has actually paid (after coupons) for each single item they own, used for bundle credit.
function paidAmounts(userId) {
  const rows = db.prepare(`
    SELECT e.target AS item, oi.price AS price, o.subtotal AS subtotal, o.total AS total
    FROM entitlements e
    JOIN orders o ON o.id = e.order_id AND o.status = 'paid'
    JOIN order_items oi ON oi.order_id = o.id AND oi.sku = 'item:' || e.target
    WHERE e.user_id = ? AND e.scope = 'item'`).all(userId);
  const out = {};
  for (const r of rows) out[r.item] = Math.floor(r.subtotal > 0 ? (r.price * r.total) / r.subtotal : 0);
  return out;
}

const skusFrom = (body) => (Array.isArray(body?.skus) ? body.skus.slice(0, 40).map(String) : []);

function quoteFor(user, body) {
  const ent = user ? entitlementsOf(user.id) : [];
  return catalog.quote(skusFrom(body), ent, body?.coupon, { paid: user ? paidAmounts(user.id) : {}, findCoupon: coupons.findCoupon });
}

router.post('/quote', (req, res) => res.json(quoteFor(req.user, req.body)));

// ------------------------------------------------------------------ orders
router.post('/orders', requireUser, async (req, res) => {
  const q = quoteFor(req.user, req.body);
  if (!q.lines.length) throw fail(400, 'Your cart is empty or you already own everything in it.');
  const provider = q.total === 0 ? 'free' : config.paymentMode;
  const orderId = tx(() => {
    const info = db.prepare(`INSERT INTO orders (user_id, subtotal, discount, total, coupon, provider, utm, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(req.user.id, q.subtotal, q.discount, q.total, q.coupon?.code ?? null, provider, cleanUtm(req.body.utm), Date.now());
    const insertLine = db.prepare('INSERT INTO order_items (order_id, sku, title, price) VALUES (?, ?, ?, ?)');
    for (const l of [...q.lines, ...q.credits]) insertLine.run(info.lastInsertRowid, l.sku, l.title, l.price);
    return Number(info.lastInsertRowid);
  });

  if (provider === 'free') {
    fulfillOrder(orderId, 'free');
    return res.json({ orderId, total: 0, mode: 'free', paid: true });
  }
  if (provider === 'razorpay') {
    let rz;
    try {
      rz = await payments.createRazorpayOrder({ orderId, totalRupees: q.total });
    } catch (err) {
      db.prepare("UPDATE orders SET status = 'failed' WHERE id = ?").run(orderId);
      throw err;
    }
    db.prepare('UPDATE orders SET provider_order_id = ? WHERE id = ?').run(rz.id, orderId);
    return res.json({ orderId, razorpayOrderId: rz.id, keyId: config.razorpay.keyId, total: q.total, mode: provider });
  }
  res.json({ orderId, total: q.total, mode: provider });
});

// Grants lifetime access for every line in a paid order. Idempotent: only the first caller
// moves the order to 'paid' and grants entitlements; later calls (webhook replay, double verify) do nothing.
function fulfillOrder(orderId, providerRef) {
  const fulfilled = tx(() => {
    const now = Date.now();
    const moved = db.prepare("UPDATE orders SET status = 'paid', paid_at = ?, provider_ref = ? WHERE id = ? AND status IN ('created', 'failed', 'abandoned')")
      .run(now, providerRef, orderId).changes;
    if (!moved) return false;
    const order = db.prepare('SELECT user_id FROM orders WHERE id = ?').get(orderId);
    const grant = db.prepare("INSERT OR IGNORE INTO entitlements (user_id, scope, target, order_id, source, created_at) VALUES (?, ?, ?, ?, 'order', ?)");
    for (const line of db.prepare('SELECT sku FROM order_items WHERE order_id = ?').all(orderId)) {
      if (line.sku === 'all') grant.run(order.user_id, 'all', 'all', orderId, now);
      else if (line.sku.startsWith('section:')) grant.run(order.user_id, 'section', line.sku.slice(8), orderId, now);
      else if (line.sku.startsWith('item:')) grant.run(order.user_id, 'item', line.sku.slice(5), orderId, now);
      // call:* lines become bookable credits automatically (a paid order_item with no booking).
    }
    return true;
  });
  if (fulfilled) {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(order.user_id);
    mail.receipt(user, order, db.prepare('SELECT title, price FROM order_items WHERE order_id = ?').all(orderId));
    logger.info('order paid', { orderId, provider: order.provider, total: order.total });
  }
  return fulfilled;
}

const ownOrder = (req) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!order) throw fail(404, 'Order not found.');
  return order;
};

// Client-side confirmation after Razorpay Checkout succeeds: verifies the payment signature, then fulfils.
router.post('/orders/:id/verify', requireUser, (req, res) => {
  const order = ownOrder(req);
  if (order.provider !== 'razorpay') throw fail(404, 'Not found.');
  const { razorpay_order_id: rzOrder, razorpay_payment_id: rzPayment, razorpay_signature: sig } = req.body || {};
  if (rzOrder !== order.provider_order_id || !payments.verifyCheckoutSignature(rzOrder, rzPayment, sig)) {
    throw fail(400, 'We could not verify this payment. If money was deducted, it will be matched automatically, or contact us with your order number.');
  }
  fulfillOrder(order.id, String(rzPayment));
  res.json({ ok: true, status: 'paid' });
});

// Lets the client wait for the webhook when its own verify call did not get through.
router.get('/orders/:id/status', requireUser, (req, res) => res.json({ status: ownOrder(req).status }));

// Razorpay server-to-server events. Mounted with a raw body parser in app.js so the signature covers the exact bytes.
function razorpayWebhook(req, res) {
  const raw = Buffer.isBuffer(req.body) ? req.body : Buffer.from('');
  if (!payments.verifyWebhookSignature(raw, req.get('x-razorpay-signature'))) throw fail(400, 'Invalid signature.');
  let event;
  try { event = JSON.parse(raw.toString('utf8')); } catch { throw fail(400, 'Invalid payload.'); }

  const payment = event.payload?.payment?.entity;
  const rzOrderId = payment?.order_id || event.payload?.order?.entity?.id;
  const order = rzOrderId && db.prepare('SELECT * FROM orders WHERE provider_order_id = ?').get(rzOrderId);
  if (!order) return res.json({ ok: true, ignored: true }); // 200 so Razorpay stops retrying unknown orders

  if (event.event === 'payment.captured' || event.event === 'order.paid') {
    if (payment && payment.amount !== order.total * 100) {
      logger.error('razorpay amount mismatch', { orderId: order.id, expected: order.total * 100, got: payment.amount });
      return res.json({ ok: true, ignored: true });
    }
    fulfillOrder(order.id, payment?.id || rzOrderId);
  } else if (event.event === 'payment.failed') {
    db.prepare("UPDATE orders SET status = 'failed' WHERE id = ? AND status = 'created'").run(order.id);
  }
  res.json({ ok: true });
}

// DEV ONLY: stands in for the payment gateway when PAYMENT_MODE=mock.
router.post('/orders/:id/pay-mock', requireUser, (req, res) => {
  if (config.paymentMode !== 'mock') throw fail(404, 'Not found.');
  const order = ownOrder(req);
  if (order.status === 'paid') return res.json({ ok: true, status: 'paid' });
  if (req.body.outcome === 'fail') {
    db.prepare("UPDATE orders SET status = 'failed' WHERE id = ? AND status = 'created'").run(order.id);
    throw fail(402, 'Payment failed (simulated). Your card was not charged - please try again.');
  }
  fulfillOrder(order.id, `mock_${Date.now()}`);
  res.json({ ok: true, status: 'paid' });
});

router.get('/orders', requireUser, (req, res) => {
  const orders = db.prepare('SELECT id, subtotal, discount, total, coupon, status, created_at, paid_at FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 50').all(req.user.id);
  const lines = db.prepare('SELECT title, price FROM order_items WHERE order_id = ?');
  res.json({ orders: orders.map((o) => ({ ...o, items: lines.all(o.id) })) });
});

router.get('/orders/:id/invoice.pdf', requireUser, (req, res) => {
  const order = ownOrder(req);
  if (!['paid', 'refunded'].includes(order.status)) throw fail(400, 'An invoice is available once the order is paid.');
  const items = db.prepare('SELECT title, price FROM order_items WHERE order_id = ?').all(order.id);
  res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="invoice-${order.id}.pdf"`, 'Cache-Control': 'private, no-store' });
  res.send(buildInvoice({ order, items, user: req.user }));
});

module.exports = { router, razorpayWebhook, fulfillOrder, quoteFor, paidAmounts };
