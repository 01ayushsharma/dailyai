// Roadmaps: ordered learning paths defined in content/roadmaps.json (or ROADMAPS_FILE). The file is validated against
// the catalogue at startup, so a typo in a course, module, cheat sheet or project id fails loudly instead of showing a
// broken path. A step can point at a course, a module ("course/module"), a cheat sheet, a project or the DSA section.
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const config = require('./config');
const catalog = require('./catalog');
const { db } = require('./db');

const router = express.Router();
const TYPES = ['course', 'module', 'cheatsheet', 'project', 'dsa'];
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;

function resolveRef(step, where) {
  const { type, ref } = step;
  if (type === 'dsa') return { title: 'DSA practice', href: '#/dsa', ready: true };
  if (type === 'module') {
    const [courseId, moduleId, ...extra] = String(ref).split('/');
    const course = catalog.getItem(courseId);
    const mod = course?.outline?.find((m) => m.id === moduleId);
    if (extra.length || !mod) throw new Error(`${where}: module "${ref}" does not exist (use "course/module").`);
    const ready = mod.chapters.some((c) => c.lessons.some((l) => l.ready));
    return { title: mod.title, parent: course.title, href: `#/item/${courseId}`, ready, course, mod };
  }
  const item = catalog.getItem(ref);
  const section = { course: 'courses', cheatsheet: 'cheatsheets', project: 'projects' }[type];
  if (!item || item.section !== section) throw new Error(`${where}: ${type} "${ref}" does not exist.`);
  return { title: item.title, href: `#/item/${item.id}`, ready: type === 'course' ? item.chapters.length > 0 : true, item };
}

function loadRoadmaps(file = config.roadmapsFile) {
  if (!fs.existsSync(file)) return [];
  const where = path.basename(file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(data.roadmaps)) throw new Error(`${where} needs a "roadmaps" array.`);
  const seen = new Set();
  return data.roadmaps.map((r, n) => {
    const at = `${where}: roadmap ${r.id || n + 1}`;
    if (!ID_RE.test(r.id || '')) throw new Error(`${at} needs an id of lowercase letters, digits and dashes.`);
    if (seen.has(r.id)) throw new Error(`${at} is a duplicate id.`);
    seen.add(r.id);
    for (const key of ['title', 'audience', 'description']) if (typeof r[key] !== 'string' || !r[key]) throw new Error(`${at} needs a ${key}.`);
    if (!Array.isArray(r.steps) || !r.steps.length) throw new Error(`${at} needs at least one step.`);
    const steps = r.steps.map((s, i) => {
      const stepAt = `${at}, step ${i + 1}`;
      if (!TYPES.includes(s.type)) throw new Error(`${stepAt}: unknown type "${s.type}" (use ${TYPES.join(', ')}).`);
      if (typeof s.note !== 'string' || !s.note) throw new Error(`${stepAt} needs a one-line note.`);
      return { type: s.type, ref: s.ref, note: s.note };
    });
    steps.forEach((s, i) => resolveRef(s, `${at}, step ${i + 1}`));
    return { id: r.id, title: r.title, audience: r.audience, description: r.description, steps };
  });
}

const roadmaps = loadRoadmaps();

// Per-step progress for a signed-in learner: required lessons done / required lessons in the step.
function progressFor(userId, step, ref) {
  if (!userId || step.type === 'dsa') return null;
  const target = ref.item || ref.course;
  const doneIds = new Set(db.prepare('SELECT chapter_id FROM progress WHERE user_id = ? AND item_id = ?').all(userId, target.id).map((r) => r.chapter_id));
  const units = target.chapters.filter((c) => !c.optional && (!ref.mod || c.module === ref.mod.id));
  return { done: units.filter((c) => doneIds.has(c.id)).length, total: units.length };
}

const describe = (r, userId) => ({
  ...r,
  steps: r.steps.map((s) => {
    const ref = resolveRef(s, r.id);
    return { type: s.type, ref: s.ref, note: s.note, title: ref.title, parent: ref.parent || null, href: ref.href, ready: ref.ready, progress: progressFor(userId, s, ref) };
  }),
});

router.get('/roadmaps', (req, res) => {
  res.json({ roadmaps: roadmaps.map((r) => describe(r, req.user?.id)) });
});

module.exports = { router, roadmaps, loadRoadmaps, topicById: new Map() };
