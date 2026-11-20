const crypto = require('node:crypto');
const express = require('express');
const config = require('./config');
const { db, tx } = require('./db');
const { sendOtp } = require('./notify');

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const { fail } = require('./errors');

// utm_* values captured on the first visit; only short strings under known keys are kept.
function cleanUtm(input) {
  if (!input || typeof input !== 'object') return null;
  const out = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    if (typeof input[k] === 'string' && input[k].trim()) out[k] = input[k].trim().slice(0, 100);
  }
  return Object.keys(out).length ? JSON.stringify(out) : null;
}

// ---------------------------------------------------------------- identifiers
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns { channel: 'email' | 'phone', value } with a canonical value, or null.
function parseIdentifier(input) {
  const raw = String(input || '').trim();
  if (!raw) return null;
  if (raw.includes('@')) {
    const v = raw.toLowerCase();
    return v.length <= 120 && EMAIL_RE.test(v) ? { channel: 'email', value: v } : null;
  }
  let digits = raw.replace(/[\s\-().]/g, '');
  if (!/^\+?\d+$/.test(digits)) return null;
  if (digits.startsWith('+')) {
    digits = digits.slice(1);
  } else if (/^[6-9]\d{9}$/.test(digits)) {
    digits = '91' + digits; // bare Indian mobile number
  } else if (/^0[6-9]\d{9}$/.test(digits)) {
    digits = '91' + digits.slice(1);
  }
  return /^\d{10,15}$/.test(digits) ? { channel: 'phone', value: '+' + digits } : null;
}

// ------------------------------------------------------------------------ OTP
const codeHash = (code, identifier, purpose) => sha256(`${code}|${identifier}|${purpose}|dailyai-otp`);

async function issueOtp(id, purpose) {
  const now = Date.now();
  const last = db.prepare('SELECT created_at FROM otps WHERE identifier = ? ORDER BY created_at DESC LIMIT 1').get(id.value);
  if (last && now - last.created_at < 30_000) throw fail(429, 'Please wait 30 seconds before requesting another code.');
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM otps WHERE identifier = ? AND created_at > ?').get(id.value, now - 3_600_000);
  if (n >= 5) throw fail(429, 'Too many codes requested. Please try again in an hour.');

  const code = String(crypto.randomInt(100000, 1000000));
  db.prepare('INSERT INTO otps (identifier, purpose, code_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(id.value, purpose, codeHash(code, id.value, purpose), now + config.otpTtlMs, now);
  await sendOtp(id.value, id.channel, code);
  return config.showDevOtp ? code : undefined;
}

function checkOtp(id, purpose, code) {
  const row = db
    .prepare('SELECT * FROM otps WHERE identifier = ? AND purpose = ? AND used = 0 ORDER BY created_at DESC LIMIT 1')
    .get(id.value, purpose);
  if (!row || row.expires_at < Date.now()) throw fail(400, 'That code has expired. Please request a new one.');
  if (row.attempts >= 5) throw fail(429, 'Too many wrong attempts. Please request a new code.');
  const given = Buffer.from(codeHash(String(code || '').trim(), id.value, purpose));
  const expected = Buffer.from(row.code_hash);
  if (!crypto.timingSafeEqual(given, expected)) {
    db.prepare('UPDATE otps SET attempts = attempts + 1 WHERE id = ?').run(row.id);
    throw fail(400, 'Incorrect code. Please check and try again.');
  }
  db.prepare('UPDATE otps SET used = 1 WHERE id = ?').run(row.id);
}

// -------------------------------------------------------------------- sessions
// A malformed %-escape in any cookie (set by another app on the same host, say) must not break every request.
function parseCookies(header = '') {
  const out = {};
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i <= 0) continue;
    const value = part.slice(i + 1).trim();
    try { out[part.slice(0, i).trim()] = decodeURIComponent(value); } catch { out[part.slice(0, i).trim()] = value; }
  }
  return out;
}

// "Edge on Windows"-style label for the sessions list. Order matters: iOS user agents mention Mac OS X,
// Android ones mention Linux, and Edge/Opera ones mention Chrome.
function deviceLabel(ua = '') {
  const browser = /Edg(e|A|iOS)?\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
    : /Firefox\/|FxiOS/.test(ua) ? 'Firefox' : /Chrome\/|CriOS/.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : '';
  const os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows'
    : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : '';
  return browser && os ? `${browser} on ${os}` : browser || os || 'Unknown device';
}

function createSession(req, res, userId) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const ua = String(req.get('user-agent') || '').slice(0, 512);
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at, public_id, last_used_at, ua_summary, ua_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(sha256(token), userId, now + config.sessionTtlMs, now, crypto.randomBytes(8).toString('hex'), now, deviceLabel(ua), ua ? sha256(ua).slice(0, 16) : null);
  res.cookie('sid', token, {
    httpOnly: true, sameSite: 'lax', secure: config.isProd, maxAge: config.sessionTtlMs, path: '/',
  });
}

function entitlementsOf(userId) {
  return db.prepare('SELECT scope, target FROM entitlements WHERE user_id = ?').all(userId);
}

// True once the user has paid for anything (a refunded order no longer counts) or holds an access grant.
const hasPurchased = (userId) =>
  !!db.prepare("SELECT 1 FROM orders WHERE user_id = ? AND status = 'paid' UNION ALL SELECT 1 FROM entitlements WHERE user_id = ? LIMIT 1").get(userId, userId);

const isAdmin = (user) => !!user.email && config.adminEmails.includes(user.email);

// Attaches req.user (or null) and req.sessionId (the session's public id) on every request.
function attachUser(req, _res, next) {
  req.user = null;
  req.sessionId = null;
  const token = parseCookies(req.headers.cookie).sid;
  if (token) {
    const now = Date.now();
    const hash = sha256(token);
    const row = db.prepare(`
      SELECT u.*, s.public_id AS session_public_id, s.last_used_at AS session_last_used FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > ?`).get(hash, now);
    if (row) {
      const { session_public_id: sessionId, session_last_used: lastUsed, ...user } = row;
      req.user = user;
      req.sessionId = sessionId;
      if (!lastUsed || lastUsed < now - 5 * 60_000) db.prepare('UPDATE sessions SET last_used_at = ? WHERE token_hash = ?').run(now, hash);
    }
  }
  next();
}

const requireUser = (req, _res, next) => (req.user ? next() : next(fail(401, 'Please sign in to continue.')));
const requireAdmin = (req, _res, next) =>
  req.user && isAdmin(req.user) ? next() : next(fail(req.user ? 403 : 401, 'Admin access required.'));

const isSubscribed = (user) => !!user.email && !!db.prepare('SELECT 1 FROM subscribers WHERE email = ?').get(user.email);

function publicUser(user) {
  return {
    id: user.id, email: user.email, phone: user.phone, name: user.name, isAdmin: isAdmin(user), entitlements: entitlementsOf(user.id),
    prefs: { reminders: user.reminders !== 0, newsletter: isSubscribed(user) },
    roadmap: user.roadmap_id || null,
    waitlist: db.prepare('SELECT topic FROM waitlist WHERE user_id = ? ORDER BY created_at').all(user.id).map((r) => r.topic),
  };
}

// ---------------------------------------------------------------------- routes
const router = express.Router();

router.post('/auth/request', async (req, res) => {
  const id = parseIdentifier(req.body.identifier);
  if (!id) throw fail(400, 'Enter a valid email address or mobile number.');
  const devOtp = await issueOtp(id, 'login');
  res.json({ ok: true, channel: id.channel, identifier: id.value, devOtp });
});

router.post('/auth/verify', (req, res) => {
  const id = parseIdentifier(req.body.identifier);
  if (!id) throw fail(400, 'Enter a valid email address or mobile number.');
  checkOtp(id, 'login', req.body.code);

  const col = id.channel === 'email' ? 'email' : 'phone';
  const now = Date.now();
  let user = db.prepare(`SELECT * FROM users WHERE ${col} = ?`).get(id.value);
  let isNew = false;
  if (!user) {
    const name = String(req.body.name || '').trim().slice(0, 80) || null;
    const info = db.prepare(`INSERT INTO users (${col}, name, utm, created_at, last_login) VALUES (?, ?, ?, ?, ?)`).run(id.value, name, cleanUtm(req.body.utm), now, now);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
    isNew = true;
  } else {
    db.prepare('UPDATE users SET last_login = ? WHERE id = ?').run(now, user.id);
  }
  createSession(req, res, user.id);
  res.json({ user: publicUser(user), isNew });
});

router.post('/auth/logout', (req, res) => {
  const token = parseCookies(req.headers.cookie).sid;
  if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha256(token));
  res.clearCookie('sid', { path: '/' });
  res.json({ ok: true });
});

router.get('/me', (req, res) => res.json({ user: req.user ? publicUser(req.user) : null }));

router.patch('/me', requireUser, (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 80);
  if (!name) throw fail(400, 'Please enter your name.');
  db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, req.user.id);
  res.json({ user: publicUser({ ...req.user, name }) });
});

// Add the missing email/phone to an existing account (verified by OTP), so the
// same purchases are available whichever way the user logs in.
router.post('/me/link/request', requireUser, async (req, res) => {
  const id = parseIdentifier(req.body.identifier);
  if (!id) throw fail(400, 'Enter a valid email address or mobile number.');
  const col = id.channel === 'email' ? 'email' : 'phone';
  if (req.user[col]) throw fail(400, `Your account already has a ${id.channel}.`);
  const taken = db.prepare(`SELECT id FROM users WHERE ${col} = ?`).get(id.value);
  if (taken) throw fail(409, `That ${id.channel} is already used by another account.`);
  const devOtp = await issueOtp(id, 'link');
  res.json({ ok: true, identifier: id.value, devOtp });
});

router.post('/me/link/verify', requireUser, (req, res) => {
  const id = parseIdentifier(req.body.identifier);
  if (!id) throw fail(400, 'Enter a valid email address or mobile number.');
  const col = id.channel === 'email' ? 'email' : 'phone';
  checkOtp(id, 'link', req.body.code);
  tx(() => {
    if (db.prepare(`SELECT id FROM users WHERE ${col} = ?`).get(id.value)) throw fail(409, `That ${id.channel} is already used by another account.`);
    db.prepare(`UPDATE users SET ${col} = ? WHERE id = ?`).run(id.value, req.user.id);
  });
  res.json({ user: publicUser({ ...req.user, [col]: id.value }) });
});

module.exports = { router, attachUser, requireUser, requireAdmin, publicUser, entitlementsOf, hasPurchased, parseIdentifier, isAdmin, cleanUtm, sha256, parseCookies, deviceLabel };
