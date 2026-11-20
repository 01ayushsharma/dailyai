// Test harness: every test file runs in its own process with a throwaway SQLite file (in the project's .tmp/ folder,
// deleted on close) and the real Express app on a random port.
// Set any config-affecting env vars (PAYMENT_MODE, SHOW_DEV_OTP...) BEFORE requiring this file.
const path = require('node:path');
const fs = require('node:fs');

const tmpDir = path.join(__dirname, '..', '.tmp');
fs.mkdirSync(tmpDir, { recursive: true });
const dbFile = path.join(tmpDir, `dailyai-test-${process.pid}-${Date.now()}.db`);
Object.assign(process.env, {
  DB_FILE: dbFile,
  COURSES_DIR: process.env.COURSES_DIR || path.join(__dirname, 'fixtures', 'courses'),
  ROADMAPS_FILE: process.env.ROADMAPS_FILE || path.join(__dirname, 'fixtures', 'roadmaps.json'),
  ROADMAP_TOPICS_FILE: process.env.ROADMAP_TOPICS_FILE || path.join(__dirname, 'fixtures', 'roadmap-topics.json'),
  LOG_LEVEL: 'silent',
  JOBS_ENABLED: 'false',
  ADMIN_EMAILS: 'admin@test.local',
  CONTACT_EMAIL: process.env.CONTACT_EMAIL || 'hello@dailyai.example',
  CONTACT_WHATSAPP: process.env.CONTACT_WHATSAPP || '919999999999',
  CONTACT_WHATSAPP_DISPLAY: process.env.CONTACT_WHATSAPP_DISPLAY || '+91 99999 99999',
  RATE_AUTH_REQUEST_PER_IP: process.env.RATE_AUTH_REQUEST_PER_IP || '1000',
  RATE_AUTH_VERIFY_PER_IP: process.env.RATE_AUTH_VERIFY_PER_IP || '1000',
  RATE_API_PER_IP: process.env.RATE_API_PER_IP || '100000',
});

const realFetch = globalThis.fetch;

class Client {
  constructor(base) {
    this.base = base;
    this.cookie = '';
  }

  async request(method, url, body, headers = {}) {
    const res = await realFetch(this.base + url, {
      method,
      headers: { ...(body !== undefined && !Buffer.isBuffer(body) ? { 'Content-Type': 'application/json' } : {}), ...(this.cookie ? { Cookie: this.cookie } : {}), ...headers },
      body: body === undefined ? undefined : Buffer.isBuffer(body) ? body : JSON.stringify(body),
    });
    const setCookie = res.headers.getSetCookie?.() || [];
    for (const c of setCookie) {
      const [pair] = c.split(';');
      if (/^sid=;/.test(c) || /Expires=Thu, 01 Jan 1970/.test(c)) this.cookie = '';
      else if (pair.startsWith('sid=')) this.cookie = pair;
    }
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch { /* not json */ }
    return { status: res.status, headers: res.headers, text, json };
  }

  get(url, headers) { return this.request('GET', url, undefined, headers); }
  post(url, body = {}, headers) { return this.request('POST', url, body, headers); }
  patch(url, body = {}) { return this.request('PATCH', url, body); }
  put(url, body = {}) { return this.request('PUT', url, body); }
  del(url, body) { return this.request('DELETE', url, body); }

  // Full OTP login using the dev code returned by the API.
  async login(identifier, name) {
    const r = await this.post('/api/auth/request', { identifier });
    if (r.status !== 200 || !r.json.devOtp) throw new Error(`OTP request failed: ${r.status} ${r.text}`);
    const v = await this.post('/api/auth/verify', { identifier, code: r.json.devOtp, name });
    if (v.status !== 200) throw new Error(`verify failed: ${v.status} ${v.text}`);
    return v.json.user;
  }
}

async function start() {
  const { createApp } = require('../server/app');
  const app = createApp();
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  return {
    app, base,
    client: () => new Client(base),
    async close() {
      await new Promise((r) => server.close(r));
      server.closeAllConnections?.();
      require('../server/db').db.close();
      for (const f of [dbFile, dbFile + '-wal', dbFile + '-shm']) fs.rmSync(f, { force: true });
    },
  };
}

// Replaces global fetch for calls to `host`; everything else (the test client) keeps using the real one.
function stubFetch(host, handler) {
  globalThis.fetch = async (url, opts) => (String(url).includes(host) ? handler(String(url), opts) : realFetch(url, opts));
  return () => { globalThis.fetch = realFetch; };
}

const jsonResponse = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

module.exports = { start, stubFetch, jsonResponse, realFetch, tmpDir };
