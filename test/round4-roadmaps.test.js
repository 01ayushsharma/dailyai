// Round 4, step 2: the roadmap topic library, roadmaps (stage > group > topic), validation, progress and migration.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { start, tmpDir } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

const detail = async (c, id = 'fixture-path') => (await c.get(`/api/roadmaps/${id}`)).json.roadmap;
const topicIn = (road, id) => road.stages.flatMap((s) => s.groups.flatMap((g) => g.topics)).find((t) => t.id === id);
async function buy(c, skus) {
  const o = await c.post('/api/orders', { skus });
  assert.equal((await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {})).status, 200);
}

test('roadmaps list: role, audience, weeks, stage and topic counts, and no progress for guests', async () => {
  const { roadmaps, following } = (await srv.client().get('/api/roadmaps')).json;
  assert.equal(following, null);
  assert.deepEqual(roadmaps.map((r) => r.id), ['fixture-path', 'second-path']);
  const r = roadmaps[0];
  assert.deepEqual([r.role, r.roleName, r.audience, r.estWeeks, r.stages, r.groups, r.topics, r.optionalTopics, r.progress], ['ai-engineer', 'AI Engineer', 'Tests', 4, 2, 4, 8, 1, null]);
  assert.equal(roadmaps[1].role, null);
});

test('a roadmap has numbered stages with goals, milestones, groups and topics with their resolved links', async () => {
  const r = await detail(srv.client());
  assert.deepEqual(r.stages.map((s) => [s.n, s.title, s.groups.length]), [[1, 'Foundations', 2], [2, 'Going deeper', 2]]);
  assert.equal(r.stages[0].goal, 'Get started with the fixture material.');
  assert.deepEqual(r.stages[0].milestone, { title: 'Build the PDF project', link: { type: 'project', ref: 'pj-pdf-rag', title: 'Chat with Your PDFs (RAG)', parent: null, href: '#/item/pj-pdf-rag', ready: true, itemId: 'pj-pdf-rag' } });
  assert.equal(r.stages[1].milestone, null);
  const welcome = topicIn(r, 't-welcome');
  assert.deepEqual(welcome.links.map((l) => [l.type, l.href, l.ready]), [['lesson', '#/read/fx-course/welcome', true]]);
  assert.equal(topicIn(r, 't-setup').links[0].ready, false, 'a planned lesson is listed but not ready');
  assert.equal(topicIn(r, 't-setup').links[0].href, '#/item/fx-course');
  assert.deepEqual(topicIn(r, 't-later').links, [], 'a topic may have no material yet');
  assert.deepEqual(topicIn(r, 't-project').links.map((l) => [l.type, l.href]), [['project', '#/item/pj-pdf-rag'], ['dsa-topic', '#/dsa?topic=Arrays%20%26%20Hashing'], ['dsa-question', '#/dsa/two-sum']]);
  assert.equal(topicIn(r, 't-deep').optional, true);
  assert.equal(topicIn(r, 't-welcome').done, undefined, 'guests get no progress fields');
  assert.equal(r.stages[1].groups[0].hasDsa, true);
  assert.equal(r.stages[0].groups[0].hasDsa, false);
  assert.equal((await srv.client().get('/api/roadmaps/nope')).status, 404);
});

test('one library topic is shared: it appears in every roadmap that lists it, and the topic page says where', async () => {
  const c = srv.client();
  const { json } = await c.get('/api/roadmap-topics/t-principles?roadmap=fixture-path');
  assert.deepEqual(json.roadmaps, [{ id: 'fixture-path', title: 'Fixture path', stage: 2, stageTitle: 'Going deeper' }, { id: 'second-path', title: 'Second path', stage: 1, stageTitle: 'Shared' }]);
  assert.deepEqual(json.cheatsheets.map((s) => s.id), ['cs-rag']);
  assert.deepEqual([json.siblings.prev.id, json.siblings.next.id, json.siblings.roadmap.id], ['t-deep', 't-project', 'fixture-path']);
  const project = (await c.get('/api/roadmap-topics/t-project')).json;
  assert.ok(project.questions.some((q) => q.id === 'two-sum'), 'a linked question');
  assert.ok(project.questions.length > 1 && project.questions.length <= 6, 'plus the most important in the linked DSA topic');
  assert.equal((await c.get('/api/roadmap-topics/missing')).status, 404);
  const list = (await c.get('/api/roadmap-topics')).json.topics;
  assert.equal(list.length, 8);
  assert.equal(list.find((t) => t.id === 't-principles').roadmap, 'fixture-path');
});

test('topic progress: ticking, lessons that finish a topic, shared across roadmaps, and un-ticking', async () => {
  const c = srv.client();
  assert.equal((await c.post('/api/roadmap-topics/t-welcome/done', { done: true })).status, 401);
  await c.login('topics@example.com', 'Topic Learner');
  assert.equal((await c.post('/api/roadmap-topics/missing/done', { done: true })).status, 404);
  assert.equal((await c.post('/api/roadmap-topics/t-welcome/done', { done: 'yes' })).status, 400);

  let r = await detail(c);
  assert.deepEqual(r.progress, { done: 0, total: 8 });
  assert.deepEqual(r.next, { id: 't-welcome', title: 'Welcome to the course', href: '#/read/fx-course/welcome', hasMaterial: true });

  // manual tick on a topic with no lessons, shown in the group, stage and roadmap counts
  const tick = (await c.post('/api/roadmap-topics/t-later/done', { done: true })).json;
  assert.deepEqual([tick.done, tick.manual, tick.byLessons], [true, true, false]);
  assert.equal((await c.post('/api/roadmap-topics/t-later/done', { done: true })).status, 200, 'ticking twice is harmless');
  r = await detail(c);
  assert.deepEqual([r.progress, r.stages[1].progress, r.stages[1].groups[1].progress, r.stages[0].progress], [{ done: 1, total: 8 }, { done: 1, total: 4 }, { done: 1, total: 2 }, { done: 0, total: 4 }]);

  // finishing the linked lesson completes the topic automatically
  assert.equal((await c.post('/api/items/fx-course/chapters/welcome/progress', { done: true })).status, 200);
  r = await detail(c);
  const welcome = topicIn(r, 't-welcome');
  assert.deepEqual([welcome.done, welcome.manual, welcome.byLessons], [true, false, true]);
  assert.equal(topicIn(r, 't-free-hello').done, false);
  // an optional lesson does not count, so t-deep needs a tick; a planned lesson never completes a topic
  assert.equal((await c.post('/api/items/fx-free/chapters/free-deep/progress', { done: true })).status, 200);
  assert.equal(topicIn(await detail(c), 't-deep').done, false);
  assert.equal(topicIn(await detail(c), 't-setup').done, false);

  // a module counts when all its written required lessons are done; the same topic is done in the other roadmap too
  await buy(c, ['item:fx-course']);
  await c.post('/api/items/fx-course/chapters/first-principles/progress', { done: true });
  assert.equal(topicIn(await detail(c), 't-principles').done, false, 'the quiz lesson is still open');
  await c.post('/api/items/fx-course/chapters/check-your-understanding/progress', { done: true });
  const other = await detail(c, 'second-path');
  assert.deepEqual(other.progress, { done: 2, total: 2 });
  assert.equal(other.next, null);

  // un-ticking removes only the manual tick; a topic finished through lessons stays done
  assert.equal((await c.post('/api/roadmap-topics/t-later/done', { done: false })).json.done, false);
  assert.equal((await c.post('/api/roadmap-topics/t-welcome/done', { done: false })).json.done, true);
  r = await detail(c);
  assert.equal(topicIn(r, 't-later').done, false);
  assert.deepEqual(r.next && r.next.id, 't-setup', 'Continue goes to the first unfinished required topic; it has no material so it opens the topic page');
  assert.equal(r.next.href, '#/roadmaps/fixture-path/t-setup');
  assert.equal(r.next.hasMaterial, false);
  // after t-setup is ticked Continue moves on to the next topic's first ready link
  await c.post('/api/roadmap-topics/t-setup/done', { done: true });
  assert.equal((await detail(c)).next.href, '#/read/fx-free/free-hello');
  assert.deepEqual((await c.get('/api/roadmaps')).json.roadmaps[0].progress, { done: 3, total: 8 });
});

test('following a roadmap is stored on the user, validated, and can be stopped', async () => {
  const c = srv.client();
  assert.equal((await c.put('/api/me/roadmap', { roadmap: 'fixture-path' })).status, 401);
  await c.login('follower@example.com');
  assert.equal((await c.put('/api/me/roadmap', { roadmap: 'nope' })).status, 400);
  assert.equal((await c.put('/api/me/roadmap', { roadmap: 'fixture-path' })).status, 200);
  assert.equal((await c.get('/api/me')).json.user.roadmap, 'fixture-path');
  assert.equal((await c.get('/api/roadmaps')).json.following, 'fixture-path');
  assert.equal((await c.get('/api/roadmaps/fixture-path')).json.following, true);
  assert.equal((await c.put('/api/me/roadmap', { roadmap: null })).status, 200);
  assert.equal((await c.get('/api/me')).json.user.roadmap, null);
});

test('old roadmap ids redirect: pages with a 301, the API by resolving the alias', async () => {
  const r = await fetch(`${srv.base}/roadmaps/old-fixture-path`, { redirect: 'manual' });
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), '/roadmaps/fixture-path');
  assert.equal((await srv.client().get('/api/roadmaps/old-fixture-path')).json.roadmap.id, 'fixture-path');
  assert.equal((await srv.client().get('/roadmaps/fixture-path')).status, 200);
  const page = (await srv.client().get('/roadmaps/fixture-path')).text;
  assert.match(page, /<li>Foundations - Get started with the fixture material\./);
});

test('topic progress and the followed roadmap are exported, removed on account deletion, and topics can be waited for', async () => {
  const c = srv.client();
  await c.login('export-topics@example.com', 'Exporter');
  await c.post('/api/roadmap-topics/t-later/done', { done: true });
  await c.put('/api/me/roadmap', { roadmap: 'second-path' });
  assert.equal((await c.post('/api/waitlist', { topic: 'topic:t-later' })).status, 200);
  assert.equal((await c.post('/api/waitlist', { topic: 'topic:missing' })).status, 400);
  const data = JSON.parse((await c.get('/api/me/export')).text);
  assert.equal(data.roadmap.following, 'second-path');
  assert.deepEqual(data.roadmap.topicsDone.map((t) => t.topic_id), ['t-later']);
  assert.deepEqual(data.waitlist.map((w) => w.topic), ['topic:t-later']);
  const { db } = require('../server/db');
  const id = (await c.get('/api/me')).json.user.id;
  assert.equal((await c.del('/api/me', { confirm: 'DELETE' })).status, 200);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM topic_progress WHERE user_id = ?').get(id).n, 0);
  assert.equal(db.prepare('SELECT roadmap_id FROM users WHERE id = ?').get(id).roadmap_id, null);
});

test('the library and the roadmaps are validated at startup, naming the file and the problem', () => {
  const { loadTopics, loadRoadmaps } = require('../server/roadmaps');
  const dir = fs.mkdtempSync(path.join(tmpDir, 'roadmaps-'));
  const topicsFile = path.join(dir, 'topics.json');
  const roadmapsFile = path.join(dir, 'roadmaps.json');
  const topic = (extra = {}) => ({ id: 'a', title: 'A', summary: 'S', level: 'beginner', estMinutes: 5, links: [], ...extra });
  const writeTopics = (...topics) => fs.writeFileSync(topicsFile, JSON.stringify({ topics }));
  const roadmap = (extra = {}) => ({ id: 'r', title: 'R', role: null, audience: 'A', description: 'D', estWeeks: 1, stages: [{ title: 'S', goal: 'G', groups: [{ title: 'Gr', topics: ['a'] }] }], ...extra });
  const writeRoadmaps = (...list) => fs.writeFileSync(roadmapsFile, JSON.stringify({ roadmaps: list }));
  try {
    writeTopics(topic());
    assert.equal(loadTopics(topicsFile).size, 1);
    const bad = (t, re) => { writeTopics(...[].concat(t)); assert.throws(() => loadTopics(topicsFile), re); };
    bad(topic({ level: 'expert' }), /topics\.json: topic a has unknown level "expert"/);
    bad([topic(), topic()], /topic a is a duplicate id/);
    bad(topic({ id: 'Bad Id' }), /needs an id of lowercase letters/);
    bad(topic({ summary: '' }), /needs a summary/);
    bad(topic({ estMinutes: 0 }), /needs estMinutes/);
    bad(topic({ optional: 'yes' }), /optional must be true or false/);
    bad(topic({ links: [{ type: 'lesson', ref: 'fx-course/nope' }] }), /topic a, link 1: lesson "fx-course\/nope" does not exist/);
    bad(topic({ links: [{ type: 'module', ref: 'fx-course/nope' }] }), /module "fx-course\/nope" does not exist/);
    bad(topic({ links: [{ type: 'course', ref: 'cs-rag' }] }), /course "cs-rag" does not exist/);
    bad(topic({ links: [{ type: 'cheatsheet', ref: 'fx-free' }] }), /cheatsheet "fx-free" does not exist/);
    bad(topic({ links: [{ type: 'project', ref: 'nope' }] }), /project "nope" does not exist/);
    bad(topic({ links: [{ type: 'dsa-topic', ref: 'Nope' }] }), /dsa-topic "Nope" does not exist/);
    bad(topic({ links: [{ type: 'dsa-question', ref: 'nope' }] }), /dsa-question "nope" does not exist/);
    bad(topic({ links: [{ type: 'video', ref: 'x' }] }), /unknown link type "video"/);
    writeTopics(topic({ links: [{ type: 'lesson', ref: 'fx-course/welcome' }, { type: 'dsa-topic', ref: 'Math' }] }));
    const library = loadTopics(topicsFile);
    assert.deepEqual(library.get('a').required, ['fx-course/welcome']);

    writeRoadmaps(roadmap());
    assert.equal(loadRoadmaps(roadmapsFile, library).length, 1);
    const badRoad = (r, re) => { writeRoadmaps(...[].concat(r)); assert.throws(() => loadRoadmaps(roadmapsFile, library), re); };
    badRoad(roadmap({ stages: [{ title: 'S', goal: 'G', groups: [{ title: 'Gr', topics: ['zzz'] }] }] }), /roadmaps\.json: roadmap r, stage 1, group 1 \("Gr"\): unknown topic id "zzz"/);
    badRoad(roadmap({ stages: [] }), /needs at least one stage/);
    badRoad(roadmap({ stages: [{ title: 'S', goal: 'G', groups: [] }] }), /stage 1 \("S"\) has no topic groups/);
    badRoad(roadmap({ stages: [{ title: 'S', goal: 'G', groups: [{ title: 'Gr', topics: [] }] }] }), /group 1 \("Gr"\) has no topics/);
    badRoad(roadmap({ stages: [{ title: 'S', goal: '', groups: [{ title: 'Gr', topics: ['a'] }] }] }), /stage 1 needs a goal/);
    badRoad(roadmap({ stages: [{ title: 'S', goal: 'G', groups: [{ title: 'Gr', topics: ['a', 'a'] }] }] }), /topic "a" appears twice/);
    badRoad(roadmap({ role: 'astronaut' }), /unknown role "astronaut"/);
    badRoad(roadmap({ role: undefined }), /unknown role/);
    badRoad(roadmap({ estWeeks: 0 }), /needs estWeeks/);
    badRoad(roadmap({ stages: [{ title: 'S', goal: 'G', milestone: { title: 'M', link: { type: 'project', ref: 'nope' } }, groups: [{ title: 'Gr', topics: ['a'] }] }] }), /milestone: project "nope" does not exist/);
    badRoad([roadmap(), roadmap()], /"r" is a duplicate id/);
    badRoad([roadmap(), roadmap({ id: 'r2', aliases: ['r'] })], /"r" is a duplicate id/);
    badRoad(roadmap({ steps: [{ type: 'course', ref: 'fx-free', note: 'n' }] }), /uses the old "steps" format/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the real roadmap library and roadmaps load against the real courses, cheat sheets, projects and DSA data', () => {
  const root = path.join(__dirname, '..');
  const script = `
    const { roadmaps, topicById } = require('./server/roadmaps');
    const topics = (r) => r.stages.flatMap((s) => s.groups.flatMap((g) => g.topics));
    console.log(JSON.stringify({ library: topicById.size, roadmaps: roadmaps.map((r) => ({ id: r.id, stages: r.stages.length, topics: topics(r).length })) }));`;
  const r = spawnSync(process.execPath, ['--disable-warning=ExperimentalWarning', '-e', script], {
    cwd: root, encoding: 'utf8',
    env: { ...process.env, COURSES_DIR: path.join(root, 'content', 'courses'), ROADMAPS_FILE: path.join(root, 'content', 'roadmaps.json'), ROADMAP_TOPICS_FILE: path.join(root, 'content', 'roadmap-topics.json'), DB_FILE: path.join(tmpDir, `real-roadmaps-${process.pid}.db`), LOG_LEVEL: 'silent' },
  });
  for (const f of fs.readdirSync(tmpDir)) if (f.startsWith(`real-roadmaps-${process.pid}`)) fs.rmSync(path.join(tmpDir, f), { force: true });
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.deepEqual(out.roadmaps.map((x) => x.id), ['ai-engineer', 'beginner-to-ai-engineer', 'agentic-ai-engineer', 'rag-engineer', 'forward-deployed-engineer', 'ai-product-manager']);
  const main = out.roadmaps[0];
  assert.ok(main.stages >= 13 && main.stages <= 15, 'the main roadmap has about 14 stages');
  assert.ok(main.topics > 150);
  assert.ok(out.library >= main.topics);
});
