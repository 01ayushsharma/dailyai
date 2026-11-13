const test = require('node:test');
const assert = require('node:assert/strict');
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

const catalog = () => require('../server/catalog');
const practice = () => require('../server/practice');
const DAY = 86_400_000;
const ist = (s) => Date.parse(`${s}+05:30`);

async function buy(c, skus) {
  const o = await c.post('/api/orders', { skus });
  assert.equal((await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
}
const userRow = (id) => require('../server/db').db.prepare('SELECT * FROM users WHERE id = ?').get(id);

test('interview chapters and the Q&A cheat sheet become cards; the public catalog carries counts only', async () => {
  const { items, getItem } = catalog();
  for (const hb of items.filter((i) => i.section === 'courses' && i.id.startsWith('hb-'))) {
    assert.ok(hb.cards.length >= 15, `${hb.id} has ${hb.cards.length} cards`);
    assert.ok(hb.cards.every((c) => /^Interview Questions/.test(hb.chapters[c.chapterIndex].title)));
  }
  assert.equal(getItem('cs-interview-rapid-fire').cards.length, 40);
  assert.equal(getItem('cs-rag').cards.length, 0, 'bold list items that are not questions are not cards');
  const ids = items.flatMap((i) => i.cards.map((c) => c.id));
  assert.equal(new Set(ids).size, ids.length);
  const rag = getItem('hb-rag').cards[0];
  assert.match(rag.q, /RAG vs fine-tuning/);
  assert.match(catalog().cardHtml(rag).a, /<p>RAG for changing/);

  const cat = (await srv.client().get('/api/catalog')).json;
  const pub = cat.items.find((i) => i.id === 'hb-rag');
  const ragCards = getItem('hb-rag').cards.length;
  assert.equal(pub.cardCount, ragCards);
  assert.equal(pub.chapters.at(-1).cards, ragCards);
  assert.ok(!('cards' in pub) && !JSON.stringify(cat).includes('RAG for changing, private or citable knowledge'), 'answers never ship with the catalog');
});

test('guests and non-owners cannot practise paid questions; cheat-sheet questions are free once signed in', async () => {
  const hbCard = catalog().getItem('hb-rag').cards[0];
  const guest = srv.client();
  assert.equal((await guest.get('/api/practice')).status, 401);
  assert.equal((await guest.get('/api/practice/session?item=cs-interview-rapid-fire&mode=all')).status, 401);
  assert.equal((await guest.post(`/api/practice/cards/${encodeURIComponent(hbCard.id)}/grade`, { knew: true })).status, 401);

  const c = srv.client();
  await c.login('cards@example.com');
  const sum = (await c.get('/api/practice')).json;
  assert.deepEqual(sum.decks.map((d) => d.itemId).sort(), ['cs-fastapi', 'cs-interview-rapid-fire']);
  assert.equal(sum.decks.find((d) => d.itemId === 'cs-interview-rapid-fire').total, 40);
  const locked = await c.get('/api/practice/session?item=hb-rag&mode=all');
  assert.equal(locked.status, 403);
  assert.ok(!locked.text.includes('RAG for changing'));
  assert.equal((await c.post(`/api/practice/cards/${encodeURIComponent(hbCard.id)}/grade`, { knew: true })).status, 403);
  assert.equal((await c.post('/api/practice/cards/nope/grade', { knew: true })).status, 404);
  assert.equal((await c.get('/api/practice/session?item=cs-rag')).status, 404);

  const free = (await c.get('/api/practice/session?item=cs-interview-rapid-fire&mode=all')).json.cards;
  assert.equal(free.length, 40);
  assert.ok(free[0].q && free[0].a && free[0].box === null);
  assert.equal((await c.post(`/api/practice/cards/${encodeURIComponent(free[0].id)}/grade`, { knew: 'yes' })).status, 400);
  const graded = (await c.post(`/api/practice/cards/${encodeURIComponent(free[0].id)}/grade`, { knew: true })).json;
  assert.equal(graded.box, 2);
  assert.equal(graded.streak.current, 1);
  assert.equal(graded.streak.today, true);

  await buy(c, ['item:hb-rag']);
  const decks = (await c.get('/api/practice')).json.decks;
  assert.deepEqual(decks.map((d) => d.itemId).sort(), ['cs-fastapi', 'cs-interview-rapid-fire', 'hb-rag']);
  const chapter = catalog().getItem('hb-rag').chapters.at(-1).id;
  const owned = (await c.get(`/api/practice/session?item=hb-rag&chapter=${chapter}&mode=all`)).json.cards;
  assert.equal(owned.length, catalog().getItem('hb-rag').cards.length);
  assert.equal((await c.post(`/api/practice/cards/${encodeURIComponent(hbCard.id)}/grade`, { knew: false })).status, 200);
});

test('Leitner scheduling moves cards between boxes and uses IST day boundaries', () => {
  const { schedule, startOfIstDay } = practice();
  const now = ist('2026-03-10T23:30:00');
  const day0 = ist('2026-03-10T00:00:00');
  assert.equal(startOfIstDay(now), day0);
  assert.equal(startOfIstDay(Date.parse('2026-03-10T18:45:00Z')), ist('2026-03-11T00:00:00'), '00:15 IST is already the next day');
  assert.deepEqual(schedule(undefined, true, now), { box: 2, dueAt: day0 + 2 * DAY });
  assert.deepEqual(schedule(undefined, false, now), { box: 1, dueAt: day0 + DAY });
  assert.deepEqual(schedule(3, true, now), { box: 4, dueAt: day0 + 8 * DAY });
  assert.deepEqual(schedule(4, true, now), { box: 5, dueAt: day0 + 16 * DAY });
  assert.deepEqual(schedule(5, true, now), { box: 5, dueAt: day0 + 16 * DAY });
  assert.deepEqual(schedule(5, false, now), { box: 1, dueAt: day0 + DAY });
});

test('due counts: reviews come back on schedule and new cards are capped per day', async () => {
  const { summary, sessionCards, grade, NEW_PER_DAY } = practice();
  const c = srv.client();
  const user = userRow((await c.login('due@example.com')).id);
  const cards = catalog().getItem('cs-interview-rapid-fire').cards;
  const t0 = ist('2026-04-01T10:00:00');

  let s = summary(user, t0);
  assert.deepEqual([s.dueToday, s.reviewsDue, s.newToday], [NEW_PER_DAY, 0, NEW_PER_DAY]);
  assert.equal(sessionCards(user, {}, t0).length, NEW_PER_DAY);

  cards.slice(0, 10).forEach((card, i) => grade(user.id, card, i < 6, t0)); // knew 6, missed 4
  s = summary(user, t0 + 60_000);
  assert.deepEqual([s.dueToday, s.reviewsDue, s.newToday], [0, 0, 0], 'the daily allowance is used up');

  const t1 = t0 + DAY;
  s = summary(user, t1);
  assert.deepEqual([s.reviewsDue, s.newToday, s.dueToday], [4, NEW_PER_DAY, 4 + NEW_PER_DAY], 'missed cards return the next day');
  const session = sessionCards(user, {}, t1);
  assert.deepEqual(session.slice(0, 4).map((x) => x.id), cards.slice(6, 10).map((x) => x.id), 'due reviews come first');
  assert.ok(session.slice(4).every((x) => x.box === null));

  s = summary(user, t0 + 2 * DAY);
  assert.equal(s.reviewsDue, 10, 'cards answered correctly return two days later');
  assert.equal(s.decks[0].seen, 10);
  assert.equal(s.decks[0].total, 40);
});

test('streaks count consecutive IST days of practice', () => {
  const { streakFrom } = practice();
  const days = ['2026-03-08', '2026-03-09', '2026-03-10'];
  assert.deepEqual(streakFrom(days, ist('2026-03-10T12:00:00')), { current: 3, best: 3, today: true });
  assert.deepEqual(streakFrom(days, ist('2026-03-11T21:00:00')), { current: 3, best: 3, today: false }, 'alive until the day ends');
  assert.deepEqual(streakFrom(days, ist('2026-03-12T08:00:00')), { current: 0, best: 3, today: false });
  assert.deepEqual(streakFrom(['2026-01-01', '2026-01-02', '2026-01-05'], ist('2026-01-05T09:00:00')), { current: 1, best: 2, today: true });
  assert.deepEqual(streakFrom([], ist('2026-01-05T09:00:00')), { current: 0, best: 0, today: false });
});

test('quiz history is on the dashboard; practice data is exported and erased with the account', async () => {
  const c = srv.client();
  await c.login('history@example.com');
  await buy(c, ['item:hb-rag']);
  const quiz = catalog().getItem('hb-rag').quiz;
  await c.post('/api/items/hb-rag/quiz', { answers: quiz.map((q) => q.answer) });
  await c.post('/api/items/hb-rag/quiz', { answers: quiz.map(() => 9) });
  const d = (await c.get('/api/dashboard')).json;
  assert.equal(d.quizzes.length, 1);
  assert.equal(d.quizzes[0].itemId, 'hb-rag');
  assert.equal(d.quizzes[0].best, quiz.length);
  assert.equal(d.quizzes[0].count, 2);
  assert.deepEqual(d.quizzes[0].attempts.map((a) => a.score), [0, quiz.length], 'newest first');

  const card = catalog().getItem('hb-rag').cards[3];
  await c.post(`/api/practice/cards/${encodeURIComponent(card.id)}/grade`, { knew: true });
  const exported = (await c.get('/api/me/export')).json;
  assert.equal(exported.practiceCards[0].card_id, card.id);
  assert.equal(exported.practiceDays.length, 1);

  const { db } = require('../server/db');
  const id = (await c.get('/api/me')).json.user.id;
  assert.equal((await c.del('/api/me', { confirm: 'DELETE' })).status, 200);
  for (const t of ['card_state', 'practice_days']) assert.equal(db.prepare(`SELECT COUNT(*) AS n FROM ${t} WHERE user_id = ?`).get(id).n, 0, t);
});
