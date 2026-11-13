process.env.SHOW_DEV_OTP = 'true';
process.env.CONTACT_EMAIL = 'owner@example.com';
process.env.EMAIL_PROVIDER = 'resend';
process.env.RESEND_API_KEY = 're_test';
process.env.EMAIL_FROM = 'DailyAI <noreply@example.com>';
process.env.WHATSAPP_TOKEN = 'wa-token';
process.env.WHATSAPP_PHONE_NUMBER_ID = '555';
process.env.WHATSAPP_REMINDER_TEMPLATE = 'session_reminder';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stubFetch, jsonResponse } = require('./helpers');

let srv, restore;
const outbox = []; // { kind: 'email' | 'whatsapp', ... }

test.before(async () => {
  restore = stubFetch('resend.com', (_url, opts) => { const b = JSON.parse(opts.body); outbox.push({ kind: 'email', to: b.to[0], subject: b.subject, text: b.text }); return jsonResponse({ id: 'x' }); });
  const prev = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    if (String(url).includes('graph.facebook.com')) { outbox.push({ kind: 'whatsapp', url: String(url), body: JSON.parse(opts.body) }); return jsonResponse({ messages: [{ id: 'w' }] }); }
    return prev(url, opts);
  };
  srv = await start();
});
test.after(async () => { restore(); await srv.close(); });

const emailsTo = (to) => outbox.filter((m) => m.kind === 'email' && m.to === to);

async function userWithCredit(email, sku = 'call:mock-interview') {
  const c = srv.client();
  const user = await c.login(email, 'Test Learner');
  const o = await c.post('/api/orders', { skus: [sku] });
  await c.post(`/api/orders/${o.json.orderId}/pay-mock`, { outcome: 'success' });
  const d = await c.get('/api/dashboard');
  return { c, user, credit: d.json.credits[0] };
}

let adminClient;
async function admin() {
  if (!adminClient) {
    adminClient = srv.client();
    await adminClient.login('admin@test.local');
  }
  return adminClient;
}

test('slots come from the configured weekly rules and respect the 12h lead time', async () => {
  const { c } = await userWithCredit('slots@example.com');
  const { slots } = (await c.get('/api/slots')).json;
  assert.ok(slots.length > 10);
  assert.ok(slots.every((s) => s > Date.now() + 12 * 3600_000));
  const hoursIst = new Set(slots.map((s) => new Date(s + 5.5 * 3600_000).getUTCHours()));
  assert.ok([...hoursIst].every((h) => [11, 12, 17, 18, 19, 20, 21].includes(h)));
});

test('booking uses up the credit, double-booking a slot is refused, and the confirmation email is sent', async () => {
  const { c, credit } = await userWithCredit('book1@example.com');
  const slot = (await c.get('/api/slots')).json.slots[3];
  const b = await c.post('/api/bookings', { creditId: credit.id, slotStart: slot, topic: 'RAG design' });
  assert.equal(b.status, 200);
  assert.equal(emailsTo('book1@example.com').filter((m) => /booked/.test(m.subject)).length, 1);
  assert.match(emailsTo('book1@example.com').at(-1).text, /\/api\/bookings\/\d+\/ics/);

  const d = (await c.get('/api/dashboard')).json;
  assert.equal(d.credits.length, 0);
  assert.equal(d.bookings.length, 1);
  assert.ok(!('admin_notes' in d.bookings[0]), 'internal notes must not reach the customer');

  // same credit again, and someone else grabbing the same slot
  assert.equal((await c.post('/api/bookings', { creditId: credit.id, slotStart: slot })).status, 400);
  const other = await userWithCredit('book2@example.com');
  assert.equal((await other.c.post('/api/bookings', { creditId: other.credit.id, slotStart: slot })).status, 409);
  assert.ok(!(await other.c.get('/api/slots')).json.slots.includes(slot));
});

test("one user cannot spend another user's credit", async () => {
  const a = await userWithCredit('own1@example.com');
  const b = await userWithCredit('own2@example.com');
  const slot = (await b.c.get('/api/slots')).json.slots[5];
  assert.equal((await b.c.post('/api/bookings', { creditId: a.credit.id, slotStart: slot })).status, 400);
});

test('cancelling frees the credit and emails the user; cancelling inside 12h is refused', async () => {
  const { c, credit, user } = await userWithCredit('cancel@example.com');
  const slot = (await c.get('/api/slots')).json.slots[0];
  const b = await c.post('/api/bookings', { creditId: credit.id, slotStart: slot });
  const del = await c.del(`/api/bookings/${b.json.id}`);
  assert.equal(del.status, 200);
  assert.equal((await c.get('/api/dashboard')).json.credits.length, 1);
  assert.ok(emailsTo('cancel@example.com').some((m) => /cancelled/.test(m.subject)));

  const { db } = require('../server/db');
  const b2 = await c.post('/api/bookings', { creditId: credit.id, slotStart: slot });
  db.prepare('UPDATE bookings SET slot_start = ? WHERE id = ?').run(Date.now() + 3600_000, b2.json.id);
  assert.equal((await c.del(`/api/bookings/${b2.json.id}`)).status, 400);
  assert.ok(user.id);
});

test('admin sets meeting link, notes and outcome; the user sees the link and gets an email; .ics is downloadable', async () => {
  const { c, credit } = await userWithCredit('link@example.com');
  const slot = (await c.get('/api/slots')).json.slots[2];
  const id = (await c.post('/api/bookings', { creditId: credit.id, slotStart: slot })).json.id;
  const a = await admin();

  assert.equal((await a.patch(`/api/admin/bookings/${id}`, { meetingLink: 'javascript:alert(1)' })).status, 400);
  const before = emailsTo('link@example.com').length;
  const r = await a.patch(`/api/admin/bookings/${id}`, { meetingLink: 'https://meet.example.com/abc', adminNotes: 'Strong on RAG' });
  assert.equal(r.status, 200);
  assert.equal(emailsTo('link@example.com').length, before + 1);
  assert.match(emailsTo('link@example.com').at(-1).text, /https:\/\/meet\.example\.com\/abc/);

  const mine = (await c.get('/api/dashboard')).json.bookings[0];
  assert.equal(mine.meeting_link, 'https://meet.example.com/abc');
  assert.ok(!('admin_notes' in mine));

  const ics = await c.get(`/api/bookings/${id}/ics`);
  assert.equal(ics.status, 200);
  assert.match(ics.headers.get('content-type'), /text\/calendar/);
  assert.match(ics.text, /BEGIN:VEVENT/);
  assert.match(ics.text, /DTSTART:\d{8}T\d{6}Z/);
  assert.match(ics.text, /meet\.example\.com\/abc/);
  assert.ok(ics.text.split('\r\n').every((l) => Buffer.byteLength(l) <= 75), 'lines are folded to 75 octets');
  assert.equal((await srv.client().get(`/api/bookings/${id}/ics`)).status, 401);

  assert.equal((await a.patch(`/api/admin/bookings/${id}`, { status: 'no_show' })).status, 200);
  assert.equal((await c.get('/api/dashboard')).json.credits.length, 0, 'a no-show consumes the credit');
  assert.equal((await c.del(`/api/bookings/${id}`)).status, 400, 'finished sessions cannot be cancelled for a free credit');
  assert.equal((await c.get(`/api/admin/bookings`)).status, 403);
});

test('admin can replace the weekly slots and block dates', async () => {
  const a = await admin();
  const cfg = (await a.get('/api/admin/slots')).json;
  assert.equal(cfg.rules.length, 7);
  assert.deepEqual(cfg.rules[1], ['19:00', '20:00', '21:00']);

  assert.equal((await a.put('/api/admin/slots', { rules: [[], [], [], [], [], [], []].map((r, i) => (i === 3 ? ['25:00'] : r)) })).status, 400);
  const rules = [[], [], [], ['10:30'], [], [], []]; // Wednesdays at 10:30 IST only
  assert.equal((await a.put('/api/admin/slots', { rules })).status, 200);

  const { c } = await userWithCredit('slots2@example.com');
  const slots = (await c.get('/api/slots')).json.slots;
  assert.ok(slots.length >= 1);
  assert.ok(slots.every((s) => { const d = new Date(s + 5.5 * 3600_000); return d.getUTCDay() === 3 && d.getUTCHours() === 10 && d.getUTCMinutes() === 30; }));

  const day = new Date(slots[0] + 5.5 * 3600_000).toISOString().slice(0, 10);
  assert.equal((await a.post('/api/admin/blocked-dates', { date: day, reason: 'Holiday' })).status, 200);
  const after = (await c.get('/api/slots')).json.slots;
  assert.ok(!after.some((s) => new Date(s + 5.5 * 3600_000).toISOString().slice(0, 10) === day));
  assert.equal((await a.del(`/api/admin/blocked-dates/${day}`)).status, 200);
  assert.equal((await a.post('/api/admin/blocked-dates', { date: 'tomorrow' })).status, 400);

  await a.put('/api/admin/slots', { rules: cfg.rules }); // restore
});

test('reminders go out once at 24h and once at 1h (email, and WhatsApp when configured)', async () => {
  const { sendDueReminders } = require('../server/bookings');
  const { db } = require('../server/db');
  const { c, credit, user } = await userWithCredit('remind@example.com');
  db.prepare('UPDATE users SET phone = ? WHERE id = ?').run('+919812345678', user.id);
  const slot = (await c.get('/api/slots')).json.slots.at(-1); // ~2 weeks away: no reminder flags set
  const id = (await c.post('/api/bookings', { creditId: credit.id, slotStart: slot })).json.id;
  const reminders = () => emailsTo('remind@example.com').filter((m) => /Reminder/.test(m.subject));

  assert.equal(await sendDueReminders(slot - 48 * 3600_000), 0);
  assert.equal(await sendDueReminders(slot - 23 * 3600_000), 1);
  assert.equal(await sendDueReminders(slot - 23 * 3600_000 + 60_000), 0, 'not sent twice');
  assert.match(reminders()[0].subject, /in 24 hours/);
  assert.equal(await sendDueReminders(slot - 30 * 60_000), 1);
  assert.match(reminders()[1].subject, /in 1 hour/);
  assert.equal(await sendDueReminders(slot - 20 * 60_000), 0);

  const wa = outbox.filter((m) => m.kind === 'whatsapp' && m.body.to === '919812345678');
  assert.equal(wa.length, 2);
  assert.equal(wa[0].body.template.name, 'session_reminder');
  assert.equal(wa[0].body.template.components[0].parameters.length, 4);
  assert.ok(id);
});

test('a booking made inside 24h does not trigger an instant "24 hours" reminder', async () => {
  const { sendDueReminders } = require('../server/bookings');
  const { db } = require('../server/db');
  const a = await admin();
  const original = (await a.get('/api/admin/slots')).json.rules;
  const everyHour = Array.from({ length: 7 }, () => Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`));
  await a.put('/api/admin/slots', { rules: everyHour }); // guarantees a slot 12-13h from now
  try {
    const { c, credit } = await userWithCredit('late@example.com');
    const slot = (await c.get('/api/slots')).json.slots[0];
    assert.ok(slot - Date.now() < 24 * 3600_000);
    const id = (await c.post('/api/bookings', { creditId: credit.id, slotStart: slot })).json.id;
    // Earlier tests leave bookings that may also be due (depending on the time of day), so assert on this
    // booking's own flags and emails rather than on how many reminders went out in total.
    const flags = () => ({ ...db.prepare('SELECT reminder24_sent AS r24, reminder1_sent AS r1 FROM bookings WHERE id = ?').get(id) });
    const reminders = () => emailsTo('late@example.com').filter((m) => /Reminder/.test(m.subject));
    assert.deepEqual(flags(), { r24: 1, r1: 0 });

    await sendDueReminders(slot - 11 * 3600_000);
    assert.equal(reminders().length, 0, 'no instant "24 hours" reminder');
    assert.deepEqual(flags(), { r24: 1, r1: 0 });

    await sendDueReminders(slot - 30 * 60_000); // the 1h reminder still fires
    assert.equal(reminders().length, 1);
    assert.match(reminders()[0].subject, /in 1 hour/);
    assert.deepEqual(flags(), { r24: 1, r1: 1 });

    await sendDueReminders(slot - 20 * 60_000);
    assert.equal(reminders().length, 1, 'not sent twice');
  } finally {
    await a.put('/api/admin/slots', { rules: original });
  }
});

test('after an outage, a missed "24 hours" reminder is not sent late alongside the 1h reminder', async () => {
  const { sendDueReminders } = require('../server/bookings');
  const { db } = require('../server/db');
  const { c, credit } = await userWithCredit('outage@example.com');
  const slot = (await c.get('/api/slots')).json.slots.at(-1); // far away: no reminder flags are set when booking
  const id = (await c.post('/api/bookings', { creditId: credit.id, slotStart: slot })).json.id;
  await sendDueReminders(slot - 40 * 60_000); // first run of the job since well before the 24h mark
  const reminders = emailsTo('outage@example.com').filter((m) => /Reminder/.test(m.subject));
  assert.equal(reminders.length, 1, 'only the 1h reminder');
  assert.match(reminders[0].subject, /in 1 hour/);
  assert.deepEqual({ ...db.prepare('SELECT reminder24_sent AS r24, reminder1_sent AS r1 FROM bookings WHERE id = ?').get(id) }, { r24: 1, r1: 1 });
});
