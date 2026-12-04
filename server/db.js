const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const config = require('./config');

fs.mkdirSync(path.dirname(config.dbFile), { recursive: true });
const db = new DatabaseSync(config.dbFile);
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  name TEXT,
  created_at INTEGER NOT NULL,
  last_login INTEGER
);

CREATE TABLE IF NOT EXISTS otps (
  id INTEGER PRIMARY KEY,
  identifier TEXT NOT NULL,
  purpose TEXT NOT NULL,          -- 'login' | 'link'
  code_hash TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  used INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_otps_identifier ON otps(identifier, created_at);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  subtotal INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL,
  coupon TEXT,
  status TEXT NOT NULL DEFAULT 'created',   -- created | paid | failed | abandoned | refunded
  provider TEXT NOT NULL,
  provider_ref TEXT,
  created_at INTEGER NOT NULL,
  paid_at INTEGER
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  sku TEXT NOT NULL,             -- 'item:pj-pdf-rag' | 'section:courses' | 'all' | 'call:mock-interview'
  title TEXT NOT NULL,
  price INTEGER NOT NULL
);

-- Lifetime access grants. scope: 'item' | 'section' | 'all'
CREATE TABLE IF NOT EXISTS entitlements (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scope TEXT NOT NULL,
  target TEXT NOT NULL,
  order_id INTEGER REFERENCES orders(id),
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, scope, target)
);

CREATE TABLE IF NOT EXISTS progress (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  done_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, item_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  order_item_id INTEGER NOT NULL UNIQUE REFERENCES order_items(id),
  call_id TEXT NOT NULL,
  slot_start INTEGER NOT NULL,
  topic TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'confirmed',  -- confirmed | done | no_show
  meeting_link TEXT,
  created_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_slot ON bookings(slot_start) WHERE status = 'confirmed';

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  message TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS coupons (
  code TEXT PRIMARY KEY,
  percent INTEGER NOT NULL,
  label TEXT NOT NULL,
  expires_at INTEGER,             -- null = never
  usage_limit INTEGER,            -- null = unlimited; counts paid orders
  active INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL
);

-- Weekly recurring slots: dow 0=Sunday..6, minute = minutes after midnight IST.
CREATE TABLE IF NOT EXISTS slot_rules (
  dow INTEGER NOT NULL,
  minute INTEGER NOT NULL,
  PRIMARY KEY (dow, minute)
);
CREATE TABLE IF NOT EXISTS blocked_dates (
  date TEXT PRIMARY KEY,          -- YYYY-MM-DD in IST
  reason TEXT
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_quiz_user_item ON quiz_attempts(user_id, item_id);

-- Last chapter opened per item, for "continue where you left off".
CREATE TABLE IF NOT EXISTS reading (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, item_id)
);

CREATE TABLE IF NOT EXISTS subscribers (
  email TEXT PRIMARY KEY,
  source TEXT,
  created_at INTEGER NOT NULL
);

-- Flashcard practice (Leitner boxes). A row exists once a card has been answered at least once.
CREATE TABLE IF NOT EXISTS card_state (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_id TEXT NOT NULL,          -- '<item-id>:<hash of the question>'
  item_id TEXT NOT NULL,
  box INTEGER NOT NULL,           -- 1-5
  due_at INTEGER NOT NULL,        -- start of the IST day the card is due again
  reviews INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,  -- times answered "didn't know"
  created_at INTEGER NOT NULL,    -- first answer (caps how many new cards are introduced per day)
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, card_id)
);
CREATE INDEX IF NOT EXISTS idx_card_state_due ON card_state(user_id, due_at);

-- One row per IST day with at least one practice answer, for the streak counter.
CREATE TABLE IF NOT EXISTS practice_days (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL,              -- YYYY-MM-DD in IST
  reviews INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- Private reader state per chapter: bookmark, note and how far down the chapter the user has read.
CREATE TABLE IF NOT EXISTS chapter_state (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  bookmarked INTEGER NOT NULL DEFAULT 0,
  note TEXT,                      -- up to 2000 characters, shown only to its author
  position REAL,                  -- 0..1 share of the chapter scrolled past
  saved_at INTEGER,               -- last bookmark or note change
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, item_id, chapter_id)
);

-- Verified-buyer feedback: one rating per user per item, editable. An admin can hide the comment (the stars still count).
CREATE TABLE IF NOT EXISTS ratings (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
  comment TEXT,                   -- up to 500 characters
  hidden INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  UNIQUE (user_id, item_id)
);
CREATE INDEX IF NOT EXISTS idx_ratings_item ON ratings(item_id, updated_at);

-- Who did what in the admin panel (access grants, refunds, coupons, slots, bookings, comment moderation).
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY,
  admin_id INTEGER,
  admin_email TEXT,
  action TEXT NOT NULL,           -- e.g. 'access.grant', 'order.refund', 'coupon.save', 'slots.update'
  target TEXT,                    -- e.g. 'user:12', 'order:7', 'coupon:LAUNCH20'
  details TEXT,                   -- JSON
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_log(created_at);

-- "Notify me" requests for content that is not written yet. topic: 'course:<id>' | 'module:<course>/<module>' | 'topic:<roadmap topic id>'.
CREATE TABLE IF NOT EXISTS waitlist (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, topic)
);
CREATE INDEX IF NOT EXISTS idx_waitlist_topic ON waitlist(topic);

-- Roadmap topics a learner has ticked off. A topic also counts as done when every required lesson it links to is complete.
CREATE TABLE IF NOT EXISTS topic_progress (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  done_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, topic_id)
);
CREATE INDEX IF NOT EXISTS idx_topic_progress_user ON topic_progress(user_id, done_at);
`);

// Adds a column to an existing table (CREATE TABLE IF NOT EXISTS never alters old databases).
function addColumn(table, column, def) {
  if (!db.prepare(`PRAGMA table_info(${table})`).all().some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${def}`);
  }
}
addColumn('users', 'utm', 'TEXT');
addColumn('users', 'deleted_at', 'INTEGER');
addColumn('orders', 'provider_order_id', 'TEXT');
addColumn('orders', 'utm', 'TEXT');
addColumn('orders', 'refunded_at', 'INTEGER');
addColumn('entitlements', 'source', "TEXT NOT NULL DEFAULT 'order'"); // 'order' | 'admin'
addColumn('bookings', 'admin_notes', 'TEXT');
addColumn('bookings', 'reminder24_sent', 'INTEGER NOT NULL DEFAULT 0');
addColumn('bookings', 'reminder1_sent', 'INTEGER NOT NULL DEFAULT 0');
addColumn('messages', 'status', "TEXT NOT NULL DEFAULT 'new'"); // new | handled
addColumn('messages', 'reply', 'TEXT');
addColumn('messages', 'replied_at', 'INTEGER');
addColumn('messages', 'handled_at', 'INTEGER');
// Devices & sessions: a public id for the API (the token hash never leaves the server), when it was last used,
// and a short device label plus a hash of the user agent (the raw user agent is not stored).
addColumn('sessions', 'public_id', 'TEXT');
addColumn('sessions', 'last_used_at', 'INTEGER');
addColumn('sessions', 'ua_summary', 'TEXT');
addColumn('sessions', 'ua_hash', 'TEXT');
db.exec('UPDATE sessions SET public_id = lower(hex(randomblob(8))) WHERE public_id IS NULL');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_sessions_public ON sessions(public_id)');
db.exec('CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)');
addColumn('users', 'reminders', 'INTEGER NOT NULL DEFAULT 1'); // session reminder emails/WhatsApp; 0 = opted out
addColumn('users', 'roadmap_id', 'TEXT'); // the roadmap the learner chose to follow ("Recommended next" uses it)
db.exec('CREATE INDEX IF NOT EXISTS idx_orders_provider_order ON orders(provider_order_id)');
// The "handbooks" section was renamed to "courses": carry over section-bundle access.
db.exec("UPDATE OR IGNORE entitlements SET target = 'courses' WHERE scope = 'section' AND target = 'handbooks'");
// Modules merged or renamed (catalog.MOVED_MODULES): "Notify me" entries follow the module that now holds the lessons.
// OR IGNORE keeps a learner's second old entry when they already have the new one; nothing is deleted.
for (const [course, pairs] of Object.entries({
  'ai-engineer': [
    ['python-essentials-for-genai-part-1', 'python-genai-basics'], ['python-essentials-for-genai-part-2', 'python-genai-basics'],
    ['machine-learning', 'ml-dl-foundations'], ['deep-learning', 'ml-dl-foundations'],
    ['tool-calling', 'designing-tools'], ['langgraph-advanced', 'langgraph-essentials'], ['memory-long-running', 'context-and-memory'],
    ['evaluating-agents', 'testing-tracing-agents'], ['agentic-system-design', 'agent-design-studio'], ['google-adk-agents', 'crewai-and-adk'],
  ],
  // forward-deployed-engineer rebuilt around the field/engineering split; old ids point at the module that now covers them.
  'forward-deployed-engineer': [
    ['client-discovery', 'finding-the-problem'], ['enterprise-data-access', 'client-data'],
    ['enterprise-architecture', 'fitting-their-systems'], ['security-compliance', 'security-review'],
    ['stakeholder-handover', 'delivery-handover'], ['fde-interview-prep', 'fde-interviews'],
  ],
})) for (const [from, to] of pairs) {
  db.prepare('UPDATE OR IGNORE waitlist SET topic = ? WHERE topic = ?').run(`module:${course}/${to}`, `module:${course}/${from}`);
}
// Indexes for per-user lookups, order lines and the admin analytics (orders by paid date, users by sign-up date).
db.exec(`
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_orders_paid ON orders(status, paid_at);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_entitlements_order ON entitlements(order_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id, slot_start);
CREATE INDEX IF NOT EXISTS idx_users_created ON users(created_at);
CREATE INDEX IF NOT EXISTS idx_messages_status ON messages(status, created_at);
`);

// Default weekly slots (IST) used until the admin edits them: weekdays 19-21h, weekends 11-12h and 17-18h.
if (!db.prepare('SELECT 1 FROM slot_rules LIMIT 1').get()) {
  const ins = db.prepare('INSERT INTO slot_rules (dow, minute) VALUES (?, ?)');
  for (let dow = 0; dow < 7; dow++) {
    const hours = dow === 0 || dow === 6 ? [11, 12, 17, 18] : [19, 20, 21];
    for (const h of hours) ins.run(dow, h * 60);
  }
}

// Run `fn` inside a transaction; rolls back if it throws.
function tx(fn) {
  db.exec('BEGIN');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

// Every other module talks to SQLite only through { db, tx }, so a different engine
// (e.g. Postgres) means re-implementing this one seam. node:sqlite is still experimental in Node 22.
module.exports = { db, tx };
