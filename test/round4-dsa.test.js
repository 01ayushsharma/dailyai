// Round 4, step 3: DSA data files, the company-tag importer, roles and the filters' data.
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { start, tmpDir } = require('./helpers');
const { loadDsaData } = require('../server/dsa-data');
const { buildTags, parseCsv, run } = require('../scripts/import-company-tags');

const baseline = require('./fixtures/dsa-baseline.json');
const hashOf = (q) => crypto.createHash('sha1').update(JSON.stringify(baseline.fields.map((f) => q[f]))).digest('hex');

// A scratch copy of the DSA folder for tests that write files.
function scratchDir(name) {
  const dir = fs.mkdtempSync(path.join(tmpDir, `${name}-`));
  const src = path.join(__dirname, '..', 'content', 'dsa');
  for (const f of ['core.json', 'python.json', 'roles.json']) fs.copyFileSync(path.join(src, f), path.join(dir, f));
  fs.writeFileSync(path.join(dir, 'companies.json'), JSON.stringify({ companies: [
    { id: 'acme', name: 'Acme', letter: 'A', color: '#336699' }, { id: 'globex', name: 'Globex' },
    { id: 'example-co', name: 'EXAMPLE Co', example: true },
  ] }));
  return dir;
}

test('the 159 existing problems load exactly as before the files were split (ids, order and every field)', () => {
  const real = require('../server/dsa').QUESTIONS;
  assert.ok(real.length >= baseline.count);
  assert.equal(baseline.count, 159);
  assert.deepEqual(real.slice(0, baseline.count).map((q) => q.id), baseline.ids, 'same ids in the same order');
  for (const q of real.slice(0, baseline.count)) assert.equal(hashOf(q), baseline.hashes[q.id], `${q.id} changed`);
});

test('problem files: any number of files, later files extend earlier ones, and mistakes fail with the file and id', () => {
  const dir = scratchDir('dsa-files');
  const extra = { id: 'new-problem', title: 'A new problem', topic: 'Math', difficulty: 'Easy', tier: 2, statement: 'Do the thing.' };
  fs.writeFileSync(path.join(dir, 'extra.json'), JSON.stringify([extra]));
  fs.writeFileSync(path.join(dir, 'zz-tags.json'), JSON.stringify([{ id: 'two-sum', companies: [{ company: 'acme', year: 2025, source: 'owner note', role: 'ai-engineer' }], patterns: ['hash-map'], roles: ['backend-engineer'] }]));
  const { questions } = loadDsaData(dir);
  assert.equal(questions.length, 160);
  const two = questions.find((q) => q.id === 'two-sum');
  assert.deepEqual(two.companies, [{ company: 'acme', name: 'Acme', year: 2025, source: 'owner note', role: 'ai-engineer' }]);
  assert.deepEqual(two.patterns, ['hash-map']);
  assert.ok(two.roleIds.includes('backend-engineer'), 'listed in roles');
  assert.ok(two.roleIds.includes('ai-engineer'), 'its topic is in the role topics');
  assert.equal(two.title, 'Two Sum', 'extending a problem does not change its text');
  assert.equal(questions.find((q) => q.id === 'new-problem').roleIds.includes('data-scientist'), true, 'Math is a data scientist topic');

  const bad = (entries, message) => {
    fs.writeFileSync(path.join(dir, 'zz-tags.json'), JSON.stringify(entries));
    assert.throws(() => loadDsaData(dir), message);
  };
  bad([{ id: 'two-sum', companies: [{ company: 'nobody', source: 's' }] }], /zz-tags\.json: two-sum: unknown company "nobody"/);
  bad([{ id: 'two-sum', companies: [{ company: 'acme' }] }], /needs a source/);
  bad([{ id: 'two-sum', companies: [{ company: 'example-co', source: 's' }] }], /unknown company "example-co"/);
  bad([{ id: 'two-sum', roles: ['astronaut'] }], /known role ids/);
  bad([{ id: 'x-new', title: 'X', topic: 'Nope', difficulty: 'Easy', tier: 1, statement: 's' }], /x-new: a new problem needs/);
  bad([{ id: 'x-new', title: 'X', topic: 'Math', difficulty: 'Easy', tier: 9, statement: 's' }], /tier/);
  bad([{ id: 'x-new', title: 'X', topic: 'Math', difficulty: 'Easy', tier: 1, statement: 's', solutions: [{ name: 'a', kind: 'magic' }] }], /unknown kind/);
  bad([{ id: 'Bad Id' }], /id of lowercase letters/);
  bad([{ id: 'dup', title: 'D', topic: 'Math', difficulty: 'Easy', tier: 1, statement: 's' }, { id: 'dup', title: 'D', topic: 'Math', difficulty: 'Easy', tier: 1, statement: 's' }], /duplicate problem id/);
  fs.writeFileSync(path.join(dir, 'zz-tags.json'), '[]');
  fs.writeFileSync(path.join(dir, 'roles.json'), JSON.stringify({ roles: [{ id: 'r', name: 'R', topics: ['Nope'] }] }));
  assert.throws(() => loadDsaData(dir), /roles\.json: role "r" lists a topic that does not exist/);
});

test('the shipped data has the six roles with topic lists, no real companies and no tags yet', () => {
  const { roles, companies, questions } = loadDsaData();
  assert.deepEqual(roles.map((r) => r.id), ['ai-engineer', 'ml-engineer', 'forward-deployed-engineer', 'backend-engineer', 'data-scientist', 'software-engineer']);
  assert.ok(roles.every((r) => r.topics.length && r.note));
  assert.deepEqual(companies, [], 'only EXAMPLE rows ship, and they are ignored');
  assert.equal(questions.filter((q) => q.companies.length).length, 0);
  assert.equal(questions.length, loadDsaData().questions.length);
});

test('the CSV importer validates every row, skips EXAMPLE rows and writes nothing on error', () => {
  const dir = scratchDir('dsa-import');
  const data = loadDsaData(dir);
  const head = 'question_id,company,year,role,source\n';
  const ok = buildTags(`${head}two-sum,acme,2025,ai-engineer,"Candidate report, March"\ntwo-sum,Globex,,,https://example.org/post\nvalid-parentheses,acme,2024,,note\n`, data);
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.imported, 3);
  assert.deepEqual(ok.tags.find((t) => t.id === 'two-sum').companies, [
    { company: 'acme', year: 2025, source: 'Candidate report, March', role: 'ai-engineer' }, { company: 'globex', source: 'https://example.org/post' },
  ]);

  const errors = (rows) => buildTags(head + rows, data).errors.join(' | ');
  assert.match(errors('nope-id,acme,2025,,s\n'), /Line 2: unknown question id "nope-id"/);
  assert.match(errors('two-sum,initech,2025,,s\n'), /unknown company "initech"/);
  assert.match(errors('two-sum,acme,2025,,\n'), /missing source/);
  assert.match(errors('two-sum,acme,25,,s\n'), /bad year/);
  assert.match(errors('two-sum,acme,2025,chef,s\n'), /unknown role "chef"/);
  assert.match(errors('two-sum,acme,2025,,s\ntwo-sum,acme,2025,,s\n'), /Line 3: duplicate/);
  assert.match(errors('two-sum,example-co,2025,,s\n'), /unknown company/, 'example companies in companies.json are not real companies');
  const examples = buildTags(`${head}two-sum,example-company-a,2025,ai-engineer,EXAMPLE - fake\n`, data);
  assert.deepEqual([examples.imported, examples.skipped, examples.errors], [0, 1, []]);
  assert.match(buildTags('question_id,company\nx,y\n', data).errors[0], /header is missing: year, role, source/);
  assert.deepEqual(parseCsv('a,"b,c",""""\r\n1,2,3\r\n'), [['a', 'b,c', '"'], ['1', '2', '3']]);

  // run(): a bad file leaves tags.json alone, a good one writes it and the report
  const csv = path.join(dir, 'tags.csv');
  fs.writeFileSync(csv, `${head}two-sum,acme,2025,,s\n`);
  const done = run(csv, dir);
  assert.equal(done.imported, 1);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'tags.json'), 'utf8'))[0].id, 'two-sum');
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, '_import-report.json'), 'utf8')).ok, true);
  fs.writeFileSync(csv, `${head}two-sum,unknown,2025,,s\n`);
  run(csv, dir);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'tags.json'), 'utf8'))[0].id, 'two-sum', 'tags.json untouched after a failed import');
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, '_import-report.json'), 'utf8')).ok, false);
  assert.equal(loadDsaData(dir).questions.find((q) => q.id === 'two-sum').companies.length, 1, 'the imported tags load');
});

test('the API serves roles always, companies only once data exists, and keeps the unlock rules', async () => {
  const guest = (await srv.client().get('/api/dsa')).json;
  assert.equal(guest.unlocked, false);
  assert.deepEqual(guest.roles.map((r) => r.id).slice(0, 2), ['ai-engineer', 'ml-engineer']);
  assert.deepEqual(guest.companies, [], 'hidden while there is no company data');
  const q = guest.questions.find((x) => x.id === 'two-sum');
  assert.equal(q.links, null, 'locked users still get no judge links');
  assert.deepEqual([q.companies, q.patterns], [[], []]);
  assert.ok(q.roles.includes('ai-engineer'));
  assert.equal(guest.questions.length >= 159, true);
  assert.equal((await srv.client().get('/api/dsa/two-sum')).status, 401);
});

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });
