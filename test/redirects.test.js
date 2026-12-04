// Archived and merged courses: old URLs redirect to the course that now covers the topic, buyers keep access, and the
// cheat sheets link to their related course. Uses a small temporary catalogue that has the target course ids.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dailyai-redirects-'));
const course = (id, title, lessons, extra = {}) => {
  fs.mkdirSync(path.join(dir, id, 'm'), { recursive: true });
  fs.writeFileSync(path.join(dir, id, 'course.json'), JSON.stringify({ title, ...extra, modules: [{ id: 'm', title: 'M', chapters: [{ title: 'C', lessons: lessons.map((l) => ({ id: l, title: l })) }] }] }));
  for (const l of lessons) fs.writeFileSync(path.join(dir, id, 'm', `${l}.md`), `## ${l}\n\nText of ${l}.`);
};
course('ai-engineer', 'AI Engineer: Generative & Agentic AI', ['agent-or-workflow', 'second']);
course('python-for-ai', 'Python for AI', ['hello'], { free: true });
process.env.COURSES_DIR = dir;
process.env.ROADMAPS_FILE = path.join(dir, 'none.json');
process.env.ROADMAP_TOPICS_FILE = path.join(dir, 'none.json');
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); fs.rmSync(dir, { recursive: true, force: true }); });

const noFollow = (url) => fetch(srv.base + url, { redirect: 'manual' });

test('old course URLs redirect permanently to the course that covers the topic, keeping the query string', async () => {
  let r = await noFollow('/item/mcp');
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), '/item/ai-engineer');
  r = await noFollow('/item/google-adk-agents?utm_source=linkedin');
  assert.equal(r.headers.get('location'), '/item/ai-engineer?utm_source=linkedin');
  r = await noFollow('/read/python-for-beginners/some-lesson');
  assert.equal(r.headers.get('location'), '/item/python-for-ai');
  r = await noFollow('/quiz/agentic-system-design');
  assert.equal(r.status, 301);

  assert.equal((await noFollow('/item/ai-engineer')).status, 200, 'live courses are served, not redirected');
  assert.equal((await noFollow('/item/llm-engineer')).status, 301, 'old course ids redirect when the target course exists');
  assert.equal((await noFollow('/item/llm-engineer')).headers.get('location'), '/item/ai-engineer');
  assert.equal((await noFollow('/explore')).headers.get('location'), '/section/cheatsheets');
  assert.equal((await noFollow('/programs')).headers.get('location'), '/courses');
});

test('links to a merged module redirect permanently to the module that now holds its lessons', async () => {
  let r = await noFollow('/item/ai-engineer/python-essentials-for-genai-part-2');
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), '/item/ai-engineer/python-genai-basics');
  r = await noFollow('/item/ai-engineer/deep-learning');
  assert.equal(r.headers.get('location'), '/item/ai-engineer/ml-dl-foundations');
  assert.equal((await noFollow('/item/ai-engineer/ml-dl-foundations')).status, 200, 'current module links are served, not redirected');
  assert.equal((await srv.client().get('/api/catalog')).json.movedModules['ai-engineer']['machine-learning'], 'ml-dl-foundations');
});

test('a lesson of a merged course opens under the same id in the course it moved to', async () => {
  let r = await noFollow('/read/agentic-ai-engineer/agent-or-workflow?utm_source=linkedin');
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), '/read/ai-engineer/agent-or-workflow?utm_source=linkedin');
  r = await noFollow('/read/agentic-ai-engineer/never-written');
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), '/item/ai-engineer', 'a lesson that was not carried over lands on the course');
  assert.equal((await noFollow('/item/agentic-ai-engineer')).headers.get('location'), '/item/ai-engineer');
  assert.equal((await noFollow('/read/rag-engineering/rag-placement-check')).headers.get('location'), '/item/ai-engineer');
  assert.equal((await noFollow('/read/ai-engineer/agent-or-workflow')).status, 200, 'the new lesson URL is served, not redirected');
});

test('the catalog tells the browser which old ids redirect where (only to courses that exist) and the sitemap omits them', async () => {
  const c = srv.client();
  const { redirects } = (await c.get('/api/catalog')).json;
  assert.deepEqual(redirects, {
    'mcp': 'ai-engineer', 'google-adk-agents': 'ai-engineer', 'agentic-system-design': 'ai-engineer', 'llm-evaluation': 'ai-engineer',
    'genai-under-the-hood': 'ai-engineer', 'genai-essentials': 'ai-engineer', 'llm-engineer': 'ai-engineer', 'python-for-beginners': 'python-for-ai',
    'agentic-ai-engineer': 'ai-engineer', 'rag-engineering': 'ai-engineer',
  });
  const sitemap = (await c.get('/sitemap.xml')).text;
  assert.ok(!/\/item\/(mcp|google-adk-agents|agentic-system-design|llm-engineer|python-for-beginners)</.test(sitemap));
  assert.ok(!/\/item\/agentic-ai-engineer</.test(sitemap), 'archived courses are omitted');
  assert.ok(!/\/item\/rag-engineering</.test(sitemap), 'archived courses are omitted');
  assert.match(sitemap, /\/item\/ai-engineer</);
});

test('anyone who bought an archived course keeps access to the course that replaced it', async () => {
  const { db } = require('../server/db');
  const c = srv.client();
  const user = await c.login('archived-buyer@example.com', 'Archived Buyer');
  assert.equal((await c.get('/api/items/ai-engineer/chapters/second')).status, 403, 'before: locked');
  assert.equal((await c.get('/api/items/ai-engineer/chapters/agent-or-workflow')).status, 200, 'chapter 1 is the public preview');
  db.prepare("INSERT INTO entitlements (user_id, scope, target, created_at, source) VALUES (?, 'item', 'mcp', ?, 'order')").run(user.id, Date.now());
  const r = await c.get('/api/items/ai-engineer/chapters/second');
  assert.equal(r.status, 200);
  assert.equal(r.json.access, 'granted');
  assert.equal((await c.get('/api/items/ai-engineer')).json.owned, true);
  const merged = srv.client();
  const buyer = await merged.login('agentic-buyer@example.com', 'Agentic Buyer');
  db.prepare("INSERT INTO entitlements (user_id, scope, target, created_at, source) VALUES (?, 'item', 'agentic-ai-engineer', ?, 'order')").run(buyer.id, Date.now());
  assert.equal((await merged.get('/api/items/ai-engineer')).json.owned, true, 'a buyer of a merged course owns the course it moved into');
  const { hasAccess, getItem } = require('../server/catalog');
  assert.equal(hasAccess([{ scope: 'item', target: 'mcp' }], getItem('ai-engineer')), true, 'bought mcp grants access to ai-engineer');
  assert.equal(hasAccess([{ scope: 'item', target: 'rag-engineering' }], getItem('ai-engineer')), true, 'bought rag-engineering grants access to ai-engineer');
  assert.equal(hasAccess([{ scope: 'item', target: 'python-for-beginners' }], getItem('ai-engineer')), false, 'only the mapped course opens');
});

test('cheat sheets name their related course when it exists', () => {
  const { getItem } = require('../server/catalog');
  assert.equal(getItem('cs-rag').relatedCourse, 'ai-engineer');
  assert.equal(getItem('cs-python-ai').relatedCourse, 'python-for-ai');
  assert.equal(getItem('cs-mcp').relatedCourse, 'ai-engineer');
  assert.equal(getItem('cs-langgraph').relatedCourse, 'ai-engineer');
  assert.equal(getItem('cs-agents').relatedCourse, 'ai-engineer');
  assert.equal(getItem('cs-finetuning').relatedCourse, 'ai-engineer');
  assert.equal(getItem('cs-llm-prompting').relatedCourse, undefined, 'prompt-engineering is not in this catalogue');
});
