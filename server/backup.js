const fs = require('node:fs');
const path = require('node:path');
const config = require('./config');
const { db } = require('./db');

// Consistent online snapshot (VACUUM INTO works while the app is serving requests). Keeps the newest `keep` files.
function backupNow({ dir = config.backup.dir, keep = config.backup.keep } = {}) {
  fs.mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(dir, `dailyai-${stamp}.db`);
  db.exec(`VACUUM INTO '${file.replace(/'/g, "''")}'`);
  const old = fs.readdirSync(dir).filter((f) => /^dailyai-.*\.db$/.test(f)).sort().reverse().slice(keep);
  for (const f of old) fs.rmSync(path.join(dir, f), { force: true });
  return file;
}

module.exports = { backupNow };
