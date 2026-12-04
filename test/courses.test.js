// Courses: course.json outlines (modules -> chapters -> lessons / quizzes), free modules, lessons that are not
// written yet, quiz lessons, and validation of the real outlines in content/courses.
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

test('content/courses holds the six catalogue courses, in order, with valid outlines', () => {
  const courses = catalog().loadCourses(path.join(__dirname, '..', 'content', 'courses'));
  assert.deepEqual(courses.map((c) => [c.id, c.free]), [
    ['python-for-ai', true], ['prompt-engineering', true], ['ai-engineer', false], ['ai-ml-engineer', false],
    ['forward-deployed-engineer', false], ['ai-product-management', false],
  ]);
  assert.deepEqual(courses.map((c) => c.title), [
    'Python for AI', 'Prompt & Context Engineering', 'AI Engineer', 'AI/ML Engineer',
    'Forward Deployed Engineer', 'AI Product Management',
  ]);
  for (const c of courses) {
    if (c.id === 'ai-ml-engineer') {
      assert.deepEqual(c.outline, [], 'the AI/ML Engineer course starts empty');
      assert.deepEqual(c.chapters, [], 'the AI/ML Engineer course has no lesson content');
    } else {
      assert.ok(c.outline.length > 0, `${c.id} has modules`);
      assert.ok(c.tagline && c.level, `${c.id} has a tagline and level`);
    }
  }
  // the forward deployed engineer course reuses five AI Engineer modules (one from its agents part) instead of copying them
  const fde = courses.find((c) => c.id === 'forward-deployed-engineer');
  assert.deepEqual(fde.outline.filter((m) => m.sharedFrom).map((m) => [m.id, m.sharedFrom.module]), [
    ['fde-llm-apis', 'gen-ai-with-python'], ['fde-rag-basics', 'rag-with-plain-python'], ['fde-fastapi', 'fastapi-mastery'], ['fde-operating-llm-apps', 'llmops'],
    ['fde-agents', 'agent-loop'],
  ]);
  // Shared lessons are readable in the FDE course. (Its own modules are not all "fde-"-prefixed:
  // the field and engineering modules are named for their subject, e.g. "finding-the-problem".)
  const fdeShared = new Set(fde.outline.filter((m) => m.sharedFrom).map((m) => m.id));
  assert.ok(fde.chapters.length > 0 && fde.chapters.some((u) => fdeShared.has(u.module)), 'shared lessons are readable in the FDE course');
  assert.ok(fde.chapters.every((u) => fde.outline.some((m) => m.id === u.module)), 'every readable FDE unit belongs to a module of the course');
  const ai = courses.find((c) => c.id === 'ai-engineer');
  assert.deepEqual(ai.outline.filter((m) => m.free).map((m) => m.title), ['Python Basics for GenAI', 'RAG from Scratch']);
  // every module sits in one of six parts, and each part is one unbroken run of modules
  assert.deepEqual(ai.outline.map((m) => m.part).filter((p, i, all) => p !== all[i - 1]), [
    'Part 1 - Foundations', 'Part 2 - LLM Apps & Prompting', 'Part 3 - RAG & Retrieval', 'Part 4 - Agents', 'Part 5 - Production & Responsible AI', 'Part 6 - Capstone',
  ]);
  // archived courses are not loaded
  assert.ok(!courses.some((c) => ['mcp', 'llm-engineer', 'python-for-beginners', 'genai-essentials', 'agentic-ai-engineer', 'rag-engineering'].includes(c.id)));
});

test('a module part is optional, must be a non-empty string, reaches the catalog and is not inherited by a sharing course', async () => {
  const { items } = (await srv.client().get('/api/catalog')).json;
  assert.deepEqual(items.find((i) => i.id === 'fx-course').outline.map((m) => m.part), ['Part 1 - Start here', 'Part 2 - Further on', 'Part 2 - Further on']);
  assert.deepEqual(items.find((i) => i.id === 'fx-shared').outline.map((m) => m.part), [null, null], 'the part belongs to the source course outline');

  const { loadCourses } = catalog();
  const dir = fs.mkdtempSync(path.join(tmpDir, 'parts-'));
  try {
    fs.mkdirSync(path.join(dir, 'parted'));
    for (const part of [7, '', '   ', ['Part 1']]) {
      fs.writeFileSync(path.join(dir, 'parted', 'course.json'), JSON.stringify({ title: 'Parted', modules: [{ id: 'm', title: 'M', part, chapters: [] }] }));
      assert.throws(() => loadCourses(dir), /courses\/parted: module "m" part must be a non-empty string/, JSON.stringify(part));
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('the catalog exposes the outline; only written lessons become readable units', async () => {
  const { items } = (await srv.client().get('/api/catalog')).json;
  const fx = items.find((i) => i.id === 'fx-course');
  assert.equal(fx.section, 'courses');
  assert.deepEqual(fx.outline.map((m) => [m.id, m.free, m.chapters.length]), [['basics', true, 1], ['deeper', false, 1], ['later', false, 0]]);
  assert.deepEqual(fx.outline[0].chapters[0].lessons.map((l) => [l.id, l.ready]), [['welcome', true], ['setting-up', false]]);
  assert.equal(fx.outline[2].plannedLessons, 12);
  assert.deepEqual(fx.chapters.map((c) => [c.id, c.type, c.module, c.group, c.free]), [
    ['welcome', 'lesson', 'basics', 'getting-started', true],
    ['first-principles', 'lesson', 'deeper', 'core-ideas', false],
    ['check-your-understanding', 'quiz', 'deeper', 'core-ideas', false],
  ]);
  assert.ok(!JSON.stringify(fx).includes('"answer"'), 'quiz answers never go out with the catalog');
});

test('free modules need a login only; paid lessons and quizzes need the course', async () => {
  const guest = srv.client();
  assert.equal((await guest.get('/api/items/fx-course/chapters/welcome')).status, 401);
  assert.equal((await guest.get('/api/items/fx-course/chapters/setting-up')).status, 404, 'unwritten lessons cannot be opened');

  const learner = srv.client();
  await learner.login('course-learner@example.com', 'Course Learner');
  const welcome = (await learner.get('/api/items/fx-course/chapters/welcome')).json;
  assert.equal(welcome.access, 'granted');
  assert.equal(welcome.module, 'Basics');
  assert.equal(welcome.group, 'Getting started');
  assert.match(welcome.html, /fixture course/);
  assert.equal((await learner.get('/api/items/fx-course/chapters/first-principles')).status, 403);
  assert.equal((await learner.get('/api/items/fx-course/chapters/check-your-understanding')).status, 403);
  assert.equal((await learner.post('/api/items/fx-course/chapters/check-your-understanding/quiz', { answers: [1, 1] })).status, 403);
  const page = (await learner.get('/api/items/fx-course')).json;
  assert.deepEqual(page.chapterAccess, ['granted', 'locked', 'locked']);
});

test('quiz lessons hide answers, grade on the server and mark the lesson complete', async () => {
  const owner = srv.client();
  await owner.login('course-owner@example.com', 'Course Owner');
  await buy(owner, ['item:fx-course']);
  const q = (await owner.get('/api/items/fx-course/chapters/check-your-understanding')).json;
  assert.equal(q.type, 'quiz');
  assert.equal(q.questions.length, 2);
  assert.ok(q.questions.every((x) => !('answer' in x) && !('explain' in x)));
  assert.equal(q.attempts, 0);

  const url = '/api/items/fx-course/chapters/check-your-understanding/quiz';
  assert.equal((await owner.post(url, { answers: [1] })).status, 400, 'every question must be answered');
  const r = (await owner.post(url, { answers: [1, 0] })).json;
  assert.equal(r.score, 1);
  assert.equal(r.total, 2);
  assert.deepEqual(r.results.map((x) => x.correct), [true, false]);
  assert.match(r.results[1].explain, /visible in the outline/);
  assert.equal(r.attempts, 1);
  assert.equal((await owner.post(url, { answers: [1, 1] })).json.best, 2);

  const page = (await owner.get('/api/items/fx-course')).json;
  assert.ok(page.done.includes('check-your-understanding'));
  assert.equal(page.quiz, null, 'lesson quizzes are not the end-of-course quiz');
  assert.equal((await owner.get('/api/dashboard')).json.quizzes.some((x) => x.itemId === 'fx-course'), false, 'lesson quiz attempts stay out of the course quiz history');
});

test('invalid outlines fail loudly with the file and the problem', () => {
  const { loadCourses } = catalog();
  const dir = fs.mkdtempSync(path.join(tmpDir, 'courses-'));
  const write = (id, spec, files = {}) => {
    fs.rmSync(path.join(dir, id), { recursive: true, force: true });
    fs.mkdirSync(path.join(dir, id), { recursive: true });
    fs.writeFileSync(path.join(dir, id, 'course.json'), JSON.stringify(spec));
    for (const [f, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(dir, id, f)), { recursive: true });
      fs.writeFileSync(path.join(dir, id, f), body);
    }
  };
  try {
    write('dupes', { title: 'Dupes', modules: [{ title: 'M', chapters: [{ title: 'A', lessons: ['Intro'] }, { title: 'B', lessons: ['Intro'] }] }] });
    assert.throws(() => loadCourses(dir), /courses\/dupes: duplicate lesson id "intro"/);
    fs.rmSync(path.join(dir, 'dupes'), { recursive: true });

    write('badquiz', { title: 'Bad quiz', modules: [{ id: 'm', title: 'M', chapters: [{ title: 'A', lessons: [{ title: 'Check', type: 'quiz' }] }] }] },
      { 'm/check.json': JSON.stringify([{ q: 'Pick one', options: ['a', 'b'], answer: 5 }]) });
    assert.throws(() => loadCourses(dir), /courses\/badquiz\/m\/check\.json: question 1/);
    fs.rmSync(path.join(dir, 'badquiz'), { recursive: true });

    write('badtype', { title: 'Bad type', modules: [{ title: 'M', chapters: [{ title: 'A', lessons: [{ title: 'Video', type: 'video' }] }] }] });
    assert.throws(() => loadCourses(dir), /unknown type "video"/);
    fs.rmSync(path.join(dir, 'badtype'), { recursive: true });

    write('tasks', { title: 'Tasks', modules: [{ id: 'm', title: 'M', chapters: [{ title: 'A', lessons: [{ title: 'Build it', type: 'task' }, 'Read it'] }] }] },
      { 'm/build-it.md': '## The brief\n\nBuild something.' });
    const [tasks] = loadCourses(dir);
    assert.deepEqual(tasks.chapters.map((c) => [c.id, c.type]), [['build-it', 'task']], 'a task is a markdown unit like a lesson');
    assert.deepEqual(tasks.outline[0].chapters[0].lessons.map((l) => [l.id, l.type, l.ready]), [['build-it', 'task', true], ['read-it', 'lesson', false]]);
    fs.rmSync(path.join(dir, 'tasks'), { recursive: true });

    write('ok', { title: 'Fine', order: 2, modules: [{ title: 'Only module', chapters: [] }] });
    assert.deepEqual(loadCourses(dir).map((c) => [c.id, c.outline[0].id, c.chapters.length]), [['ok', 'only-module', 0]]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
