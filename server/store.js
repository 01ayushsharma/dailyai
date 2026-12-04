// Catalog, content gating, progress, quizzes, certificates, dashboard, contact form and newsletter.
// Orders/payments live in orders.js, bookings in bookings.js and the admin API in admin.js.
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const { marked } = require('marked');
const config = require('./config');
const catalog = require('./catalog');
const { db } = require('./db');
const { requireUser, entitlementsOf } = require('./auth');
const { chapterAccess, canRead } = require('./access');
const { stateFor } = require('./reader');
const { feedbackFor } = require('./ratings');
const { mail } = require('./notify');
const { rateLimit } = require('./ratelimit');
const { userBookings } = require('./bookings');
const { buildCertificate } = require('./certificate');
const dsa = require('./dsa');

const router = express.Router();
const { fail } = require('./errors');

// ------------------------------------------------------------------ catalog
// Chapter text, quiz answers and practice cards never go out with the catalog; only their counts do.
// For courses each entry in `chapters` is one lesson or quiz, tagged with its module and chapter (`group`).
function publicItem(item) {
  const { chapters, quiz, cards, ...rest } = item;
  return {
    ...rest, hasQuiz: !!quiz, cardCount: cards.length, requiredCount: chapters.filter((c) => !c.optional).length,
    chapters: chapters.map(({ id, title, minutes, type, free, module, group, level, optional, placement }, i) => ({
      id, title, minutes, cards: cards.filter((c) => c.chapterIndex === i).length,
      ...(type ? { type, free, module, group, level, optional, placement } : {}),
    })),
  };
}

// Optional lessons (deep dives and placement quizzes) are not needed to finish a course.
const requiredIds = (item) => new Set(item.chapters.filter((c) => !c.optional).map((c) => c.id));
const isComplete = (item, doneIds) => { const req = requiredIds(item); return req.size > 0 && [...req].every((id) => doneIds.has(id)); };

router.get('/catalog', (_req, res) => {
  res.json({
    brand: config.brand,
    siteUrl: config.siteUrl,
    contact: config.publicContact(),
    business: { name: config.business.name, address: config.business.address, gstin: config.business.gstin },
    analytics: config.analytics,
    paymentMode: config.paymentMode,
    fullCourse: catalog.fullCourse,
    sections: catalog.sections.map((s) => ({ ...s, ...catalog.sectionStats(s) })),
    items: catalog.items.map(publicItem),
    redirects: Object.fromEntries(Object.entries({ ...catalog.ARCHIVED_COURSES, ...catalog.ARCHIVED_COURSE_IDS }).filter(([, to]) => catalog.getItem(to))),
    movedModules: catalog.MOVED_MODULES,
    calls: catalog.calls,
    dsaCount: dsa.QUESTIONS.length,
  });
});

const doneChapters = (userId, itemId) =>
  db.prepare('SELECT chapter_id, done_at FROM progress WHERE user_id = ? AND item_id = ?').all(userId, itemId);

const bestQuiz = (userId, itemId) =>
  db.prepare('SELECT MAX(score) AS best, COUNT(*) AS attempts FROM quiz_attempts WHERE user_id = ? AND item_id = ?').get(userId, itemId);

router.get('/items/:id', (req, res) => {
  const item = catalog.getItem(req.params.id);
  if (!item) throw fail(404, 'Item not found.');
  const ent = req.user ? entitlementsOf(req.user.id) : [];
  const owned = !!req.user && catalog.hasAccess(ent, item);
  const done = req.user ? doneChapters(req.user.id, item.id).map((r) => r.chapter_id) : [];
  const quiz = item.quiz && owned ? { questions: item.quiz.length, ...bestQuiz(req.user.id, item.id) } : null;
  res.json({
    item: publicItem(item),
    owned,
    done,
    quiz,
    certificate: owned && !item.free && isComplete(item, new Set(done)),
    chapterAccess: item.chapters.map((_, i) => chapterAccess(req.user, item, i, ent)),
    feedback: feedbackFor(req.user, item),
  });
});

router.get('/items/:id/chapters/:cid', (req, res) => {
  const item = catalog.getItem(req.params.id);
  const idx = item ? item.chapters.findIndex((c) => c.id === req.params.cid) : -1;
  if (idx < 0) throw fail(404, 'Chapter not found.');
  const access = chapterAccess(req.user, item, idx);
  if (access === 'login') throw fail(401, 'Sign in to read this free cheat sheet.');
  if (access === 'locked') throw fail(403, 'Unlock this item to read this chapter.');
  const ch = item.chapters[idx];
  if (req.user && access === 'granted') {
    db.prepare('INSERT INTO reading (user_id, item_id, chapter_id, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, item_id) DO UPDATE SET chapter_id = excluded.chapter_id, updated_at = excluded.updated_at')
      .run(req.user.id, item.id, ch.id, Date.now());
  }
  res.json({
    id: ch.id, title: ch.title, minutes: ch.minutes, html: catalog.chapterHtml(ch), toc: catalog.chapterToc(ch), access,
    type: ch.type || 'lesson', placement: !!ch.placement, optional: !!ch.optional, level: ch.level || null,
    ...(ch.module ? { module: ch.moduleTitle, group: ch.groupTitle } : {}),
    // Lesson quizzes: questions only; answers are revealed after submitting.
    ...(ch.quiz ? { questions: ch.quiz.map(({ q, options }) => ({ q, options })), ...(req.user ? bestQuiz(req.user.id, lessonQuizKey(item, ch)) : {}) } : {}),
    mine: req.user && canRead(access) ? stateFor(req.user.id, item.id, ch.id) : null,
    prev: idx > 0 ? { id: item.chapters[idx - 1].id, title: item.chapters[idx - 1].title } : null,
    next: idx < item.chapters.length - 1 ? { id: item.chapters[idx + 1].id, title: item.chapters[idx + 1].title } : null,
  });
});

router.post('/items/:id/chapters/:cid/progress', requireUser, (req, res) => {
  const item = catalog.getItem(req.params.id);
  const idx = item ? item.chapters.findIndex((c) => c.id === req.params.cid) : -1;
  if (idx < 0) throw fail(404, 'Chapter not found.');
  if (chapterAccess(req.user, item, idx) !== 'granted') throw fail(403, 'You do not have access to this chapter.');
  if (req.body.done) {
    db.prepare('INSERT OR IGNORE INTO progress (user_id, item_id, chapter_id, done_at) VALUES (?, ?, ?, ?)').run(req.user.id, item.id, req.params.cid, Date.now());
  } else {
    db.prepare('DELETE FROM progress WHERE user_id = ? AND item_id = ? AND chapter_id = ?').run(req.user.id, item.id, req.params.cid);
  }
  res.json({ ok: true });
});

// ------------------------------------------------------------------ quizzes
// Lesson quizzes keep their attempts under "<item>/<lesson>" so they never mix with the end-of-course quiz.
const lessonQuizKey = (item, ch) => `${item.id}/${ch.id}`;
const grade = (questions, raw) => {
  const answers = Array.isArray(raw) ? raw : [];
  if (answers.length !== questions.length) throw fail(400, 'Please answer every question.');
  const results = questions.map((q, i) => ({ correct: Number(answers[i]) === q.answer, answer: q.answer, explain: q.explain }));
  return { results, score: results.filter((r) => r.correct).length };
};

// A placement quiz points to the first module (in course order) where the learner got a question wrong, or to the
// last module when everything was right. It never marks any other lesson complete.
function placementFor(item, ch, results) {
  const wrong = new Set(ch.quiz.filter((_, i) => !results[i].correct).map((q) => q.module));
  const order = item.outline.map((m) => m.id);
  const moduleId = order.find((id) => wrong.has(id)) || order[order.length - 1];
  const module = item.outline.find((m) => m.id === moduleId);
  const lesson = item.chapters.find((u) => u.module === moduleId && !u.placement);
  return { moduleId, moduleTitle: module.title, lessonId: lesson?.id || null, allCorrect: !wrong.size };
}

// Submitting a lesson quiz records the attempt and marks the lesson complete.
router.post('/items/:id/chapters/:cid/quiz', requireUser, (req, res) => {
  const item = catalog.getItem(req.params.id);
  const idx = item ? item.chapters.findIndex((c) => c.id === req.params.cid) : -1;
  if (idx < 0 || !item.chapters[idx].quiz) throw fail(404, 'Quiz not found.');
  if (chapterAccess(req.user, item, idx) !== 'granted') throw fail(403, 'Unlock this course to take this quiz.');
  const ch = item.chapters[idx];
  const { results, score } = grade(ch.quiz, req.body.answers);
  const placement = ch.placement ? placementFor(item, ch, results) : null;
  const now = Date.now();
  db.prepare('INSERT INTO quiz_attempts (user_id, item_id, score, total, created_at) VALUES (?, ?, ?, ?, ?)').run(req.user.id, lessonQuizKey(item, ch), score, ch.quiz.length, now);
  db.prepare('INSERT OR IGNORE INTO progress (user_id, item_id, chapter_id, done_at) VALUES (?, ?, ?, ?)').run(req.user.id, item.id, ch.id, now);
  res.json({ score, total: ch.quiz.length, results, ...(placement ? { placement } : {}), ...bestQuiz(req.user.id, lessonQuizKey(item, ch)) });
});
function quizFor(req) {
  const item = catalog.getItem(req.params.id);
  if (!item || !item.quiz) throw fail(404, 'This item has no quiz.');
  if (!catalog.hasAccess(entitlementsOf(req.user.id), item)) throw fail(403, 'Unlock this item to take its quiz.');
  return item;
}

router.get('/items/:id/quiz', requireUser, (req, res) => {
  const item = quizFor(req);
  res.json({
    title: item.title,
    questions: item.quiz.map(({ q, options }) => ({ q, options })),
    ...bestQuiz(req.user.id, item.id),
  });
});

// Answers are only revealed after submitting; every attempt is stored.
router.post('/items/:id/quiz', requireUser, (req, res) => {
  const item = quizFor(req);
  const { results, score } = grade(item.quiz, req.body.answers);
  db.prepare('INSERT INTO quiz_attempts (user_id, item_id, score, total, created_at) VALUES (?, ?, ?, ?, ?)').run(req.user.id, item.id, score, item.quiz.length, Date.now());
  res.json({ score, total: item.quiz.length, results, ...bestQuiz(req.user.id, item.id) });
});

// ------------------------------------------------------------------ certificate
router.get('/items/:id/certificate.pdf', requireUser, (req, res) => {
  const item = catalog.getItem(req.params.id);
  if (!item || item.free) throw fail(404, 'Item not found.');
  if (!catalog.hasAccess(entitlementsOf(req.user.id), item)) throw fail(403, 'Unlock this item first.');
  const done = doneChapters(req.user.id, item.id);
  if (!isComplete(item, new Set(done.map((d) => d.chapter_id)))) throw fail(400, 'Complete every chapter to get your certificate.');
  if (!req.user.name) throw fail(400, 'Add your name on the Profile page so it can be printed on the certificate.');
  const id = 'CERT-' + crypto.createHash('sha256').update(`${req.user.id}:${item.id}`).digest('hex').slice(0, 10).toUpperCase();
  res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="certificate-${item.id}.pdf"`, 'Cache-Control': 'private, no-store' });
  res.send(buildCertificate({ name: req.user.name, courseTitle: item.title, completedAt: Math.max(...done.map((d) => d.done_at)), id }));
});

// ------------------------------------------------------------------ continue learning
router.get('/continue', requireUser, (req, res) => {
  const rows = db.prepare('SELECT item_id, chapter_id FROM reading WHERE user_id = ? ORDER BY updated_at DESC LIMIT 5').all(req.user.id);
  for (const r of rows) {
    const item = catalog.getItem(r.item_id);
    const chapter = item?.chapters.find((c) => c.id === r.chapter_id);
    if (!item || !chapter) continue;
    const req2 = requiredIds(item);
    const done = doneChapters(req.user.id, item.id).filter((d) => req2.has(d.chapter_id)).length;
    return res.json({ next: { itemId: item.id, title: item.title, chapterId: chapter.id, chapterTitle: chapter.title, done, total: req2.size } });
  }
  res.json({ next: null });
});

// ---------------------------------------------------------------- dashboard
router.get('/dashboard', requireUser, (req, res) => {
  const ent = entitlementsOf(req.user.id);
  const doneIds = {};
  for (const r of db.prepare('SELECT item_id, chapter_id FROM progress WHERE user_id = ?').all(req.user.id)) (doneIds[r.item_id] ||= new Set()).add(r.chapter_id);
  const doneBy = Object.fromEntries(Object.entries(doneIds).map(([k, v]) => [k, v.size]));
  // Progress counts required lessons only; optional deep dives do not move the bar.
  const card = (i) => { const req2 = requiredIds(i); return { id: i.id, section: i.section, title: i.title, total: req2.size, done: [...req2].filter((id) => doneIds[i.id]?.has(id)).length, free: i.free, hasQuiz: !!i.quiz, best: i.quiz ? bestQuiz(req.user.id, i.id).best : null }; };
  const learning = catalog.items.filter((i) => !i.free && catalog.hasAccess(ent, i)).map(card);
  const freeStarted = catalog.items.filter((i) => i.free && doneBy[i.id]).map(card);

  const credits = db.prepare(`
    SELECT oi.id, oi.sku, oi.title FROM order_items oi
    JOIN orders o ON o.id = oi.order_id
    LEFT JOIN bookings b ON b.order_item_id = oi.id
    WHERE o.user_id = ? AND o.status = 'paid' AND oi.sku LIKE 'call:%' AND b.id IS NULL
    ORDER BY oi.id`).all(req.user.id);

  // Self-test history: the latest attempts per quiz, newest first.
  const quizzes = new Map();
  for (const a of db.prepare('SELECT item_id, score, total, created_at FROM quiz_attempts WHERE user_id = ? ORDER BY created_at DESC LIMIT 200').all(req.user.id)) {
    const item = catalog.getItem(a.item_id);
    if (!item) continue;
    if (!quizzes.has(item.id)) quizzes.set(item.id, { itemId: item.id, title: item.title, best: 0, count: 0, attempts: [] });
    const q = quizzes.get(item.id);
    q.best = Math.max(q.best, a.score);
    q.count++;
    if (q.attempts.length < 10) q.attempts.push({ score: a.score, total: a.total, created_at: a.created_at });
  }

  res.json({ learning: [...learning, ...freeStarted], credits, bookings: userBookings(req.user.id), hasAll: ent.some((e) => e.scope === 'all'), quizzes: [...quizzes.values()] });
});

// ------------------------------------------------------------------ contact & newsletter
const contactLimit = rateLimit({ windowMs: 3_600_000, max: 5, message: 'Too many messages. Please try again later.' });
router.post('/contact', contactLimit, (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 80);
  const message = String(req.body.message || '').trim().slice(0, 2000);
  const email = String(req.body.email || '').trim().slice(0, 120);
  const phone = String(req.body.phone || '').trim().slice(0, 30);
  if (!name || message.length < 5) throw fail(400, 'Please enter your name and a message.');
  if (!email && !phone) throw fail(400, 'Please give an email or phone number so we can reply.');
  db.prepare('INSERT INTO messages (user_id, name, email, phone, message, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.user?.id ?? null, name, email || null, phone || null, message, Date.now());
  mail.contactToOwner({ name, email, phone, message });
  res.json({ ok: true });
});

const subscribeLimit = rateLimit({ windowMs: 3_600_000, max: 10 });
router.post('/subscribe', subscribeLimit, (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw fail(400, 'Please enter a valid email address.');
  const added = db.prepare('INSERT OR IGNORE INTO subscribers (email, source, created_at) VALUES (?, ?, ?)')
    .run(email, String(req.body.source || 'site').slice(0, 40), Date.now()).changes;
  if (added) mail.welcomeSubscriber(email);
  res.json({ ok: true });
});

// ------------------------------------------------------------------ legal pages
// Reviewed legal text can be dropped in as content/legal/{terms,privacy,refund}.md; until then html is null and the
// site shows its draft (answered with 200 so browsers do not log an error for the normal case).
router.get('/legal/:kind', (req, res) => {
  if (!['terms', 'privacy', 'refund'].includes(req.params.kind)) throw fail(404, 'Not found.');
  const file = path.join(__dirname, '..', 'content', 'legal', `${req.params.kind}.md`);
  res.json({ html: fs.existsSync(file) ? marked.parse(fs.readFileSync(file, 'utf8'), { gfm: true }) : null });
});

module.exports = { router, chapterAccess };
