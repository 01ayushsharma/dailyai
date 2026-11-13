// Round 3: free courses, shared modules, lesson levels and optional lessons, placement quizzes, roadmaps and the
// bundle covering paid courses only. Uses the fixture courses (fx-free, fx-shared, fx-placement, fx-course).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { start, tmpDir } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

const catalog = () => require('../server/catalog');
async function buy(c, skus) {
  const o = await c.post('/api/orders', { skus });
  assert.equal((await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
}
const publicItem = async (id) => (await srv.client().get('/api/catalog')).json.items.find((i) => i.id === id);

test('a free course is readable after sign-in, has price 0, and can never be bought or put in a cart', async () => {
  const fx = await publicItem('fx-free');
  assert.equal(fx.free, true);
  assert.equal(fx.price, 0);

  const guest = srv.client();
  assert.equal((await guest.get('/api/items/fx-free/chapters/free-hello')).status, 401);
  const learner = srv.client();
  await learner.login('free-learner@example.com', 'Free Learner');
  const r = await learner.get('/api/items/fx-free/chapters/free-hello');
  assert.equal(r.status, 200);
  assert.equal(r.json.access, 'granted');
  assert.equal((await learner.get('/api/items/fx-free')).json.owned, true, 'a free course counts as owned');

  assert.throws(() => catalog().quote(['item:fx-free']), /Unknown product/);
  const order = await learner.post('/api/orders', { skus: ['item:fx-free'] });
  assert.equal(order.status, 400);
  assert.equal((await learner.post('/api/quote', { skus: ['item:fx-free'] })).status, 400);
});

test('free courses do not get cheat-sheet behaviour: no PDF download, no auto-generated flashcards, no certificate', async () => {
  const learner = srv.client();
  await learner.login('free-extras@example.com');
  assert.equal((await learner.get('/api/items/fx-free/cheatsheet.pdf')).status, 404);
  assert.equal(catalog().getItem('fx-free').cards.length, 0);
  assert.equal((await learner.get('/api/items/fx-free/certificate.pdf')).status, 404);
  assert.equal((await learner.get('/api/items/cs-rag/cheatsheet.pdf')).status, 200, 'cheat sheets still download');
});

test('the Courses bundle counts and prices the paid courses only', async () => {
  const { sections } = (await srv.client().get('/api/catalog')).json;
  const courses = sections.find((s) => s.id === 'courses');
  const paid = catalog().itemsInSection('courses').filter((i) => !i.free);
  assert.equal(courses.count, paid.length);
  assert.equal(courses.total, paid.length + 1, 'the fixture free course is listed but not counted');
  assert.equal(courses.sumPrice, paid.length * 299);
  assert.equal(courses.bundlePrice, 999, 'bundle price unchanged');
  const q = catalog().quote(['section:courses']);
  assert.equal(q.total, 999);
});

test('a shared module reuses the source lessons under prefixed ids, keeps progress per course and does not unlock the other course', async () => {
  const shared = await publicItem('fx-shared');
  const mod = shared.outline.find((m) => m.id === 'shared-deeper');
  assert.deepEqual(mod.sharedFrom, { course: 'fx-course', courseTitle: 'Course Structure Demo', module: 'deeper' });
  assert.equal(mod.title, 'Going deeper (shared)');
  assert.deepEqual(shared.chapters.map((c) => c.id), ['own-lesson', 'shared-deeper-first-principles', 'shared-deeper-check-your-understanding']);

  const owner = srv.client();
  await owner.login('shared-owner@example.com', 'Shared Owner');
  await buy(owner, ['item:fx-shared']);
  const lesson = (await owner.get('/api/items/fx-shared/chapters/shared-deeper-first-principles')).json;
  const original = catalog().getItem('fx-course').chapters.find((c) => c.id === 'first-principles');
  assert.match(lesson.html, /Paid lesson text/);
  assert.equal(lesson.html, catalog().chapterHtml(original), 'the same file, so a fix updates both courses');

  // progress is tracked per course
  assert.equal((await owner.post('/api/items/fx-shared/chapters/shared-deeper-first-principles/progress', { done: true })).status, 200);
  assert.deepEqual((await owner.get('/api/items/fx-shared')).json.done, ['shared-deeper-first-principles']);
  assert.deepEqual((await owner.get('/api/items/fx-course')).json.done, []);

  // owning one course does not unlock the other
  assert.equal((await owner.get('/api/items/fx-course/chapters/first-principles')).status, 403);
  const other = srv.client();
  await other.login('course-only@example.com');
  await buy(other, ['item:fx-course']);
  assert.equal((await other.get('/api/items/fx-shared/chapters/shared-deeper-first-principles')).status, 403);
});

test('shared modules are validated: missing source, own course, chains and cycles are rejected', () => {
  const { loadCourses } = catalog();
  const dir = fs.mkdtempSync(path.join(tmpDir, 'shared-'));
  const course = (id, modules) => {
    fs.mkdirSync(path.join(dir, id), { recursive: true });
    fs.writeFileSync(path.join(dir, id, 'course.json'), JSON.stringify({ title: id, modules }));
  };
  const share = (id, course2, module) => ({ id, title: id, sharedFrom: { course: course2, module } });
  try {
    course('src', [{ id: 'm1', title: 'M1', chapters: [{ title: 'C', lessons: ['L'] }] }]);
    course('ok', [share('s1', 'src', 'm1')]);
    assert.deepEqual(loadCourses(dir).find((c) => c.id === 'ok').outline[0].sharedFrom.module, 'm1');

    course('ok', [share('s1', 'nope', 'm1')]);
    assert.throws(() => loadCourses(dir), /shares from unknown course "nope"/);
    course('ok', [share('s1', 'src', 'nope')]);
    assert.throws(() => loadCourses(dir), /shares from missing module "src\/nope"/);
    course('ok', [share('s1', 'ok', 's1')]);
    assert.throws(() => loadCourses(dir), /cannot share from its own course/);

    course('ok', [{ id: 'm2', title: 'M2', chapters: [] }]);
    course('chain', [share('c1', 'ok', 'm2')]);
    course('ok', [share('m2', 'src', 'm1')]);
    assert.throws(() => loadCourses(dir), /itself shared \(no chains or cycles\)/);

    course('src', [share('m1', 'ok', 'm2')]);
    course('ok', [share('m2', 'src', 'm1')]);
    fs.rmSync(path.join(dir, 'chain'), { recursive: true });
    assert.throws(() => loadCourses(dir), /itself shared \(no chains or cycles\)/, 'a cycle is a chain too');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('lesson levels and optional deep dives: shown in the catalog, validated, and left out of progress and the certificate', async () => {
  const fx = await publicItem('fx-free');
  assert.deepEqual(fx.chapters.map((c) => [c.id, c.level, c.optional]), [['free-hello', 'beginner', false], ['free-deep', 'advanced', true], ['free-quiz', null, false]]);
  assert.equal(fx.requiredCount, 2);

  const { loadCourses } = catalog();
  const dir = fs.mkdtempSync(path.join(tmpDir, 'levels-'));
  try {
    fs.mkdirSync(path.join(dir, 'bad'));
    const write = (lessons) => fs.writeFileSync(path.join(dir, 'bad', 'course.json'), JSON.stringify({ title: 'Bad', modules: [{ title: 'M', chapters: [{ title: 'C', lessons }] }] }));
    write([{ title: 'Hard', level: 'expert' }]);
    assert.throws(() => loadCourses(dir), /unknown level "expert" \(use beginner, intermediate, advanced\)/);
    write([{ title: 'Read', placement: true }]);
    assert.throws(() => loadCourses(dir), /only a quiz can be a placement/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }

  // dashboard progress counts required lessons only
  const learner = srv.client();
  await learner.login('levels@example.com', 'Level Learner');
  assert.equal((await learner.post('/api/items/fx-free/chapters/free-deep/progress', { done: true })).status, 200);
  assert.equal((await learner.post('/api/items/fx-free/chapters/free-hello/progress', { done: true })).status, 200);
  let card = (await learner.get('/api/dashboard')).json.learning.find((l) => l.id === 'fx-free');
  assert.deepEqual([card.done, card.total], [1, 2], 'the deep dive does not move the bar');
  await learner.post('/api/items/fx-free/chapters/free-quiz/quiz', { answers: [0] });
  card = (await learner.get('/api/dashboard')).json.learning.find((l) => l.id === 'fx-free');
  assert.deepEqual([card.done, card.total], [2, 2]);
});

test('the certificate needs every required lesson, not the optional ones', async () => {
  const owner = srv.client();
  await owner.login('cert-optional@example.com', 'Cert Owner');
  await buy(owner, ['item:fx-placement']);
  const page = async () => (await owner.get('/api/items/fx-placement')).json;
  for (const id of ['lesson-a', 'lesson-b']) await owner.post(`/api/items/fx-placement/chapters/${id}/progress`, { done: true });
  assert.equal((await page()).certificate, false);
  assert.equal((await owner.get('/api/items/fx-placement/certificate.pdf')).status, 400);
  await owner.post('/api/items/fx-placement/chapters/lesson-c/progress', { done: true });
  assert.equal((await page()).certificate, true, 'the placement quiz was never taken and is optional');
  const pdf = await owner.get('/api/items/fx-placement/certificate.pdf');
  assert.equal(pdf.status, 200);
  assert.match(pdf.headers.get('content-type'), /application\/pdf/);
});

test('a placement quiz points to the first module with a wrong answer, needs only a sign-in, and completes nothing else', async () => {
  const url = '/api/items/fx-placement/chapters/where-start';
  assert.equal((await srv.client().get(url)).status, 401, 'guests must sign in');

  const learner = srv.client();
  await learner.login('placement@example.com', 'Placer');
  const q = (await learner.get(url)).json;
  assert.equal(q.type, 'quiz');
  assert.ok(q.questions.every((x) => !('answer' in x) && !('module' in x)), 'answers and module tags stay on the server');

  const answer = async (answers) => (await learner.post(`${url}/quiz`, { answers })).json;
  let r = await answer([1, 1, 0]); // A wrong
  assert.deepEqual(r.placement, { moduleId: 'mod-a', moduleTitle: 'Module A', lessonId: 'lesson-a', allCorrect: false });
  r = await answer([0, 0, 0]); // B wrong
  assert.equal(r.placement.moduleId, 'mod-b');
  r = await answer([0, 0, 1]); // B and C wrong: course order decides
  assert.equal(r.placement.moduleId, 'mod-b');
  r = await answer([0, 1, 0]);
  assert.deepEqual(r.placement, { moduleId: 'mod-c', moduleTitle: 'Module C', lessonId: 'lesson-c', allCorrect: true });
  assert.equal(r.score, 3);

  const done = (await learner.get('/api/items/fx-placement')).json.done;
  assert.deepEqual(done, ['where-start'], 'no other lesson is marked complete');
  const plain = (await learner.post('/api/items/fx-free/chapters/free-quiz/quiz', { answers: [0] })).json;
  assert.equal('placement' in plain, false, 'ordinary quizzes have no placement result');
});

test('placement quizzes are validated: every question needs one of the course\'s module ids', () => {
  const { loadCourses } = catalog();
  const dir = fs.mkdtempSync(path.join(tmpDir, 'placement-'));
  try {
    fs.mkdirSync(path.join(dir, 'p', 'm'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'p', 'course.json'), JSON.stringify({ title: 'P', modules: [{ id: 'm', title: 'M', chapters: [{ title: 'C', lessons: [{ id: 'pq', title: 'Check', type: 'quiz', placement: true }] }] }] }));
    const quiz = (module) => fs.writeFileSync(path.join(dir, 'p', 'm', 'pq.json'), JSON.stringify([{ q: 'Q', options: ['a', 'b'], answer: 0, ...(module ? { module } : {}) }]));
    quiz(undefined);
    assert.throws(() => loadCourses(dir), /placement question 1 needs a "module"/);
    quiz('elsewhere');
    assert.throws(() => loadCourses(dir), /placement question 1 needs a "module"/);
    quiz('m');
    assert.equal(loadCourses(dir)[0].chapters[0].placement, true);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('roadmaps are served with resolved steps, "coming soon" flags and per-learner progress', async () => {
  const guest = (await srv.client().get('/api/roadmaps')).json.roadmaps;
  assert.deepEqual(guest.map((r) => r.id), ['fixture-path', 'empty-course-path']);
  const steps = guest[0].steps;
  assert.deepEqual(steps.map((s) => [s.type, s.title, s.ready, s.progress]), [
    ['course', 'Free Course Demo', true, null],
    ['module', 'Going deeper', true, null],
    ['cheatsheet', 'RAG', true, null],
    ['project', 'Chat with Your PDFs (RAG)', true, null],
    ['dsa', 'DSA practice', true, null],
  ]);
  assert.equal(steps[1].parent, 'Course Structure Demo');
  assert.equal(steps[0].href, '#/item/fx-free');
  assert.equal(guest[1].steps[0].ready, false, 'a module with no lessons stays in the path as coming soon');

  const learner = srv.client();
  await learner.login('roadmap@example.com');
  await learner.post('/api/items/fx-free/chapters/free-hello/progress', { done: true });
  const mine = (await learner.get('/api/roadmaps')).json.roadmaps[0].steps;
  assert.deepEqual(mine[0].progress, { done: 1, total: 2 });
  assert.equal(mine[4].progress, null, 'DSA progress is not tracked on the server');
});

test('roadmaps.json is validated at startup', () => {
  const { loadRoadmaps } = require('../server/roadmaps');
  const dir = fs.mkdtempSync(path.join(tmpDir, 'roadmaps-'));
  const file = path.join(dir, 'r.json');
  const roadmap = (steps, extra = {}) => ({ id: 'r1', title: 'T', audience: 'A', description: 'D', steps, ...extra });
  const write = (...roadmaps) => fs.writeFileSync(file, JSON.stringify({ roadmaps }));
  const step = (type, ref, note = 'note') => ({ type, ref, note });
  try {
    write(roadmap([step('course', 'fx-free')]));
    assert.equal(loadRoadmaps(file).length, 1);
    write(roadmap([step('course', 'no-such-course')]));
    assert.throws(() => loadRoadmaps(file), /course "no-such-course" does not exist/);
    write(roadmap([step('module', 'fx-course/nope')]));
    assert.throws(() => loadRoadmaps(file), /module "fx-course\/nope" does not exist/);
    write(roadmap([step('cheatsheet', 'fx-free')]));
    assert.throws(() => loadRoadmaps(file), /cheatsheet "fx-free" does not exist/);
    write(roadmap([step('video', 'x')]));
    assert.throws(() => loadRoadmaps(file), /unknown type "video"/);
    write(roadmap([{ type: 'course', ref: 'fx-free' }]));
    assert.throws(() => loadRoadmaps(file), /needs a one-line note/);
    write(roadmap([]));
    assert.throws(() => loadRoadmaps(file), /needs at least one step/);
    write(roadmap([step('dsa', 'dsa')]), roadmap([step('dsa', 'dsa')]));
    assert.throws(() => loadRoadmaps(file), /duplicate id/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the real content/roadmaps.json only points at things that exist', () => {
  const real = path.join(__dirname, '..', 'content', 'roadmaps.json');
  const { loadCourses } = catalog();
  // load the real courses next to the real roadmaps in a child process so the fixture catalog is not involved
  const { spawnSync } = require('node:child_process');
  const r = spawnSync(process.execPath, ['--disable-warning=ExperimentalWarning', '-e', `
    const { loadRoadmaps } = require('./server/roadmaps');
    const r = loadRoadmaps(${JSON.stringify(real)});
    console.log(r.map((x) => x.id).join(','));`], {
    cwd: path.join(__dirname, '..'), encoding: 'utf8',
    env: { ...process.env, COURSES_DIR: path.join(__dirname, '..', 'content', 'courses'), ROADMAPS_FILE: real, DB_FILE: path.join(tmpDir, `real-roadmaps-${process.pid}.db`), LOG_LEVEL: 'silent' },
  });
  for (const f of fs.readdirSync(tmpDir)) if (f.startsWith(`real-roadmaps-${process.pid}`)) fs.rmSync(path.join(tmpDir, f), { force: true });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /beginner-to-ai-engineer,developer-to-ai-engineer,agentic-ai-path,forward-deployed-engineer-path,ai-product-manager-path/);
  assert.ok(typeof loadCourses === 'function');
});

test('scripts/content-status.js lists every course and module as written or outlined, with written counts', () => {
  const { spawnSync } = require('node:child_process');
  const out = path.join(tmpDir, `progress-${process.pid}.md`);
  try {
    const r = spawnSync(process.execPath, ['--disable-warning=ExperimentalWarning', path.join(__dirname, '..', 'scripts', 'content-status.js'), '--out', out], { encoding: 'utf8', env: process.env });
    assert.equal(r.status, 0, r.stderr);
    const md = fs.readFileSync(out, 'utf8');
    assert.match(md, /^# Content progress/);
    assert.match(md, /## Free Course Demo \(`fx-free`\)/);
    assert.match(md, /\| Start here \| written \| 3 \| 3 \|/, 'every listed lesson has a file');
    assert.match(md, /\| Basics \| outlined \| 1 \| 2 \|/, 'one of two lessons is written');
    assert.match(md, /\| Advanced topics \| outlined \| 0 \| 12 \|/, 'a module without chapters shows its planned count');
    assert.match(md, /\| Going deeper \(shared\) \(shared from fx-course\/deeper\) \| written \| 2 \| 2 \|/);
    assert.match(md, /\*\*Totals:\*\* \d+ courses, \d+ modules/);
  } finally { fs.rmSync(out, { force: true }); }
});
