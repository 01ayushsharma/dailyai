process.env.BUSINESS_NAME = 'Acme Learning Pvt Ltd';
process.env.BUSINESS_ADDRESS = '12 MG Road, Bengaluru 560001';
process.env.BUSINESS_GSTIN = '29ABCDE1234F1Z5';
process.env.GST_RATE = '18';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { start } = require('./helpers');
const { gstBreakdown } = require('../server/invoice');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

async function buy(c, skus) {
  const o = await c.post('/api/orders', { skus });
  await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {});
  return o.json.orderId;
}

test('GST is split out of GST-inclusive prices', () => {
  assert.deepEqual(gstBreakdown(1180, 18), { taxable: 1000, tax: 180 });
  const g = gstBreakdown(299, 18);
  assert.equal(Math.round((g.taxable + g.tax) * 100) / 100, 299);
});

test('invoice PDF is generated for paid orders, only for the owner', async () => {
  const c = srv.client();
  await c.login('inv@example.com', 'Ira Sen');
  const id = await buy(c, ['item:hb-rag']);
  const r = await c.request('GET', `/api/orders/${id}/invoice.pdf`);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /application\/pdf/);
  assert.ok(r.text.startsWith('%PDF-1.4'));
  assert.ok(r.text.includes('TAX INVOICE'));
  assert.ok(r.text.includes('29ABCDE1234F1Z5'));
  assert.ok(r.text.includes('GST @ 18% \\(included\\)'));
  assert.ok(r.text.includes('Ira Sen'));
  assert.ok(r.text.includes('%%EOF'));

  const other = srv.client();
  await other.login('inv2@example.com');
  assert.equal((await other.get(`/api/orders/${id}/invoice.pdf`)).status, 404);
  const pending = await c.post('/api/orders', { skus: ['item:hb-mcp'] });
  assert.equal((await c.get(`/api/orders/${pending.json.orderId}/invoice.pdf`)).status, 400);
});

test('business details are exposed for the footer and legal pages', async () => {
  const cat = (await srv.client().get('/api/catalog')).json;
  assert.equal(cat.business.name, 'Acme Learning Pvt Ltd');
  assert.equal(cat.business.gstin, '29ABCDE1234F1Z5');
});

test('data export contains the user data and nothing about other users', async () => {
  const c = srv.client();
  await c.login('export@example.com', 'Exa');
  await buy(c, ['item:hb-python']);
  const r = await c.get('/api/me/export');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-disposition'), /my-data\.json/);
  assert.equal(r.json.account.email, 'export@example.com');
  assert.equal(r.json.orders.length, 1);
  assert.equal(r.json.orders[0].items[0].title, 'Python for AI Engineers');
  assert.ok(!r.text.includes('inv@example.com'));
  assert.equal((await srv.client().get('/api/me/export')).status, 401);
});

test('account deletion removes personal data and access but keeps the order for tax records', async () => {
  const { db } = require('../server/db');
  const c = srv.client();
  const user = await c.login('gone@example.com', 'Goner');
  await c.post('/api/subscribe', { email: 'gone@example.com' });
  const orderId = await buy(c, ['item:hb-genai']);

  assert.equal((await c.del('/api/me', { confirm: 'nope' })).status, 400);
  assert.equal((await c.del('/api/me', { confirm: 'DELETE' })).status, 200);
  assert.equal((await c.get('/api/me')).json.user, null);

  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
  assert.equal(row.email, null);
  assert.equal(row.name, 'Deleted user');
  assert.ok(row.deleted_at);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM entitlements WHERE user_id = ?').get(user.id).n, 0);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get(user.id).n, 0);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM subscribers WHERE email = ?').get('gone@example.com').n, 0);
  assert.equal(db.prepare('SELECT status FROM orders WHERE id = ?').get(orderId).status, 'paid');

  // the address can be used to sign up again as a brand-new account without the old purchases
  const again = srv.client();
  const fresh = await again.login('gone@example.com');
  assert.notEqual(fresh.id, user.id);
  assert.equal(fresh.entitlements.length, 0);
});

test('first-touch UTM parameters are stored on the user and the order, and sanitised', async () => {
  const { db } = require('../server/db');
  const c = srv.client();
  const r = await c.post('/api/auth/request', { identifier: 'utm@example.com' });
  const v = await c.post('/api/auth/verify', { identifier: 'utm@example.com', code: r.json.devOtp, utm: { utm_source: 'linkedin', utm_campaign: 'launch', evil: 'x', utm_medium: { a: 1 } } });
  const stored = JSON.parse(db.prepare('SELECT utm FROM users WHERE id = ?').get(v.json.user.id).utm);
  assert.deepEqual(stored, { utm_source: 'linkedin', utm_campaign: 'launch' });
  const o = await c.post('/api/orders', { skus: ['item:hb-agentic'], utm: { utm_source: 'linkedin', utm_content: 'x'.repeat(500) } });
  const orderUtm = JSON.parse(db.prepare('SELECT utm FROM orders WHERE id = ?').get(o.json.orderId).utm);
  assert.equal(orderUtm.utm_source, 'linkedin');
  assert.equal(orderUtm.utm_content.length, 100);
});

test('certificate: needs every chapter completed and a name', async () => {
  const c = srv.client();
  const user = await c.login('cert@example.com');
  await buy(c, ['item:hb-python']);
  assert.equal((await c.get('/api/items/hb-python/certificate.pdf')).status, 400);
  const item = (await c.get('/api/items/hb-python')).json.item;
  for (const ch of item.chapters) await c.post(`/api/items/hb-python/chapters/${ch.id}/progress`, { done: true });
  assert.equal((await c.get('/api/items/hb-python')).json.certificate, true);
  assert.equal((await c.get('/api/items/hb-python/certificate.pdf')).status, 400, 'no name yet');
  await c.patch('/api/me', { name: 'Cert Holder' });
  const r = await c.get('/api/items/hb-python/certificate.pdf');
  assert.equal(r.status, 200);
  assert.ok(r.text.includes('Cert Holder'));
  assert.ok(r.text.includes('Certificate of Completion'));
  assert.ok(user.id);
});

test('continue-learning remembers the last chapter opened', async () => {
  const c = srv.client();
  await c.login('cont@example.com');
  assert.equal((await c.get('/api/continue')).json.next, null);
  await c.get('/api/items/cs-rag/chapters/' + (await c.get('/api/items/cs-rag')).json.item.chapters[0].id);
  const next = (await c.get('/api/continue')).json.next;
  assert.equal(next.itemId, 'cs-rag');
});

test('reviewed legal text in content/legal overrides the draft', async () => {
  const dir = path.join(__dirname, '..', 'content', 'legal');
  const file = path.join(dir, 'terms.md');
  const existed = fs.existsSync(file);
  const draft = await srv.client().get('/api/legal/terms');
  assert.equal(draft.status, 200);
  if (!existed) assert.equal(draft.json.html, null, 'no reviewed text yet: the site shows its draft');
  if (!existed) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, '# Terms\n\nReviewed text.');
    try {
      const r = await srv.client().get('/api/legal/terms');
      assert.equal(r.status, 200);
      assert.match(r.json.html, /Reviewed text/);
    } finally { fs.rmSync(file); if (!fs.readdirSync(dir).length) fs.rmdirSync(dir); }
  }
  assert.equal((await srv.client().get('/api/legal/hack')).status, 404);
});
