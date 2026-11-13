const { backupNow } = require('../server/backup');

// Run from cron / Task Scheduler (e.g. daily): npm run backup
const file = backupNow();
console.log(`Backup written to ${file}`);
