// Reader extras: per-user bookmarks, private notes and reading position for each chapter, and the free cheat-sheet PDF.
// Notes are stored as plain text, returned only to their author, and escaped by the front end's html tag.
const express = require('express');
const catalog = require('./catalog');
const { db } = require('./db');
const { requireUser, entitlementsOf } = require('./auth');
const { chapterAccess, canRead } = require('./access');
const { buildCheatSheetPdf } = require('./sheetpdf');

const router = express.Router();
const { fail } = require('./errors');
const NOTE_MAX = 2000;

function stateFor(userId, itemId, chapterId) {
  const r = db.prepare('SELECT bookmarked, note, position FROM chapter_state WHERE user_id = ? AND item_id = ? AND chapter_id = ?').get(userId, itemId, chapterId);
  return { bookmarked: !!r?.bookmarked, note: r?.note || '', position: r?.position ?? null };
}

function readableChapter(req) {
  const item = catalog.getItem(req.params.id);
  const idx = item ? item.chapters.findIndex((c) => c.id === req.params.cid) : -1;
  if (idx < 0) throw fail(404, 'Chapter not found.');
  if (!canRead(chapterAccess(req.user, item, idx))) throw fail(403, 'You do not have access to this chapter.');
  return { item, chapter: item.chapters[idx] };
}

// Partial update with any of { bookmarked: boolean, note: string, position: 0..1 }.
router.put('/items/:id/chapters/:cid/state', requireUser, (req, res) => {
  const { item, chapter } = readableChapter(req);
  const body = req.body;
  const current = stateFor(req.user.id, item.id, chapter.id);
  const next = { ...current };
  if (body.bookmarked !== undefined) {
    if (typeof body.bookmarked !== 'boolean') throw fail(400, 'Bookmarked must be true or false.');
    next.bookmarked = body.bookmarked;
  }
  if (body.note !== undefined) {
    if (typeof body.note !== 'string') throw fail(400, 'A note must be text.');
    next.note = body.note.replace(/\r\n?/g, '\n').trim();
    if (next.note.length > NOTE_MAX) throw fail(400, `Notes can be up to ${NOTE_MAX} characters.`);
  }
  if (body.position !== undefined) {
    if (typeof body.position !== 'number' || !(body.position >= 0 && body.position <= 1)) throw fail(400, 'Position must be a number from 0 to 1.');
    next.position = Math.round(body.position * 1000) / 1000;
  }
  const now = Date.now();
  const saved = next.bookmarked !== current.bookmarked || next.note !== current.note;
  db.prepare(`INSERT INTO chapter_state (user_id, item_id, chapter_id, bookmarked, note, position, saved_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, item_id, chapter_id) DO UPDATE SET bookmarked = excluded.bookmarked, note = excluded.note, position = excluded.position,
      saved_at = COALESCE(excluded.saved_at, saved_at), updated_at = excluded.updated_at`)
    .run(req.user.id, item.id, chapter.id, next.bookmarked ? 1 : 0, next.note || null, next.position, saved ? now : null, now);
  res.json(next);
});

// Bookmarked or annotated chapters the user can still read (a refund hides them; the data stays in the export).
router.get('/bookmarks', requireUser, (req, res) => {
  const ent = entitlementsOf(req.user.id);
  const rows = db.prepare(`SELECT item_id, chapter_id, bookmarked, note, saved_at FROM chapter_state
    WHERE user_id = ? AND (bookmarked = 1 OR note IS NOT NULL) ORDER BY saved_at DESC LIMIT 200`).all(req.user.id);
  const out = [];
  for (const r of rows) {
    const item = catalog.getItem(r.item_id);
    const idx = item ? item.chapters.findIndex((c) => c.id === r.chapter_id) : -1;
    if (idx < 0 || !canRead(chapterAccess(req.user, item, idx, ent))) continue;
    out.push({ itemId: item.id, itemTitle: item.title, chapterId: r.chapter_id, chapterTitle: item.chapters[idx].title, bookmarked: !!r.bookmarked, note: r.note || '', savedAt: r.saved_at });
  }
  res.json({ rows: out });
});

// Free cheat sheets as a printable PDF (sign-in required, like reading them). The content is static, so it is built once.
const pdfCache = new Map();
router.get('/items/:id/cheatsheet.pdf', requireUser, (req, res) => {
  const item = catalog.getItem(req.params.id);
  if (!item || item.section !== 'cheatsheets' || !item.chapters.length) throw fail(404, 'Only free cheat sheets can be downloaded as a PDF.');
  if (!pdfCache.has(item.id)) pdfCache.set(item.id, buildCheatSheetPdf(item, item.chapters));
  res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${item.id}.pdf"`, 'Cache-Control': 'private, no-store' });
  res.send(pdfCache.get(item.id));
});

module.exports = { router, stateFor };
