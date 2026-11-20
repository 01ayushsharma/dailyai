# DailyAI architecture

A single Node.js 22 process serves the API, the static front end and a few background jobs. Data lives in one SQLite
file accessed through the built-in `node:sqlite` module. There is no build step: the browser loads the ES modules in
`public/` directly.

```text
browser (hash-routed SPA, public/*.js) --HTTP--> Express 5 app (server/app.js) --> SQLite (data/dailyai.db)
                                                   |
                                                   +-- content/ (courses, cheat sheets, projects) loaded at startup
                                                   +-- in-process jobs: reminders, cleanup, backups (server/jobs.js)
```

## Server modules (`server/`)

| Module | Responsibility |
|---|---|
| `index.js` | Entry point: refuses unsafe production settings, logs config warnings, listens on `HOST:PORT`, starts jobs, graceful shutdown. |
| `config.js` | Loads `.env`, exposes every setting, and `configWarnings()` for risky-but-bootable combinations. |
| `app.js` | Builds the Express app: middleware order, routers, static files, page rendering, error handler, CSP. |
| `db.js` | Schema (`CREATE TABLE IF NOT EXISTS` plus `addColumn` migrations), indexes and the `tx()` helper. The only module that touches the engine. |
| `catalog.js` | Sections, items, prices, bundles, `quote()`, the `hasAccess()` rule, chapter parsing, headings/TOC, practice cards. |
| `access.js` | `chapterAccess()`: the single rule for who may read a chapter (reader, practice, notes). |
| `auth.js` | OTP login, sessions (public id, last used, device label), `attachUser`, `requireUser`/`requireAdmin`, linking a second contact. |
| `account.js` | Devices & sessions, notification preferences, data export, account deletion. |
| `store.js` | Catalog API, item and chapter endpoints, progress, quizzes, certificates, continue-reading, dashboard, contact, newsletter, legal text. |
| `reader.js` | Bookmarks, private notes and reading position per chapter; the free cheat-sheet PDF. |
| `practice.js` | Flashcard practice: sessions, grading, Leitner scheduling, streaks. |
| `ratings.js` | Verified-buyer ratings and their public summary. |
| `orders.js` | Quotes, orders, Razorpay verify and webhook, mock payments, `fulfillOrder()`, invoices. |
| `bookings.js` | 1:1 slots, bookings, `.ics` files, `sendDueReminders()`. |
| `admin.js` | Admin API: summary (with waitlists and placeholder contact settings), analytics, audit log, orders, users and access, calls, slots, messages, coupons, feedback, DSA data. |
| `coupons.js` | Database-backed coupons (`findCoupon` is passed into `quote()`). |
| `payments.js` | Razorpay order creation and signature checks. |
| `notify.js` | SMS / email / WhatsApp providers with a console fallback, and the email templates. |
| `roadmaps.js` | Roadmap topic library and roadmaps (stage > group > topic) loaded and validated at startup; progress, "follow", topic pages and the light topic list for search. |
| `waitlist.js` | "Notify me" lists for courses, modules and roadmap topics with no material yet (join, leave, admin counts). Nothing is emailed. |
| `dsa.js`, `dsa-data.js` | `dsa-data.js` loads and validates `content/dsa/*.json`, `companies.json` and `roles.json` (no Express, no database); `dsa.js` serves the list and problem pages and the admin coverage numbers. |
| `seo.js` | Server-rendered `<head>` tags per path, `sitemap.xml`, `robots.txt`, versioned asset URLs in the page. |
| `static.js` | `public/` files with ETags, gzip/deflate and versioned URLs; `compression()` for dynamic responses. |
| `pdf.js`, `invoice.js`, `certificate.js`, `sheetpdf.js` | Dependency-free PDF writer and the invoice, certificate and cheat-sheet layouts. |
| `logger.js` | Text/JSON logs with redaction of codes, tokens and secrets; one log line per request. |
| `ratelimit.js` | In-memory sliding-window limiter (per process). |
| `jobs.js`, `backup.js` | Reminder/cleanup/backup timers and the `VACUUM INTO` backup. |
| `time.js`, `errors.js` | IST day helpers and the `fail(status, message)` error helper. |

## Front end (`public/`)

| Module | Responsibility |
|---|---|
| `index.html` | Page shell; `seo.js` fills in meta tags, versioned asset URLs and the `<noscript>` summary. |
| `app.js` | Boot, hash router, global click actions, error boundary (`#app-error`), offline banner. |
| `lib.js` | Escaping `html` template tag, API client, state, cart, formatters (`money`, `fmtDate`, ...). |
| `ui.js` | Header, footer, dialogs with focus trapping, sign-in, cart drawer, checkout, booking. |
| `pages.js` | Page renderers: home, sections and the courses list, item page (with ratings), reader (tools, TOC, notes), quiz, dashboard, profile, contact, legal, global search. |
| `cards.js` | The shared course/project/cheat-sheet card, price block and Notify me button. |
| `roadmaps.js` | Roadmap list, roadmap (stages, collapsible groups, ticks, follow) and topic pages. |
| `bookmarks.js` | Bookmarks and notes pages. |
| `dsa.js` | DSA list with filters kept in the address, problem page, and the role, company and pattern views. |
| `practice.js` | Practice page and the flashcard component (also used by the reader's practice mode). |
| `admin.js` | Admin panel tabs and the inline SVG charts. |
| `consent.js` | Cookie banner; analytics load only after consent and only when configured. |

All dynamic text goes through the escaping `html` tag. The only `raw()` HTML is our own markdown content (chapters,
flashcards, legal text) rendered on the server.

## Request flow

1. `requestLogger` (one redacted log line per request), security headers with the CSP, `compression()`.
2. `GET /healthz` (database ping).
3. `POST /api/webhooks/razorpay` with a raw body parser (the signature covers the exact bytes).
4. JSON body parser (50 KB limit); `req.body` defaults to `{}`.
5. For `/api`: `Origin` check on state-changing requests and `Cache-Control: private, no-cache`.
6. `attachUser`: session cookie to `req.user` and `req.sessionId`; `last_used_at` is refreshed at most every 5 minutes.
7. Rate limits: a general per-IP API limit, and stricter limits on OTP request/verify.
8. Routers: auth, account, store, reader, ratings, orders, bookings, practice, admin; other `/api` paths get a 404.
9. `sitemap.xml`, `robots.txt`, static files from `public/`; every other GET renders the page shell with route-specific meta tags.
10. Error handler: 4xx messages are returned as written (body-parser messages are replaced); 5xx answer with a generic message and are logged.

## Database tables

| Table | Purpose |
|---|---|
| `users` | Account (email and/or phone, name, first-touch `utm`, `reminders` preference, `deleted_at` for anonymised accounts). |
| `otps` | Hashed one-time codes with attempts and expiry. |
| `sessions` | Hashed session tokens with a public id, created and last-used time, device label and user-agent hash. |
| `orders`, `order_items` | Orders (status, totals, coupon, provider references, utm) and their priced lines, including bundle credits. |
| `entitlements` | Lifetime access grants (`item` / `section` / `all`) from an order or a manual admin grant. |
| `progress`, `reading` | Completed chapters, and the last chapter opened per item (continue reading). |
| `chapter_state` | Per-user bookmark, private note and reading position for a chapter. |
| `quiz_attempts` | Every quiz attempt with its score. |
| `card_state`, `practice_days` | Flashcard Leitner state per card, and the days with practice (streaks). |
| `ratings` | Verified-buyer ratings (one per user per item) with a moderator `hidden` flag. |
| `bookings`, `slot_rules`, `blocked_dates` | 1:1 sessions, weekly availability (IST) and blocked days. |
| `messages`, `subscribers` | Contact-form messages (with replies) and the newsletter list. |
| `coupons` | Codes with percent, label, expiry, usage limit and an active flag. |
| `audit_log` | Admin actions: who, what, target, details, when. |
| `waitlist` | Notify-me requests (`course:<id>`, `module:<course>/<module>`, `topic:<id>`) per user. |
| `topic_progress` | Roadmap topics a learner ticked (a topic can also be done through its lessons). `users.roadmap_id` is the roadmap they follow. |

## Access rules

- **Cheat sheets** are free but need a signed-in user.
- **Paid items**: chapter 1 is a public preview; the other chapters need an entitlement for the item, its section or Pro, the all-access pass (`catalog.hasAccess`, `access.chapterAccess`).
- **Free courses** (`free: true` in `course.json`) behave like free items for access (a sign-in is enough) but are not cheat sheets: no PDF, no auto-flashcards, no certificate, and `quote()` rejects them so they can never be bought. Optional lessons and placement quizzes are left out of progress and the certificate (`requiredIds`/`isComplete` in `server/store.js`).
- **Shared modules** (`sharedFrom`) are resolved by the loader in `server/catalog.js`: the units read the source course's files, ids are prefixed with the module id, and access always follows the course being read.
- **Courses** (`content/courses/<id>/course.json`, see [CONTENT_GUIDE.md](CONTENT_GUIDE.md)) are modules -> chapters -> lessons/quizzes. Internally every written lesson or quiz is one entry in `item.chapters` (tagged with `type`, `module`, `group`, `free`), so progress, notes, bookmarks, practice cards and certificates work per lesson. `item.outline` carries the full structure, including lessons not written yet. Lessons in a free module only need a sign-in. Quiz lessons are graded by `POST /api/items/:id/chapters/:lesson/quiz`, which also marks the lesson complete.
- **Practice cards** come from the "Interview Questions" chapters and the Q&A cheat sheet and follow the chapter rule: owned courses only; cheat-sheet questions for any signed-in user.
- **Notes, bookmarks and reading position** need a signed-in user who can read the chapter, and are only returned to their author.
- **Ratings** need ownership through a paid order (manual grants do not count). The public average, count and comments appear only from 5 ratings up, and only ratings from people who still own the item count.
- **Admin** routes need an email listed in `ADMIN_EMAILS`.

## Order lifecycle

```text
cart -> POST /api/quote   (prices only from catalog.js; coupon and bundle credit applied)
     -> POST /api/orders  (status: created; a 100%-discounted order is fulfilled at once as provider "free")
        mock:     POST /api/orders/:id/pay-mock                                   -> fulfillOrder()
        razorpay: Checkout -> POST /api/orders/:id/verify (signature) or webhook  -> fulfillOrder()
created -> paid (the first fulfilment wins; replays change nothing) | failed (can be retried) | abandoned (after 24 h)
paid    -> refunded (admin; entitlements and confirmed bookings from that order are removed)
```

`fulfillOrder()` moves the order to `paid` and grants its entitlements in one transaction, then emails the receipt.
Call lines (`call:*`) become bookable session credits.

## Background jobs (`server/jobs.js`)

- Every minute, `sendDueReminders()` claims each 24 h / 1 h reminder in the database before sending it. It skips a stale 24 h reminder inside the last hour and respects the user's reminder preference.
- Every hour: expired sessions and day-old OTPs are deleted, and unpaid orders older than 24 hours are marked abandoned.
- Optionally, a backup every `BACKUP_EVERY_HOURS`.

## Caching and compression

- Pages link `/app.js?v=<version>` and `/styles.css?v=<version>`, and JS modules import each other with the same `?v=`. The version is a hash of every file in `public/`, so versioned files are served with `max-age=31536000, immutable`. Other files use ETags with `no-cache` (images: one day).
- Text files from `public/` and dynamic responses of 1 KB or more are gzip/deflate compressed with Node's `zlib`; images are not re-compressed.
- API responses are `private, no-cache`; downloads (invoices, certificates, exports, PDFs) are `private, no-store`.

## Security notes

- The server binds to `127.0.0.1` by default (`HOST`). Startup warnings flag placeholder admin emails, login codes or mock payments on a network-facing host, and similar risks.
- The CSP allows third-party hosts only for features that are switched on (Razorpay in razorpay mode, analytics when configured, Google Fonts when `GOOGLE_FONTS=true`).
- Logs never contain login codes, session tokens, provider keys or payment signatures (`logger.js` redaction).
- OTPs and session tokens are stored hashed; the session cookie is `HttpOnly`, `SameSite=Lax`, and `Secure` in production.

## Tests

- `npm test` (`node:test`): each test file starts the real app on a random port with a throwaway database in `.tmp/`. External providers are replaced with `stubFetch`; nothing leaves the machine.
- `npm run test:e2e` (Playwright with the installed Microsoft Edge): two app servers, with mock payments and with Razorpay mode against `e2e/fake-razorpay.js`, on ports 3100 and 3101 with throwaway databases.
