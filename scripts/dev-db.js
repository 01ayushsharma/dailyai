// Development database tools. They only ever use a separate dev database (data/dailyai-dev.db, or DEV_DB_FILE) -
// never data/dailyai.db or the DB_FILE the app is configured with - and refuse to run with NODE_ENV=production.
//   npm run seed:dev              add demo users, orders, bookings and progress (does nothing if already seeded)
//   npm run reset:dev -- --yes    delete the dev database
//   npm run start:dev-db          start the app on the dev database
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const command = process.argv[2];
const devDb = path.resolve(root, setting('DEV_DB_FILE') || path.join('data', 'dailyai-dev.db'));

// A setting from the environment, else from .env (read here because config.js must not load before DB_FILE is set).
function setting(name) {
  if (process.env[name] !== undefined) return process.env[name];
  const file = path.join(root, '.env');
  const m = fs.existsSync(file) && fs.readFileSync(file, 'utf8').match(new RegExp(`^\\s*${name}\\s*=\\s*(.*?)\\s*$`, 'm'));
  return m ? m[1].replace(/^["']|["']$/g, '') : undefined;
}

function refuse(message) {
  console.error(`dev-db: ${message}`);
  process.exit(1);
}

const mainDbs = [path.join('data', 'dailyai.db'), setting('DB_FILE')].filter(Boolean).map((p) => path.resolve(root, p).toLowerCase());
if (setting('NODE_ENV') === 'production') refuse('refusing to run with NODE_ENV=production.');
if (mainDbs.includes(devDb.toLowerCase())) refuse(`${devDb} is the app's main database. Point DEV_DB_FILE at a separate file.`);

// ------------------------------------------------------------------ seed
const PEOPLE = [
  // name, email, utm_source (null = direct), signed up N days ago
  ['Demo Learner 1', 'demo1@demo.test', 'linkedin', 28],
  ['Demo Learner 2', 'demo2@demo.test', 'linkedin', 24],
  ['Demo Learner 3', 'demo3@demo.test', 'google', 19],
  ['Demo Learner 4', 'demo4@demo.test', null, 14],
  ['Demo Learner 5', 'demo5@demo.test', 'newsletter', 9],
  ['Demo Learner 6', 'demo6@demo.test', null, 7],
  ['Demo Learner 7', 'demo7@demo.test', 'linkedin', 5],
  ['Demo Learner 8', 'demo8@demo.test', 'google', 2],
];

function seed() {
  // Mock payments and console-only messaging: seeding never charges anything or sends real messages.
  Object.assign(process.env, { DB_FILE: devDb, PAYMENT_MODE: 'mock', SMS_PROVIDER: '', EMAIL_PROVIDER: '', WHATSAPP_TOKEN: '', JOBS_ENABLED: 'false', LOG_LEVEL: 'silent' });
  const catalog = require('../server/catalog');
  const { db } = require('../server/db');
  const coupons = require('../server/coupons');
  const { fulfillOrder } = require('../server/orders');
  const { availableSlots } = require('../server/bookings');
  const { grade } = require('../server/practice');
  const { DAY, HOUR, startOfIstDay } = require('../server/time');

  if (db.prepare("SELECT 1 FROM users WHERE email = 'demo1@demo.test'").get()) {
    console.log(`The dev database is already seeded (${devDb}). Run "npm run reset:dev -- --yes" first to start over.`);
    return;
  }
  const now = Date.now();
  const users = {};
  for (const [name, email, source, daysAgo] of PEOPLE) {
    const created = now - daysAgo * DAY;
    const utm = source ? JSON.stringify({ utm_source: source, utm_medium: 'demo' }) : null;
    users[email] = Number(db.prepare('INSERT INTO users (email, name, utm, created_at, last_login) VALUES (?, ?, ?, ?, ?)').run(email, name, utm, created, created).lastInsertRowid);
  }

  // Orders are priced by catalog.quote(), exactly like real checkouts. status: paid | created | refunded.
  function order(email, skus, { coupon = '', daysAgo = 0, status = 'paid' } = {}) {
    const userId = users[email];
    const q = catalog.quote(skus, db.prepare('SELECT scope, target FROM entitlements WHERE user_id = ?').all(userId), coupon, { findCoupon: coupons.findCoupon });
    const at = now - daysAgo * DAY;
    const id = Number(db.prepare('INSERT INTO orders (user_id, subtotal, discount, total, coupon, provider, utm, created_at) VALUES (?, ?, ?, ?, ?, ?, (SELECT utm FROM users WHERE id = ?), ?)')
      .run(userId, q.subtotal, q.discount, q.total, q.coupon?.code ?? null, 'mock', userId, at).lastInsertRowid);
    for (const l of [...q.lines, ...q.credits]) db.prepare('INSERT INTO order_items (order_id, sku, title, price) VALUES (?, ?, ?, ?)').run(id, l.sku, l.title, l.price);
    if (status === 'created') return id;
    fulfillOrder(id, `mock_seed_${id}`);
    db.prepare('UPDATE orders SET paid_at = ? WHERE id = ?').run(at + 5 * 60_000, id);
    db.prepare('UPDATE entitlements SET created_at = ? WHERE order_id = ?').run(at + 5 * 60_000, id);
    if (status === 'refunded') {
      db.prepare("UPDATE orders SET status = 'refunded', refunded_at = ? WHERE id = ?").run(at + 2 * DAY, id);
      db.prepare('DELETE FROM entitlements WHERE order_id = ?').run(id);
    }
    return id;
  }

  // Courses come from content/courses (or COURSES_DIR), so pick them by position rather than by id.
  const courses = catalog.itemsInSection('courses').filter((i) => !i.free); // free courses cannot be bought
  const course = (n) => `item:${courses[n % courses.length].id}`;
  order('demo1@demo.test', [course(0), 'item:pj-pdf-rag'], { daysAgo: 26 });
  order('demo2@demo.test', ['section:courses', 'item:pj-mcp-server'], { coupon: 'LAUNCH20', daysAgo: 20 });
  order('demo3@demo.test', ['all', 'call:mock-interview'], { daysAgo: 15 });
  order('demo4@demo.test', ['item:pj-pdf-rag', 'item:pj-support-agent'], { daysAgo: 12, status: 'refunded' });
  order('demo5@demo.test', [course(1)], { daysAgo: 3, status: 'created' });
  order('demo6@demo.test', ['call:resume-linkedin', 'call:mentorship'], { daysAgo: 6 });
  order('demo8@demo.test', [course(2)], { coupon: 'LINKEDIN10', daysAgo: 1 });

  // 1:1 calls: one upcoming booking and one finished session.
  const credit = (email, sku) => db.prepare(`SELECT oi.id FROM order_items oi JOIN orders o ON o.id = oi.order_id
    LEFT JOIN bookings b ON b.order_item_id = oi.id WHERE o.user_id = ? AND oi.sku = ? AND b.id IS NULL`).get(users[email], sku).id;
  const book = db.prepare('INSERT INTO bookings (user_id, order_item_id, call_id, slot_start, topic, status, reminder24_sent, reminder1_sent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  const upcoming = availableSlots()[2];
  if (upcoming) book.run(users['demo3@demo.test'], credit('demo3@demo.test', 'call:mock-interview'), 'mock-interview', upcoming, 'RAG system design', 'confirmed', 0, 0, now);
  book.run(users['demo6@demo.test'], credit('demo6@demo.test', 'call:resume-linkedin'), 'resume-linkedin', startOfIstDay(now - 2 * DAY) + 19 * HOUR, 'Resume for GenAI roles', 'done', 1, 1, now - 5 * DAY);

  // Reading progress, a quiz attempt, bookmarks and a few days of flashcard practice (on items that have content).
  const done = db.prepare('INSERT OR IGNORE INTO progress (user_id, item_id, chapter_id, done_at) VALUES (?, ?, ?, ?)');
  const read = db.prepare('INSERT OR REPLACE INTO reading (user_id, item_id, chapter_id, updated_at) VALUES (?, ?, ?, ?)');
  for (const [email, itemId, chapters] of [['demo1@demo.test', 'pj-pdf-rag', 2], ['demo2@demo.test', 'pj-mcp-server', 4], ['demo3@demo.test', 'pj-support-agent', 1], ['demo7@demo.test', 'cs-rag', 1]]) {
    const item = catalog.getItem(itemId);
    if (!item?.chapters.length) continue;
    item.chapters.slice(0, chapters).forEach((c, i) => done.run(users[email], itemId, c.id, now - (10 - i) * DAY));
    read.run(users[email], itemId, item.chapters[Math.min(chapters, item.chapters.length - 1)].id, now - DAY);
  }
  const quizzed = courses.find((c) => c.quiz);
  if (quizzed) db.prepare('INSERT INTO quiz_attempts (user_id, item_id, score, total, created_at) VALUES (?, ?, ?, ?, ?)').run(users['demo3@demo.test'], quizzed.id, quizzed.quiz.length - 1, quizzed.quiz.length, now - 3 * DAY);
  db.prepare('INSERT INTO chapter_state (user_id, item_id, chapter_id, bookmarked, note, saved_at, updated_at) VALUES (?, ?, ?, 1, ?, ?, ?)')
    .run(users['demo1@demo.test'], 'pj-pdf-rag', catalog.getItem('pj-pdf-rag').chapters[1].id, 'Revise hybrid search before the interview.', now - DAY, now - DAY);
  const rapid = catalog.getItem('cs-interview-rapid-fire').cards;
  for (let day = 4; day >= 0; day--) rapid.slice((4 - day) * 3, (4 - day) * 3 + 3).forEach((card, i) => grade(users['demo7@demo.test'], card, i !== 1, now - day * DAY));

  db.prepare('INSERT INTO messages (user_id, name, email, message, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(users['demo5@demo.test'], 'Demo Learner 5', 'demo5@demo.test', 'Demo message: do you offer group sessions for colleges?', now - 2 * DAY);
  db.prepare("INSERT OR IGNORE INTO subscribers (email, source, created_at) VALUES ('demo8@demo.test', 'demo', ?)").run(now - DAY);

  // Ratings are deliberately not seeded: the site never shows invented reviews, not even in a demo database.
  const count = (sql) => db.prepare(sql).get().n;
  console.log(`Seeded ${devDb}
  users: ${count("SELECT COUNT(*) AS n FROM users WHERE email LIKE 'demo%@demo.test'")}, orders: ${count('SELECT COUNT(*) AS n FROM orders')}, bookings: ${count('SELECT COUNT(*) AS n FROM bookings')}
Start the app on it with "npm run start:dev-db" and sign in as demo1@demo.test ... demo8@demo.test (codes are shown on screen),
or with an email from ADMIN_EMAILS for the admin panel.`);
}

// ------------------------------------------------------------------ reset & start
function reset() {
  if (!process.argv.includes('--yes')) refuse(`this deletes ${devDb}. Run "npm run reset:dev -- --yes" to confirm.`);
  const files = [devDb, `${devDb}-wal`, `${devDb}-shm`].filter((f) => fs.existsSync(f));
  for (const f of files) fs.rmSync(f, { force: true });
  console.log(files.length ? `Deleted ${devDb}` : `Nothing to delete: ${devDb} does not exist.`);
}

function start() {
  process.env.DB_FILE = devDb;
  require('../server/index.js');
}

const commands = { seed, reset, start };
if (!commands[command]) refuse('usage: node scripts/dev-db.js seed | reset --yes | start');
commands[command]();
