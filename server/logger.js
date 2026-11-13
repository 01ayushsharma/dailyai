const config = require('./config');

// ------------------------------------------------------------------ redaction
// Secrets never reach the logs: values under sensitive keys are masked, and login codes, Bearer/Basic credentials,
// session cookies, long hex tokens, JWTs and the configured provider secrets are masked inside any text.
// (In development the login code is shown in the browser instead; see SHOW_DEV_OTP.)
const MASK = '[redacted]';
const SECRET_KEY = /(secret|token|password|passwd|apikey|authkey|authorization|cookie|signature|otp)$/;
const isSecretKey = (key) => {
  const k = String(key).toLowerCase().replace(/[^a-z]/g, '');
  return SECRET_KEY.test(k) || k === 'sid' || k === 'code' || k === 'auth';
};

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let secretValues; // built on first use from the provider secrets in config
function configuredSecrets() {
  if (secretValues === undefined) {
    const values = [config.razorpay.keySecret, config.razorpay.webhookSecret, config.msg91.authKey, config.twilio.authToken, config.resend.apiKey, config.whatsapp.token]
      .filter((v) => v && v.length >= 6);
    secretValues = values.length ? new RegExp(values.map(escapeRe).join('|'), 'g') : null;
  }
  return secretValues;
}

function redactText(text) {
  const out = String(text)
    .replace(/((?:code|otp|passcode)\b[^\d\n]{0,20})\d{4,8}\b/gi, '$1******')
    .replace(/\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]{6,}/g, `$1 ${MASK}`)
    .replace(/\b(sid=)[^;\s"']+/g, `$1${MASK}`)
    .replace(/\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g, MASK)
    .replace(/\b[0-9a-f]{32,}\b/gi, MASK)
    .replace(/\bre_[A-Za-z0-9_]{12,}/g, MASK);
  const secrets = configuredSecrets();
  return secrets ? out.replace(secrets, MASK) : out;
}

function redact(value, key) {
  if (key !== undefined && isSecretKey(key) && value != null && value !== '') return MASK;
  if (typeof value === 'string') return redactText(value);
  if (Array.isArray(value)) return value.map((v) => redact(v));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, redact(v, k)]));
  return value;
}

// One JSON object per line in production (easy to ship to any log tool); readable text in dev.
function write(level, msg, fields = {}) {
  if (process.env.LOG_LEVEL === 'silent') return;
  const out = level === 'error' ? console.error : console.log;
  const text = redactText(msg);
  const safe = redact(fields);
  if (config.logFormat === 'json') {
    out(JSON.stringify({ ts: new Date().toISOString(), level, msg: text, ...safe }));
  } else {
    const extra = Object.keys(safe).length ? ' ' + JSON.stringify(safe) : '';
    out(`${new Date().toISOString().slice(11, 19)} ${level.toUpperCase()} ${text}${extra}`);
  }
}

const logger = {
  info: (msg, fields) => write('info', msg, fields),
  warn: (msg, fields) => write('warn', msg, fields),
  error: (msg, fields) => write('error', msg, fields),
};

// Express middleware: one line per finished request.
function requestLogger(req, res, next) {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const route = req.originalUrl.split('?')[0];
    if (route === '/healthz') return;
    logger.info('request', {
      method: req.method,
      path: route,
      status: res.statusCode,
      ms: Math.round(Number(process.hrtime.bigint() - start) / 1e5) / 10,
      ip: req.ip,
      user: req.user?.id,
    });
  });
  next();
}

module.exports = { logger, requestLogger, redact, redactText };
