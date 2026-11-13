# DailyAI: round 2 (brief for an AI coding agent)

## Context
DailyAI is an interview-prep site for aspiring GenAI engineers (free cheat sheets, paid handbooks and projects with lifetime access, bookable 1:1 calls). Round 1 is finished: payments (Razorpay code), messaging providers, admin panel, SEO, invoices, tests and more all exist (see `CHANGELOG.md` and `README.md`). Read both first, then `server/app.js`, `server/catalog.js` and `public/app.js` to get oriented.

Stack: Node 22 + Express 5, built-in `node:sqlite`, `marked`, vanilla ES-module SPA in `public/` (hash routing, no build step). `npm test` runs `node:test` tests; `npm run test:e2e` runs Playwright.

## Hard safety rules (this runs on an employer-managed laptop)
- **Local only.** Everything must run on `localhost`. Never deploy, publish, push to a remote, or create cloud resources.
- **Payments stay in mock mode.** Do not set `PAYMENT_MODE` to anything but `mock`, do not add real or test keys for Razorpay, MSG91, Twilio, Resend, WhatsApp, Plausible, GA4 or LinkedIn, and do not make outbound calls to any of those services (tests must use the existing fakes). Leave every key in `.env` and `.env.example` empty.
- **No hosting work.** Do not touch the Dockerfile, and do not add deployment configs or CI/CD pipelines.
- **No installs without asking.** Do not install global packages, do not add npm dependencies (including dev dependencies), and do not download browser binaries. For Playwright, use the already-installed Microsoft Edge or Chrome (`channel: 'msedge'` or `'chrome'`) instead of `npx playwright install`. If a task really needs a new dependency, skip it and say so in your report.
- **No system changes.** No scheduled tasks, services, registry or firewall edits, no admin-elevated commands, and no processes left running when you finish.
- **Do not change** prices, coupon values, legal wording or the meaning of existing content without asking. Do not invent testimonials, reviews, student counts or statistics anywhere.
- Match the existing code style and comment density. All dynamic text in the front end goes through the escaping `html` template tag. Prices come only from `server/catalog.js`.
- Never delete `data/dailyai.db` or `.env`; use throwaway databases for tests.

## Out of scope (the owner is not doing these now)
Expanding handbook chapters, real legal text, payment or messaging provider setup, hosting, Docker, domain, Postgres.

## Tasks (do them in this order)

### 1. Make the test suite trustworthy
- `test/booking.test.js` test "a booking made inside 24h does not trigger an instant 24 hours reminder" is flaky: `sendDueReminders()` counts every due booking in the shared test database, so bookings left by earlier tests are counted depending on the time of day. Make the test deterministic by asserting on that one booking's reminder flags and emails (or by isolating its data), without weakening what it checks. Do not change `sendDueReminders()` unless you find a real bug in it.
- Run `npm test` three times in a row and make sure it passes every time, then run `npm run test:e2e` with the installed browser and fix any real failures.

### 2. Safer local defaults
- `app.listen()` currently binds all network interfaces. Add a `HOST` setting (default `127.0.0.1`), pass it to `listen`, document it in `README.md` and `.env.example`, and log the URL accurately. Keep the `/healthz` check working.
- Add startup validation in `server/config.js` that warns clearly (not crashes) about risky combinations in development, such as admin emails left at `admin@dailyai.local`.
- Confirm no secret or key is ever written to logs, invoices or error responses; add a test for log redaction of OTPs and tokens if missing.

### 3. Interview practice features (the product's main value)
- **Flashcards from the interview chapters:** parse each handbook's "Interview Questions" chapter into question/answer cards. Add a practice mode in the reader and a "Practice" page: show the question, let the user reveal the answer, and self-grade "knew it / didn't". Respect access rules (only owned items; the first chapter preview stays public; cheat-sheet questions are free for signed-in users).
- **Spaced repetition:** store per-user card state in the database (simple Leitner boxes, with due dates), show "N cards due today" on the dashboard, and add a streak counter.
- **Self-test quiz history:** show past quiz attempts and scores per handbook on the dashboard.
- Add server tests for access control and scheduling, and one e2e flow.

### 4. Reader improvements
- Per-user bookmarks and private notes on a chapter (database-backed, owner-only, size-limited, escaped on output).
- Remember the reading position in a chapter and resume it.
- A print-friendly stylesheet for chapters and cheat sheets, and a "Download as PDF" button for free cheat sheets built with the existing `server/pdf.js` (no new dependencies).
- A table of contents for long chapters generated from headings, with working anchor links under hash routing.

### 5. Verified-buyer feedback (no fake content)
- Let users who own an item leave a 1-5 rating and short comment, one per user per item, editable. Show the average and count only when there are at least 5 ratings, and never display placeholder numbers. Admin can hide a comment. Include the data in the account export and deletion.

### 6. Account and session management
- A "Devices & sessions" section in Profile: list active sessions (created time, last used, approximate user agent), revoke one or all others. Store the user agent hash/summary only.
- Make the Profile page show notification preferences: opt out of reminder emails and newsletter (the server must honour them).

### 7. Admin analytics and tooling
- An overview with revenue and orders by day for the last 30 days, a simple sign-up to purchase funnel, top items, coupon usage, and UTM source breakdown. Render with inline SVG (no chart library).
- Admin audit log: record who granted or revoked access, marked refunds, changed coupons or slots; show it in the admin panel.
- A "dev tools" script (`npm run seed:dev`) that fills a throwaway or dev database with demo users, orders, bookings and progress, refusing to run when `NODE_ENV=production`; and `npm run reset:dev` that deletes only the dev database after a confirmation flag.

### 8. Performance and robustness
- Gzip/deflate compression using Node's built-in `zlib` (skip already-compressed files), sensible `Cache-Control` and ETags for `public/` assets, and long-cache fingerprinting or versioned query strings for JS/CSS.
- Pagination or limits on any endpoint that can return unbounded rows; indexes for the queries added in this round.
- Make front-end errors recoverable: a global error boundary message, retry buttons on failed fetches, and no silent failures.

### 9. Quality pass
- Review `server/` and `public/` for dead code, duplicated logic, inconsistent error messages and missing input validation; fix what you find without changing behaviour.
- Accessibility check by hand: keyboard-only walkthrough of home, item page, cart, sign-in, reader, dashboard and admin; fix focus order, labels and contrast problems.
- Mobile check at 360 px and 390 px widths for every page; fix overflow and tap targets.
- Make sure every user-facing string with a price or date uses the existing formatters, and that the site works with JavaScript errors in third-party scripts blocked (analytics off).

### 10. Project guides (not handbooks)
- Each project in `content/projects/` is about 500 words. Expand each into a complete build guide: prerequisites, folder layout, full working code for each step, expected output at each step, troubleshooting section, an architecture diagram in the existing `<figure class="diagram">` style, and a self-check checklist. Keep chapter 1 as the free preview and keep the "90-second pitch" labelled as an example with placeholders instead of invented numbers.
- Keep technical claims accurate; do not reference library APIs you are unsure of.

### 11. Documentation
- Add `docs/ARCHITECTURE.md` (modules, request flow, database tables, access rules, order lifecycle), `docs/ADMIN_GUIDE.md` (how to run day-to-day operations), and `docs/LAUNCH_CHECKLIST.md` (a checklist only: payments, messaging, legal, domain, hosting, backups, analytics, with the exact env vars; it must not perform any of these).
- Update `README.md`, `.env.example` and `CHANGELOG.md` (new 1.2.0 section with one entry per task above).

## Definition of done
- `npm test` passes three times in a row and `npm run test:e2e` passes with the installed browser.
- App runs with `npm start` on `127.0.0.1` only, in mock payment mode, with no outbound calls to third-party services.
- Nothing outside this project folder was modified, and no process is left running.
- Final report: what changed per task, what you skipped and why, and any decision you need from the owner.
