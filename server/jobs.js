const config = require('./config');
const { db } = require('./db');
const { logger } = require('./logger');
const { sendDueReminders } = require('./bookings');
const { backupNow } = require('./backup');

// Removes expired sessions/OTPs and flags checkouts that were never completed.
function cleanup(now = Date.now()) {
  const sessions = db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now).changes;
  const otps = db.prepare('DELETE FROM otps WHERE created_at < ?').run(now - 24 * 3600_000).changes;
  const abandoned = db.prepare("UPDATE orders SET status = 'abandoned' WHERE status = 'created' AND created_at < ?").run(now - 24 * 3600_000).changes;
  if (sessions || otps || abandoned) logger.info('cleanup', { sessions, otps, abandoned });
}

// Starts the background timers; returns a function that stops them (used on graceful shutdown).
function startJobs() {
  const timers = [];
  const every = (ms, fn, name) => {
    const t = setInterval(() => Promise.resolve().then(fn).catch((err) => logger.error(`job ${name} failed`, { err: err.message })), ms);
    t.unref();
    timers.push(t);
  };
  cleanup();
  every(60_000, () => sendDueReminders(), 'reminders');
  every(3600_000, () => cleanup(), 'cleanup');
  if (config.backup.everyHours > 0) every(config.backup.everyHours * 3600_000, () => logger.info('backup', { file: backupNow() }), 'backup');
  return () => timers.forEach(clearInterval);
}

module.exports = { startJobs, cleanup };
