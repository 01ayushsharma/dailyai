const config = require('./config');
const { logger } = require('./logger');
const { db } = require('./db');
const { createApp } = require('./app');
const { startJobs } = require('./jobs');
const { providerStatus } = require('./notify');

// Refuse to boot in configurations that would give products away or lock customers out.
if (config.isProd && config.paymentMode === 'mock') {
  logger.error('PAYMENT_MODE=mock is not allowed with NODE_ENV=production (it unlocks everything for free).');
  process.exit(1);
}
if (config.paymentMode === 'razorpay' && !(config.razorpay.keyId && config.razorpay.keySecret && config.razorpay.webhookSecret)) {
  logger.error('PAYMENT_MODE=razorpay needs RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET.');
  process.exit(1);
}

const app = createApp();
for (const warning of config.configWarnings()) logger.warn(warning);

const server = app.listen(config.port, config.host, () => {
  const providers = providerStatus();
  const { address, port, family } = server.address();
  const url = `http://${family === 'IPv6' ? `[${address}]` : address}:${port}`;
  logger.info(`${config.brand} listening on ${url}${config.isLoopback(address) ? ' (this computer only)' : ''}`, {
    siteUrl: config.siteUrl, payments: config.paymentMode, devOtpShown: config.showDevOtp, sms: providers.sms, email: providers.email, whatsapp: providers.whatsapp,
    admins: config.adminEmails.length,
  });
  if (config.isProd && (providers.sms === 'console' || providers.email === 'console')) logger.warn('SMS/email provider not configured: messages are only logged.');
});
server.on('error', (err) => {
  logger.error(err.code === 'EADDRINUSE' ? `Port ${config.port} on ${config.host} is already in use. Stop the other process or set PORT.` : 'server failed to start', { err: err.message });
  process.exit(1);
});

const stopJobs = config.jobsEnabled ? startJobs() : () => {};

// Stop accepting connections, let in-flight requests finish, then close the database.
let closing = false;
function shutdown(signal) {
  if (closing) return;
  closing = true;
  logger.info('shutting down', { signal });
  stopJobs();
  const force = setTimeout(() => process.exit(1), 10_000);
  force.unref();
  server.close(() => {
    try { db.close(); } catch { /* already closed */ }
    process.exit(0);
  });
  server.closeIdleConnections?.();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
