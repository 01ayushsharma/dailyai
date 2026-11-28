// Lists every module, chapter and lesson title in content/courses that matches a title in another provider's curriculum
// file, so copied titles can be found and changed. The curriculum files are only read, never copied.
//   node scripts/check-originality.js [--fuzzy] <path-to-curriculum.json> [more-curriculum.json ...] [course-id]
// Default behaviour (no --fuzzy): exact matches after normalising. Titles of three words or fewer are skipped
// (generic terms such as "List comprehensions" are fine). With --fuzzy, also flags near matches: word-set Jaccard
// similarity >= 0.6, or four consecutive significant words in common. Exit code 1 when anything matches.
const fs = require('node:fs');
const path = require('node:path');

const COURSES_DIR = process.env.COURSES_DIR ? path.resolve(process.env.COURSES_DIR) : path.join(__dirname, '..', 'content', 'courses');

const PREFIX = /^\s*(lesson|lab|quiz|check|build|case file|task|challenge|mini project|interview questions|deep dive)\s*:\s*/;
const normalise = (t) => String(t).toLowerCase().replace(PREFIX, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const longEnough = (t) => normalise(t).split(' ').filter(Boolean).length > 3;

// Fuzzy comparison: drop stop words, stem simple plurals, keep the word order for the n-gram check.
const STOP = new Set(['a', 'an', 'and', 'the', 'of', 'for', 'to', 'in', 'on', 'with', 'your', 'you', 'our', 'it', 'its',
  'is', 'are', 'be', 'that', 'this', 'these', 'those', 'what', 'how', 'why', 'when', 'where', 'which', 'who', 'into',
  'from', 'by', 'at', 'as', 'or', 'not', 'no', 'but', 'then', 'than', 'every', 'each', 'one', 'all', 'can', 'do',
  'does', 'did', 'has', 'have', 'had', 'will', 'would', 'should', 'about', 'over', 'under', 'up', 'out', 'off']);
const stem = (w) => (w.length > 3 && w.endsWith('ies') ? `${w.slice(0, -3)}y` : w.length > 3 && w.endsWith('sses') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') ? w.slice(0, -1) : w);
const significant = (t) => normalise(t).split(' ').filter((w) => w && !STOP.has(w)).map(stem);

function jaccard(a, b) {
  const sa = new Set(a); const sb = new Set(b);
  if (!sa.size || !sb.size) return 0;
  let shared = 0;
  for (const w of sa) if (sb.has(w)) shared += 1;
  return shared / (sa.size + sb.size - shared);
}

const ngrams = (words, n) => { const out = []; for (let i = 0; i + n <= words.length; i += 1) out.push(words.slice(i, i + n).join(' ')); return out; };
const sharesRun = (a, b, n = 4) => { const set = new Set(ngrams(b, n)); return ngrams(a, n).some((g) => set.has(g)); };

// Collects every "title" under handbooks[].courses[].sections[].lessons[] (and the section and course titles above them).
function externalTitles(data) {
  const titles = new Set();
  const add = (t) => { if (typeof t === 'string' && longEnough(t)) titles.add(normalise(t)); };
  for (const h of data.handbooks || []) for (const c of h.courses || []) {
    add(c.title);
    for (const s of c.sections || []) { add(s.title); for (const l of s.lessons || []) add(l.title); }
  }
  return titles;
}

function externalTitlesFrom(files) {
  const titles = new Set();
  for (const f of files) for (const t of externalTitles(JSON.parse(fs.readFileSync(f, 'utf8')))) titles.add(t);
  return titles;
}

function ourTitles(courseId) {
  const out = [];
  const ids = courseId ? [courseId] : fs.readdirSync(COURSES_DIR, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  for (const id of ids) {
    const file = path.join(COURSES_DIR, id, 'course.json');
    if (!fs.existsSync(file)) continue;
    const spec = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const m of spec.modules || []) {
      out.push([id, 'module', m.title]);
      for (const c of m.chapters || []) {
        out.push([id, 'chapter', c.title]);
        for (const l of c.lessons || []) out.push([id, 'lesson', typeof l === 'string' ? l : l.title]);
      }
    }
  }
  return out;
}

// Returns [{ id, kind, title, reason, match }] for every title that matches an external one.
function findMatches(titles, external, { fuzzy = false } = {}) {
  const extList = fuzzy ? [...external].map((t) => ({ t, words: significant(t) })) : [];
  const hits = [];
  for (const [id, kind, title] of titles) {
    if (!longEnough(title)) continue;
    if (external.has(normalise(title))) { hits.push({ id, kind, title, reason: 'exact', match: normalise(title) }); continue; }
    if (!fuzzy) continue;
    const words = significant(title);
    if (words.length < 2) continue;
    let best = null;
    for (const e of extList) {
      const score = jaccard(words, e.words);
      if (score >= 0.6 && (!best || score > best.score)) best = { score, t: e.t, reason: `similar words (${score.toFixed(2)})` };
      if (!best && sharesRun(words, e.words)) best = { score: 1, t: e.t, reason: 'shares 4 words in a row' };
    }
    if (best) hits.push({ id, kind, title, reason: best.reason, match: best.t });
  }
  return hits;
}

function main() {
  const args = process.argv.slice(2);
  const fuzzy = args.includes('--fuzzy');
  const rest = args.filter((a) => a !== '--fuzzy');
  if (!rest.length) { console.error('Usage: node scripts/check-originality.js [--fuzzy] <curriculum.json> [more.json ...] [course-id]'); process.exit(2); }
  const files = rest.filter((a) => fs.existsSync(a) && fs.statSync(a).isFile());
  const courseId = rest.filter((a) => !files.includes(a)).pop();
  if (!files.length) { console.error('No readable curriculum file given.'); process.exit(2); }
  const external = externalTitlesFrom(files);
  const hits = findMatches(ourTitles(courseId), external, { fuzzy });
  for (const h of hits) console.log(`${h.id} ${h.kind}: ${h.title}\n    ${h.reason} -> "${h.match}"`);
  console.log(hits.length ? `${hits.length} title(s) match the other curriculum.` : 'No matching titles.');
  process.exit(hits.length ? 1 : 0);
}

if (require.main === module) main();
module.exports = { normalise, significant, jaccard, externalTitles, externalTitlesFrom, ourTitles, findMatches };
