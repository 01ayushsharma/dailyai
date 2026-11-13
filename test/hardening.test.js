process.env.SITE_URL = 'https://dailyai.example';
process.env.RATE_AUTH_REQUEST_PER_IP = '3';
process.env.RATE_AUTH_VERIFY_PER_IP = '4';
process.env.RATE_API_PER_IP = '40';
process.env.PLAUSIBLE_DOMAIN = 'dailyai.example';

const test = require('node:test');
const assert = require('node:assert/strict');
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });
test.beforeEach(() => srv.app.resetRateLimits());

test('healthz reports ok without auth', async () => {
  const r = await srv.client().get('/healthz');
  assert.equal(r.status, 200);
  assert.equal(r.json.ok, true);
});

test('security headers include a CSP that only allows configured third parties', async () => {
  const r = await srv.client().get('/api/catalog');
  const csp = r.headers.get('content-security-policy');
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /script-src 'self' https:\/\/plausible\.io/);
  assert.ok(!csp.includes('razorpay'), 'payment hosts only appear in razorpay mode');
  assert.ok(!csp.includes('googletagmanager'));
  assert.ok(!csp.includes('fonts.googleapis.com'), 'Google Fonts only when GOOGLE_FONTS=true');
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(r.headers.get('x-frame-options'), 'DENY');
  assert.ok(!r.headers.has('x-powered-by'));
});

test('per-IP limit on OTP requests applies even when every identifier is different', async () => {
  const c = srv.client();
  for (let i = 0; i < 3; i++) assert.equal((await c.post('/api/auth/request', { identifier: `ip${i}@example.com` })).status, 200);
  const blocked = await c.post('/api/auth/request', { identifier: 'ip3@example.com' });
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
});

test('per-IP limit on verification attempts', async () => {
  const c = srv.client();
  for (let i = 0; i < 4; i++) assert.equal((await c.post('/api/auth/verify', { identifier: 'a@example.com', code: '000000' })).status, 400);
  assert.equal((await c.post('/api/auth/verify', { identifier: 'a@example.com', code: '000000' })).status, 429);
});

test('general API limiter', async () => {
  const c = srv.client();
  let last;
  for (let i = 0; i < 41; i++) last = await c.get('/api/catalog');
  assert.equal(last.status, 429);
});

test('state-changing requests from another origin are blocked, same-origin and non-browser clients pass', async () => {
  const c = srv.client();
  const evil = await c.post('/api/quote', { skus: [] }, { Origin: 'https://evil.example' });
  assert.equal(evil.status, 403);
  assert.equal((await c.post('/api/quote', { skus: [] }, { 'Sec-Fetch-Site': 'cross-site' })).status, 403);
  assert.equal((await c.post('/api/quote', { skus: [] }, { Origin: srv.base })).status, 200);
  assert.equal((await c.post('/api/quote', { skus: [] }, { Origin: 'https://dailyai.example' })).status, 200);
  assert.equal((await c.post('/api/quote', { skus: [] })).status, 200);
  assert.equal((await c.get('/api/catalog', { Origin: 'https://evil.example' })).status, 200); // reads are not state-changing
});

test('item pages are server-rendered with title, description, canonical and Open Graph tags', async () => {
  const r = await srv.client().get('/item/hb-rag');
  assert.equal(r.status, 200);
  assert.match(r.text, /<title>RAG &amp; Agentic RAG \| DailyAI<\/title>/);
  assert.match(r.text, /<meta name="description" content="[^"]{40,}/);
  assert.match(r.text, /<link rel="canonical" href="https:\/\/dailyai\.example\/item\/hb-rag">/);
  assert.match(r.text, /<meta property="og:title" content="RAG &amp; Agentic RAG \| DailyAI">/);
  assert.match(r.text, /<meta property="og:image" content="https:\/\/dailyai\.example\/og-image\.png">/);
  assert.match(r.text, /og:image:width" content="1200"/);
  assert.match(r.text, /twitter:card" content="summary_large_image"/);
  assert.match(r.text, /"@type":"Course"/);
  assert.ok(!r.text.includes('<!--SEO-->'));
  assert.match(r.text, /<noscript>[\s\S]*RAG Foundations/);
  assert.ok(!/robots" content="noindex/.test(r.text));
});

test('home and section pages have their own meta; unknown paths are noindex', async () => {
  const home = (await srv.client().get('/')).text;
  assert.match(home, /<title>DailyAI - Become a GenAI Engineer/);
  assert.ok(!/fonts\.(googleapis|gstatic)\.com/.test(home), 'no third-party requests by default');
  assert.ok(!home.includes('<!--FONTS-->'));
  const sec = (await srv.client().get('/section/courses')).text;
  assert.match(sec, /<title>Courses \| DailyAI<\/title>/);
  assert.match(sec, /href="\/item\/hb-rag"/);
  const unknown = (await srv.client().get('/item/does-not-exist')).text;
  assert.match(unknown, /robots" content="noindex/);
});

test('sitemap.xml and robots.txt', async () => {
  const sm = await srv.client().get('/sitemap.xml');
  assert.match(sm.headers.get('content-type'), /xml/);
  assert.ok(sm.text.includes('<loc>https://dailyai.example/item/hb-rag</loc>'));
  assert.ok(sm.text.includes('<loc>https://dailyai.example/section/projects</loc>'));
  assert.ok(sm.text.includes('<loc>https://dailyai.example</loc>'));
  const rb = (await srv.client().get('/robots.txt')).text;
  assert.match(rb, /Sitemap: https:\/\/dailyai\.example\/sitemap\.xml/);
  assert.match(rb, /Disallow: \/api\//);
});

test('og image exists at 1200x630', async () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const file = path.join(__dirname, '..', 'public', 'og-image.png');
  assert.ok(fs.existsSync(file), 'run `npm run og-image`');
  const buf = fs.readFileSync(file);
  assert.equal(buf.readUInt32BE(16), 1200);
  assert.equal(buf.readUInt32BE(20), 630);
});

test('database backup produces a restorable snapshot and prunes old ones', async () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const { DatabaseSync } = require('node:sqlite');
  const { backupNow } = require('../server/backup');
  const { tmpDir } = require('./helpers');
  const dir = fs.mkdtempSync(path.join(tmpDir, 'bk-'));
  try {
    let file;
    for (let i = 0; i < 3; i++) { file = backupNow({ dir, keep: 2 }); await new Promise((r) => setTimeout(r, 5)); }
    assert.equal(fs.readdirSync(dir).length, 2);
    const copy = new DatabaseSync(file);
    assert.ok(copy.prepare('SELECT COUNT(*) AS n FROM coupons').get().n >= 0);
    copy.close();
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
