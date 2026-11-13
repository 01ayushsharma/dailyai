# Launch checklist

A checklist for the owner before going live. Nothing in this repository performs these steps: there are no deployment
scripts, and keys never go into the repository. Set the variables in the production environment (or its `.env`),
never in `.env.example`.

## Runtime

- [ ] `NODE_ENV=production` (the server refuses to start with `PAYMENT_MODE=mock` in production).
- [ ] `SITE_URL=https://your-domain` (used in emails, invoices, share links, the sitemap and canonical URLs; must be `https://` because session cookies are HTTPS-only in production).
- [ ] `HOST`: keep `127.0.0.1` behind a reverse proxy on the same machine. Use `HOST=0.0.0.0` only when something outside the process must reach it directly, e.g. a container with a published port (`docker run -e HOST=0.0.0.0 -p 3000:3000 ...`; the Dockerfile itself does not set it).
- [ ] `PORT` matches the proxy or container configuration.
- [ ] `SHOW_DEV_OTP=false` (it already defaults to false in production; the server warns if it is on).
- [ ] `ADMIN_EMAILS` lists only addresses you own (no `admin@dailyai.local`).
- [ ] Proxy hops: the app trusts exactly one proxy (`trust proxy = 1` in `server/app.js`); make sure that proxy sets `X-Forwarded-For` so rate limits see real client IPs.
- [ ] Start the app and read the startup log: no `WARN` lines should remain.

## Payments (Razorpay)

- [ ] `PAYMENT_MODE=razorpay`
- [ ] `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (test keys first, live keys at launch).
- [ ] `RAZORPAY_WEBHOOK_SECRET`, and a webhook in the Razorpay dashboard to `https://your-domain/api/webhooks/razorpay` for `payment.captured`, `order.paid` and `payment.failed`.
- [ ] Leave `RAZORPAY_API_BASE` unset (it exists only for tests).
- [ ] Make one real low-value purchase end to end, confirm access unlocks, the receipt email arrives and the invoice downloads, then mark it refunded and refund it in the dashboard.

## Messaging

- [ ] SMS for mobile sign-in: `SMS_PROVIDER=msg91` with `MSG91_AUTH_KEY` and `MSG91_OTP_TEMPLATE_ID` (DLT-approved template with `##OTP##`), or `SMS_PROVIDER=twilio` with `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM`.
- [ ] Email: `EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `EMAIL_FROM` on a verified sending domain (SPF/DKIM set up).
- [ ] Optional WhatsApp reminders: `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_REMINDER_TEMPLATE` (approved template with 4 body variables: name, session type, time, meeting link), `WHATSAPP_TEMPLATE_LANG`.
- [ ] `CONTACT_EMAIL`, `CONTACT_WHATSAPP`, `CONTACT_WHATSAPP_DISPLAY` replaced with real contact details (the site currently shows placeholders).
- [ ] Sign in with a real phone number and a real email address once each.

## Legal and business details

- [ ] Reviewed legal text in `content/legal/terms.md`, `privacy.md` and `refund.md` (until then the site shows its draft).
- [ ] `BUSINESS_NAME`, `BUSINESS_ADDRESS`, and `BUSINESS_GSTIN` with `GST_RATE` if GST-registered (invoices then become tax invoices).
- [ ] The privacy policy covers the analytics and advertising tags you enable.

## Domain and hosting

- [ ] DNS for the domain points at the host; HTTPS certificate in place and renewing automatically.
- [ ] Reverse proxy forwards to `HOST:PORT`, passes `X-Forwarded-For`/`X-Forwarded-Proto`, and allows request bodies of at least 200 KB (Razorpay webhooks).
- [ ] `ALLOWED_ORIGINS` only if another origin must make state-changing requests (normally empty).
- [ ] The process restarts on failure and on reboot (systemd, a container restart policy or your platform's equivalent); `SIGTERM` triggers a graceful shutdown.
- [ ] Health check on `GET /healthz`.
- [ ] `GOOGLE_FONTS=true` only if you want the Inter web font (it adds requests to Google; the CSP allows them only then).

## Data and backups

- [ ] `DB_FILE` on persistent storage (a volume, not the container's writable layer).
- [ ] `BACKUP_DIR` on persistent storage, `BACKUP_KEEP` set, and either `BACKUP_EVERY_HOURS` or a scheduled `npm run backup`.
- [ ] Backups copied off the machine (another disk, bucket or provider) on a schedule.
- [ ] A restore tested once: stop the app, copy a backup over `DB_FILE`, start it, sign in.
- [ ] `JOBS_ENABLED` left on in exactly one running instance (reminders and cleanup run in-process).

## Analytics and marketing

- [ ] Any of `PLAUSIBLE_DOMAIN`, `GA4_MEASUREMENT_ID`, `LINKEDIN_PARTNER_ID` (they load only after the visitor accepts the cookie banner; the CSP allows only the ones you set).
- [ ] `BRAND_NAME` final, and `npm run og-image` re-run if it changed.
- [ ] Submit `https://your-domain/sitemap.xml` in Google Search Console.

## Final checks

- [ ] `npm test` and `npm run test:e2e` pass on the release.
- [ ] Rate limits suit your traffic: `RATE_AUTH_REQUEST_PER_IP`, `RATE_AUTH_VERIFY_PER_IP`, `RATE_API_PER_IP`.
- [ ] `LOG_FORMAT=json` (the production default) feeds your log tool.
