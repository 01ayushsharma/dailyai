// Static files from public/ with ETags, Cache-Control, gzip/deflate (Node's zlib) and versioned URLs.
// Pages link /app.js?v=<version> and /styles.css?v=<version>, and JS modules are served with their relative imports
// versioned the same way, so every versioned file can be cached for a year: any change to a file in public/ changes
// the version. Unversioned requests are revalidated with the ETag each time.
// compression() does the same gzip/deflate negotiation for dynamic responses (JSON, pages, CSV, PDF).
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const config = require('./config');

const TYPES = {
  '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
};
const COMPRESSIBLE = new Set(['.js', '.css', '.json', '.svg', '.txt', '.xml', '.webmanifest']); // images and fonts are already compressed
const YEAR = 'public, max-age=31536000, immutable';
const sha = (buf) => crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16);

// Picks gzip, else deflate, from an Accept-Encoding header (ignoring q=0).
function negotiate(header = '') {
  const accepted = new Set(String(header).split(',').map((p) => p.trim().split(';')).filter(([, q]) => !q || !/q=0(\.0+)?$/.test(q.trim())).map(([n]) => n.trim().toLowerCase()));
  return accepted.has('gzip') ? 'gzip' : accepted.has('deflate') ? 'deflate' : null;
}
const encode = (enc, buf) => (enc === 'gzip' ? zlib.gzipSync(buf) : zlib.deflateSync(buf));

function createStatic(publicDir) {
  const root = path.resolve(publicDir);
  const files = new Map(); // absolute path -> { key, body, etag, encoded: { gzip, deflate } }
  let version = null;
  let checkedAt = 0;

  // A hash of every file's name, size and modification time. Cached for good in production, for a second in dev.
  function assetVersion() {
    if (version && (config.isProd || Date.now() - checkedAt < 1000)) return version;
    const parts = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (e.name.startsWith('.')) continue;
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else { const s = fs.statSync(p); parts.push(`${path.relative(root, p)}:${s.size}:${s.mtimeMs}`); }
      }
    };
    walk(root);
    version = sha(parts.sort().join('|')).slice(0, 10);
    checkedAt = Date.now();
    return version;
  }

  // Relative module imports get the current version, e.g. from './lib.js' -> from './lib.js?v=abc'.
  const versionImports = (src, v) => src.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(['"])(\.\.?\/[^'"?#]+\.js)\2/g, `$1$2$3?v=${v}$2`);

  function load(abs, stat, v) {
    const ext = path.extname(abs).toLowerCase();
    const key = `${stat.size}:${stat.mtimeMs}:${ext === '.js' ? v : ''}`;
    const hit = files.get(abs);
    if (hit && hit.key === key) return hit;
    let body = fs.readFileSync(abs);
    if (ext === '.js') body = Buffer.from(versionImports(body.toString('utf8'), v));
    const entry = { key, body, etag: sha(body), ext, encoded: {} };
    files.set(abs, entry);
    return entry;
  }

  function serve(req, res, next) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    let rel;
    try { rel = decodeURIComponent(req.path); } catch { return next(); }
    if (rel.includes('\0')) return next();
    const abs = path.join(root, path.normalize(rel));
    const ext = path.extname(abs).toLowerCase();
    if (!abs.startsWith(root + path.sep) || !TYPES[ext] || abs.slice(root.length).split(/[\\/]/).some((s) => s.startsWith('.'))) return next();
    let stat;
    try { stat = fs.statSync(abs); } catch { return next(); }
    if (!stat.isFile()) return next();

    const v = assetVersion();
    const file = load(abs, stat, v);
    const enc = COMPRESSIBLE.has(ext) && file.body.length >= 1024 ? negotiate(req.get('accept-encoding')) : null;
    const etag = `"${file.etag}${enc ? `-${enc === 'gzip' ? 'gz' : 'df'}` : ''}"`;
    const versioned = req.query.v !== undefined;
    res.set({
      'Content-Type': TYPES[ext],
      ETag: etag,
      'Cache-Control': versioned && req.query.v === v ? YEAR : /^\.(png|jpe?g|webp|gif|ico)$/.test(ext) ? 'public, max-age=86400' : 'no-cache',
    });
    if (COMPRESSIBLE.has(ext)) res.vary('Accept-Encoding');
    const match = String(req.get('if-none-match') || '').split(',').map((t) => t.trim().replace(/^W\//, ''));
    if (match.includes(etag) || match.includes('*')) return res.status(304).end();
    let body = file.body;
    if (enc) {
      body = file.encoded[enc] || (file.encoded[enc] = encode(enc, file.body));
      res.set('Content-Encoding', enc);
    }
    res.set('Content-Length', String(body.length));
    return req.method === 'HEAD' ? res.end() : res.end(body);
  }

  return { serve, assetVersion };
}

// Compresses whole dynamic responses (they are sent in one piece by res.send/res.json/res.end) when they are
// textual, at least 1 KB, and the client accepts gzip or deflate.
function compression({ threshold = 1024 } = {}) {
  return (req, res, next) => {
    const enc = negotiate(req.get('accept-encoding'));
    if (!enc || req.method === 'HEAD') return next();
    const end = res.end;
    res.end = function compressedEnd(chunk, encoding, cb) {
      if (typeof chunk === 'function') return end.call(this, chunk);
      if (typeof encoding === 'function') { cb = encoding; encoding = undefined; }
      const type = String(res.getHeader('Content-Type') || '');
      const skip = !chunk || res.headersSent || res.getHeader('Content-Encoding') || res.statusCode < 200 || res.statusCode === 204 || res.statusCode === 304
        || !/json|text|javascript|xml|csv|pdf|calendar/.test(type);
      if (skip) return end.call(this, chunk, encoding, cb);
      const body = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding || 'utf8');
      if (body.length < threshold) return end.call(this, body, cb);
      const out = encode(enc, body);
      res.setHeader('Content-Encoding', enc);
      res.setHeader('Content-Length', String(out.length));
      res.vary('Accept-Encoding');
      return end.call(this, out, cb);
    };
    next();
  };
}

module.exports = { createStatic, compression };
