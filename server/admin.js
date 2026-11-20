const express = require('express');
const config = require('./config');
const catalog = require('./catalog');
const coupons = require('./coupons');
const ratings = require('./ratings');
const { db, tx } = require('./db');
const { requireAdmin } = require('./auth');
const { mail } = require('./notify');
const { slotRules } = require('./bookings');
const { waitlistCounts, topicTitle } = require('./waitlist');
const { dsaStats } = require('./dsa');
const { DAY, istDay, startOfIstDay } = require('./time');

const router = express.Router();
router.use('/admin', requireAdmin);
const { fail } = require('./errors');

// ------------------------------------------------------------------ helpers
function paging(req, def = 20) {
  const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || def));
  const page = Math.max(1, Number(req.query.page) || 1);
  return { page, pageSize, limit: pageSize, offset: (page - 1) * pageSize };
}

// Escapes LIKE wildcards in user-provided search text.
const like = (q) => `%${String(q || '').trim().toLowerCase().replace(/[\\%_]/g, (c) => '\\' + c)}%`;

// Spreadsheet formulas in exported text are neutralised (CSV injection).
function csvCell(v) {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
const toCsv = (head, rows) => [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';

// Records an admin action in the audit log (shown in the panel's Audit log tab).
function audit(req, action, target, details) {
  db.prepare('INSERT INTO audit_log (admin_id, admin_email, action, target, details, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.user.id, req.user.email, action, target, details ? JSON.stringify(details) : null, Date.now());
}

// Rows per first-touch utm_source ("(direct)" when the visitor did not arrive from a campaign link).
function bySource(rows) {
  const out = new Map();
  for (const r of rows) {
    let source = '(direct)';
    try { source = JSON.parse(r.utm || 'null')?.utm_source || source; } catch { /* malformed: keep (direct) */ }
    const s = out.get(source) || { source, count: 0, revenue: 0 };
    s.count++;
    s.revenue += r.total || 0;
    out.set(source, s);
  }
  return [...out.values()].sort((a, b) => b.revenue - a.revenue || b.count - a.count);
}

// ------------------------------------------------------------------ analytics
// Revenue and orders per IST day, a sign-up to purchase funnel, top items, coupon usage and UTM sources.
// Line values are list prices (before coupons and bundle credits); revenue figures are what customers paid.
router.get('/admin/analytics', (req, res) => {
  const days = Math.min(90, Math.max(7, Number(req.query.days) || 30));
  const now = Date.now();
  const from = startOfIstDay(now) - (days - 1) * DAY;
  const daily = new Map(Array.from({ length: days }, (_, i) => [istDay(from + i * DAY), { revenue: 0, orders: 0 }]));
  for (const o of db.prepare("SELECT paid_at, total FROM orders WHERE status = 'paid' AND paid_at >= ?").all(from)) {
    const d = daily.get(istDay(o.paid_at));
    if (d) { d.revenue += o.total; d.orders++; }
  }
  const one = (sql, ...p) => db.prepare(sql).get(...p).n;
  const paidOrders = [...daily.values()].reduce((n, d) => n + d.orders, 0);
  const revenue = [...daily.values()].reduce((n, d) => n + d.revenue, 0);
  res.json({
    days, from,
    daily: [...daily].map(([day, d]) => ({ day, ...d })),
    totals: {
      revenue, orders: paidOrders, averageOrder: paidOrders ? Math.round(revenue / paidOrders) : 0,
      refunds: one("SELECT COUNT(*) AS n FROM orders WHERE status = 'refunded' AND refunded_at >= ?", from),
    },
    funnel: {
      signups: one('SELECT COUNT(*) AS n FROM users WHERE created_at >= ? AND deleted_at IS NULL', from),
      startedCheckout: one('SELECT COUNT(DISTINCT o.user_id) AS n FROM orders o JOIN users u ON u.id = o.user_id WHERE u.created_at >= ? AND u.deleted_at IS NULL', from),
      purchased: one("SELECT COUNT(DISTINCT o.user_id) AS n FROM orders o JOIN users u ON u.id = o.user_id WHERE u.created_at >= ? AND u.deleted_at IS NULL AND o.status IN ('paid', 'refunded')", from),
    },
    topItems: db.prepare(`SELECT oi.sku, oi.title, COUNT(*) AS units, SUM(oi.price) AS value FROM order_items oi JOIN orders o ON o.id = oi.order_id
      WHERE o.status = 'paid' AND o.paid_at >= ? AND oi.price > 0 GROUP BY oi.sku ORDER BY units DESC, value DESC LIMIT 8`).all(from),
    coupons: db.prepare(`SELECT coupon AS code, COUNT(*) AS orders, SUM(discount) AS discount, SUM(total) AS revenue FROM orders
      WHERE status = 'paid' AND paid_at >= ? AND coupon IS NOT NULL GROUP BY coupon ORDER BY orders DESC`).all(from),
    utm: {
      signups: bySource(db.prepare('SELECT utm FROM users WHERE created_at >= ? AND deleted_at IS NULL').all(from)).map(({ source, count }) => ({ source, count })),
      orders: bySource(db.prepare("SELECT utm, total FROM orders WHERE status = 'paid' AND paid_at >= ?").all(from)).map(({ source, count, revenue: r }) => ({ source, orders: count, revenue: r })),
    },
  });
});

// ------------------------------------------------------------------ audit log
router.get('/admin/audit', (req, res) => {
  const { page, pageSize, limit, offset } = paging(req, 30);
  const action = String(req.query.action || '');
  const where = action ? 'WHERE action LIKE ?' : '';
  const params = action ? [`${action.replace(/[\\%_]/g, (c) => '\\' + c)}%`] : [];
  const esc = action ? " ESCAPE '\\'" : '';
  const total = db.prepare(`SELECT COUNT(*) AS n FROM audit_log ${where}${esc}`).get(...params).n;
  const rows = db.prepare(`SELECT id, admin_email, action, target, details, created_at FROM audit_log ${where}${esc} ORDER BY id DESC LIMIT ? OFFSET ?`).all(...params, limit, offset);
  res.json({ rows: rows.map((r) => ({ ...r, details: r.details ? JSON.parse(r.details) : null })), total, page, pageSize });
});

// ------------------------------------------------------------------ summary
router.get('/admin/summary', (_req, res) => {
  const one = (sql, ...p) => db.prepare(sql).get(...p).n;
  res.json({
    users: one('SELECT COUNT(*) AS n FROM users WHERE deleted_at IS NULL'),
    paidOrders: one("SELECT COUNT(*) AS n FROM orders WHERE status = 'paid'"),
    revenue: one("SELECT COALESCE(SUM(total), 0) AS n FROM orders WHERE status = 'paid'"),
    upcomingCalls: one("SELECT COUNT(*) AS n FROM bookings WHERE status = 'confirmed' AND slot_start > ?", Date.now()),
    newMessages: one("SELECT COUNT(*) AS n FROM messages WHERE status = 'new'"),
    subscribers: one('SELECT COUNT(*) AS n FROM subscribers'),
    waitlists: waitlistCounts(),
    placeholders: config.contactPlaceholders(config.contact),
  });
});

// ------------------------------------------------------------------ DSA data
// Read-only coverage of the problem data (importing company tags is done with scripts/import-company-tags.js).
router.get('/admin/dsa', (_req, res) => res.json(dsaStats()));

// ------------------------------------------------------------------ orders
function orderQuery(req) {
  const where = [];
  const params = [];
  if (req.query.status) { where.push('o.status = ?'); params.push(String(req.query.status)); }
  if (req.query.q) {
    const q = String(req.query.q).trim();
    where.push(`(o.id = ? OR LOWER(COALESCE(u.email, '')) LIKE ? ESCAPE '\\' OR COALESCE(u.phone, '') LIKE ? ESCAPE '\\' OR LOWER(COALESCE(o.coupon, '')) LIKE ? ESCAPE '\\'
      OR EXISTS (SELECT 1 FROM order_items oi WHERE oi.order_id = o.id AND LOWER(oi.title) LIKE ? ESCAPE '\\'))`);
    params.push(/^\d+$/.test(q) ? Number(q) : -1, like(q), like(q), like(q), like(q));
  }
  return { sql: where.length ? 'WHERE ' + where.join(' AND ') : '', params };
}

const ORDER_COLS = `o.id, o.total, o.discount, o.status, o.coupon, o.provider, o.provider_ref, o.utm, o.created_at, o.paid_at, o.refunded_at, u.id AS user_id, u.name, u.email, u.phone,
  (SELECT GROUP_CONCAT(title, ' + ') FROM order_items WHERE order_id = o.id) AS items`;

router.get('/admin/orders', (req, res) => {
  const { page, pageSize, limit, offset } = paging(req);
  const { sql, params } = orderQuery(req);
  const total = db.prepare(`SELECT COUNT(*) AS n FROM orders o JOIN users u ON u.id = o.user_id ${sql}`).get(...params).n;
  const rows = db.prepare(`SELECT ${ORDER_COLS} FROM orders o JOIN users u ON u.id = o.user_id ${sql} ORDER BY o.created_at DESC LIMIT ? OFFSET ?`).all(...params, limit, offset);
  res.json({ rows, total, page, pageSize });
});

router.get('/admin/orders.csv', (req, res) => {
  const { sql, params } = orderQuery(req);
  const rows = db.prepare(`SELECT ${ORDER_COLS} FROM orders o JOIN users u ON u.id = o.user_id ${sql} ORDER BY o.created_at DESC`).all(...params);
  const iso = (t) => (t ? new Date(t).toISOString() : '');
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="orders.csv"' });
  res.send(toCsv(
    ['order_id', 'created_at', 'paid_at', 'status', 'customer_name', 'email', 'phone', 'items', 'discount', 'total', 'coupon', 'provider', 'provider_ref', 'utm'],
    rows.map((o) => [o.id, iso(o.created_at), iso(o.paid_at), o.status, o.name, o.email, o.phone, o.items, o.discount, o.total, o.coupon, o.provider, o.provider_ref, o.utm]),
  ));
});

// Marks the order refunded and takes back what it granted. The money itself is returned from the payment gateway dashboard.
router.post('/admin/orders/:id/refund', (req, res) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
  if (!order) throw fail(404, 'Order not found.');
  if (order.status !== 'paid') throw fail(400, 'Only paid orders can be refunded.');
  tx(() => {
    db.prepare("UPDATE orders SET status = 'refunded', refunded_at = ? WHERE id = ?").run(Date.now(), order.id);
    db.prepare('DELETE FROM entitlements WHERE order_id = ?').run(order.id);
    db.prepare("DELETE FROM bookings WHERE status = 'confirmed' AND order_item_id IN (SELECT id FROM order_items WHERE order_id = ?)").run(order.id);
  });
  audit(req, 'order.refund', `order:${order.id}`, { userId: order.user_id, total: order.total });
  res.json({ ok: true });
});

// ------------------------------------------------------------------ users & access
router.get('/admin/users', (req, res) => {
  const { page, pageSize, limit, offset } = paging(req);
  const q = String(req.query.q || '').trim();
  const where = q ? `WHERE deleted_at IS NULL AND (LOWER(COALESCE(email, '')) LIKE ? ESCAPE '\\' OR COALESCE(phone, '') LIKE ? ESCAPE '\\' OR LOWER(COALESCE(name, '')) LIKE ? ESCAPE '\\' OR id = ?)` : 'WHERE deleted_at IS NULL';
  const params = q ? [like(q), like(q), like(q), /^\d+$/.test(q) ? Number(q) : -1] : [];
  const total = db.prepare(`SELECT COUNT(*) AS n FROM users ${where}`).get(...params).n;
  const rows = db.prepare(`SELECT id, name, email, phone, utm, created_at, last_login FROM users ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`).all(...params, limit, offset);
  res.json({ rows, total, page, pageSize });
});

router.get('/admin/users/:id', (req, res) => {
  const user = db.prepare('SELECT id, name, email, phone, utm, created_at, last_login FROM users WHERE id = ? AND deleted_at IS NULL').get(req.params.id);
  if (!user) throw fail(404, 'User not found.');
  res.json({
    user,
    entitlements: db.prepare('SELECT scope, target, source, order_id, created_at FROM entitlements WHERE user_id = ? ORDER BY created_at').all(user.id),
    orders: db.prepare('SELECT id, total, status, created_at FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20').all(user.id),
  });
});

function parseAccess(body) {
  const scope = String(body.scope || '');
  const target = scope === 'all' ? 'all' : String(body.target || '');
  if (scope === 'all') return { scope, target };
  if (scope === 'section' && catalog.getSection(target)?.bundlePrice) return { scope, target };
  if (scope === 'item' && catalog.getItem(target) && !catalog.getItem(target).free) return { scope, target };
  throw fail(400, 'Choose a valid item, section or the full course.');
}

router.post('/admin/users/:id/access', (req, res) => {
  if (!db.prepare('SELECT 1 FROM users WHERE id = ? AND deleted_at IS NULL').get(req.params.id)) throw fail(404, 'User not found.');
  const { scope, target } = parseAccess(req.body);
  const added = db.prepare("INSERT OR IGNORE INTO entitlements (user_id, scope, target, order_id, source, created_at) VALUES (?, ?, ?, NULL, 'admin', ?)").run(req.params.id, scope, target, Date.now()).changes;
  if (added) audit(req, 'access.grant', `user:${req.params.id}`, { scope, target });
  res.json({ ok: true });
});

router.delete('/admin/users/:id/access', (req, res) => {
  const { scope, target } = parseAccess(req.body);
  const removed = db.prepare('DELETE FROM entitlements WHERE user_id = ? AND scope = ? AND target = ?').run(req.params.id, scope, target).changes;
  if (!removed) throw fail(404, 'That user does not have this access.');
  audit(req, 'access.revoke', `user:${req.params.id}`, { scope, target });
  res.json({ ok: true });
});

// ------------------------------------------------------------------ bookings
router.get('/admin/bookings', (req, res) => {
  const { page, pageSize, limit, offset } = paging(req, 50);
  const when = req.query.when === 'past' ? 'b.slot_start <= ?' : req.query.when === 'all' ? '? > 0' : 'b.slot_start > ?';
  const now = Date.now();
  const total = db.prepare(`SELECT COUNT(*) AS n FROM bookings b WHERE ${when}`).get(now).n;
  const rows = db.prepare(`SELECT b.id, b.call_id, b.slot_start, b.topic, b.notes, b.admin_notes, b.status, b.meeting_link, u.name, u.email, u.phone
    FROM bookings b JOIN users u ON u.id = b.user_id WHERE ${when} ORDER BY b.slot_start ${req.query.when === 'past' ? 'DESC' : ''} LIMIT ? OFFSET ?`).all(now, limit, offset);
  res.json({ rows, total, page, pageSize });
});

router.patch('/admin/bookings/:id', (req, res) => {
  const b = db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id);
  if (!b) throw fail(404, 'Booking not found.');
  const body = req.body;
  const next = { status: b.status, meeting_link: b.meeting_link, admin_notes: b.admin_notes };

  if (body.status !== undefined) {
    if (!['confirmed', 'done', 'no_show'].includes(body.status)) throw fail(400, 'Status must be confirmed, done or no_show.');
    next.status = body.status;
  }
  if (body.meetingLink !== undefined) {
    const link = String(body.meetingLink).trim();
    if (link && (link.length > 300 || !/^https?:\/\/[^\s]+$/i.test(link))) throw fail(400, 'Meeting link must be a full http(s) URL.');
    next.meeting_link = link || null;
  }
  if (body.adminNotes !== undefined) next.admin_notes = String(body.adminNotes).slice(0, 2000) || null;

  try {
    db.prepare('UPDATE bookings SET status = ?, meeting_link = ?, admin_notes = ? WHERE id = ?').run(next.status, next.meeting_link, next.admin_notes, b.id);
  } catch {
    throw fail(409, 'Another confirmed session already uses that slot.');
  }
  const changed = Object.keys(next).filter((k) => next[k] !== b[k]);
  if (changed.length) audit(req, 'booking.update', `booking:${b.id}`, { changed, status: next.status });
  if (next.meeting_link && next.meeting_link !== b.meeting_link && next.status === 'confirmed' && b.slot_start > Date.now()) {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(b.user_id);
    mail.meetingLink(user, { ...b, meeting_link: next.meeting_link }, catalog.getCall(b.call_id));
  }
  res.json({ ok: true });
});

// ------------------------------------------------------------------ slot configuration
const fmtMinute = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

router.get('/admin/slots', (_req, res) => {
  res.json({
    rules: slotRules().map((list) => list.map(fmtMinute)), // index 0 = Sunday
    blocked: db.prepare('SELECT date, reason FROM blocked_dates ORDER BY date').all(),
  });
});

router.put('/admin/slots', (req, res) => {
  const rules = req.body?.rules;
  if (!Array.isArray(rules) || rules.length !== 7) throw fail(400, 'Provide a list of times for each of the 7 weekdays (Sunday first).');
  const rows = [];
  rules.forEach((times, dow) => {
    if (!Array.isArray(times) || times.length > 24) throw fail(400, 'Too many slots in one day.');
    for (const t of times) {
      const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(String(t).trim());
      if (!m) throw fail(400, `"${t}" is not a valid time. Use HH:MM in 24-hour IST, e.g. 19:30.`);
      rows.push([dow, Number(m[1]) * 60 + Number(m[2])]);
    }
  });
  tx(() => {
    db.exec('DELETE FROM slot_rules');
    const ins = db.prepare('INSERT OR IGNORE INTO slot_rules (dow, minute) VALUES (?, ?)');
    for (const [dow, minute] of rows) ins.run(dow, minute);
  });
  audit(req, 'slots.update', 'weekly-slots', { rules: slotRules().map((list) => list.map(fmtMinute)) });
  res.json({ ok: true });
});

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

router.post('/admin/blocked-dates', (req, res) => {
  const date = String(req.body.date || '');
  if (!DATE_RE.test(date) || Number.isNaN(Date.parse(date))) throw fail(400, 'Date must be YYYY-MM-DD.');
  const reason = String(req.body.reason || '').trim().slice(0, 100) || null;
  db.prepare('INSERT OR REPLACE INTO blocked_dates (date, reason) VALUES (?, ?)').run(date, reason);
  const dayStart = Date.parse(`${date}T00:00:00+05:30`);
  const conflicts = db.prepare("SELECT COUNT(*) AS n FROM bookings WHERE status = 'confirmed' AND slot_start >= ? AND slot_start < ?").get(dayStart, dayStart + DAY).n;
  audit(req, 'date.block', `date:${date}`, { reason, conflicts });
  res.json({ ok: true, conflicts });
});

router.delete('/admin/blocked-dates/:date', (req, res) => {
  if (!DATE_RE.test(req.params.date)) throw fail(400, 'Date must be YYYY-MM-DD.');
  if (db.prepare('DELETE FROM blocked_dates WHERE date = ?').run(req.params.date).changes) audit(req, 'date.unblock', `date:${req.params.date}`);
  res.json({ ok: true });
});

// ------------------------------------------------------------------ contact messages
router.get('/admin/messages', (req, res) => {
  const { page, pageSize, limit, offset } = paging(req, 30);
  const where = req.query.status === 'handled' ? "WHERE status = 'handled'" : req.query.status === 'new' ? "WHERE status = 'new'" : '';
  const total = db.prepare(`SELECT COUNT(*) AS n FROM messages ${where}`).get().n;
  res.json({ rows: db.prepare(`SELECT * FROM messages ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`).all(limit, offset), total, page, pageSize });
});

router.post('/admin/messages/:id/reply', async (req, res) => {
  const msg = db.prepare('SELECT * FROM messages WHERE id = ?').get(req.params.id);
  if (!msg) throw fail(404, 'Message not found.');
  const reply = String(req.body.reply || '').trim().slice(0, 4000);
  if (reply.length < 2) throw fail(400, 'Write a reply first.');
  if (!msg.email) throw fail(400, 'This message has no email address. Reply on WhatsApp and use "Mark handled".');
  await mail.contactReply(msg, reply);
  const now = Date.now();
  db.prepare("UPDATE messages SET reply = ?, replied_at = ?, status = 'handled', handled_at = ? WHERE id = ?").run(reply, now, now, msg.id);
  audit(req, 'message.reply', `message:${msg.id}`, { to: msg.email });
  res.json({ ok: true });
});

router.post('/admin/messages/:id/handled', (req, res) => {
  const handled = req.body.handled !== false;
  const changed = db.prepare('UPDATE messages SET status = ?, handled_at = ? WHERE id = ?').run(handled ? 'handled' : 'new', handled ? Date.now() : null, req.params.id).changes;
  if (!changed) throw fail(404, 'Message not found.');
  audit(req, handled ? 'message.handled' : 'message.reopen', `message:${req.params.id}`);
  res.json({ ok: true });
});

// ------------------------------------------------------------------ coupons & subscribers
router.get('/admin/coupons', (_req, res) => res.json({ rows: coupons.listCoupons() }));
router.post('/admin/coupons', (req, res) => {
  const code = coupons.saveCoupon(req.body);
  const c = coupons.listCoupons().find((x) => x.code === code);
  audit(req, 'coupon.save', `coupon:${code}`, { percent: c.percent, label: c.label, expiresAt: c.expires_at, usageLimit: c.usage_limit, active: !!c.active });
  res.json({ ok: true, code });
});
router.delete('/admin/coupons/:code', (req, res) => {
  if (!coupons.deleteCoupon(req.params.code)) throw fail(404, 'Coupon not found.');
  audit(req, 'coupon.delete', `coupon:${String(req.params.code).toUpperCase()}`);
  res.json({ ok: true });
});

router.get('/admin/subscribers.csv', (_req, res) => {
  const rows = db.prepare('SELECT email, source, created_at FROM subscribers ORDER BY created_at DESC').all();
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="subscribers.csv"' });
  res.send(toCsv(['email', 'source', 'subscribed_at'], rows.map((r) => [r.email, r.source, new Date(r.created_at).toISOString()])));
});

router.get('/admin/waitlist.csv', (_req, res) => {
  const rows = db.prepare('SELECT w.topic, u.email, w.created_at FROM waitlist w JOIN users u ON u.id = w.user_id WHERE u.deleted_at IS NULL ORDER BY w.topic, w.created_at').all();
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="waitlist.csv"' });
  res.send(toCsv(['topic', 'title', 'email', 'joined_at'], rows.map((r) => [r.topic, topicTitle(r.topic) || '', r.email, new Date(r.created_at).toISOString()])));
});

// ------------------------------------------------------------------ verified-buyer feedback
router.get('/admin/ratings', (req, res) => {
  const { page, pageSize, limit, offset } = paging(req);
  res.json({ ...ratings.adminList({ status: String(req.query.status || ''), itemId: String(req.query.item || ''), limit, offset }), page, pageSize });
});

// Hiding removes the comment from the item page; the stars still count towards the average.
router.post('/admin/ratings/:id/hidden', (req, res) => {
  if (typeof req.body.hidden !== 'boolean') throw fail(400, 'Hidden must be true or false.');
  if (!ratings.setHidden(req.params.id, req.body.hidden)) throw fail(404, 'Rating not found.');
  audit(req, req.body.hidden ? 'rating.hide' : 'rating.show', `rating:${req.params.id}`);
  res.json({ ok: true });
});

module.exports = { router };
