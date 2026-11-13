// npm run seed:dev / reset:dev only ever work on a separate dev database and refuse production.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');

const root = path.join(__dirname, '..');
const tmp = path.join(root, '.tmp');
fs.mkdirSync(tmp, { recursive: true });
const devDb = path.join(tmp, `dailyai-dev-test-${process.pid}.db`);
const run = (args, env = {}) => spawnSync(process.execPath, ['--disable-warning=ExperimentalWarning', path.join(root, 'scripts', 'dev-db.js'), ...args], {
  env: { ...process.env, DEV_DB_FILE: devDb, NODE_ENV: '', DB_FILE: '', ...env }, encoding: 'utf8', cwd: root,
});
const remove = () => { for (const f of [devDb, `${devDb}-wal`, `${devDb}-shm`]) fs.rmSync(f, { force: true }); };

test.after(remove);

test('seed fills a separate dev database with demo users, orders, bookings and progress (and no ratings)', () => {
  remove();
  const r = run(['seed']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Seeded/);
  const db = new DatabaseSync(devDb);
  const n = (sql) => db.prepare(sql).get().n;
  try {
    assert.equal(n("SELECT COUNT(*) AS n FROM users WHERE email LIKE 'demo%@demo.test'"), 8);
    assert.ok(n("SELECT COUNT(*) AS n FROM orders WHERE status = 'paid'") >= 5);
    assert.equal(n("SELECT COUNT(*) AS n FROM orders WHERE status = 'refunded'"), 1);
    assert.equal(n("SELECT COUNT(*) AS n FROM orders WHERE status = 'created'"), 1);
    assert.ok(n('SELECT COUNT(*) AS n FROM bookings') >= 1);
    assert.ok(n('SELECT COUNT(*) AS n FROM progress') > 0);
    assert.ok(n('SELECT COUNT(*) AS n FROM card_state') > 0);
    assert.equal(n('SELECT COUNT(*) AS n FROM ratings'), 0, 'no invented reviews');
    assert.equal(n("SELECT COUNT(*) AS n FROM orders WHERE provider != 'mock'"), 0);
  } finally { db.close(); }

  const again = run(['seed']);
  assert.equal(again.status, 0);
  assert.match(again.stdout, /already seeded/);
});

test('reset needs --yes and deletes only the dev database', () => {
  assert.ok(fs.existsSync(devDb));
  const refused = run(['reset']);
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /--yes/);
  assert.ok(fs.existsSync(devDb));
  const ok = run(['reset', '--yes']);
  assert.equal(ok.status, 0, ok.stderr);
  assert.ok(!fs.existsSync(devDb));
});

test('refuses production and the main database', () => {
  const prod = run(['seed'], { NODE_ENV: 'production' });
  assert.equal(prod.status, 1);
  assert.match(prod.stderr, /NODE_ENV=production/);
  assert.ok(!fs.existsSync(devDb), 'nothing was created');

  const main = path.join(root, 'data', 'dailyai.db');
  const before = fs.existsSync(main) ? fs.statSync(main).mtimeMs : null;
  for (const target of [main, path.join(tmp, 'configured-app.db')]) {
    const env = target === main ? { DEV_DB_FILE: main } : { DEV_DB_FILE: target, DB_FILE: target };
    for (const cmd of [['seed'], ['reset', '--yes']]) {
      const r = run(cmd, env);
      assert.equal(r.status, 1, `${cmd[0]} ${target}`);
      assert.match(r.stderr, /main database/);
    }
  }
  assert.equal(fs.existsSync(main) ? fs.statSync(main).mtimeMs : null, before, 'data/dailyai.db untouched');
});
