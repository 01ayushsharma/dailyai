// Flashcard practice with spaced repetition (Leitner boxes). Cards come from the "Interview Questions" chapters of
// courses and from the Q&A cheat sheet, and follow the chapter access rules: owned items only (a free preview
// chapter stays public), and cheat-sheet questions are free for signed-in users.
const express = require('express');
const catalog = require('./catalog');
const { db, tx } = require('./db');
const { requireUser, entitlementsOf } = require('./auth');
const { chapterAccess, canRead } = require('./access');
const { DAY, istDay, startOfIstDay } = require('./time');

const router = express.Router();
const { fail } = require('./errors');

const INTERVAL_DAYS = [0, 1, 2, 4, 8, 16]; // days until the next review, by Leitner box (1-5)
const NEW_PER_DAY = 10; // unseen cards added to "today's review" per day
const SESSION_MAX = 50;

// "Knew it" moves a card up one box (a new card starts in box 1), "didn't know" sends it back to box 1.
// The card is due again at the start of the IST day INTERVAL_DAYS[box] days later.
function schedule(box, knew, now) {
  const next = knew ? Math.min(5, (box || 1) + 1) : 1;
  return { box: next, dueAt: startOfIstDay(now) + INTERVAL_DAYS[next] * DAY };
}

// Consecutive IST days with practice, ending today, or yesterday (today is not over yet). `days` are YYYY-MM-DD.
function streakFrom(days, now = Date.now()) {
  const set = new Set(days);
  const today = set.has(istDay(now));
  let current = 0;
  for (let d = today ? now : now - DAY; set.has(istDay(d)); d -= DAY) current++;
  let best = 0;
  let run = 0;
  let prev = null;
  for (const day of [...set].sort()) {
    run = prev && Date.parse(day) - Date.parse(prev) === DAY ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return { current, best, today };
}

// Every card this user may practise, in catalog order.
function cardsFor(user) {
  const ent = entitlementsOf(user.id);
  return catalog.items.flatMap((item) => item.cards.filter((c) => canRead(chapterAccess(user, item, c.chapterIndex, ent))));
}

const statesOf = (userId) =>
  new Map(db.prepare('SELECT card_id, box, due_at, reviews, created_at FROM card_state WHERE user_id = ?').all(userId).map((r) => [r.card_id, r]));

const newAllowance = (states, now) => {
  const dayStart = startOfIstDay(now);
  return Math.max(0, NEW_PER_DAY - [...states.values()].filter((s) => s.created_at >= dayStart).length);
};

function streakOf(userId, now) {
  const days = db.prepare('SELECT day FROM practice_days WHERE user_id = ? ORDER BY day DESC LIMIT 400').all(userId).map((r) => r.day);
  return streakFrom(days, now);
}

// Due reviews plus today's share of unseen cards, per deck and overall.
function summary(user, now = Date.now()) {
  const states = statesOf(user.id);
  const decks = new Map();
  let reviewsDue = 0;
  let unseen = 0;
  for (const card of cardsFor(user)) {
    if (!decks.has(card.itemId)) {
      const item = catalog.getItem(card.itemId);
      decks.set(item.id, { itemId: item.id, title: item.title, section: item.section, total: 0, seen: 0, due: 0, mastered: 0 });
    }
    const deck = decks.get(card.itemId);
    const s = states.get(card.id);
    deck.total++;
    if (!s) { unseen++; continue; }
    deck.seen++;
    if (s.due_at <= now) { deck.due++; reviewsDue++; }
    if (s.box >= 5) deck.mastered++;
  }
  const newToday = Math.min(unseen, newAllowance(states, now));
  return { dueToday: reviewsDue + newToday, reviewsDue, newToday, newPerDay: NEW_PER_DAY, streak: streakOf(user.id, now), decks: [...decks.values()] };
}

// Cards for one session. Default: today's review (due cards, oldest first, then new ones within the daily allowance).
// mode=all: every card of one item (optionally one chapter), in order, e.g. from the reader's practice mode.
function sessionCards(user, { itemId = '', chapterId = '', all = false }, now = Date.now()) {
  let cards = cardsFor(user).filter((c) => (!itemId || c.itemId === itemId) && (!chapterId || c.chapterId === chapterId));
  const states = statesOf(user.id);
  if (!all) {
    const due = cards.filter((c) => states.has(c.id) && states.get(c.id).due_at <= now).sort((a, b) => states.get(a.id).due_at - states.get(b.id).due_at);
    const fresh = cards.filter((c) => !states.has(c.id)).slice(0, newAllowance(states, now));
    cards = [...due, ...fresh];
  }
  return cards.slice(0, SESSION_MAX).map((c) => {
    const s = states.get(c.id);
    return { id: c.id, itemId: c.itemId, itemTitle: catalog.getItem(c.itemId).title, chapterId: c.chapterId, ...catalog.cardHtml(c), box: s?.box ?? null, dueAt: s?.due_at ?? null };
  });
}

function grade(userId, card, knew, now = Date.now()) {
  return tx(() => {
    const prev = db.prepare('SELECT box FROM card_state WHERE user_id = ? AND card_id = ?').get(userId, card.id);
    const next = schedule(prev?.box, knew, now);
    db.prepare(`INSERT INTO card_state (user_id, card_id, item_id, box, due_at, reviews, lapses, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?)
      ON CONFLICT(user_id, card_id) DO UPDATE SET box = excluded.box, due_at = excluded.due_at, reviews = reviews + 1,
        lapses = lapses + excluded.lapses, updated_at = excluded.updated_at`)
      .run(userId, card.id, card.itemId, next.box, next.dueAt, knew ? 0 : 1, now, now);
    db.prepare('INSERT INTO practice_days (user_id, day, reviews) VALUES (?, ?, 1) ON CONFLICT(user_id, day) DO UPDATE SET reviews = reviews + 1')
      .run(userId, istDay(now));
    return { box: next.box, dueAt: next.dueAt, streak: streakOf(userId, now) };
  });
}

// ------------------------------------------------------------------ routes
router.get('/practice', requireUser, (req, res) => res.json(summary(req.user)));

router.get('/practice/session', requireUser, (req, res) => {
  const itemId = String(req.query.item || '');
  const chapterId = String(req.query.chapter || '');
  const item = itemId ? catalog.getItem(itemId) : null;
  if (itemId && (!item || !item.cards.length)) throw fail(404, 'There are no practice questions for this item.');
  const cards = sessionCards(req.user, { itemId, chapterId, all: req.query.mode === 'all' });
  if (item && !cards.length && !item.cards.some((c) => canRead(chapterAccess(req.user, item, c.chapterIndex)))) {
    throw fail(403, `Unlock ${item.title} to practise its interview questions.`);
  }
  res.json({ cards, item: item ? { id: item.id, title: item.title } : null });
});

router.post('/practice/cards/:id/grade', requireUser, (req, res) => {
  if (typeof req.body.knew !== 'boolean') throw fail(400, 'Say whether you knew the answer.');
  const card = catalog.getCard(req.params.id);
  if (!card) throw fail(404, 'Card not found.');
  const item = catalog.getItem(card.itemId);
  if (!canRead(chapterAccess(req.user, item, card.chapterIndex))) throw fail(403, `Unlock ${item.title} to practise its interview questions.`);
  res.json(grade(req.user.id, card, req.body.knew));
});

module.exports = { router, schedule, streakFrom, summary, sessionCards, grade, istDay, startOfIstDay, NEW_PER_DAY };
