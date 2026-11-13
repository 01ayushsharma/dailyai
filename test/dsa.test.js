const test = require('node:test');
const assert = require('node:assert/strict');
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

async function buy(c, skus) {
  const o = await c.post('/api/orders', { skus });
  assert.equal((await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
  return o.json.orderId;
}

test('every question is well formed, ranked by importance and reaches LeetCode and GeeksforGeeks', () => {
  const { QUESTIONS, TOPICS } = require('../server/dsa');
  assert.ok(QUESTIONS.length >= 150);
  const ids = QUESTIONS.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(TOPICS.every((t) => QUESTIONS.some((q) => q.topic === t)), 'every topic has questions');
  for (const t of [1, 2, 3]) assert.ok(QUESTIONS.filter((q) => q.tier === t).length >= 20, `tier ${t} is populated`);
  for (const q of QUESTIONS) {
    assert.ok([1, 2, 3].includes(q.tier), `${q.id} has an importance tier`);
    assert.ok(q.hints.length >= 2 || q.solutions.length >= 2, `${q.id} has hints or solutions`);
    if (q.solutions.length) assert.ok(q.solutions.some((s) => s.kind === 'opt'), `${q.id} has an optimal solution`);
    if (q.lc) assert.equal(q.links.leetcode, `https://leetcode.com/problems/${q.lc}/`);
    else assert.match(q.links.leetcode, /^https:\/\/leetcode\.com\/problemset\/\?search=/);
    assert.ok(new URL(q.links.gfg).hostname.endsWith('google.com'));
  }
});

test('locked until the first purchase: guests and non-buyers see titles only', async () => {
  const guest = srv.client();
  const list = (await guest.get('/api/dsa')).json;
  assert.equal(list.unlocked, false);
  assert.ok(list.questions.length >= 150);
  assert.ok(list.questions.every((q) => q.links === null && q.tier && q.title), 'no judge links while locked');
  assert.equal((await guest.get('/api/dsa/two-sum')).status, 401);
  assert.equal((await guest.get('/api/dsa/nope')).status, 404);

  const c = srv.client();
  await c.login('dsa-browser@example.com');
  assert.equal((await c.get('/api/dsa')).json.unlocked, false);
  assert.equal((await c.get('/api/dsa/two-sum')).status, 403);
  await c.post('/api/orders', { skus: ['item:hb-rag'] }); // an unpaid order does not count
  assert.equal((await c.get('/api/dsa/two-sum')).status, 403);
});

test('any purchase unlocks it, a 1:1 call included; a refund locks it again', async () => {
  const c = srv.client();
  await c.login('dsa-buyer@example.com');
  const orderId = await buy(c, ['call:resume-linkedin']);
  const list = (await c.get('/api/dsa')).json;
  assert.equal(list.unlocked, true);
  assert.ok(list.questions.every((q) => q.links && q.links.leetcode));
  assert.equal(list.questions[0].solutions, undefined, 'the list leaves out the bulky solutions');

  const one = await c.get('/api/dsa/two-sum');
  assert.equal(one.status, 200);
  assert.equal(one.json.question.title, 'Two Sum');
  assert.ok(one.json.question.hints.length >= 2);
  assert.ok(one.json.question.solutions.length >= 2);
  assert.equal(one.json.question.links.leetcode, 'https://leetcode.com/problems/two-sum/');
  const own = await c.get('/api/dsa/first-repeated-character');
  assert.match(own.json.question.links.leetcode, /problemset\/\?search=First%20repeated/);

  require('../server/db').db.prepare("UPDATE orders SET status = 'refunded' WHERE id = ?").run(orderId);
  assert.equal((await c.get('/api/dsa/two-sum')).status, 403);
});

test('an access grant unlocks it too, and admins always have it', async () => {
  const c = srv.client();
  await c.login('dsa-granted@example.com');
  const userId = (await c.get('/api/me')).json.user.id;
  require('../server/db').db.prepare("INSERT INTO entitlements (user_id, scope, target, created_at) VALUES (?, 'item', 'hb-rag', ?)").run(userId, Date.now());
  assert.equal((await c.get('/api/dsa/two-sum')).status, 200);

  const admin = srv.client();
  await admin.login('admin@test.local');
  assert.equal((await admin.get('/api/dsa')).json.unlocked, true);
});

test('DSA pages get their own meta tags and sitemap entries without leaking locked content', async () => {
  const seo = require('../server/seo');
  const page = seo.renderPage('/dsa/two-sum');
  assert.match(page, /<title>Two Sum - DSA Practice \|/);
  assert.doesNotMatch(page, /return the indices/i);
  assert.match(seo.renderPage('/dsa'), /<title>DSA Practice \|/);
  assert.match(seo.sitemap(), /\/dsa\/two-sum</);
});
