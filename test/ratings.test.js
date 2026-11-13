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

async function buyer(email, skus = ['item:hb-agentic'], name = 'Asha Rao') {
  const c = srv.client();
  const user = await c.login(email, name);
  const o = await c.post('/api/orders', { skus });
  assert.equal((await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
  return { c, user, orderId: o.json.orderId };
}
const rate = (c, item, body) => c.put(`/api/items/${item}/rating`, body);
const feedback = async (c, item = 'hb-agentic') => (await c.get(`/api/items/${item}`)).json.feedback;

test('only verified buyers can rate, once each, and ratings are validated', async () => {
  assert.equal((await rate(srv.client(), 'hb-agentic', { stars: 5 })).status, 401);
  const visitor = srv.client();
  const v = await visitor.login('visitor@example.com');
  assert.equal((await rate(visitor, 'hb-agentic', { stars: 5 })).status, 403);
  assert.equal((await feedback(visitor)).canRate, false);
  assert.equal((await rate(visitor, 'cs-rag', { stars: 5 })).status, 400, 'free cheat sheets are not rated');
  await admin.post(`/api/admin/users/${v.id}/access`, { scope: 'item', target: 'hb-agentic' });
  assert.equal((await rate(visitor, 'hb-agentic', { stars: 5 })).status, 403, 'a manual grant is not a purchase');

  const { c } = await buyer('rater@example.com');
  for (const bad of [{ stars: 0 }, { stars: 6 }, { stars: '5' }, { stars: 3.5 }, {}, { stars: 4, comment: 9 }, { stars: 4, comment: 'x'.repeat(501) }]) {
    assert.equal((await rate(c, 'hb-agentic', bad)).status, 400, JSON.stringify(bad).slice(0, 30));
  }
  const first = (await rate(c, 'hb-agentic', { stars: 4, comment: '  Clear and practical.  ' })).json;
  assert.deepEqual({ stars: first.mine.stars, comment: first.mine.comment, hidden: first.mine.hidden }, { stars: 4, comment: 'Clear and practical.', hidden: false });
  const edited = (await rate(c, 'hb-agentic', { stars: 5, comment: '' })).json.mine;
  assert.deepEqual([edited.stars, edited.comment], [5, '']);
  const { db } = require('../server/db');
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM ratings WHERE item_id = 'hb-agentic'").get().n, 1, 'edits update the same row');

  const bundle = await buyer('bundle-rater@example.com', ['section:courses']);
  assert.equal((await rate(bundle.c, 'hb-agentic', { stars: 3 })).status, 200, 'a section bundle counts as buying the item');
});

test('the average and count stay hidden below 5 ratings; hidden comments drop out but their stars still count', async () => {
  const item = 'hb-evals-llmops';
  const raters = [];
  for (let i = 0; i < 5; i++) raters.push(await buyer(`eval${i}@example.com`, [`item:${item}`], `Rater${i} Surname`));
  for (let i = 0; i < 4; i++) await rate(raters[i].c, item, { stars: i < 2 ? 5 : 4, comment: `Comment ${i} <b>bold</b>` });

  const guest = srv.client();
  const below = await guest.get(`/api/items/${item}`);
  assert.equal(below.json.feedback.summary, null);
  assert.ok(!below.text.includes('Comment 0'), 'no comments before the threshold');

  await rate(raters[4].c, item, { stars: 3, comment: 'Good, could use more diagrams.' });
  const s = (await feedback(guest, item)).summary;
  assert.equal(s.count, 5);
  assert.equal(s.average, 4.2); // (5+5+4+4+3)/5
  assert.equal(s.comments.length, 5);
  assert.ok(s.comments.some((c) => c.comment === 'Comment 0 <b>bold</b>'), 'stored as plain text; the page escapes it');
  assert.ok(s.comments.every((c) => /^Rater\d$/.test(c.name)), 'first names only');

  const list = (await admin.get(`/api/admin/ratings?item=${item}`)).json;
  assert.equal(list.total, 5);
  const target = list.rows.find((r) => r.comment === 'Good, could use more diagrams.');
  assert.equal((await raters[0].c.post(`/api/admin/ratings/${target.id}/hidden`, { hidden: true })).status, 403);
  assert.equal((await admin.post(`/api/admin/ratings/${target.id}/hidden`, { hidden: 'yes' })).status, 400);
  assert.equal((await admin.post(`/api/admin/ratings/${target.id}/hidden`, { hidden: true })).status, 200);
  const after = (await feedback(guest, item)).summary;
  assert.equal(after.count, 5);
  assert.equal(after.comments.length, 4);
  assert.equal((await feedback(raters[4].c, item)).mine.hidden, true);
  await rate(raters[4].c, item, { stars: 3, comment: 'Edited to get past moderation' });
  assert.equal((await feedback(guest, item)).summary.comments.length, 4, 'an edit does not unhide a comment');
  assert.equal((await admin.get(`/api/admin/ratings?status=hidden&item=${item}`)).json.total, 1);
});

test('a refunded buyer no longer counts; ratings are exported and deleted with the account', async () => {
  const item = 'hb-system-design';
  const people = [];
  for (let i = 0; i < 5; i++) people.push(await buyer(`sd${i}@example.com`, [`item:${item}`]));
  for (const p of people) await rate(p.c, item, { stars: 5 });
  assert.equal((await feedback(srv.client(), item)).summary.count, 5);
  assert.equal((await admin.post(`/api/admin/orders/${people[0].orderId}/refund`)).status, 200);
  assert.equal((await feedback(srv.client(), item)).summary, null, 'back below the threshold');

  const exported = (await people[1].c.get('/api/me/export')).json;
  assert.deepEqual(exported.ratings.map((r) => [r.item_id, r.stars]), [[item, 5]]);
  const { db } = require('../server/db');
  assert.equal((await people[1].c.del('/api/me', { confirm: 'DELETE' })).status, 200);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM ratings WHERE user_id = ?').get(people[1].user.id).n, 0);
});
