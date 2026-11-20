// DSA practice: a hand-picked list of well-known problems. Each question has our own short statement, hints and the
// pattern behind it; the full problem and the judge live on LeetCode or GeeksforGeeks, which the question page links to.
// The problems, companies and roles are data files (content/dsa, see dsa-data.js); this module serves them.
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const config = require('./config');
const { fail } = require('./errors');
const { isAdmin, hasPurchased } = require('./auth');
const { loadDsaData, TOPICS, LEVELS } = require('./dsa-data');

const router = express.Router();

const data = loadDsaData(config.dsaDir);
const { companies: COMPANIES, roles: ROLES } = data;

const leetcodeUrl = (q) => (q.lc ? `https://leetcode.com/problems/${q.lc}/` : `https://leetcode.com/problemset/?search=${encodeURIComponent(q.title)}`);
// GeeksforGeeks problem URLs carry numeric ids that cannot be derived from a title, so link to a
// site-restricted search for the problem instead of guessing a URL that may not exist.
const gfgUrl = (q) => `https://www.google.com/search?q=${encodeURIComponent(`site:geeksforgeeks.org ${q.title}`)}`;

const QUESTIONS = data.questions.map((q) => ({ ...q, links: { leetcode: leetcodeUrl(q), gfg: gfgUrl(q) } }));

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
if (byId.size !== QUESTIONS.length) throw new Error('Duplicate DSA question id');

// DSA practice is a bonus for customers: it unlocks with any purchase (see hasPurchased). Everyone can see the list
// of titles with their topic, importance, companies and roles; the judge links, hints and solutions need the unlock.
const unlocked = (user) => !!user && (isAdmin(user) || hasPurchased(user.id));

// The list only needs what a row shows, so the bulky solutions are left out and fetched with the question.
const summary = (open) => ({ id, title, topic, difficulty, tier, links, solutions, companies, roleIds, patterns }) =>
  ({ id, title, topic, difficulty, tier, links: open ? links : null, hasSolutions: solutions.length > 0, companies, roles: roleIds, patterns });

// Companies that have at least one tagged problem, with how many; empty until the owner imports company data.
function companiesWithData() {
  const counts = new Map();
  for (const q of QUESTIONS) for (const id of new Set(q.companies.map((c) => c.company))) counts.set(id, (counts.get(id) || 0) + 1);
  return COMPANIES.filter((c) => counts.has(c.id)).map((c) => ({ ...c, count: counts.get(c.id) }));
}

router.get('/dsa', (req, res) => {
  const open = unlocked(req.user);
  res.json({ unlocked: open, topics: TOPICS, levels: LEVELS, roles: ROLES, companies: companiesWithData(), questions: QUESTIONS.map(summary(open)) });
});
router.get('/dsa/:id', (req, res) => {
  const q = byId.get(req.params.id);
  if (!q) throw fail(404, 'Question not found.');
  if (!req.user) throw fail(401, 'Please sign in to continue.');
  if (!unlocked(req.user)) throw fail(403, 'DSA practice unlocks with any purchase.');
  res.json({ question: q });
});

// Numbers for the admin "DSA data" tab: coverage by topic, level, role and company, and the result of the last CSV import.
function dsaStats() {
  const tally = (keys) => { const m = new Map(); for (const k of keys) m.set(k, (m.get(k) || 0) + 1); return m; };
  const rows = (map, order, name = (k) => k) => order.map((k) => ({ id: k, name: name(k), count: map.get(k) || 0 }));
  const reportFile = path.join(config.dsaDir, '_import-report.json');
  let lastImport = null;
  try { lastImport = JSON.parse(fs.readFileSync(reportFile, 'utf8')); } catch { /* no import has been run yet */ }
  return {
    total: QUESTIONS.length,
    byTopic: rows(tally(QUESTIONS.map((q) => q.topic)), TOPICS),
    byLevel: rows(tally(QUESTIONS.map((q) => q.difficulty)), LEVELS),
    byRole: rows(tally(QUESTIONS.flatMap((q) => q.roleIds)), ROLES.map((r) => r.id), (id) => ROLES.find((r) => r.id === id).name),
    byCompany: rows(tally(QUESTIONS.flatMap((q) => [...new Set(q.companies.map((c) => c.company))])), COMPANIES.map((c) => c.id), (id) => COMPANIES.find((c) => c.id === id).name),
    withoutCompanyData: QUESTIONS.filter((q) => !q.companies.length).length,
    companiesWithData: companiesWithData().length,
    lastImport,
  };
}

module.exports = { router, QUESTIONS, TOPICS, ROLES, COMPANIES, dsaStats, getQuestion: (id) => byId.get(id) };
