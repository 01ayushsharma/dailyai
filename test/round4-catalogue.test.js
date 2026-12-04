// Round 4, step 1: one course catalogue and the notify-me lists.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

test('/courses/free and /courses/paid redirect to /courses, which is the only listing in the sitemap', async () => {
  for (const p of ['/courses/free', '/courses/paid']) {
    const r = await fetch(srv.base + p, { redirect: 'manual' });
    assert.equal(r.status, 301);
    assert.equal(r.headers.get('location'), '/courses');
  }
  const page = (await srv.client().get('/courses')).text;
  assert.match(page, /<h1>Courses<\/h1>/);
  assert.doesNotMatch(page, /Free courses|Paid courses/);
  const sitemap = (await srv.client().get('/sitemap.xml')).text;
  assert.match(sitemap, /\/courses<\/loc>/);
  assert.doesNotMatch(sitemap, /\/courses\/(free|paid)/);
});

test('every real course has one short title, and the longer line stays the tagline', () => {
  const courses = require('../server/catalog').loadCourses(path.join(__dirname, '..', 'content', 'courses'));
  const ai = courses.find((c) => c.id === 'ai-engineer');
  assert.equal(ai.title, 'AI Engineer');
  assert.match(ai.tagline, /^From Python and LLM APIs to RAG, autonomous agents and production/);
  assert.deepEqual(courses.find((c) => c.id === 'forward-deployed-engineer').outline.filter((m) => m.sharedFrom).map((m) => m.sharedFrom.courseTitle), ['AI Engineer', 'AI Engineer', 'AI Engineer', 'AI Engineer', 'AI Engineer']);
});

test('courses expose estimated minutes and what you build', async () => {
  const items = (await srv.client().get('/api/catalog')).json.items;
  const hb = items.find((i) => i.id === 'hb-rag');
  assert.ok(hb.estMinutes > 0);
  assert.ok(Array.isArray(hb.builds));
  assert.equal(items.find((i) => i.id === 'cs-rag').estMinutes, undefined, 'only courses carry course fields');
});

test('notify me: sign-in and an email are needed, topics must exist, joins are idempotent and can be undone', async () => {
  assert.equal((await srv.client().post('/api/waitlist', { topic: 'course:fx-free' })).status, 401);

  const c = srv.client();
  await c.login('waiter@example.com', 'Waiter');
  assert.equal((await c.post('/api/waitlist', { topic: 'course:nope' })).status, 400);
  assert.equal((await c.post('/api/waitlist', { topic: 'cheatsheet:cs-rag' })).status, 400);
  assert.equal((await c.post('/api/waitlist', { topic: 'module:fx-course/missing' })).status, 400);
  assert.equal((await c.post('/api/waitlist', { topic: 'course:fx-free' })).status, 200);
  assert.equal((await c.post('/api/waitlist', { topic: 'course:fx-free' })).status, 200);
  assert.equal((await c.post('/api/waitlist', { topic: 'module:fx-course/deeper' })).status, 200);
  assert.deepEqual((await c.get('/api/me')).json.user.waitlist, ['course:fx-free', 'module:fx-course/deeper']);

  assert.equal((await c.del('/api/waitlist?topic=module%3Afx-course%2Fdeeper')).status, 200);
  assert.deepEqual((await c.get('/api/me')).json.user.waitlist, ['course:fx-free']);

  const phoneOnly = srv.client();
  await phoneOnly.login('+919812345678');
  const r = await phoneOnly.post('/api/waitlist', { topic: 'course:fx-free' });
  assert.equal(r.status, 400);
  assert.match(r.json.error, /email/i);
});

test('waitlists show up in the admin summary and CSV, the data export, and are removed with the account', async () => {
  const learner = srv.client();
  await learner.login('leaver@example.com', 'Leaver');
  await learner.post('/api/waitlist', { topic: 'course:fx-shared' });

  const admin = srv.client();
  await admin.login('admin@test.local', 'Admin');
  const summary = (await admin.get('/api/admin/summary')).json;
  const row = summary.waitlists.find((w) => w.topic === 'course:fx-shared');
  assert.equal(row.count, 1);
  assert.ok(row.title);
  const csv = (await admin.get('/api/admin/waitlist.csv')).text;
  assert.match(csv, /course:fx-shared,.*leaver@example\.com/);
  assert.equal((await learner.get('/api/admin/waitlist.csv')).status, 403);

  const data = JSON.parse((await learner.get('/api/me/export')).text);
  assert.deepEqual(data.waitlist.map((w) => w.topic), ['course:fx-shared']);

  assert.equal((await learner.del('/api/me', { confirm: 'DELETE' })).status, 200);
  const after = (await admin.get('/api/admin/summary')).json.waitlists.find((w) => w.topic === 'course:fx-shared');
  assert.equal(after, undefined);
});
