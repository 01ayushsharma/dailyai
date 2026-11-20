const fs = require('node:fs');
const path = require('node:path');
const { defineConfig } = require('@playwright/test');

// Fresh database and a dedicated port for every run, with the dev conventions (mock payments, visible OTP).
// Courses come from test/fixtures/courses so the tests do not depend on course content that is still being written.
// The path is created once by the runner process; worker processes inherit it through the environment.
// Databases live in the project's .tmp/ folder; the previous run's files are removed when a new run starts
// (the servers still hold them open when the run ends).
if (!process.env.E2E_DB_FILE) {
  const tmp = path.join(__dirname, '.tmp');
  fs.mkdirSync(tmp, { recursive: true });
  for (const f of fs.readdirSync(tmp)) if (/^dailyai-e2e-/.test(f)) fs.rmSync(path.join(tmp, f), { force: true });
  process.env.E2E_DB_FILE = path.join(tmp, `dailyai-e2e-${Date.now()}.db`);
}
const dbFile = process.env.E2E_DB_FILE;

// DSA data with two fake companies, tags and patterns so the company, role and pattern views have something to show.
// The shipped content/dsa has no company data; this copy lives in .tmp/ and is only used by these test servers.
const dsaDir = path.join(__dirname, '.tmp', 'dsa-e2e');
fs.mkdirSync(dsaDir, { recursive: true });
for (const f of ['core.json', 'python.json', 'roles.json']) fs.copyFileSync(path.join(__dirname, 'content', 'dsa', f), path.join(dsaDir, f));
fs.writeFileSync(path.join(dsaDir, 'companies.json'), JSON.stringify({ companies: [{ id: 'acme', name: 'Acme', letter: 'A', color: '#336699' }, { id: 'globex', name: 'Globex' }] }));
fs.writeFileSync(path.join(dsaDir, 'tags.json'), JSON.stringify([
  { id: 'two-sum', companies: [{ company: 'acme', year: 2025, source: 'Fixture note A', role: 'ai-engineer' }, { company: 'globex', year: 2024, source: 'Fixture note G' }] },
  { id: 'valid-parentheses', companies: [{ company: 'acme', year: 2023, source: 'Fixture note B' }] },
  { id: 'group-anagrams', companies: [{ company: 'globex', year: 2025, source: 'Fixture note C' }] },
  { id: 'number-of-islands', companies: [{ company: 'acme', year: 2024, source: 'Fixture note D' }, { company: 'acme', year: 2025, source: 'Fixture note E' }] },
  { id: 'longest-substring-without-repeating-characters', patterns: ['sliding-window'] },
  { id: 'minimum-window-substring', patterns: ['sliding-window'], roles: ['data-scientist'] },
]));

const common = {
  NODE_ENV: 'development', SHOW_DEV_OTP: 'true', JOBS_ENABLED: 'false', LOG_LEVEL: 'silent',
  RATE_AUTH_REQUEST_PER_IP: '500', RATE_AUTH_VERIFY_PER_IP: '500', RATE_API_PER_IP: '100000',
  COURSES_DIR: path.join(__dirname, 'test', 'fixtures', 'courses'),
  ROADMAPS_FILE: path.join(__dirname, 'test', 'fixtures', 'roadmaps.json'),
  ROADMAP_TOPICS_FILE: path.join(__dirname, 'test', 'fixtures', 'roadmap-topics.json'),
  DSA_DIR: dsaDir,
};
const server = 'node --disable-warning=ExperimentalWarning server/index.js';
// The main test server still has the placeholder contact details (so they must be hidden); the second one has real-looking ones.
const placeholderContact = { CONTACT_EMAIL: 'hello@dailyai.example', CONTACT_WHATSAPP: '919999999999', CONTACT_WHATSAPP_DISPLAY: '+91 99999 99999' };
const realContact = { CONTACT_EMAIL: 'support@acme-learning.in', CONTACT_WHATSAPP: '919812345678', CONTACT_WHATSAPP_DISPLAY: '+91 98123 45678' };

module.exports = defineConfig({
  testDir: 'e2e',
  timeout: 45_000,
  workers: 1,
  reporter: 'list',
  // Uses the locally installed Microsoft Edge (no `npx playwright install` needed). Set PW_CHANNEL=chrome to use Chrome instead.
  use: { baseURL: 'http://localhost:3100', channel: process.env.PW_CHANNEL || 'msedge', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: [
    {
      // main app: mock payments
      command: server, url: 'http://localhost:3100/healthz', reuseExistingServer: false,
      env: { ...common, PORT: '3100', SITE_URL: 'http://localhost:3100', DB_FILE: dbFile, PAYMENT_MODE: 'mock', ADMIN_EMAILS: 'admin@e2e.local,admin2@e2e.local,admin3@e2e.local,admin4@e2e.local,admin5@e2e.local,admin6@e2e.local', ...placeholderContact },
    },
    { command: 'node e2e/fake-razorpay.js', url: 'http://127.0.0.1:3199/health', reuseExistingServer: false },
    {
      // second app: Razorpay mode against the fake gateway API
      command: server, url: 'http://localhost:3101/healthz', reuseExistingServer: false,
      env: {
        ...common, PORT: '3101', SITE_URL: 'http://localhost:3101', DB_FILE: dbFile.replace('.db', '-rzp.db'), PAYMENT_MODE: 'razorpay',
        RAZORPAY_KEY_ID: 'rzp_test_e2e', RAZORPAY_KEY_SECRET: 'e2e_secret', RAZORPAY_WEBHOOK_SECRET: 'e2e_hook', RAZORPAY_API_BASE: 'http://127.0.0.1:3199', ...realContact,
      },
    },
  ],
});
