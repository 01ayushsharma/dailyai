const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const zlib = require('node:zlib');
const { start } = require('./helpers');

let srv;
test.before(async () => { srv = await start(); });
test.after(async () => { await srv.close(); });

// node:http instead of fetch, which would decompress transparently and hide what was sent on the wire.
function raw(url, headers = {}) {
  return new Promise((resolve, reject) => {
    http.get(srv.base + url, { headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    }).on('error', reject);
  });
}
const publicFile = (name) => fs.readFileSync(path.join(__dirname, '..', 'public', name));

test('public assets: ETag revalidation, gzip or deflate, and no re-compression of images', async () => {
  const css = publicFile('styles.css');
  const plain = await raw('/styles.css');
  assert.equal(plain.status, 200);
  assert.match(plain.headers['content-type'], /text\/css/);
  assert.equal(plain.headers['cache-control'], 'no-cache');
  assert.equal(plain.headers['content-encoding'], undefined);
  assert.ok(plain.headers.etag);
  assert.deepEqual(plain.body, css);

  const gz = await raw('/styles.css', { 'Accept-Encoding': 'gzip, deflate, br' });
  assert.equal(gz.headers['content-encoding'], 'gzip');
  assert.match(gz.headers.vary, /Accept-Encoding/i);
  assert.equal(Number(gz.headers['content-length']), gz.body.length);
  assert.ok(gz.body.length < css.length / 2);
  assert.deepEqual(zlib.gunzipSync(gz.body), css);
  assert.notEqual(gz.headers.etag, plain.headers.etag, 'each encoding has its own ETag');

  const df = await raw('/styles.css', { 'Accept-Encoding': 'gzip;q=0, deflate' });
  assert.equal(df.headers['content-encoding'], 'deflate');
  assert.deepEqual(zlib.inflateSync(df.body), css);

  const again = await raw('/styles.css', { 'Accept-Encoding': 'gzip', 'If-None-Match': gz.headers.etag });
  assert.equal(again.status, 304);
  assert.equal(again.body.length, 0);

  const png = await raw('/og-image.png', { 'Accept-Encoding': 'gzip' });
  assert.equal(png.status, 200);
  assert.equal(png.headers['content-encoding'], undefined);
  assert.equal(png.headers['cache-control'], 'public, max-age=86400');
});

test('versioned asset URLs are cached for a year, and JS modules import each other with the same version', async () => {
  const home = (await raw('/')).body.toString();
  const v = home.match(/src="\/app\.js\?v=([0-9a-f]+)"/)[1];
  assert.ok(home.includes(`href="/styles.css?v=${v}"`));

  const app = await raw(`/app.js?v=${v}`);
  assert.equal(app.headers['cache-control'], 'public, max-age=31536000, immutable');
  assert.ok(app.body.toString().includes(`from './lib.js?v=${v}'`));
  assert.ok((await raw(`/pages.js?v=${v}`)).body.toString().includes(`from './practice.js?v=${v}'`));
  assert.equal((await raw('/app.js?v=old')).headers['cache-control'], 'no-cache', 'a stale version is not cached for long');
});

test('path traversal, dotfiles and the raw page template are never served as files', async () => {
  for (const url of ['/..%2fserver%2fconfig.js', '/%2e%2e/package.json', '/..%5cserver%5cdb.js', '/.env', '/%2eenv']) {
    const r = await raw(url);
    const body = r.body.toString();
    assert.ok(!body.includes('require(') && !body.includes('"dependencies"') && !body.includes('ADMIN_EMAILS'), url);
  }
  assert.equal((await raw('/index.html')).status, 301);
});

test('large dynamic responses are compressed; API responses are private and revalidated', async () => {
  const cat = await raw('/api/catalog', { 'Accept-Encoding': 'gzip' });
  assert.equal(cat.headers['content-encoding'], 'gzip');
  assert.ok(JSON.parse(zlib.gunzipSync(cat.body)).items.length > 10);
  assert.equal(cat.headers['cache-control'], 'private, no-cache');
  const me = await raw('/api/me', { 'Accept-Encoding': 'gzip' });
  assert.equal(me.headers['content-encoding'], undefined, 'tiny responses are sent as they are');
  assert.equal(JSON.parse(me.body).user, null);
  const page = await raw('/item/hb-rag', { 'Accept-Encoding': 'deflate' });
  assert.equal(page.headers['content-encoding'], 'deflate');
  assert.match(zlib.inflateSync(page.body).toString(), /<title>RAG &amp; Agentic RAG/);
  const head = await new Promise((resolve) => http.request(`${srv.base}/api/catalog`, { method: 'HEAD', headers: { 'Accept-Encoding': 'gzip' } }, resolve).end());
  assert.equal(head.statusCode, 200);
});

test('admin lists that can grow are paginated and page sizes are capped', async () => {
  const admin = srv.client();
  await admin.login('admin@test.local');
  for (const url of ['/api/admin/bookings', '/api/admin/messages', '/api/admin/audit', '/api/admin/ratings', '/api/admin/orders', '/api/admin/users']) {
    const r = (await admin.get(`${url}?pageSize=5000`)).json;
    assert.equal(r.pageSize, 100, url);
    assert.ok(Number.isInteger(r.total) && Array.isArray(r.rows), url);
  }
});
