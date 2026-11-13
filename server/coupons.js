const { db } = require('./db');
const { DEFAULT_COUPONS } = require('./catalog');

const fail = (message) => Object.assign(new Error(message), { status: 400 });

// First run: copy the built-in launch coupons into the database so the admin can manage them.
if (!db.prepare('SELECT 1 FROM coupons LIMIT 1').get()) {
  const ins = db.prepare('INSERT INTO coupons (code, percent, label, created_at) VALUES (?, ?, ?, ?)');
  for (const [code, c] of Object.entries(DEFAULT_COUPONS)) ins.run(code, c.percent, c.label, Date.now());
}

const usedCount = (code) => db.prepare("SELECT COUNT(*) AS n FROM orders WHERE coupon = ? AND status = 'paid'").get(code).n;

// Resolver passed to catalog.quote(): throws a specific message for inactive, expired or used-up coupons.
function findCoupon(code) {
  const c = db.prepare('SELECT * FROM coupons WHERE code = ?').get(code);
  if (!c || !c.active) return null;
  if (c.expires_at && c.expires_at < Date.now()) throw fail('That coupon has expired.');
  if (c.usage_limit != null && usedCount(code) >= c.usage_limit) throw fail('That coupon has reached its usage limit.');
  return c;
}

function listCoupons() {
  return db.prepare('SELECT * FROM coupons ORDER BY created_at DESC').all().map((c) => ({ ...c, used: usedCount(c.code) }));
}

function saveCoupon(input) {
  const code = String(input.code || '').trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,24}$/.test(code)) throw fail('Coupon code must be 3-24 letters, digits, - or _.');
  const percent = Number(input.percent);
  if (!Number.isInteger(percent) || percent < 1 || percent > 100) throw fail('Percent must be a whole number from 1 to 100.');
  const label = String(input.label || '').trim().slice(0, 80) || `${percent}% off`;
  const expires = input.expiresAt ? Number(input.expiresAt) : null;
  if (input.expiresAt && !Number.isFinite(expires)) throw fail('Invalid expiry date.');
  const limit = input.usageLimit === '' || input.usageLimit == null ? null : Number(input.usageLimit);
  if (limit != null && (!Number.isInteger(limit) || limit < 1)) throw fail('Usage limit must be a positive whole number.');
  db.prepare(`INSERT INTO coupons (code, percent, label, expires_at, usage_limit, active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET percent = excluded.percent, label = excluded.label, expires_at = excluded.expires_at,
      usage_limit = excluded.usage_limit, active = excluded.active`)
    .run(code, percent, label, expires, limit, input.active === false ? 0 : 1, Date.now());
  return code;
}

const deleteCoupon = (code) => db.prepare('DELETE FROM coupons WHERE code = ?').run(String(code).toUpperCase()).changes > 0;

module.exports = { findCoupon, listCoupons, saveCoupon, deleteCoupon };
