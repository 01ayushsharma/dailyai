const test = require('node:test');
const assert = require('node:assert/strict');
const { start } = require('./helpers');

let srv, admin;
test.before(async () => {
  srv = await start();
  admin = srv.client();
  await admin.login('admin@test.local', 'Admin');
});
test.after(async () => { await srv.close(); });

async function customer(email, utmSource) {
  const c = srv.client();
  const r = await c.post('/api/auth/request', { identifier: email });
  const v = await c.post('/api/auth/verify', { identifier: email, code: r.json.devOtp, utm: utmSource ? { utm_source: utmSource } : undefined });
  return { c, user: v.json.user };
}
async function buy(c, skus, coupon) {
  const o = await c.post('/api/orders', { skus, coupon, utm: undefined });
  await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {});
  return o.json.orderId;
}

test('admin actions are written to the audit log, newest first, and only admins can read it', async () => {
  const { c, user } = await customer('audited@example.com');
  const orderId = await buy(c, ['item:hb-rag']);
  await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-mcp' });
  await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-mcp' }); // no change: not logged twice
  await admin.del(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-mcp' });
  await admin.post(`/api/admin/orders/${orderId}/refund`);
  await admin.post('/api/admin/coupons', { code: 'AUDIT5', percent: 5 });
  await admin.del('/api/admin/coupons/AUDIT5');
  const slots = (await admin.get('/api/admin/slots')).json.rules;
  await admin.put('/api/admin/slots', { rules: slots });
  await admin.post('/api/admin/blocked-dates', { date: '2030-01-01', reason: 'Holiday' });
  await admin.del('/api/admin/blocked-dates/2030-01-01');
  assert.equal((await admin.del('/api/admin/blocked-dates/not-a-date')).status, 400);

  const log = (await admin.get('/api/admin/audit?pageSize=50')).json;
  assert.deepEqual(log.rows.map((r) => r.action).reverse(),
    ['access.grant', 'access.revoke', 'order.refund', 'coupon.save', 'coupon.delete', 'slots.update', 'date.block', 'date.unblock']);
  const grant = log.rows.find((r) => r.action === 'access.grant');
  assert.equal(grant.admin_email, 'admin@test.local');
  assert.equal(grant.target, `user:${user.id}`);
  assert.deepEqual(grant.details, { scope: 'item', target: 'hb-mcp' });
  assert.deepEqual(log.rows.find((r) => r.action === 'order.refund').details, { userId: user.id, total: 299 });
  assert.equal(log.rows.find((r) => r.action === 'coupon.save').details.percent, 5);

  assert.deepEqual((await admin.get('/api/admin/audit?action=coupon')).json.rows.map((r) => r.action), ['coupon.delete', 'coupon.save']);
  assert.equal((await admin.get('/api/admin/audit?action=%25')).json.total, 0, 'the filter is a literal prefix');
  assert.equal((await admin.get('/api/admin/audit?pageSize=3&page=2')).json.rows.length, 3);
  assert.equal((await c.get('/api/admin/audit')).status, 403);
});

test('analytics: revenue and orders per IST day, funnel, top items, coupons and UTM sources', async () => {
  const { db } = require('../server/db');
  const { istDay } = require('../server/time');
  const before = (await admin.get('/api/admin/analytics')).json;

  const a = await customer('ana1@example.com', 'linkedin');
  const b = await customer('ana2@example.com', 'linkedin');
  const c = await customer('ana3@example.com');
  await customer('ana4@example.com', 'google'); // signs up, never buys
  await buy(a.c, ['item:hb-agentic', 'item:hb-genai'], 'LAUNCH20');
  const older = await buy(b.c, ['item:hb-agentic']);
  db.prepare('UPDATE orders SET paid_at = ? WHERE id = ?').run(Date.now() - 3 * 86_400_000, older);
  await c.c.post('/api/orders', { skus: ['item:hb-python'] }); // started checkout, did not pay

  const r = (await admin.get('/api/admin/analytics?days=30')).json;
  assert.equal(r.days, 30);
  assert.equal(r.daily.length, 30);
  assert.equal(r.daily.at(-1).day, istDay(Date.now()));
  const total = (rows, k) => rows.reduce((n, d) => n + d[k], 0);
  const withCoupon = 598 - Math.floor((598 * 20) / 100); // two courses with LAUNCH20 = 479
  assert.equal(total(r.daily, 'orders') - total(before.daily, 'orders'), 2);
  assert.equal(total(r.daily, 'revenue') - total(before.daily, 'revenue'), withCoupon + 299);
  assert.equal(r.daily.find((d) => d.day === istDay(Date.now() - 3 * 86_400_000)).orders >= 1, true);
  assert.equal(r.totals.revenue, total(r.daily, 'revenue'));

  assert.equal(r.funnel.signups - before.funnel.signups, 4);
  assert.equal(r.funnel.startedCheckout - before.funnel.startedCheckout, 3);
  assert.equal(r.funnel.purchased - before.funnel.purchased, 2);
  const agentic = r.topItems.find((t) => t.sku === 'item:hb-agentic');
  assert.equal(agentic.units - (before.topItems.find((t) => t.sku === 'item:hb-agentic')?.units || 0), 2);
  assert.equal(r.coupons.find((x) => x.code === 'LAUNCH20').discount >= Math.floor(598 * 0.2), true);
  assert.ok(r.utm.signups.find((u) => u.source === 'linkedin').count >= 2);
  assert.ok(r.utm.signups.find((u) => u.source === '(direct)').count >= 1);
  assert.equal((await admin.get('/api/admin/analytics?days=5000')).json.days, 90, 'the period is clamped');
  assert.equal((await a.c.get('/api/admin/analytics')).status, 403);
});
