// Lists every module, chapter and lesson title in content/courses that matches a title in another provider's curriculum
// file exactly (after normalising), so copied titles can be found and changed. The curriculum file is only read, never copied.
//   node scripts/check-originality.js <path-to-curriculum.json> [course-id]
// Titles of three words or fewer are skipped (generic terms such as "List comprehensions" are fine). Exit code 1 on a match.
const fs = require('node:fs');
const path = require('node:path');

const COURSES_DIR = process.env.COURSES_DIR ? path.resolve(process.env.COURSES_DIR) : path.join(__dirname, '..', 'content', 'courses');

const normalise = (t) => String(t).toLowerCase().replace(/^\s*(quiz|task|mini project|challenge)\s*:\s*/, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const longEnough = (t) => normalise(t).split(' ').filter(Boolean).length > 3;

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

function main() {
  const [file, courseId] = process.argv.slice(2);
  if (!file) { console.error('Usage: node scripts/check-originality.js <path-to-curriculum.json> [course-id]'); process.exit(2); }
  const external = externalTitles(JSON.parse(fs.readFileSync(file, 'utf8')));
  const hits = ourTitles(courseId).filter(([, , title]) => longEnough(title) && external.has(normalise(title)));
  for (const [id, kind, title] of hits) console.log(`${id} ${kind}: ${title}`);
  console.log(hits.length ? `${hits.length} title(s) match the other curriculum.` : 'No matching titles.');
  process.exit(hits.length ? 1 : 0);
}

if (require.main === module) main();
module.exports = { normalise, externalTitles, ourTitles };
