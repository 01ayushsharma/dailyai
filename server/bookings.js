const express = require('express');
const config = require('./config');
const catalog = require('./catalog');
const { db } = require('./db');
const { requireUser } = require('./auth');
const { mail, sendWhatsApp, ist } = require('./notify');
const { logger } = require('./logger');
const { HOUR, IST_OFFSET } = require('./time');

const router = express.Router();
const { fail } = require('./errors');

const MIN_LEAD_MS = 12 * HOUR;

// Weekly slot rules and blocked dates live in the database (editable from the admin panel).
function slotRules() {
  const rules = Array.from({ length: 7 }, () => []);
  for (const r of db.prepare('SELECT dow, minute FROM slot_rules ORDER BY dow, minute').all()) rules[r.dow].push(r.minute);
  return rules;
}

// Every bookable slot in the next 14 days, minus blocked dates and ones already taken.
function availableSlots(now = Date.now()) {
  const taken = new Set(db.prepare("SELECT slot_start FROM bookings WHERE status = 'confirmed' AND slot_start > ?").all(now).map((r) => r.slot_start));
  const blocked = new Set(db.prepare('SELECT date FROM blocked_dates').all().map((r) => r.date));
  const rules = slotRules();
  const ist0 = new Date(now + IST_OFFSET);
  const slots = [];
  for (let d = 0; d < 15; d++) {
    const day = new Date(Date.UTC(ist0.getUTCFullYear(), ist0.getUTCMonth(), ist0.getUTCDate() + d));
    if (blocked.has(day.toISOString().slice(0, 10))) continue;
    for (const minute of rules[day.getUTCDay()]) {
      const start = day.getTime() + minute * 60_000 - IST_OFFSET;
      if (start > now + MIN_LEAD_MS && !taken.has(start)) slots.push(start);
    }
  }
  return slots;
}

// Booking rows as the customer sees them (no internal admin notes).
function userBookings(userId) {
  return db.prepare('SELECT id, call_id, slot_start, topic, notes, status, meeting_link, created_at FROM bookings WHERE user_id = ? ORDER BY slot_start DESC').all(userId)
    .map((b) => ({ ...b, call: catalog.getCall(b.call_id) }));
}

router.get('/slots', requireUser, (_req, res) => res.json({ slots: availableSlots(), timezone: 'Asia/Kolkata' }));

router.post('/bookings', requireUser, (req, res) => {
  const slot = Number(req.body.slotStart);
  const credit = db.prepare(`
    SELECT oi.id, oi.sku FROM order_items oi JOIN orders o ON o.id = oi.order_id
    LEFT JOIN bookings b ON b.order_item_id = oi.id
    WHERE oi.id = ? AND o.user_id = ? AND o.status = 'paid' AND oi.sku LIKE 'call:%' AND b.id IS NULL`).get(req.body.creditId, req.user.id);
  if (!credit) throw fail(400, 'That session credit is not available.');
  if (!availableSlots().includes(slot)) throw fail(409, 'That slot was just taken. Please pick another one.');
  const topic = String(req.body.topic || '').trim().slice(0, 200);
  const notes = String(req.body.notes || '').trim().slice(0, 1000);
  const now = Date.now();
  // Bookings made inside a reminder window should not trigger that reminder immediately.
  const r24 = slot - now <= 24 * HOUR ? 1 : 0;
  const r1 = slot - now <= HOUR ? 1 : 0;
  let id;
  try {
    id = db.prepare('INSERT INTO bookings (user_id, order_item_id, call_id, slot_start, topic, notes, reminder24_sent, reminder1_sent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(req.user.id, credit.id, credit.sku.slice(5), slot, topic, notes, r24, r1, now).lastInsertRowid;
  } catch {
    throw fail(409, 'That slot was just taken. Please pick another one.');
  }
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);
  mail.bookingConfirmed(req.user, booking, catalog.getCall(booking.call_id));
  res.json({ ok: true, id: Number(id) });
});

// Cancelling frees the session credit so it can be rebooked. Not allowed within 12h of the start.
router.delete('/bookings/:id', requireUser, (req, res) => {
  const b = db.prepare('SELECT * FROM bookings WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!b) throw fail(404, 'Booking not found.');
  if (b.status !== 'confirmed') throw fail(400, 'This session can no longer be cancelled.');
  if (b.slot_start - Date.now() < MIN_LEAD_MS) throw fail(400, 'Sessions can only be cancelled or rescheduled at least 12 hours before the start time. Please contact us on WhatsApp.');
  db.prepare('DELETE FROM bookings WHERE id = ?').run(b.id);
  mail.bookingCancelled(req.user, b, catalog.getCall(b.call_id));
  res.json({ ok: true });
});

// ------------------------------------------------------------------ calendar file
const icsEscape = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const icsDate = (ts) => new Date(ts).toISOString().replace(/[-:]|\.\d{3}/g, '');

// RFC 5545: lines are limited to 75 octets; continuation lines start with a space.
function fold(line) {
  const out = [];
  let cur = '';
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > (out.length ? 74 : 75)) { out.push(cur); cur = ch; } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n ');
}

function buildIcs(booking, call) {
  const minutes = call?.minutes || 45;
  const desc = [`${config.brand} 1:1 session: ${call?.title || booking.call_id}`, booking.topic && `Focus: ${booking.topic}`, booking.meeting_link ? `Join: ${booking.meeting_link}` : 'The meeting link will be shared before the call.']
    .filter(Boolean).join('\n');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${config.brand}//Sessions//EN`, 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:booking-${booking.id}@${new URL(config.siteUrl).hostname}`,
    `DTSTAMP:${icsDate(Date.now())}`,
    `DTSTART:${icsDate(booking.slot_start)}`,
    `DTEND:${icsDate(booking.slot_start + minutes * 60_000)}`,
    `SUMMARY:${icsEscape(`${config.brand}: ${call?.title || 'Session'}`)}`,
    `DESCRIPTION:${icsEscape(desc)}`,
    ...(booking.meeting_link ? [`LOCATION:${icsEscape(booking.meeting_link)}`, `URL:${booking.meeting_link}`] : []),
    'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:Your session starts in 1 hour', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

router.get('/bookings/:id/ics', requireUser, (req, res) => {
  const b = db.prepare('SELECT * FROM bookings WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!b) throw fail(404, 'Booking not found.');
  res.set({ 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="session-${b.id}.ics"` });
  res.send(buildIcs(b, catalog.getCall(b.call_id)));
});

// ------------------------------------------------------------------ reminders
// Called every minute by the job runner. Each reminder is claimed with an UPDATE first, so it is sent at most once.
async function sendDueReminders(now = Date.now()) {
  let sent = 0;
  const windows = [['reminder24_sent', 24 * HOUR, 'in 24 hours'], ['reminder1_sent', HOUR, 'in 1 hour']];
  for (const [col, windowMs, label] of windows) {
    const due = db.prepare(`SELECT * FROM bookings WHERE status = 'confirmed' AND ${col} = 0 AND slot_start > ? AND slot_start <= ?`).all(now, now + windowMs);
    for (const b of due) {
      if (!db.prepare(`UPDATE bookings SET ${col} = 1 WHERE id = ? AND ${col} = 0`).run(b.id).changes) continue;
      // A "24 hours" reminder picked up inside the last hour (the job was not running for a while) would arrive
      // together with the 1h reminder and give the wrong time, so it is claimed but not sent.
      if (col === 'reminder24_sent' && b.slot_start - now <= HOUR) continue;
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(b.user_id);
      if (!user.reminders) continue; // opted out on the Profile page (the reminder stays claimed)
      const call = catalog.getCall(b.call_id);
      await mail.reminder(user, b, call, label);
      if (user.phone) {
        await sendWhatsApp(user.phone, [user.name || 'there', call?.title || 'session', ist(b.slot_start), b.meeting_link || 'shared soon'])
          .catch((err) => logger.error('whatsapp reminder failed', { bookingId: b.id, err: err.message }));
      }
      sent++;
    }
  }
  return sent;
}

module.exports = { router, availableSlots, userBookings, buildIcs, sendDueReminders, slotRules, MIN_LEAD_MS };
