// Round 4, step 3: the API with company data present, and the admin "DSA data" numbers.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dailyai-dsa-'));
const src = path.join(__dirname, '..', 'content', 'dsa');
for (const f of ['core.json', 'python.json', 'roles.json']) fs.copyFileSync(path.join(src, f), path.join(dir, f));
fs.writeFileSync(path.join(dir, 'companies.json'), JSON.stringify({ companies: [{ id: 'acme', name: 'Acme', letter: 'A', color: '#336699' }, { id: 'globex', name: 'Globex' }, { id: 'unused', name: 'Unused Inc' }] }));
fs.writeFileSync(path.join(dir, 'tags.json'), JSON.stringify([
  { id: 'two-sum', companies: [{ company: 'acme', year: 2025, source: 'note', role: 'ai-engineer' }, { company: 'acme', year: 2024, source: 'note 2' }] },
  { id: 'valid-parentheses', companies: [{ company: 'globex', source: 'note 3' }], patterns: ['stack-matching'] },
]));
fs.writeFileSync(path.join(dir, '_import-report.json'), JSON.stringify({ importedAt: '2026-01-02T03:04:05.000Z', file: 'company-tags.csv', imported: 3, skippedExamples: 2, errors: [], ok: true }));
process.env.DSA_DIR = dir;
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); fs.rmSync(dir, { recursive: true, force: true }); });

test('the list carries companies (with counts, only those with data), roles and patterns for everyone, and still locks the links', async () => {
  const r = (await srv.client().get('/api/dsa')).json;
  assert.deepEqual(r.companies.map((c) => [c.id, c.name, c.letter, c.color, c.count]), [['acme', 'Acme', 'A', '#336699', 1], ['globex', 'Globex', 'G', null, 1]]);
  const two = r.questions.find((q) => q.id === 'two-sum');
  assert.deepEqual(two.companies.map((c) => [c.company, c.name, c.year, c.source, c.role]), [['acme', 'Acme', 2025, 'note', 'ai-engineer'], ['acme', 'Acme', 2024, 'note 2', undefined]]);
  assert.equal(two.links, null);
  assert.deepEqual(r.questions.find((q) => q.id === 'valid-parentheses').patterns, ['stack-matching']);
  assert.equal(r.questions.find((q) => q.id === 'group-anagrams').companies.length, 0, 'untagged problems show nothing');
  assert.equal(r.roles.length, 6);
  assert.equal((await srv.client().get('/api/dsa/two-sum')).status, 401);
});

test('a buyer gets the full problem, including its company tags', async () => {
  const c = srv.client();
  await c.login('dsa-buyer@example.com');
  const o = await c.post('/api/orders', { skus: ['item:pj-pdf-rag'] });
  await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {});
  const q = (await c.get('/api/dsa/two-sum')).json.question;
  assert.equal(q.companies.length, 2);
  assert.ok(q.links.leetcode && q.solutions.length);
});

test('admin DSA data: coverage by topic, level, role and company, problems without company data and the last import', async () => {
  assert.equal((await srv.client().get('/api/admin/dsa')).status, 401);
  const user = srv.client();
  await user.login('not-admin@example.com');
  assert.equal((await user.get('/api/admin/dsa')).status, 403);

  const admin = srv.client();
  await admin.login('admin@test.local');
  const d = (await admin.get('/api/admin/dsa')).json;
  assert.ok(d.total >= 159);
  assert.equal(d.byTopic.reduce((n, t) => n + t.count, 0), d.total);
  assert.equal(d.byLevel.reduce((n, t) => n + t.count, 0), d.total);
  assert.deepEqual(d.byRole.map((r) => r.id), ['ai-engineer', 'ml-engineer', 'forward-deployed-engineer', 'backend-engineer', 'data-scientist', 'software-engineer']);
  assert.equal(d.byRole.find((r) => r.id === 'software-engineer').count, d.total, 'every topic is on the software engineer list');
  assert.deepEqual(d.byCompany.map((c) => [c.id, c.count]), [['acme', 1], ['globex', 1], ['unused', 0]]);
  assert.equal(d.withoutCompanyData, d.total - 2);
  assert.equal(d.companiesWithData, 2);
  assert.deepEqual(d.lastImport, { importedAt: '2026-01-02T03:04:05.000Z', file: 'company-tags.csv', imported: 3, skippedExamples: 2, errors: [], ok: true });
});
