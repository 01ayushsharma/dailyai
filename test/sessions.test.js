process.env.EMAIL_PROVIDER = 'resend';
process.env.RESEND_API_KEY = 're_test_sessions';
process.env.EMAIL_FROM = 'DailyAI <noreply@example.com>';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stubFetch, jsonResponse } = require('./helpers');

let srv, restore;
const mails = [];
test.before(async () => {
  restore = stubFetch('resend.com', (_u, opts) => { const b = JSON.parse(opts.body); mails.push({ to: b.to[0], subject: b.subject }); return jsonResponse({ id: 'm' }); });
  srv = await start();
});
test.after(async () => { restore(); await srv.close(); });

const EDGE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

// Signs in with a given User-Agent header (the helper client has no UA of its own). The same person signs in from
// several devices, so the previous code is aged past the 30-second resend cooldown first.
async function loginAs(email, ua) {
  require('../server/db').db.prepare('UPDATE otps SET created_at = created_at - 60000 WHERE identifier = ?').run(email);
  const c = srv.client();
  const r = await c.post('/api/auth/request', { identifier: email }, { 'User-Agent': ua });
  await c.post('/api/auth/verify', { identifier: email, code: r.json.devOtp }, { 'User-Agent': ua });
  return c;
}

test('device labels are derived from the user agent', () => {
  const { deviceLabel } = require('../server/auth');
  assert.equal(deviceLabel(EDGE), 'Edge on Windows');
  assert.equal(deviceLabel(IPHONE), 'Safari on iOS');
  assert.equal(deviceLabel('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'), 'Chrome on Android');
  assert.equal(deviceLabel('Mozilla/5.0 (Macintosh; Intel Mac OS X 14.5; rv:127.0) Gecko/20100101 Firefox/127.0'), 'Firefox on macOS');
  assert.equal(deviceLabel(''), 'Unknown device');
});

test('devices & sessions: list, revoke one, revoke all others, and the raw user agent is never stored', async () => {
  const { db } = require('../server/db');
  const laptop = await loginAs('devices@example.com', EDGE);
  await new Promise((r) => setTimeout(r, 30));
  const phone = await loginAs('devices@example.com', IPHONE);
  const third = await loginAs('devices@example.com', EDGE);

  const list = (await phone.get('/api/me/sessions')).json.rows;
  assert.equal(list.length, 3);
  assert.deepEqual(list.map((s) => s.device).sort(), ['Edge on Windows', 'Edge on Windows', 'Safari on iOS']);
  assert.equal(list.filter((s) => s.current).length, 1);
  assert.equal(list.find((s) => s.current).device, 'Safari on iOS');
  assert.ok(list.every((s) => /^[0-9a-f]{16}$/.test(s.id) && s.createdAt && s.lastUsedAt));
  const stored = JSON.stringify(db.prepare('SELECT * FROM sessions').all());
  assert.ok(!stored.includes('Mozilla') && !stored.includes('AppleWebKit'), 'only a summary and a hash of the user agent are kept');

  const laptopId = (await laptop.get('/api/me/sessions')).json.rows.find((s) => s.current).id;
  assert.equal((await phone.del(`/api/me/sessions/${laptopId}`)).status, 200);
  assert.equal((await laptop.get('/api/me')).json.user, null, 'the revoked device is signed out');
  assert.equal((await phone.del(`/api/me/sessions/${laptopId}`)).status, 404);
  const stranger = await loginAs('other@example.com', EDGE);
  const phoneId = (await phone.get('/api/me/sessions')).json.rows.find((s) => s.current).id;
  assert.equal((await stranger.del(`/api/me/sessions/${phoneId}`)).status, 404, "cannot revoke someone else's session");

  assert.equal((await phone.post('/api/me/sessions/revoke-others')).json.revoked, 1);
  assert.equal((await third.get('/api/me')).json.user, null);
  assert.equal((await phone.get('/api/me/sessions')).json.rows.length, 1);

  const self = await phone.del(`/api/me/sessions/${phoneId}`);
  assert.equal(self.json.current, true);
  assert.match(self.headers.get('set-cookie'), /sid=;/);
  assert.equal((await phone.get('/api/me')).json.user, null);
});

test('last used time is refreshed, at most every few minutes', async () => {
  const { db } = require('../server/db');
  const c = await loginAs('lastused@example.com', EDGE);
  const id = (await c.get('/api/me/sessions')).json.rows[0].id;
  db.prepare('UPDATE sessions SET last_used_at = 1000 WHERE public_id = ?').run(id);
  await c.get('/api/me');
  const after = db.prepare('SELECT last_used_at FROM sessions WHERE public_id = ?').get(id).last_used_at;
  assert.ok(after > Date.now() - 60_000);
  await c.get('/api/me');
  assert.equal(db.prepare('SELECT last_used_at FROM sessions WHERE public_id = ?').get(id).last_used_at, after, 'not rewritten on every request');
});

test('notification preferences are saved, validated and honoured by reminders and the newsletter', async () => {
  const { db } = require('../server/db');
  const { sendDueReminders } = require('../server/bookings');
  const c = srv.client();
  const user = await c.login('prefs@example.com', 'Pref User');
  assert.deepEqual((await c.get('/api/me')).json.user.prefs, { reminders: true, newsletter: false });

  assert.equal((await c.patch('/api/me/preferences', { reminders: 'no' })).status, 400);
  const on = (await c.patch('/api/me/preferences', { newsletter: true })).json.user.prefs;
  assert.deepEqual(on, { reminders: true, newsletter: true });
  assert.ok(db.prepare("SELECT 1 FROM subscribers WHERE email = 'prefs@example.com'").get());
  assert.ok(mails.some((m) => m.to === 'prefs@example.com' && /subscribed/.test(m.subject)));
  assert.equal((await c.patch('/api/me/preferences', { newsletter: false })).json.user.prefs.newsletter, false);
  assert.ok(!db.prepare("SELECT 1 FROM subscribers WHERE email = 'prefs@example.com'").get(), 'unsubscribed');

  const phoneOnly = srv.client();
  await phoneOnly.login('9876512345');
  assert.equal((await phoneOnly.patch('/api/me/preferences', { newsletter: true })).status, 400, 'the newsletter needs an email');

  // reminders off: the job claims the reminder but sends nothing
  assert.equal((await c.patch('/api/me/preferences', { reminders: false })).json.user.prefs.reminders, false);
  const o = await c.post('/api/orders', { skus: ['call:mentorship'] });
  await c.post(`/api/orders/${o.json.orderId}/pay-mock`, {});
  const credit = (await c.get('/api/dashboard')).json.credits[0];
  const slot = (await c.get('/api/slots')).json.slots.at(-1);
  const bookingId = (await c.post('/api/bookings', { creditId: credit.id, slotStart: slot })).json.id;
  await sendDueReminders(slot - 23 * 3600_000);
  await sendDueReminders(slot - 30 * 60_000);
  assert.equal(mails.filter((m) => m.to === 'prefs@example.com' && /Reminder/.test(m.subject)).length, 0);
  assert.deepEqual({ ...db.prepare('SELECT reminder24_sent AS a, reminder1_sent AS b FROM bookings WHERE id = ?').get(bookingId) }, { a: 1, b: 1 });
  assert.equal((await c.get('/api/me/export')).json.preferences.reminders, false);
  assert.ok(user.id);
});
