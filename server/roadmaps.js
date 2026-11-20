// Roadmaps: Roadmap -> Stage -> Topic group -> Topic. Topics live once in a library (content/roadmap-topics.json) and are
// reused by several roadmaps (content/roadmaps.json), so a tick or a finished lesson counts everywhere. Both files are
// validated against the catalogue and the DSA data at startup: a typo in an id, a link, a level or an empty stage stops
// the server with a message that names the file and the problem.
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const config = require('./config');
const catalog = require('./catalog');
const dsa = require('./dsa');
const { db } = require('./db');
const { requireUser } = require('./auth');
const { fail } = require('./errors');

const router = express.Router();
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const LINK_TYPES = ['lesson', 'module', 'course', 'cheatsheet', 'project', 'dsa-topic', 'dsa-question'];
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;

const lessonsOf = (course) => course.outline.flatMap((m) => m.chapters.flatMap((c) => c.lessons));

// Resolves one { type, ref } link to what the pages need. `required` lists the "<course>/<lesson>" keys that must be
// complete for the topic to count as done through lessons (written, not optional); other link types add none.
function resolveLink(link, where) {
  const { type, ref } = link || {};
  if (!LINK_TYPES.includes(type)) throw new Error(`${where}: unknown link type "${type}" (use ${LINK_TYPES.join(', ')}).`);
  if (typeof ref !== 'string' || !ref) throw new Error(`${where}: a ${type} link needs a ref.`);
  const missing = (hint) => new Error(`${where}: ${type} "${ref}" does not exist${hint ? ` (${hint})` : ''}.`);
  if (type === 'lesson') {
    const [courseId, lessonId, ...extra] = ref.split('/');
    const course = catalog.getItem(courseId);
    const lesson = !extra.length && course?.outline ? lessonsOf(course).find((l) => l.id === lessonId) : null;
    if (!lesson) throw missing('use "course/lesson"');
    return { type, ref, title: lesson.title, parent: course.title, href: lesson.ready ? `#/read/${courseId}/${lessonId}` : `#/item/${courseId}`, ready: lesson.ready, itemId: courseId, required: lesson.ready && !lesson.optional ? [`${courseId}/${lessonId}`] : [] };
  }
  if (type === 'module') {
    const [courseId, moduleId, ...extra] = ref.split('/');
    const course = catalog.getItem(courseId);
    const mod = !extra.length && course?.outline ? course.outline.find((m) => m.id === moduleId) : null;
    if (!mod) throw missing('use "course/module"');
    const written = course.chapters.filter((c) => c.module === mod.id);
    return { type, ref, title: mod.title, parent: course.title, href: written.length ? `#/read/${courseId}/${written[0].id}` : `#/item/${courseId}`, ready: written.length > 0, itemId: courseId, required: written.filter((c) => !c.optional).map((c) => `${courseId}/${c.id}`) };
  }
  if (type === 'dsa-topic') {
    if (!dsa.TOPICS.includes(ref)) throw missing(`one of ${dsa.TOPICS.join(', ')}`);
    return { type, ref, title: `DSA: ${ref}`, parent: null, href: `#/dsa?topic=${encodeURIComponent(ref)}`, ready: true, itemId: null, required: [] };
  }
  if (type === 'dsa-question') {
    const q = dsa.getQuestion(ref);
    if (!q) throw missing();
    return { type, ref, title: q.title, parent: `DSA: ${q.topic}`, href: `#/dsa/${ref}`, ready: true, itemId: null, required: [] };
  }
  const item = catalog.getItem(ref);
  const section = { course: 'courses', cheatsheet: 'cheatsheets', project: 'projects' }[type];
  if (!item || item.section !== section) throw missing();
  return { type, ref, title: item.title, parent: null, href: `#/item/${item.id}`, ready: type === 'course' ? item.chapters.length > 0 : true, itemId: item.id, required: [] };
}

const publicLink = ({ required, ...rest }) => rest;

function loadTopics(file = config.roadmapTopicsFile) {
  const topics = new Map();
  if (!fs.existsSync(file)) return topics;
  const where = path.basename(file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(data.topics)) throw new Error(`${where} needs a "topics" array.`);
  data.topics.forEach((t, n) => {
    const at = `${where}: topic ${t?.id || n + 1}`;
    if (!ID_RE.test(t?.id || '')) throw new Error(`${at} needs an id of lowercase letters, digits and dashes.`);
    if (topics.has(t.id)) throw new Error(`${at} is a duplicate id.`);
    for (const key of ['title', 'summary']) if (typeof t[key] !== 'string' || !t[key].trim()) throw new Error(`${at} needs a ${key}.`);
    if (!LEVELS.includes(t.level)) throw new Error(`${at} has unknown level "${t.level}" (use ${LEVELS.join(', ')}).`);
    if (t.optional !== undefined && typeof t.optional !== 'boolean') throw new Error(`${at}: optional must be true or false.`);
    if (!Number.isInteger(t.estMinutes) || t.estMinutes <= 0) throw new Error(`${at} needs estMinutes, a positive whole number.`);
    if (t.links !== undefined && !Array.isArray(t.links)) throw new Error(`${at}: links must be a list.`);
    const links = (t.links || []).map((l, i) => resolveLink(l, `${at}, link ${i + 1}`));
    topics.set(t.id, { id: t.id, title: t.title.trim(), summary: t.summary.trim(), level: t.level, optional: !!t.optional, estMinutes: t.estMinutes, links, required: [...new Set(links.flatMap((l) => l.required))] });
  });
  return topics;
}

function loadRoadmaps(file = config.roadmapsFile, topics = TOPICS) {
  if (!fs.existsSync(file)) return [];
  const where = path.basename(file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(data.roadmaps)) throw new Error(`${where} needs a "roadmaps" array.`);
  const seen = new Set();
  const roleIds = new Set(dsa.ROLES.map((r) => r.id));
  return data.roadmaps.map((r, n) => {
    const at = `${where}: roadmap ${r?.id || n + 1}`;
    if (!ID_RE.test(r?.id || '')) throw new Error(`${at} needs an id of lowercase letters, digits and dashes.`);
    if (Array.isArray(r.steps)) throw new Error(`${at} uses the old "steps" format. Roadmaps now have "stages" of "groups" of topic ids (see docs/CONTENT_GUIDE.md).`);
    const aliases = r.aliases || [];
    for (const id of [r.id, ...aliases]) {
      if (!ID_RE.test(id)) throw new Error(`${at}: "${id}" is not a valid id or alias.`);
      if (seen.has(id)) throw new Error(`${at}: "${id}" is a duplicate id.`);
      seen.add(id);
    }
    for (const key of ['title', 'audience', 'description']) if (typeof r[key] !== 'string' || !r[key].trim()) throw new Error(`${at} needs a ${key}.`);
    if (r.role !== null && !roleIds.has(r.role)) throw new Error(`${at} has unknown role "${r.role}" (use ${[...roleIds].join(', ')} or null).`);
    if (!Number.isInteger(r.estWeeks) || r.estWeeks <= 0) throw new Error(`${at} needs estWeeks, a positive whole number.`);
    if (!Array.isArray(r.stages) || !r.stages.length) throw new Error(`${at} needs at least one stage.`);
    const used = new Set();
    const stages = r.stages.map((s, si) => {
      const sAt = `${at}, stage ${si + 1}`;
      for (const key of ['title', 'goal']) if (typeof s?.[key] !== 'string' || !s[key].trim()) throw new Error(`${sAt} needs a ${key}.`);
      if (!Array.isArray(s.groups) || !s.groups.length) throw new Error(`${sAt} ("${s.title}") has no topic groups.`);
      let milestone = null;
      if (s.milestone !== undefined) {
        if (typeof s.milestone?.title !== 'string' || !s.milestone.title.trim()) throw new Error(`${sAt}: a milestone needs a title.`);
        milestone = { title: s.milestone.title.trim(), link: s.milestone.link ? publicLink(resolveLink(s.milestone.link, `${sAt}, milestone`)) : null };
      }
      const groups = s.groups.map((g, gi) => {
        const gAt = `${sAt}, group ${gi + 1}`;
        if (typeof g?.title !== 'string' || !g.title.trim()) throw new Error(`${gAt} needs a title.`);
        if (!Array.isArray(g.topics) || !g.topics.length) throw new Error(`${gAt} ("${g.title}") has no topics.`);
        for (const id of g.topics) {
          if (!topics.has(id)) throw new Error(`${gAt} ("${g.title}"): unknown topic id "${id}".`);
          if (used.has(id)) throw new Error(`${gAt} ("${g.title}"): topic "${id}" appears twice in this roadmap.`);
          used.add(id);
        }
        return { title: g.title.trim(), summary: g.summary || '', topics: g.topics };
      });
      return { n: si + 1, title: s.title.trim(), goal: s.goal.trim(), milestone, groups };
    });
    return { id: r.id, aliases, title: r.title.trim(), role: r.role, audience: r.audience.trim(), description: r.description.trim(), estWeeks: r.estWeeks, stages };
  });
}

const TOPICS = loadTopics();
const roadmaps = loadRoadmaps(config.roadmapsFile, TOPICS);
const topicById = TOPICS;
const roadmapById = new Map(roadmaps.map((r) => [r.id, r]));
const aliasTo = new Map(roadmaps.flatMap((r) => r.aliases.map((a) => [a, r.id])));
const roleName = (id) => dsa.ROLES.find((r) => r.id === id)?.name || null;

const topicsOf = (r) => r.stages.flatMap((s) => s.groups.flatMap((g) => g.topics));
const roadmapsWith = (topicId) => roadmaps.flatMap((r) => r.stages.flatMap((s) => (s.groups.some((g) => g.topics.includes(topicId)) ? [{ id: r.id, title: r.title, stage: s.n, stageTitle: s.title }] : [])));

// What a learner has finished: ticked topics, and the lessons they completed (a topic is also done once every required lesson it links to is).
function progressOf(userId) {
  if (!userId) return null;
  return {
    manual: new Set(db.prepare('SELECT topic_id FROM topic_progress WHERE user_id = ?').all(userId).map((r) => r.topic_id)),
    lessons: new Set(db.prepare('SELECT item_id, chapter_id FROM progress WHERE user_id = ?').all(userId).map((r) => `${r.item_id}/${r.chapter_id}`)),
  };
}
function doneState(topic, p) {
  const byLessons = !!p && topic.required.length > 0 && topic.required.every((k) => p.lessons.has(k));
  const manual = !!p && p.manual.has(topic.id);
  return { done: byLessons || manual, manual, byLessons };
}

const topicView = (t, p) => ({
  id: t.id, title: t.title, summary: t.summary, level: t.level, optional: t.optional, estMinutes: t.estMinutes,
  links: t.links.map(publicLink), ...(p ? doneState(t, p) : {}),
});

const count = (ids, p) => ({ done: ids.filter((id) => doneState(TOPICS.get(id), p).done).length, total: ids.length });

function summaryOf(r, p) {
  const ids = topicsOf(r);
  return {
    id: r.id, aliases: r.aliases, title: r.title, role: r.role, roleName: roleName(r.role), audience: r.audience, description: r.description, estWeeks: r.estWeeks,
    stages: r.stages.length, groups: r.stages.reduce((n, s) => n + s.groups.length, 0), topics: ids.length,
    optionalTopics: ids.filter((id) => TOPICS.get(id).optional).length, estMinutes: ids.reduce((n, id) => n + TOPICS.get(id).estMinutes, 0),
    progress: p ? count(ids, p) : null,
  };
}

// First topic still to do (required topics first), and where "Continue" should send the learner: its first ready link.
function nextTopic(r, p) {
  const ids = topicsOf(r).filter((id) => !p || !doneState(TOPICS.get(id), p).done);
  const id = ids.find((x) => !TOPICS.get(x).optional) || ids[0];
  if (!id) return null;
  const t = TOPICS.get(id);
  const first = t.links.find((l) => l.ready);
  return { id, title: t.title, href: first ? first.href : `#/roadmaps/${r.id}/${id}`, hasMaterial: !!first };
}

function detailOf(r, p) {
  return {
    ...summaryOf(r, p),
    next: nextTopic(r, p),
    stages: r.stages.map((s) => ({
      n: s.n, title: s.title, goal: s.goal, milestone: s.milestone,
      progress: count(s.groups.flatMap((g) => g.topics), p || { manual: new Set(), lessons: new Set() }),
      groups: s.groups.map((g) => ({
        title: g.title, summary: g.summary, progress: count(g.topics, p || { manual: new Set(), lessons: new Set() }),
        hasDsa: g.topics.some((id) => TOPICS.get(id).links.some((l) => l.type.startsWith('dsa'))),
        topics: g.topics.map((id) => topicView(TOPICS.get(id), p)),
      })),
    })),
  };
}

const find = (id) => roadmapById.get(id) || roadmapById.get(aliasTo.get(id));

router.get('/roadmaps', (req, res) => {
  const p = progressOf(req.user?.id);
  res.json({ roadmaps: roadmaps.map((r) => summaryOf(r, p)), following: req.user?.roadmap_id && roadmapById.has(req.user.roadmap_id) ? req.user.roadmap_id : null });
});

router.get('/roadmaps/:id', (req, res) => {
  const r = find(req.params.id);
  if (!r) throw fail(404, 'Roadmap not found.');
  res.json({ roadmap: detailOf(r, progressOf(req.user?.id)), following: req.user?.roadmap_id === r.id });
});

// The roadmaps that teach something from this course (shown on the course page).
router.get('/items/:id/roadmaps', (req, res) => {
  const id = req.params.id;
  res.json({ roadmaps: roadmaps.filter((r) => topicsOf(r).some((t) => TOPICS.get(t).links.some((l) => l.itemId === id))).map((r) => ({ id: r.id, title: r.title })) });
});

// Light list of every topic for the global search.
router.get('/roadmap-topics', (_req, res) => {
  res.json({ topics: [...TOPICS.values()].map((t) => ({ id: t.id, title: t.title, summary: t.summary, level: t.level, optional: t.optional, roadmap: roadmapsWith(t.id)[0]?.id || null })) });
});

router.get('/roadmap-topics/:id', (req, res) => {
  const t = TOPICS.get(req.params.id);
  if (!t) throw fail(404, 'Topic not found.');
  const p = progressOf(req.user?.id);
  const linked = (type) => t.links.filter((l) => l.type === type);
  const courseIds = new Set(t.links.filter((l) => l.itemId).map((l) => l.itemId));
  // Cheat sheets: the ones linked, plus the ones that point at a course this topic links to.
  const sheetIds = new Set([...linked('cheatsheet').map((l) => l.ref), ...catalog.items.filter((i) => i.section === 'cheatsheets' && courseIds.has(i.relatedCourse)).map((i) => i.id)]);
  const questions = new Map(linked('dsa-question').map((l) => [l.ref, dsa.getQuestion(l.ref)]));
  for (const l of linked('dsa-topic')) for (const q of dsa.QUESTIONS.filter((x) => x.topic === l.ref).sort((a, b) => a.tier - b.tier).slice(0, 5)) questions.set(q.id, q);
  const context = find(String(req.query.roadmap || ''));
  let siblings = null;
  if (context) {
    const ids = topicsOf(context);
    const i = ids.indexOf(t.id);
    if (i >= 0) siblings = { roadmap: { id: context.id, title: context.title, role: context.role }, prev: i > 0 ? { id: ids[i - 1], title: TOPICS.get(ids[i - 1]).title } : null, next: i < ids.length - 1 ? { id: ids[i + 1], title: TOPICS.get(ids[i + 1]).title } : null };
  }
  res.json({
    topic: topicView(t, p),
    roadmaps: roadmapsWith(t.id),
    cheatsheets: [...sheetIds].map((id) => ({ id, title: catalog.getItem(id).title, href: `#/item/${id}` })),
    questions: [...questions.values()].map((q) => ({ id: q.id, title: q.title, difficulty: q.difficulty, topic: q.topic })),
    siblings,
  });
});

router.post('/roadmap-topics/:id/done', requireUser, (req, res) => {
  const t = TOPICS.get(req.params.id);
  if (!t) throw fail(404, 'Topic not found.');
  if (typeof req.body.done !== 'boolean') throw fail(400, 'Say whether the topic is done (true or false).');
  if (req.body.done) db.prepare('INSERT OR IGNORE INTO topic_progress (user_id, topic_id, done_at) VALUES (?, ?, ?)').run(req.user.id, t.id, Date.now());
  else db.prepare('DELETE FROM topic_progress WHERE user_id = ? AND topic_id = ?').run(req.user.id, t.id);
  res.json({ ok: true, ...doneState(t, progressOf(req.user.id)) });
});

// The roadmap the learner chose to follow; "Recommended next" on the home page uses it. null stops following.
router.put('/me/roadmap', requireUser, (req, res) => {
  const id = req.body.roadmap;
  if (id !== null && !roadmapById.has(id)) throw fail(400, 'Unknown roadmap.');
  db.prepare('UPDATE users SET roadmap_id = ? WHERE id = ?').run(id, req.user.id);
  res.json({ ok: true, roadmap: id });
});

module.exports = { router, roadmaps, loadRoadmaps, loadTopics, topicById, aliasTo, detailOf };
