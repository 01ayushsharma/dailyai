const fs = require('node:fs');
const path = require('node:path');

// Tiny .env loader so we don't need a dependency.
const envFile = path.join(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const env = process.env;
const isProd = env.NODE_ENV === 'production';
const num = (v, d) => (v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : d);
const list = (v) => (v || '').split(',').map((s) => s.trim()).filter(Boolean);
const port = num(env.PORT, 3000);

const config = {
  isProd,
  port,
  // Network interface to listen on. 127.0.0.1 keeps the app private to this machine; use 0.0.0.0 only
  // when something else (a reverse proxy, a container port mapping) must reach it from outside.
  host: env.HOST || '127.0.0.1',
  brand: env.BRAND_NAME || 'DailyAI',
  siteUrl: (env.SITE_URL || `http://localhost:${port}`).replace(/\/+$/, ''),
  dbFile: env.DB_FILE || path.join(__dirname, '..', 'data', 'dailyai.db'),
  roadmapsFile: env.ROADMAPS_FILE ? path.resolve(env.ROADMAPS_FILE) : path.join(__dirname, '..', 'content', 'roadmaps.json'),
  roadmapTopicsFile: env.ROADMAP_TOPICS_FILE ? path.resolve(env.ROADMAP_TOPICS_FILE) : path.join(__dirname, '..', 'content', 'roadmap-topics.json'),
  // Folder with the DSA problem files, companies.json and roles.json (default content/dsa).
  dsaDir: env.DSA_DIR ? path.resolve(env.DSA_DIR) : path.join(__dirname, '..', 'content', 'dsa'),
  // Inter from Google Fonts. Off by default so local pages make no third-party requests (the system font is used).
  googleFonts: env.GOOGLE_FONTS === 'true',

  // Contact details shown on the site. Replace with real ones before launch.
  contact: {
    email: env.CONTACT_EMAIL || 'hello@dailyai.example',
    whatsapp: (env.CONTACT_WHATSAPP || '919999999999').replace(/\D/g, ''),
    whatsappDisplay: env.CONTACT_WHATSAPP_DISPLAY || '+91 99999 99999',
  },

  // Legal entity shown in the footer, legal pages and invoices. GST lines appear on invoices only when gstin is set.
  business: {
    name: env.BUSINESS_NAME || '',
    address: env.BUSINESS_ADDRESS || '',
    gstin: env.BUSINESS_GSTIN || '',
    gstRate: num(env.GST_RATE, 18), // percent; prices are treated as GST-inclusive
  },

  // In dev, OTPs are echoed back to the browser so you can log in without SMS/email set up.
  showDevOtp: env.SHOW_DEV_OTP ? env.SHOW_DEV_OTP === 'true' : !isProd,
  // 'mock' = fake checkout that marks orders paid instantly (never in production). 'razorpay' = real gateway.
  paymentMode: env.PAYMENT_MODE || 'mock',
  razorpay: {
    keyId: env.RAZORPAY_KEY_ID || '',
    keySecret: env.RAZORPAY_KEY_SECRET || '',
    webhookSecret: env.RAZORPAY_WEBHOOK_SECRET || '',
    apiBase: (env.RAZORPAY_API_BASE || 'https://api.razorpay.com').replace(/\/+$/, ''), // override only for tests
  },
  adminEmails: list(env.ADMIN_EMAILS).map((s) => s.toLowerCase()),

  // Messaging providers. Each falls back to console logging when its keys are missing.
  smsProvider: (env.SMS_PROVIDER || '').toLowerCase(), // 'msg91' | 'twilio' | '' (console)
  msg91: { authKey: env.MSG91_AUTH_KEY || '', otpTemplateId: env.MSG91_OTP_TEMPLATE_ID || '' },
  twilio: { accountSid: env.TWILIO_ACCOUNT_SID || '', authToken: env.TWILIO_AUTH_TOKEN || '', from: env.TWILIO_FROM || '' },
  emailProvider: (env.EMAIL_PROVIDER || '').toLowerCase(), // 'resend' | '' (console)
  resend: { apiKey: env.RESEND_API_KEY || '', from: env.EMAIL_FROM || '' },
  whatsapp: {
    token: env.WHATSAPP_TOKEN || '',
    phoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID || '',
    reminderTemplate: env.WHATSAPP_REMINDER_TEMPLATE || '', // approved template with 4 body variables
    templateLang: env.WHATSAPP_TEMPLATE_LANG || 'en',
  },

  // Analytics (loaded only after the visitor accepts the cookie banner).
  analytics: {
    plausibleDomain: env.PLAUSIBLE_DOMAIN || '',
    ga4Id: env.GA4_MEASUREMENT_ID || '',
    linkedinPartnerId: env.LINKEDIN_PARTNER_ID || '',
  },

  rateLimit: {
    authRequestPerIp: num(env.RATE_AUTH_REQUEST_PER_IP, 10), // per 10 minutes
    authVerifyPerIp: num(env.RATE_AUTH_VERIFY_PER_IP, 30), // per 10 minutes
    apiPerIp: num(env.RATE_API_PER_IP, 300), // per minute
  },
  allowedOrigins: list(env.ALLOWED_ORIGINS),
  logFormat: env.LOG_FORMAT || (isProd ? 'json' : 'text'),
  backup: {
    dir: env.BACKUP_DIR || path.join(__dirname, '..', 'backups'),
    everyHours: num(env.BACKUP_EVERY_HOURS, 0), // 0 = only via `npm run backup`
    keep: num(env.BACKUP_KEEP, 14),
  },
  jobsEnabled: env.JOBS_ENABLED !== 'false',

  otpTtlMs: 10 * 60 * 1000,
  sessionTtlMs: 30 * 24 * 60 * 60 * 1000,
};

// ------------------------------------------------------------------ startup checks
const isLoopback = (host) => /^(localhost|127(\.\d{1,3}){3}|::1|\[::1\])$/i.test(host);
const PLACEHOLDER_EMAIL = /@(?:[^@]+\.)?(?:local|localhost|test|invalid|example|example\.(?:com|org|net))$/i;
const insideDir = (file, dir) => { const rel = path.relative(dir, path.resolve(file)); return !!rel && !rel.startsWith('..') && !path.isAbsolute(rel); };

// Contact values that still look like the placeholders from .env.example (an example/test domain, a number made of repeated digits).
// The site hides contact links that use them; the names are listed in the startup warnings and the admin summary.
const PLACEHOLDER_PHONE = /^(?:\d*(\d)\1{7,}\d*)?$/;
function contactPlaceholders(contact) {
  const out = [];
  if (!contact.email || PLACEHOLDER_EMAIL.test(contact.email)) out.push('CONTACT_EMAIL');
  if (PLACEHOLDER_PHONE.test(contact.whatsapp || '')) out.push('CONTACT_WHATSAPP');
  if (PLACEHOLDER_PHONE.test(String(contact.whatsappDisplay || '').replace(/\D/g, ''))) out.push('CONTACT_WHATSAPP_DISPLAY');
  return out;
}

// What the browser may show: a value that is still a placeholder becomes null.
function publicContact(contact = config.contact) {
  const bad = contactPlaceholders(contact);
  const whatsapp = bad.includes('CONTACT_WHATSAPP') ? null : contact.whatsapp;
  return {
    email: bad.includes('CONTACT_EMAIL') ? null : contact.email,
    whatsapp,
    whatsappDisplay: whatsapp && !bad.includes('CONTACT_WHATSAPP_DISPLAY') ? contact.whatsappDisplay : (whatsapp ? `+${whatsapp}` : null),
  };
}

// Risky but bootable combinations. index.js logs each one as a warning at startup (it never refuses to start
// because of them); a few truly unsafe production settings are refused separately in index.js.
function configWarnings(c = config) {
  const out = [];
  const exposed = !isLoopback(c.host);
  const placeholders = c.adminEmails.filter((e) => PLACEHOLDER_EMAIL.test(e));
  if (placeholders.length) {
    out.push(`ADMIN_EMAILS still contains placeholder address(es) (${placeholders.join(', ')}). ${c.showDevOtp ? 'With SHOW_DEV_OTP=true anyone who can open this site can sign in as them and use the admin panel. ' : ''}Replace them with addresses you own before sharing the site.`);
  }
  const stillPlaceholders = c.contact ? contactPlaceholders(c.contact) : [];
  if (stillPlaceholders.length) out.push(`${stillPlaceholders.join(', ')} still ${stillPlaceholders.length === 1 ? 'has its' : 'have their'} placeholder value from .env.example, so the site hides the matching contact links (footer, contact page, WhatsApp button). Set real values in .env.`);
  if (c.showDevOtp && exposed) out.push(`SHOW_DEV_OTP=true while HOST=${c.host}: login codes are shown to anyone on your network, so they can sign in as any user. Use HOST=127.0.0.1 for local development or set SHOW_DEV_OTP=false.`);
  if (c.paymentMode === 'mock' && exposed) out.push(`PAYMENT_MODE=mock while HOST=${c.host}: anyone who can reach this server can unlock paid content without paying.`);
  if (c.isProd && c.showDevOtp) out.push('SHOW_DEV_OTP is on in production: login codes are returned by the API.');
  if (!['mock', 'razorpay'].includes(c.paymentMode)) out.push(`PAYMENT_MODE=${c.paymentMode} is not recognised, so checkout cannot take payments. Use mock (development) or razorpay.`);
  if (c.isProd && c.siteUrl.startsWith('http://')) out.push('SITE_URL uses http:// in production. Session cookies are HTTPS-only there, so nobody could stay signed in.');
  let site = null;
  try { site = new URL(c.siteUrl); } catch { out.push(`SITE_URL (${c.siteUrl}) is not a valid URL such as http://localhost:3000.`); }
  const sitePort = site && Number(site.port || (site.protocol === 'https:' ? 443 : 80));
  if (site && !c.isProd && isLoopback(site.hostname) && sitePort !== c.port) {
    out.push(`SITE_URL (${c.siteUrl}) does not match PORT=${c.port}, so links in emails, invoices and share buttons point to the wrong address.`);
  }
  const publicDir = path.join(__dirname, '..', 'public');
  if (insideDir(c.dbFile, publicDir)) out.push('DB_FILE is inside public/, so anyone could download the database. Move it out of public/.');
  if (insideDir(c.backup.dir, publicDir)) out.push('BACKUP_DIR is inside public/, so anyone could download the backups. Move it out of public/.');
  for (const [name, value] of [['RATE_AUTH_REQUEST_PER_IP', c.rateLimit.authRequestPerIp], ['RATE_AUTH_VERIFY_PER_IP', c.rateLimit.authVerifyPerIp], ['RATE_API_PER_IP', c.rateLimit.apiPerIp]]) {
    if (!(value > 0)) out.push(`${name}=${value} blocks every matching request. Use a positive number.`);
  }
  return out;
}

config.configWarnings = configWarnings;
config.contactPlaceholders = contactPlaceholders;
config.publicContact = publicContact;
config.isLoopback = isLoopback;
module.exports = config;
