// Verified-buyer feedback. Only people who bought an item through an order (not a manual admin grant) can rate it,
// once each and editable. The average, count and comments are public only from MIN_PUBLIC ratings up; below that
// nothing is shown, and no placeholder numbers are ever used. A refund removes the buyer's rating from the numbers.
const express = require('express');
const catalog = require('./catalog');
const { db } = require('./db');
const { requireUser } = require('./auth');

const router = express.Router();
const { fail } = require('./errors');
const MIN_PUBLIC = 5;
const COMMENT_MAX = 500;

// The rating's author still owns the item through a paid order (the item, its section bundle or the full course).
const STILL_BUYER = `EXISTS (SELECT 1 FROM entitlements e WHERE e.user_id = r.user_id AND e.source = 'order'
  AND (e.scope = 'all' OR (e.scope = 'section' AND e.target = ?) OR (e.scope = 'item' AND e.target = r.item_id)))`;

const isBuyer = (userId, item) => !item.free && !!db.prepare(`SELECT 1 FROM entitlements WHERE user_id = ? AND source = 'order'
  AND (scope = 'all' OR (scope = 'section' AND target = ?) OR (scope = 'item' AND target = ?)) LIMIT 1`).get(userId, item.section, item.id);

const firstName = (name) => String(name || '').trim().split(/\s+/)[0];

function publicSummary(item) {
  const s = db.prepare(`SELECT COUNT(*) AS count, AVG(stars) AS average FROM ratings r WHERE r.item_id = ? AND ${STILL_BUYER}`).get(item.id, item.section);
  if (s.count < MIN_PUBLIC) return null;
  const comments = db.prepare(`SELECT r.stars, r.comment, r.updated_at, u.name FROM ratings r JOIN users u ON u.id = r.user_id
    WHERE r.item_id = ? AND r.hidden = 0 AND r.comment IS NOT NULL AND ${STILL_BUYER} ORDER BY r.updated_at DESC LIMIT 20`).all(item.id, item.section);
  return {
    count: s.count,
    average: Math.round(s.average * 10) / 10,
    comments: comments.map((c) => ({ stars: c.stars, comment: c.comment, updatedAt: c.updated_at, name: firstName(c.name) })),
  };
}

// What the item page shows: the public summary (or null), whether this user may rate, and their own rating.
function feedbackFor(user, item) {
  if (item.free) return null;
  const mine = user && db.prepare('SELECT stars, comment, hidden, updated_at FROM ratings WHERE user_id = ? AND item_id = ?').get(user.id, item.id);
  return {
    summary: publicSummary(item),
    minPublic: MIN_PUBLIC,
    canRate: !!user && isBuyer(user.id, item),
    mine: mine ? { stars: mine.stars, comment: mine.comment || '', hidden: !!mine.hidden, updatedAt: mine.updated_at } : null,
  };
}

const ratedItem = (req) => {
  const item = catalog.getItem(req.params.id);
  if (!item) throw fail(404, 'Item not found.');
  if (item.free) throw fail(400, 'Free cheat sheets cannot be rated.');
  return item;
};

// Create or edit the user's rating. A comment hidden by an admin stays hidden after edits.
router.put('/items/:id/rating', requireUser, (req, res) => {
  const item = ratedItem(req);
  if (!isBuyer(req.user.id, item)) throw fail(403, 'Only people who bought this item can rate it.');
  const { stars } = req.body;
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) throw fail(400, 'Choose a rating from 1 to 5 stars.');
  if (req.body.comment != null && typeof req.body.comment !== 'string') throw fail(400, 'The comment must be text.');
  const comment = String(req.body.comment || '').replace(/\r\n?/g, '\n').trim();
  if (comment.length > COMMENT_MAX) throw fail(400, `Comments can be up to ${COMMENT_MAX} characters.`);
  const now = Date.now();
  db.prepare(`INSERT INTO ratings (user_id, item_id, stars, comment, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, item_id) DO UPDATE SET stars = excluded.stars, comment = excluded.comment, updated_at = excluded.updated_at`)
    .run(req.user.id, item.id, stars, comment || null, now, now);
  res.json(feedbackFor(req.user, item));
});

router.delete('/items/:id/rating', requireUser, (req, res) => {
  const item = ratedItem(req);
  db.prepare('DELETE FROM ratings WHERE user_id = ? AND item_id = ?').run(req.user.id, item.id);
  res.json(feedbackFor(req.user, item));
});

// ------------------------------------------------------------------ admin helpers (routes in admin.js)
function adminList({ status, itemId, limit, offset }) {
  const where = [];
  const params = [];
  if (status === 'hidden' || status === 'visible') where.push(`r.hidden = ${status === 'hidden' ? 1 : 0}`);
  if (itemId) { where.push('r.item_id = ?'); params.push(itemId); }
  const sql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const total = db.prepare(`SELECT COUNT(*) AS n FROM ratings r ${sql}`).get(...params).n;
  const rows = db.prepare(`SELECT r.id, r.item_id, r.stars, r.comment, r.hidden, r.updated_at, u.id AS user_id, u.name, u.email, u.phone
    FROM ratings r JOIN users u ON u.id = r.user_id ${sql} ORDER BY r.updated_at DESC LIMIT ? OFFSET ?`).all(...params, limit, offset);
  return { total, rows: rows.map((r) => ({ ...r, hidden: !!r.hidden, itemTitle: catalog.getItem(r.item_id)?.title || r.item_id })) };
}

const setHidden = (id, hidden) => db.prepare('UPDATE ratings SET hidden = ? WHERE id = ?').run(hidden ? 1 : 0, id).changes > 0;

module.exports = { router, feedbackFor, adminList, setHidden };
