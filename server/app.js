const path = require('node:path');
const express = require('express');
const config = require('./config');
const auth = require('./auth');
const store = require('./store');
const reader = require('./reader');
const ratings = require('./ratings');
const orders = require('./orders');
const bookings = require('./bookings');
const practice = require('./practice');
const dsa = require('./dsa');
const admin = require('./admin');
const account = require('./account');
const seo = require('./seo');
const catalog = require('./catalog');
const roadmaps = require('./roadmaps');
const waitlist = require('./waitlist');
const { db } = require('./db');
const { rateLimit } = require('./ratelimit');
const { logger, requestLogger } = require('./logger');
const { createStatic, compression } = require('./static');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const { fail } = require('./errors');
const PARSER_ERRORS = {
  'entity.parse.failed': 'The request body is not valid JSON.',
  'entity.too.large': 'The request is too large.',
  'encoding.unsupported': 'Unsupported request encoding.',
  'charset.unsupported': 'Unsupported request charset.',
  'request.aborted': 'The request was interrupted. Please try again.',
};

// Content-Security-Policy: third-party hosts are only allowed for features that are actually switched on.
function buildCsp() {
  const a = config.analytics;
  const script = ["'self'"], connect = ["'self'"], img = ["'self'", 'data:'], frame = [];
  if (config.paymentMode === 'razorpay') {
    script.push('https://checkout.razorpay.com');
    connect.push('https://lumberjack.razorpay.com', 'https://api.razorpay.com');
    frame.push('https://api.razorpay.com', 'https://checkout.razorpay.com');
    img.push('https://*.razorpay.com');
  }
  if (a.plausibleDomain) { script.push('https://plausible.io'); connect.push('https://plausible.io'); }
  if (a.ga4Id) {
    script.push('https://www.googletagmanager.com');
    connect.push('https://www.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com');
    img.push('https://*.google-analytics.com');
  }
  if (a.linkedinPartnerId) { script.push('https://snap.licdn.com'); connect.push('https://px.ads.linkedin.com'); img.push('https://px.ads.linkedin.com'); }
  const fonts = config.googleFonts;
  return [
    "default-src 'self'",
    `script-src ${script.join(' ')}`,
    `style-src 'self' 'unsafe-inline'${fonts ? ' https://fonts.googleapis.com' : ''}`,
    `font-src 'self'${fonts ? ' https://fonts.gstatic.com' : ''}`,
    `img-src ${img.join(' ')}`,
    `connect-src ${connect.join(' ')}`,
    `frame-src ${frame.length ? frame.join(' ') : "'none'"}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

function securityHeaders(csp) {
  return (_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Content-Security-Policy': csp,
      ...(config.isProd ? { 'Strict-Transport-Security': 'max-age=15552000; includeSubDomains' } : {}),
    });
    next();
  };
}

// Blocks cross-site state-changing requests. Non-browser clients send no Origin and are allowed through
// (they cannot ride on a victim's cookies); browsers always send it on POST/PUT/PATCH/DELETE.
function originCheck(req, _res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const origin = req.get('origin');
  if (!origin) return req.get('sec-fetch-site') === 'cross-site' ? next(fail(403, 'Cross-site request blocked.')) : next();
  const allowed = new Set([new URL(config.siteUrl).origin, `${req.protocol}://${req.get('host')}`, ...config.allowedOrigins]);
  next(allowed.has(origin) ? undefined : fail(403, 'Cross-origin request blocked.'));
}

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  const assets = createStatic(PUBLIC_DIR);

  app.use(requestLogger);
  app.use(securityHeaders(buildCsp()));
  app.use(compression());

  app.get('/healthz', (_req, res) => {
    try {
      db.prepare('SELECT 1').get();
      res.json({ ok: true, uptime: Math.round(process.uptime()) });
    } catch {
      res.status(503).json({ ok: false });
    }
  });

  // The webhook needs the raw bytes for signature checking, so it is mounted before the JSON parser.
  app.post('/api/webhooks/razorpay', express.raw({ type: '*/*', limit: '200kb' }), orders.razorpayWebhook);

  app.use(express.json({ limit: '50kb' }));
  // Express 5 leaves req.body undefined when there is no JSON body; handlers validate fields, so give them an object.
  app.use((req, _res, next) => { if (!req.body || typeof req.body !== 'object') req.body = {}; next(); });
  app.use('/api', originCheck);
  // API responses are per-user: browsers may keep them but must revalidate, and shared caches must not store them.
  app.use('/api', (_req, res, next) => { res.set('Cache-Control', 'private, no-cache'); next(); });
  app.use(auth.attachUser);

  const limits = {
    api: rateLimit({ windowMs: 60_000, max: config.rateLimit.apiPerIp }),
    authRequest: rateLimit({ windowMs: 600_000, max: config.rateLimit.authRequestPerIp, message: 'Too many sign-in attempts from your network. Please try again in a few minutes.' }),
    authVerify: rateLimit({ windowMs: 600_000, max: config.rateLimit.authVerifyPerIp, message: 'Too many verification attempts from your network. Please try again in a few minutes.' }),
  };
  app.resetRateLimits = () => Object.values(limits).forEach((l) => l.reset());

  app.use('/api', limits.api);
  app.use('/api/auth/request', limits.authRequest);
  app.use('/api/me/link/request', limits.authRequest);
  app.use('/api/auth/verify', limits.authVerify);
  app.use('/api/me/link/verify', limits.authVerify);

  app.use('/api', auth.router);
  app.use('/api', account.router);
  app.use('/api', store.router);
  app.use('/api', reader.router);
  app.use('/api', ratings.router);
  app.use('/api', orders.router);
  app.use('/api', bookings.router);
  app.use('/api', practice.router);
  app.use('/api', waitlist.router);
  app.use('/api', roadmaps.router);
  app.use('/api', dsa.router);
  app.use('/api', admin.router);
  app.use('/api', (_req, _res, next) => next(fail(404, 'Not found.')));

  app.get('/sitemap.xml', (_req, res) => res.type('application/xml').send(seo.sitemap()));
  app.get('/robots.txt', (_req, res) => res.type('text/plain').send(seo.robots()));
  app.get('/index.html', (_req, res) => res.redirect(301, '/'));
  // Old links to archived or merged courses go to the course that now covers the topic (and /explore, /programs to their
  // new homes). /read/<old>/<lesson> opens that lesson in the new course when it was carried over under the same id.
  app.get(/^\/(item|read|quiz|practice)\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?(?:\/.*)?$/, (req, res, next) => {
    const [page, from, lesson] = [req.params[0], req.params[1], req.params[2]];
    const to = catalog.ARCHIVED_COURSES[from] || catalog.ARCHIVED_COURSE_IDS[from];
    if (!to || catalog.getItem(from) || !catalog.getItem(to)) return next();
    const carried = page === 'read' && lesson && catalog.getItem(to).chapters.some((c) => c.id === lesson);
    res.redirect(301, `${carried ? `/read/${to}/${lesson}` : `/item/${to}`}${req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''}`);
  });
  // Links to a module that was merged into another go to the module that now holds its lessons.
  app.get(/^\/item\/([a-z0-9-]+)\/([a-z0-9-]+)$/, (req, res, next) => {
    const to = catalog.MOVED_MODULES[req.params[0]]?.[req.params[1]];
    return to ? res.redirect(301, `/item/${req.params[0]}/${to}`) : next();
  });
  app.get('/explore', (_req, res) => res.redirect(301, '/section/cheatsheets'));
  app.get('/programs', (_req, res) => res.redirect(301, '/courses'));
  app.get(/^\/courses\/(?:free|paid)$/, (_req, res) => res.redirect(301, '/courses'));
  // Roadmap ids from the earlier course-level roadmaps still work.
  app.get(/^\/roadmaps\/([a-z0-9-]+)$/, (req, res, next) => {
    const to = roadmaps.aliasTo.get(req.params[0]);
    return to ? res.redirect(301, `/roadmaps/${to}`) : next();
  });
  app.use(assets.serve);
  // Single-page app: every other GET gets index.html with route-specific meta tags (client routing is hash based).
  app.get(/^(?!\/api\/).*/, (req, res) => res.set('Cache-Control', 'no-cache').type('html').send(seo.renderPage(req.path, assets.assetVersion())));

  // Express 5 forwards rejected promises from async handlers here. Only messages written for users are returned:
  // 5xx details stay in the (redacted) log, and body-parser errors are replaced because they quote the request body.
  app.use((err, req, res, _next) => {
    const status = err.status || 500;
    if (status >= 500) logger.error('unhandled error', { path: req.path, err: err.stack || String(err) });
    res.status(status).json({ error: status >= 500 ? 'Something went wrong. Please try again.' : PARSER_ERRORS[err.type] || err.message });
  });

  return app;
}

module.exports = { createApp, buildCsp, originCheck };
