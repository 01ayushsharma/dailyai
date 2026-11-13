process.env.CONTACT_EMAIL = 'owner@example.com';
process.env.EMAIL_PROVIDER = 'resend';
process.env.RESEND_API_KEY = 're_test';
process.env.EMAIL_FROM = 'DailyAI <noreply@example.com>';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stubFetch, jsonResponse } = require('./helpers');

let srv, restore, admin;
const mails = [];

test.before(async () => {
  restore = stubFetch('resend.com', (_u, opts) => { const b = JSON.parse(opts.body); mails.push({ to: b.to[0], subject: b.subject, text: b.text }); return jsonResponse({ id: 'm' }); });
  srv = await start();
  admin = srv.client();
  await admin.login('admin@test.local', 'Admin');
});
test.after(async () => { restore(); await srv.close(); });

async function buy(client, skus, coupon) {
  const o = await client.post('/api/orders', { skus, coupon });
  assert.equal(o.status, 200, o.text);
  if (!o.json.paid) assert.equal((await client.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
  return o.json.orderId;
}
const ents = async (c) => (await c.get('/api/me')).json.user.entitlements;

test('admin routes need an admin', async () => {
  const anon = srv.client();
  assert.equal((await anon.get('/api/admin/orders')).status, 401);
  const user = srv.client();
  await user.login('plain@example.com');
  for (const url of ['/api/admin/summary', '/api/admin/orders', '/api/admin/users', '/api/admin/coupons', '/api/admin/orders.csv']) assert.equal((await user.get(url)).status, 403, url);
});

test('receipt email is sent when an order is paid', async () => {
  const c = srv.client();
  await c.login('receipt@example.com', 'Rita');
  const id = await buy(c, ['item:hb-python']);
  const m = mails.find((x) => x.to === 'receipt@example.com' && /receipt/i.test(x.subject));
  assert.match(m.subject, new RegExp(`#${id}`));
  assert.match(m.text, /Total paid: Rs\. 299/);
});

test('manual grant and revoke of access', async () => {
  const c = srv.client();
  const user = await c.login('grant@example.com');
  assert.equal((await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-rag' })).status, 200);
  assert.ok((await ents(c)).some((e) => e.target === 'hb-rag'));
  assert.equal((await c.get('/api/items/hb-rag/chapters/agentic-rag')).status, 200);
  assert.equal((await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'cs-rag' })).status, 400);
  assert.equal((await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'section', target: 'cheatsheets' })).status, 400);
  assert.equal((await admin.del(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-rag' })).status, 200);
  assert.equal((await ents(c)).length, 0);
  assert.equal((await c.get('/api/items/hb-rag/chapters/agentic-rag')).status, 403);
  assert.equal((await admin.del(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-rag' })).status, 404);
});

test('refunding an order revokes only what it granted and cancels its bookings', async () => {
  const c = srv.client();
  const user = await c.login('refund@example.com');
  await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'item', target: 'hb-mcp' }); // manual grant must survive
  const o1 = await buy(c, ['item:hb-rag', 'call:mentorship']);
  const credit = (await c.get('/api/dashboard')).json.credits[0];
  const slot = (await c.get('/api/slots')).json.slots[1];
  await c.post('/api/bookings', { creditId: credit.id, slotStart: slot });

  assert.equal((await admin.post(`/api/admin/orders/${o1}/refund`)).status, 200);
  const e = await ents(c);
  assert.ok(!e.some((x) => x.target === 'hb-rag'));
  assert.ok(e.some((x) => x.target === 'hb-mcp'));
  const d = (await c.get('/api/dashboard')).json;
  assert.equal(d.bookings.length, 0);
  assert.equal(d.credits.length, 0);
  assert.equal((await c.get('/api/orders')).json.orders[0].status, 'refunded');
  assert.equal((await admin.post(`/api/admin/orders/${o1}/refund`)).status, 400, 'cannot refund twice');

  // a late gateway/webhook call must not resurrect a refunded order
  const { fulfillOrder } = require('../server/orders');
  assert.equal(fulfillOrder(o1, 'late'), false);
  assert.ok(!(await ents(c)).some((x) => x.target === 'hb-rag'));
});

test('coupons are managed in the database: expiry, usage limit, deactivation', async () => {
  assert.ok((await admin.get('/api/admin/coupons')).json.rows.some((c) => c.code === 'LAUNCH20'), 'seeded defaults');
  assert.equal((await admin.post('/api/admin/coupons', { code: 'x', percent: 10 })).status, 400);
  assert.equal((await admin.post('/api/admin/coupons', { code: 'BIG', percent: 101 })).status, 400);
  assert.equal((await admin.post('/api/admin/coupons', { code: 'ONCE50', percent: 50, label: 'Half price', usageLimit: 1 })).status, 200);
  assert.equal((await admin.post('/api/admin/coupons', { code: 'OLD10', percent: 10, expiresAt: Date.now() - 1000 })).status, 200);

  const c = srv.client();
  await c.login('coupon@example.com');
  const q = await c.post('/api/quote', { skus: ['item:hb-agentic'], coupon: 'once50' });
  assert.equal(q.json.total, 150);
  assert.equal((await c.post('/api/quote', { skus: ['item:hb-agentic'], coupon: 'OLD10' })).json.error, 'That coupon has expired.');

  await buy(c, ['item:hb-agentic'], 'ONCE50');
  const other = srv.client();
  await other.login('coupon2@example.com');
  assert.match((await other.post('/api/quote', { skus: ['item:hb-agentic'], coupon: 'ONCE50' })).json.error, /usage limit/);

  await admin.post('/api/admin/coupons', { code: 'LAUNCH20', percent: 20, active: false });
  assert.match((await other.post('/api/quote', { skus: ['item:hb-agentic'], coupon: 'LAUNCH20' })).json.error, /not valid/);
  assert.equal((await admin.del('/api/admin/coupons/ONCE50')).status, 200);
});

test('bundle upgrade credit is applied end to end and recorded on the order', async () => {
  const c = srv.client();
  await c.login('upgrade@example.com');
  await buy(c, ['item:pj-pdf-rag', 'item:pj-support-agent']); // 199 + 199
  const q = (await c.post('/api/quote', { skus: ['section:projects'] })).json;
  assert.equal(q.credits[0].price, -398);
  assert.equal(q.total, 699 - 398);
  const id = await buy(c, ['section:projects']);
  const mine = (await c.get('/api/orders')).json.orders.find((o) => o.id === id);
  assert.equal(mine.total, 301);
  assert.deepEqual(mine.items.map((i) => i.price).sort((a, b) => a - b), [-398, 699]);
  assert.ok((await ents(c)).some((e) => e.scope === 'section' && e.target === 'projects'));
});

test('coupon-discounted purchases are credited at what was actually paid', async () => {
  const c = srv.client();
  await c.login('upgrade2@example.com');
  await buy(c, ['item:hb-python'], 'LINKEDIN10'); // 299 - 29 = 270 paid
  const q = (await c.post('/api/quote', { skus: ['section:courses'] })).json;
  assert.equal(q.credits[0].price, -270);
});

test('orders and users: search, pagination and CSV export (formula-safe)', async () => {
  const c = srv.client();
  const user = await c.login('csv@example.com');
  await c.patch('/api/me', { name: '=HYPERLINK("http://evil")' });
  await buy(c, ['item:hb-system-design']);

  const byEmail = (await admin.get('/api/admin/orders?q=csv@example.com')).json;
  assert.equal(byEmail.total, 1);
  assert.equal(byEmail.rows[0].items, 'GenAI System Design & Interviews');
  assert.equal((await admin.get('/api/admin/orders?q=System%20Design')).json.total >= 1, true);
  assert.equal((await admin.get('/api/admin/orders?q=%25')).json.total, 0, 'LIKE wildcards are escaped');
  const page1 = (await admin.get('/api/admin/orders?pageSize=2&page=1')).json;
  assert.equal(page1.rows.length, 2);
  assert.ok(page1.total > 2);
  assert.notEqual((await admin.get('/api/admin/orders?pageSize=2&page=2')).json.rows[0].id, page1.rows[0].id);
  assert.equal((await admin.get('/api/admin/orders?status=refunded')).json.rows.every((o) => o.status === 'refunded'), true);

  const users = (await admin.get(`/api/admin/users?q=${user.id}`)).json;
  assert.equal(users.rows[0].email, 'csv@example.com');
  assert.equal((await admin.get('/api/admin/users?q=csv%40example')).json.total, 1);

  const csv = await admin.get('/api/admin/orders.csv?q=csv@example.com');
  assert.match(csv.headers.get('content-type'), /text\/csv/);
  const lines = csv.text.trim().split('\r\n');
  assert.equal(lines[0].split(',')[0], 'order_id');
  assert.equal(lines.length, 2);
  assert.ok(lines[1].includes('"\'=HYPERLINK(""http://evil"")"'), lines[1]);
});

test('contact messages: reply by email, mark handled', async () => {
  const c = srv.client();
  assert.equal((await c.post('/api/contact', { name: 'Asha', email: 'asha@example.com', message: 'Is the Full Course worth it?' })).status, 200);
  assert.ok(mails.some((m) => m.to === 'owner@example.com' && /Asha/.test(m.subject)), 'owner is notified');
  const msg = (await admin.get('/api/admin/messages?status=new')).json.rows.find((m) => m.email === 'asha@example.com');
  assert.equal((await admin.post(`/api/admin/messages/${msg.id}/reply`, { reply: '' })).status, 400);
  assert.equal((await admin.post(`/api/admin/messages/${msg.id}/reply`, { reply: 'Yes - start with the free cheat sheets.' })).status, 200);
  assert.ok(mails.some((m) => m.to === 'asha@example.com' && /free cheat sheets/.test(m.text)));
  const handled = (await admin.get('/api/admin/messages?status=handled')).json.rows.find((m) => m.id === msg.id);
  assert.equal(handled.status, 'handled');

  await c.post('/api/contact', { name: 'Ravi', phone: '9876500000', message: 'Call me please' });
  const phoneMsg = (await admin.get('/api/admin/messages?status=new')).json.rows.find((m) => m.name === 'Ravi');
  assert.equal((await admin.post(`/api/admin/messages/${phoneMsg.id}/reply`, { reply: 'hello' })).status, 400);
  assert.equal((await admin.post(`/api/admin/messages/${phoneMsg.id}/handled`, { handled: true })).status, 200);
  assert.equal((await admin.post(`/api/admin/messages/${phoneMsg.id}/handled`, { handled: false })).status, 200);
});

test('newsletter sign-up is validated, de-duplicated and exportable', async () => {
  const c = srv.client();
  assert.equal((await c.post('/api/subscribe', { email: 'nope' })).status, 400);
  assert.equal((await c.post('/api/subscribe', { email: 'Fan@Example.com', source: 'footer' })).status, 200);
  assert.equal((await c.post('/api/subscribe', { email: 'fan@example.com' })).status, 200);
  const csv = (await admin.get('/api/admin/subscribers.csv')).text;
  assert.equal(csv.split('fan@example.com').length - 1, 1);
});

test('quiz: answers stay hidden until submitted, attempts are saved, access is required', async () => {
  const c = srv.client();
  const user = await c.login('quiz@example.com');
  const hasQuiz = require('../server/catalog').items.find((i) => i.quiz);
  if (!hasQuiz) return; // quizzes are optional content
  const id = hasQuiz.id;
  assert.equal((await c.get(`/api/items/${id}/quiz`)).status, 403);
  await admin.post(`/api/admin/users/${user.id}/access`, { scope: 'item', target: id });
  const q = (await c.get(`/api/items/${id}/quiz`)).json;
  assert.equal(q.questions.length, hasQuiz.quiz.length);
  assert.ok(q.questions.every((x) => !('answer' in x) && !('explain' in x)));
  assert.equal((await c.post(`/api/items/${id}/quiz`, { answers: [0] })).status, 400);
  const perfect = (await c.post(`/api/items/${id}/quiz`, { answers: hasQuiz.quiz.map((x) => x.answer) })).json;
  assert.equal(perfect.score, perfect.total);
  const poor = (await c.post(`/api/items/${id}/quiz`, { answers: hasQuiz.quiz.map(() => 99) })).json;
  assert.equal(poor.score, 0);
  assert.equal(poor.best, perfect.total, 'best score is remembered');
  assert.equal((await c.get(`/api/items/${id}`)).json.quiz.attempts, 2);
});
