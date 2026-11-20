// DSA problem data: content/dsa/*.json (any number of problem files), companies.json and roles.json. Pure file loading and
// validation (no Express, no database) so the import script and the tests can use it too.
//
// Problem files are JSON arrays, read in file-name order (files starting with "_" and companies.json / roles.json are skipped).
// An entry with a new id defines a problem. An entry whose id already exists (from a file that sorts earlier) only adds
// pitch, edge, solutions, companies, roles and patterns to it; its other fields are ignored.
const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_DIR = path.join(__dirname, '..', 'content', 'dsa');

const TOPICS = [
  'Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Stack', 'Binary Search', 'Linked List', 'Trees',
  'Tries', 'Heap', 'Backtracking', 'Graphs', 'Dynamic Programming', 'Greedy & Intervals', 'Strings', 'Math',
];
const LEVELS = ['Easy', 'Medium', 'Hard'];
const TIERS = [1, 2, 3]; // importance: 1 must know, 2 very likely, 3 good to know
const KINDS = ['brute', 'alt', 'opt', 'py'];
const SLUG = /^[a-z0-9-]+$/;
const RESERVED = new Set(['companies.json', 'roles.json']);

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

function loadCompanies(dir = DEFAULT_DIR) {
  const file = path.join(dir, 'companies.json');
  if (!fs.existsSync(file)) return [];
  const list = readJson(file).companies;
  if (!Array.isArray(list)) throw new Error('dsa/companies.json needs a "companies" array.');
  const seen = new Set();
  const out = [];
  for (const c of list) {
    if (!c || !SLUG.test(c.id || '') || typeof c.name !== 'string' || !c.name.trim()) throw new Error(`dsa/companies.json: every company needs an id of lowercase letters, digits and dashes and a name (${JSON.stringify(c?.id)}).`);
    if (seen.has(c.id)) throw new Error(`dsa/companies.json: duplicate company id "${c.id}".`);
    seen.add(c.id);
    if (c.letter !== undefined && !(typeof c.letter === 'string' && c.letter.length >= 1 && c.letter.length <= 2)) throw new Error(`dsa/companies.json: "${c.id}" letter must be one or two characters.`);
    if (c.color !== undefined && !/^#[0-9a-f]{3,8}$/i.test(c.color)) throw new Error(`dsa/companies.json: "${c.id}" color must look like #1a73e8.`);
    if (c.example) continue; // sample rows that show the format are not real companies
    out.push({ id: c.id, name: c.name.trim(), letter: c.letter || c.name.trim()[0].toUpperCase(), color: c.color || null });
  }
  return out;
}

function loadRoles(dir = DEFAULT_DIR) {
  const file = path.join(dir, 'roles.json');
  if (!fs.existsSync(file)) return [];
  const list = readJson(file).roles;
  if (!Array.isArray(list)) throw new Error('dsa/roles.json needs a "roles" array.');
  const seen = new Set();
  return list.map((r) => {
    if (!r || !SLUG.test(r.id || '') || typeof r.name !== 'string' || !r.name) throw new Error(`dsa/roles.json: every role needs an id and a name (${JSON.stringify(r?.id)}).`);
    if (seen.has(r.id)) throw new Error(`dsa/roles.json: duplicate role id "${r.id}".`);
    seen.add(r.id);
    if (!Array.isArray(r.topics) || r.topics.some((t) => !TOPICS.includes(t))) throw new Error(`dsa/roles.json: role "${r.id}" lists a topic that does not exist (use ${TOPICS.join(', ')}).`);
    return { id: r.id, name: r.name, note: r.note || '', topics: r.topics };
  });
}

// companies: [{ company: "<company id>", year?, source?, role? }]; the display name is filled in from companies.json.
function checkExtras(e, where, companyIds, roleIds, companyNames) {
  const out = {};
  if (e.roles !== undefined) {
    if (!Array.isArray(e.roles) || e.roles.some((r) => !roleIds.has(r))) throw new Error(`${where}: "roles" must list known role ids.`);
    out.roles = e.roles;
  }
  if (e.patterns !== undefined) {
    if (!Array.isArray(e.patterns) || e.patterns.some((p) => !SLUG.test(p))) throw new Error(`${where}: "patterns" must be slugs such as "sliding-window".`);
    out.patterns = e.patterns;
  }
  if (e.companies !== undefined) {
    if (!Array.isArray(e.companies)) throw new Error(`${where}: "companies" must be an array.`);
    out.companies = e.companies.map((c) => {
      if (!c || !companyIds.has(c.company)) throw new Error(`${where}: unknown company "${c?.company}" (add it to companies.json).`);
      if (c.year !== undefined && !(Number.isInteger(c.year) && c.year >= 1990 && c.year <= 2100)) throw new Error(`${where}: company "${c.company}" has a bad year.`);
      if (c.role !== undefined && !roleIds.has(c.role)) throw new Error(`${where}: company "${c.company}" has unknown role "${c.role}".`);
      if (typeof c.source !== 'string' || !c.source.trim()) throw new Error(`${where}: company "${c.company}" needs a source.`);
      return { company: c.company, name: companyNames.get(c.company), ...(c.year !== undefined ? { year: c.year } : {}), source: c.source.trim(), ...(c.role !== undefined ? { role: c.role } : {}) };
    });
  }
  return out;
}

function loadProblems(dir, companies, roles, skip = []) {
  const companyIds = new Set(companies.map((c) => c.id));
  const companyNames = new Map(companies.map((c) => [c.id, c.name]));
  const roleIds = new Set(roles.map((r) => r.id));
  const files = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.startsWith('_') && !RESERVED.has(f) && !skip.includes(f)).sort()
    : [];
  const problems = new Map();
  for (const file of files) {
    const list = readJson(path.join(dir, file));
    if (!Array.isArray(list)) throw new Error(`dsa/${file} must be an array of problems.`);
    for (const e of list) {
      const where = `dsa/${file}: ${e?.id}`;
      if (!e || !SLUG.test(e.id || '')) throw new Error(`dsa/${file}: every problem needs an id of lowercase letters, digits and dashes.`);
      if (Array.isArray(e.solutions) && e.solutions.some((s) => !KINDS.includes(s.kind))) throw new Error(`${where}: a solution has an unknown kind (use ${KINDS.join(', ')}).`);
      const extras = checkExtras(e, where, companyIds, roleIds, companyNames);
      const existing = problems.get(e.id);
      if (existing) {
        if (existing._file === file) throw new Error(`${where}: duplicate problem id.`);
        Object.assign(existing, {
          pitch: e.pitch || existing.pitch, edge: e.edge || existing.edge,
          ...(Array.isArray(e.solutions) ? { solutions: e.solutions } : {}), ...extras,
        });
        continue;
      }
      if (!TOPICS.includes(e.topic) || !LEVELS.includes(e.difficulty) || !TIERS.includes(e.tier) || typeof e.title !== 'string' || typeof e.statement !== 'string') {
        throw new Error(`${where}: a new problem needs a title, statement, a known topic (${TOPICS.join(', ')}), difficulty (${LEVELS.join(', ')}) and tier (1, 2 or 3).`);
      }
      problems.set(e.id, {
        _file: file, id: e.id, lc: 'lc' in e ? e.lc : e.id, title: e.title, topic: e.topic, difficulty: e.difficulty, tier: e.tier,
        statement: e.statement, hints: e.hints || [], pattern: e.pattern || '', time: e.time || '', space: e.space || '',
        pitch: e.pitch ?? '', edge: e.edge ?? '', solutions: e.solutions || [], companies: [], roles: [], patterns: [], ...extras,
      });
    }
  }
  return [...problems.values()].map(({ _file, ...q }) => ({
    ...q,
    // a problem matches a role when it lists the role, or its topic is one of the role's topics
    roleIds: roles.filter((r) => q.roles.includes(r.id) || r.topics.includes(q.topic)).map((r) => r.id),
  }));
}

function loadDsaData(dir = DEFAULT_DIR, { skip = [] } = {}) {
  const companies = loadCompanies(dir);
  const roles = loadRoles(dir);
  return { companies, roles, questions: loadProblems(dir, companies, roles, skip) };
}

module.exports = { DEFAULT_DIR, TOPICS, LEVELS, TIERS, KINDS, SLUG, loadDsaData, loadCompanies, loadRoles };
