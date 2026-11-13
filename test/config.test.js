const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const config = require('../server/config');

const root = path.join(__dirname, '..');
const base = {
  isProd: false, host: '127.0.0.1', port: 3000, siteUrl: 'http://localhost:3000', showDevOtp: true, paymentMode: 'mock',
  adminEmails: ['owner@realcompany.in'], dbFile: path.join(root, 'data', 'dailyai.db'), backup: { dir: path.join(root, 'backups') },
  rateLimit: { authRequestPerIp: 10, authVerifyPerIp: 30, apiPerIp: 300 },
};
const warnings = (over) => config.configWarnings({ ...base, ...over });

test('a sensible local setup produces no startup warnings', () => {
  assert.deepEqual(warnings({}), []);
});

test('placeholder admin emails are flagged', () => {
  const w = warnings({ adminEmails: ['admin@dailyai.local', 'owner@realcompany.in'] });
  assert.equal(w.length, 1);
  assert.match(w[0], /admin@dailyai\.local/);
  assert.match(w[0], /SHOW_DEV_OTP=true anyone/);
  assert.equal(warnings({ adminEmails: ['someone@example.com'] }).length, 1);
});

test('login codes and mock payments on a network-facing host are flagged', () => {
  const w = warnings({ host: '0.0.0.0' });
  assert.ok(w.some((x) => /SHOW_DEV_OTP=true while HOST=0\.0\.0\.0/.test(x)));
  assert.ok(w.some((x) => /PAYMENT_MODE=mock while HOST=0\.0\.0\.0/.test(x)));
  assert.deepEqual(warnings({ host: 'localhost' }), []);
  assert.deepEqual(warnings({ host: '::1' }), []);
});

test('other risky settings are flagged', () => {
  assert.match(warnings({ paymentMode: 'stripe' })[0], /not recognised/);
  assert.match(warnings({ dbFile: path.join(root, 'public', 'db.sqlite') })[0], /DB_FILE is inside public/);
  assert.match(warnings({ backup: { dir: path.join(root, 'public', 'bk') } })[0], /BACKUP_DIR is inside public/);
  assert.match(warnings({ rateLimit: { ...base.rateLimit, apiPerIp: 0 } })[0], /RATE_API_PER_IP=0/);
  assert.match(warnings({ port: 4000 })[0], /does not match PORT=4000/);
  assert.match(warnings({ siteUrl: 'not a url' })[0], /not a valid URL/);
  assert.ok(warnings({ isProd: true, showDevOtp: true, paymentMode: 'razorpay', siteUrl: 'http://dailyai.example' }).some((x) => /http:\/\/ in production/.test(x)));
});

test('the server listens on 127.0.0.1 by default, logs the real address and warnings, and /healthz answers', async () => {
  const tmp = path.join(root, '.tmp');
  fs.mkdirSync(tmp, { recursive: true });
  const dbFile = path.join(tmp, `dailyai-host-${process.pid}.db`);
  const child = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', path.join(root, 'server', 'index.js')], {
    env: {
      ...process.env, HOST: '', PORT: '0', SITE_URL: 'http://localhost:0', DB_FILE: dbFile, JOBS_ENABLED: 'false', LOG_LEVEL: '', LOG_FORMAT: 'text',
      NODE_ENV: 'development', SHOW_DEV_OTP: 'true', PAYMENT_MODE: 'mock', ADMIN_EMAILS: 'admin@dailyai.local',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let out = '';
  try {
    const url = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`server did not start:\n${out}`)), 15_000);
      const onData = (d) => {
        out += d;
        const m = out.match(/listening on (http:\/\/\S+)/);
        if (m) { clearTimeout(timer); resolve(m[1]); }
      };
      child.stdout.on('data', onData);
      child.stderr.on('data', onData);
      child.on('exit', (code) => { clearTimeout(timer); reject(new Error(`server exited (${code}):\n${out}`)); });
    });
    assert.match(url, /^http:\/\/127\.0\.0\.1:\d+$/);
    assert.match(out, /this computer only/);
    assert.match(out, /WARN ADMIN_EMAILS still contains placeholder address\(es\) \(admin@dailyai\.local\)/);
    const r = await fetch(`${url}/healthz`);
    assert.equal(r.status, 200);
    assert.equal((await r.json()).ok, true);
  } finally {
    if (child.exitCode === null) {
      const exited = new Promise((r) => child.once('exit', r));
      child.kill();
      await exited;
    }
    for (const f of [dbFile, `${dbFile}-wal`, `${dbFile}-shm`]) fs.rmSync(f, { force: true, maxRetries: 10, retryDelay: 100 });
  }
});
