// "Notify me" lists for courses, modules and roadmap topics that have no material yet. Nothing is emailed from here:
// the owner reads the counts (and the CSV) in the admin panel and writes to people when the content is ready.
const express = require('express');
const catalog = require('./catalog');
const roadmaps = require('./roadmaps');
const { db } = require('./db');
const { requireUser } = require('./auth');
const { fail } = require('./errors');

const router = express.Router();

// A readable name for a waitlist topic, or null when it does not exist (anything else is refused).
function topicTitle(topic) {
  const [kind, ref] = String(topic).split(/:(.*)/s);
  if (kind === 'course') return catalog.getItem(ref)?.outline ? catalog.getItem(ref).title : null;
  if (kind === 'module') {
    const [courseId, moduleId, ...extra] = ref.split('/');
    const mod = !extra.length && catalog.getItem(courseId)?.outline?.find((m) => m.id === moduleId);
    return mod ? `${catalog.getItem(courseId).title}: ${mod.title}` : null;
  }
  if (kind === 'topic') return roadmaps.topicById.get(ref)?.title || null;
  return null;
}

router.post('/waitlist', requireUser, (req, res) => {
  const topic = String(req.body.topic || '');
  if (!topicTitle(topic)) throw fail(400, 'Unknown course or topic.');
  if (!req.user.email) throw fail(400, 'Add an email address on your Profile page so we can notify you.');
  db.prepare('INSERT OR IGNORE INTO waitlist (user_id, topic, created_at) VALUES (?, ?, ?)').run(req.user.id, topic, Date.now());
  res.json({ ok: true, topic });
});

router.delete('/waitlist', requireUser, (req, res) => {
  db.prepare('DELETE FROM waitlist WHERE user_id = ? AND topic = ?').run(req.user.id, String(req.body.topic || req.query.topic || ''));
  res.json({ ok: true });
});

// Per-topic counts for the admin panel; topics that no longer exist keep their raw id as the title.
function waitlistCounts() {
  return db.prepare('SELECT topic, COUNT(*) AS n FROM waitlist GROUP BY topic ORDER BY n DESC, topic').all()
    .map((r) => ({ topic: r.topic, title: topicTitle(r.topic) || r.topic, count: r.n }));
}

module.exports = { router, topicTitle, waitlistCounts };
