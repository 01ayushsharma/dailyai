# DailyAI: remaining work (brief for an AI coding agent)

## Context
DailyAI is a subscription-style interview-prep site for aspiring GenAI engineers. Users sign in with phone or email OTP, read free cheat sheets, buy lifetime access to handbooks (₹299 each, ₹999 for all 8) and projects (₹199 each, ₹699 for all 6), buy the Full Course (₹1,499), and buy 1:1 call sessions they then book into a slot. The MVP works end to end but payments, SMS and email are simulated.

Stack: Node 22 + Express 5, built-in `node:sqlite`, `marked` for markdown, vanilla ES-module SPA in `public/` (hash routing, no build step). Run with `npm install && npm start` (http://localhost:3000). Read `README.md` first.

Key files:
- `server/catalog.js`: sections, items, prices, bundles, coupons, `quote()` pricing, access rules. Single source of truth for prices.
- `server/store.js`: catalog, content gating, cart quote, orders, `fulfillOrder()`, dashboard, bookings, contact, admin API.
- `server/auth.js`: OTP login, sessions, linking a second contact.
- `server/notify.js`: dummy SMS/email senders (console.log only).
- `server/db.js`: SQLite schema. `server/config.js`: `.env` loader.
- `public/lib.js`, `ui.js`, `pages.js`, `app.js`: front end. All dynamic text goes through the escaping `html` template tag; keep it that way.
- `content/<section>/<item-id>.md`: course content. Each top-level `# Heading` is a chapter; the first chapter of paid items is the free preview.

## Rules
- Match the existing code style, comment density and naming. No new framework or build step unless a task below says so.
- Never trust client-sent prices. Prices come only from `server/catalog.js`.
- Keep `PAYMENT_MODE=mock` and `SHOW_DEV_OTP=true` working for local dev.
- Do not hard-code secrets; add every new setting to `server/config.js` and document it in `README.md`.
- Add tests for new logic. After each task, run the app and verify it in a browser.
- Do not invent testimonials, reviews or student counts anywhere in the UI.

## Tasks (in priority order)

### 1. Real payments (Razorpay)
- In `POST /api/orders`, when `PAYMENT_MODE=razorpay`, create a Razorpay order (amount in paise) and return `{orderId, razorpayOrderId, keyId, total}`.
- Front end: load Razorpay Checkout in `openPayment()` (`public/ui.js`) and open it with the returned order.
- Add `POST /api/orders/:id/verify` (check the payment signature) and `POST /api/webhooks/razorpay` (verify the webhook signature on the raw body). Both call `fulfillOrder()`, which must stay idempotent.
- Handle failed or abandoned payments, and keep the mock path for local dev.
- Acceptance: a test-mode payment unlocks access; replaying the webhook does not double-grant; a tampered signature is rejected.

### 2. Real OTP SMS and email
- Implement `server/notify.js` with MSG91 (or Twilio) for SMS and Resend (or SES) for email, chosen by env vars. Keep the console fallback when no keys are set.
- Send emails for: purchase receipt, booking confirmation, booking cancellation, contact-form notification to the owner.
- Acceptance: with `SHOW_DEV_OTP=false` the code is never returned by the API.

### 3. 1:1 call fulfilment
- Bookings currently say "meeting link will be shared later". Add a `meeting_link` the admin can set per booking and show it in the user's dashboard and confirmation email.
- Admin: mark a booking done or no-show, add notes, change the link. Add a `.ics` calendar download for the user.
- Admin can configure available slots (replace the hard-coded `SLOT_HOURS` in `server/store.js`) and block dates.
- Send a reminder email (and WhatsApp message if the Cloud API is configured) 24h and 1h before a session.

### 4. Admin panel upgrades (`#/admin`)
- Manually grant or revoke access for a user (support, refunds), and mark an order refunded (revoking the matching entitlement).
- Reply to contact messages and mark them handled. Search and paginate users and orders. Export orders to CSV.
- Manage coupons from the database instead of the hard-coded `COUPONS` object (code, percent, expiry, usage limit).

### 5. Fair bundle upgrades
- If a user already owns some single items in a section and buys that section bundle, subtract what they have already paid for those items (never below zero). Implement in `quote()` in `server/catalog.js`, show the credit as a line in the cart, and cover it with tests.

### 6. Content quality
- Chapters are short drafts (about 150-250 words, "1 min read"). Expand each handbook chapter into a proper lesson, targeting 15-40 minutes of reading for the main chapters. Keep the final "Interview Questions" chapter and grow it to 15+ questions with strong model answers.
- Add diagrams (inline SVG or Mermaid) for RAG, the agent loop, MCP architecture and LoRA.
- Add a short quiz (5 questions) at the end of each handbook, with progress saved in the database.
- Add 3-5 more cheat sheets (for example vector DBs, evaluation, prompt-injection defence, LangGraph).
- Make the "minutes" estimate realistic once chapters are longer.

### 7. Production hardening
- Add per-IP rate limiting for `/api/auth/request` and `/api/auth/verify` (the current limits are per identifier only), and a general API limiter.
- Add security headers including a Content-Security-Policy, check `Origin` on state-changing requests, and expire old sessions and OTP rows with a cleanup job.
- Add structured request logging, graceful shutdown, a `/healthz` endpoint, a Dockerfile, and a scheduled SQLite backup script.
- `node:sqlite` is experimental. Either keep it behind a small data-access layer or provide a Postgres option, and document the choice.
- Add an automated test suite (unit tests for `quote()`, OTP, access rules and booking; a Playwright end-to-end test for the signup, buy and read flow).

### 8. SEO and LinkedIn marketing
- Hash routing is invisible to crawlers and link previews. Add pre-rendered or server-rendered meta tags (title, description, Open Graph, Twitter card) for the home page, section pages and item pages, plus a 1200x630 share image. Add `sitemap.xml`, `robots.txt` and per-route `document.title`.
- Add privacy-friendly analytics (Plausible or GA4) and the LinkedIn Insight Tag behind a cookie-consent banner. Capture `utm_*` parameters on first visit and store them on the user and order.
- Add an email-capture or newsletter option and a "share this cheat sheet" button.

### 9. Compliance (India)
- Collect business name, address and GSTIN in config and show them in the footer and legal pages. Generate a PDF invoice per paid order (with GST breakdown if applicable) and make it downloadable from the dashboard.
- Add account deletion and data export. Replace the draft legal text with reviewed text (the owner will supply it).

### 10. Polish
- Accessibility pass (focus trapping in modals and the cart drawer, keyboard navigation, contrast, ARIA).
- Course search and filtering, "continue where you left off" on the home page for signed-in users, completion certificates (PDF) for finished handbooks.
- Loading and error states for every page, and a friendly offline message.

## Definition of done
All tasks above implemented or explicitly deferred with a reason, tests passing, `README.md` updated with setup steps and every env var, and a short CHANGELOG entry per task.
