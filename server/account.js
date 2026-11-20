const express = require('express');
const { db, tx } = require('./db');
const { requireUser, sha256, parseCookies, publicUser } = require('./auth');
const { userBookings } = require('./bookings');
const { mail } = require('./notify');

const router = express.Router();
const { fail } = require('./errors');

// ------------------------------------------------------------------ devices & sessions
router.get('/me/sessions', requireUser, (req, res) => {
  const rows = db.prepare(`SELECT public_id, ua_summary, created_at, last_used_at FROM sessions WHERE user_id = ? AND expires_at > ?
    ORDER BY COALESCE(last_used_at, created_at) DESC LIMIT 50`).all(req.user.id, Date.now());
  res.json({ rows: rows.map((s) => ({ id: s.public_id, device: s.ua_summary || 'Unknown device', createdAt: s.created_at, lastUsedAt: s.last_used_at || s.created_at, current: s.public_id === req.sessionId })) });
});

// Revoking the session in use signs this browser out too.
router.delete('/me/sessions/:id', requireUser, (req, res) => {
  if (!db.prepare('DELETE FROM sessions WHERE public_id = ? AND user_id = ?').run(String(req.params.id), req.user.id).changes) throw fail(404, 'Session not found.');
  const current = req.params.id === req.sessionId;
  if (current) res.clearCookie('sid', { path: '/' });
  res.json({ ok: true, current });
});

router.post('/me/sessions/revoke-others', requireUser, (req, res) => {
  const revoked = db.prepare('DELETE FROM sessions WHERE user_id = ? AND public_id IS NOT ?').run(req.user.id, req.sessionId).changes;
  res.json({ ok: true, revoked });
});

// ------------------------------------------------------------------ notification preferences
// reminders: session reminder emails (and WhatsApp, when enabled). newsletter: the subscribers list, which needs an email.
router.patch('/me/preferences', requireUser, (req, res) => {
  const { reminders, newsletter } = req.body;
  if (reminders !== undefined && typeof reminders !== 'boolean') throw fail(400, 'Reminders must be on or off.');
  if (newsletter !== undefined && typeof newsletter !== 'boolean') throw fail(400, 'Newsletter must be on or off.');
  if (newsletter === true && !req.user.email) throw fail(400, 'Add an email address on this page to get the newsletter.');
  const user = { ...req.user };
  if (reminders !== undefined) {
    db.prepare('UPDATE users SET reminders = ? WHERE id = ?').run(reminders ? 1 : 0, user.id);
    user.reminders = reminders ? 1 : 0;
  }
  if (newsletter === true && db.prepare("INSERT OR IGNORE INTO subscribers (email, source, created_at) VALUES (?, 'profile', ?)").run(user.email, Date.now()).changes) {
    mail.welcomeSubscriber(user.email);
  }
  if (newsletter === false && user.email) db.prepare('DELETE FROM subscribers WHERE email = ?').run(user.email);
  res.json({ user: publicUser(user) });
});

// Everything we hold about the signed-in user, as a downloadable JSON file.
router.get('/me/export', requireUser, (req, res) => {
  const id = req.user.id;
  const all = (sql) => db.prepare(sql).all(id);
  const orders = all('SELECT id, subtotal, discount, total, coupon, status, provider, created_at, paid_at, refunded_at, utm FROM orders WHERE user_id = ? ORDER BY id');
  const lines = db.prepare('SELECT title, price FROM order_items WHERE order_id = ?');
  const data = {
    exportedAt: new Date().toISOString(),
    account: { id, name: req.user.name, email: req.user.email, phone: req.user.phone, createdAt: req.user.created_at, lastLogin: req.user.last_login, utm: req.user.utm },
    preferences: publicUser(req.user).prefs,
    sessions: all('SELECT ua_summary AS device, created_at, last_used_at, expires_at FROM sessions WHERE user_id = ?'),
    orders: orders.map((o) => ({ ...o, items: lines.all(o.id) })),
    access: all('SELECT scope, target, source, created_at FROM entitlements WHERE user_id = ?'),
    progress: all('SELECT item_id, chapter_id, done_at FROM progress WHERE user_id = ?'),
    roadmap: { following: req.user.roadmap_id || null, topicsDone: all('SELECT topic_id, done_at FROM topic_progress WHERE user_id = ?') },
    waitlist: all('SELECT topic, created_at FROM waitlist WHERE user_id = ?'),
    quizAttempts: all('SELECT item_id, score, total, created_at FROM quiz_attempts WHERE user_id = ?'),
    practiceCards: all('SELECT card_id, item_id, box, due_at, reviews, lapses, created_at, updated_at FROM card_state WHERE user_id = ?'),
    practiceDays: all('SELECT day, reviews FROM practice_days WHERE user_id = ? ORDER BY day'),
    bookmarksAndNotes: all('SELECT item_id, chapter_id, bookmarked, note, position, saved_at, updated_at FROM chapter_state WHERE user_id = ?'),
    ratings: all('SELECT item_id, stars, comment, hidden, created_at, updated_at FROM ratings WHERE user_id = ?'),
    bookings: userBookings(id).map(({ call, ...b }) => b),
    messagesSent: all('SELECT name, email, phone, message, created_at FROM messages WHERE user_id = ?'),
    newsletter: req.user.email ? db.prepare('SELECT email, source, created_at FROM subscribers WHERE email = ?').all(req.user.email) : [],
  };
  res.set({ 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': 'attachment; filename="my-data.json"', 'Cache-Control': 'private, no-store' });
  res.send(JSON.stringify(data, null, 2));
});

// Deletes personal data. The user row is kept only as an anonymous stub because paid orders must be retained for tax records.
router.delete('/me', requireUser, (req, res) => {
  if (req.body?.confirm !== 'DELETE') throw fail(400, 'Type DELETE to confirm account deletion.');
  const u = req.user;
  tx(() => {
    db.prepare('DELETE FROM bookings WHERE user_id = ? AND status = ?').run(u.id, 'confirmed');
    for (const t of ['sessions', 'entitlements', 'progress', 'reading', 'quiz_attempts', 'messages', 'card_state', 'practice_days', 'chapter_state', 'ratings', 'waitlist', 'topic_progress']) db.prepare(`DELETE FROM ${t} WHERE user_id = ?`).run(u.id);
    for (const ident of [u.email, u.phone].filter(Boolean)) {
      db.prepare('DELETE FROM otps WHERE identifier = ?').run(ident);
      db.prepare('DELETE FROM subscribers WHERE email = ?').run(ident);
    }
    db.prepare("UPDATE users SET email = NULL, phone = NULL, name = 'Deleted user', utm = NULL, roadmap_id = NULL, deleted_at = ? WHERE id = ?").run(Date.now(), u.id);
  });
  const token = parseCookies(req.headers.cookie).sid;
  if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha256(token));
  res.clearCookie('sid', { path: '/' });
  res.json({ ok: true });
});

module.exports = { router };
