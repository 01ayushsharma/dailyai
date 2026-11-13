process.env.SHOW_DEV_OTP = 'false';
process.env.EMAIL_PROVIDER = 'resend';
process.env.RESEND_API_KEY = 're_test';
process.env.EMAIL_FROM = 'DailyAI <noreply@example.com>';
process.env.SMS_PROVIDER = 'msg91';
process.env.MSG91_AUTH_KEY = 'authkey-test';
process.env.MSG91_OTP_TEMPLATE_ID = 'tmpl-1';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stubFetch, jsonResponse } = require('./helpers');

let srv;
let restore;
const sent = []; // captured provider calls

test.before(async () => {
  restore = stubFetch('resend.com', (url, opts) => { sent.push({ url, body: JSON.parse(opts.body), headers: opts.headers }); return jsonResponse({ id: 'e1' }); });
  const prevFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    if (String(url).includes('control.msg91.com')) { sent.push({ url: String(url), headers: opts.headers }); return jsonResponse({ type: 'success' }); }
    return prevFetch(url, opts);
  };
  srv = await start();
});
test.after(async () => { restore(); await srv.close(); });

const otpFrom = (mail) => mail.body.text.match(/\b(\d{6})\b/)[1];

test('with SHOW_DEV_OTP=false the API never returns the code, but the provider receives it', async () => {
  const c = srv.client();
  sent.length = 0;
  const r = await c.post('/api/auth/request', { identifier: 'learner@example.com' });
  assert.equal(r.status, 200);
  assert.ok(!('devOtp' in r.json));
  assert.ok(!/\d{6}/.test(r.text), 'response body must not contain a 6-digit code');
  const mail = sent.find((s) => s.url.includes('api.resend.com'));
  assert.deepEqual(mail.body.to, ['learner@example.com']);
  assert.equal(mail.headers.Authorization, 'Bearer re_test');

  const v = await c.post('/api/auth/verify', { identifier: 'learner@example.com', code: otpFrom(mail) });
  assert.equal(v.status, 200);
  assert.equal((await c.get('/api/me')).json.user.email, 'learner@example.com');
});

test('SMS goes through MSG91 with the template and auth key', async () => {
  const c = srv.client();
  sent.length = 0;
  const r = await c.post('/api/auth/request', { identifier: '9876543210' });
  assert.equal(r.status, 200);
  assert.ok(!('devOtp' in r.json));
  const sms = sent.find((s) => s.url.includes('control.msg91.com'));
  const u = new URL(sms.url);
  assert.equal(u.searchParams.get('mobile'), '919876543210');
  assert.equal(u.searchParams.get('template_id'), 'tmpl-1');
  assert.match(u.searchParams.get('otp'), /^\d{6}$/);
  assert.equal(sms.headers.authkey, 'authkey-test');
});

test('wrong codes lock the code after 5 attempts, even if the right one is then used', async () => {
  const c = srv.client();
  sent.length = 0;
  await c.post('/api/auth/request', { identifier: 'attacker@example.com' });
  const right = otpFrom(sent.find((s) => s.url.includes('api.resend.com')));
  const wrong = right === '000000' ? '111111' : '000000';
  for (let i = 0; i < 5; i++) assert.equal((await c.post('/api/auth/verify', { identifier: 'attacker@example.com', code: wrong })).status, 400);
  assert.equal((await c.post('/api/auth/verify', { identifier: 'attacker@example.com', code: right })).status, 429);
});

test('a code can be used once and expires', async () => {
  const { db } = require('../server/db');
  const c = srv.client();
  sent.length = 0;
  await c.post('/api/auth/request', { identifier: 'once@example.com' });
  const code = otpFrom(sent.find((s) => s.url.includes('api.resend.com')));
  assert.equal((await c.post('/api/auth/verify', { identifier: 'once@example.com', code })).status, 200);
  assert.equal((await c.post('/api/auth/verify', { identifier: 'once@example.com', code })).status, 400);

  await c.post('/api/auth/request', { identifier: 'late@example.com' });
  const late = otpFrom(sent.filter((s) => s.url.includes('api.resend.com')).at(-1));
  db.prepare("UPDATE otps SET expires_at = 1 WHERE identifier = 'late@example.com'").run();
  assert.equal((await c.post('/api/auth/verify', { identifier: 'late@example.com', code: late })).status, 400);
});

test('codes cannot be re-requested within 30 seconds', async () => {
  const c = srv.client();
  assert.equal((await c.post('/api/auth/request', { identifier: 'fast@example.com' })).status, 200);
  assert.equal((await c.post('/api/auth/request', { identifier: 'fast@example.com' })).status, 429);
});

test('a provider outage surfaces a friendly 502 and leaks no provider details', async () => {
  const prev = globalThis.fetch;
  globalThis.fetch = async (url, opts) => (String(url).includes('resend.com') ? jsonResponse({ message: 'secret detail' }, 500) : prev(url, opts));
  try {
    const r = await srv.client().post('/api/auth/request', { identifier: 'down@example.com' });
    assert.equal(r.status, 502);
    assert.ok(!r.text.includes('secret detail'));
  } finally { globalThis.fetch = prev; }
});
