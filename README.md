# DailyAI

Interview-prep platform for aspiring GenAI engineers: free cheat sheets, paid courses (modules, chapters, lessons and quizzes) and projects (lifetime access), and bookable 1:1 calls.

Stack: Node 22 + Express 5, built-in `node:sqlite`, `marked`, and a vanilla ES-module SPA in `public/` (hash routing, no build step).

## Run it

```bash
npm install
npm start          # http://localhost:3000 (listens on 127.0.0.1 only)
npm test           # unit + integration tests (node:test)
npm run test:e2e   # Playwright end-to-end tests in the installed Microsoft Edge (PW_CHANNEL=chrome for Chrome)
```

Needs Node 22.5+. The database is created at `data/dailyai.db` on first run. Copy `.env.example` to `.env` to change settings. The end-to-end tests use the Edge or Chrome already installed on the machine, so no browser download is needed.

**Dev behaviour (default):** the server listens on `127.0.0.1` only; login codes are shown on screen (`SHOW_DEV_OTP=true`) but never written to the logs; checkout is a simulated "mock" gateway (nothing is charged); SMS and email are printed to the console (with codes masked); and any email listed in `ADMIN_EMAILS` can open `#/admin`. Pages make no third-party requests unless you configure analytics or `GOOGLE_FONTS=true`. At startup the server prints a `WARN` line for each risky setting it finds (for example the placeholder admin email).

**Demo data:** `npm run seed:dev` fills a separate database (`data/dailyai-dev.db`) with demo users, orders, bookings and progress; `npm run start:dev-db` runs the app on it and `npm run reset:dev -- --yes` deletes it. These commands never touch `data/dailyai.db` and refuse to run with `NODE_ENV=production`.

More documentation: [Architecture](docs/ARCHITECTURE.md) · [Content guide](docs/CONTENT_GUIDE.md) · [Admin guide](docs/ADMIN_GUIDE.md) · [Launch checklist](docs/LAUNCH_CHECKLIST.md).

## Where to change things

| What | Where |
|---|---|
| Prices, bundles, sections, items, 1:1 call types | `server/catalog.js` |
| Coupons, booking slots, blocked dates | Admin panel (`#/admin/coupons`, `#/admin/slots`), stored in the database |
| Courses: outline (modules -> chapters -> lessons/quizzes), lesson text, lesson quizzes, final quiz | `content/courses/<course-id>/` - see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) |
| Cheat sheet and project text (each `# Heading` = one chapter, first chapter = free preview) | `content/<section>/<item-id>.md` |
| Practice flashcards (generated from `**Q1. ...**` lines in "Interview Questions" chapters and `1. **Question?** answer` lines in cheat sheets) | the same markdown files |
| Roadmaps: topic library and the roadmaps built from it | `content/roadmap-topics.json` and `content/roadmaps.json`, validated at startup (see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)) |
| DSA problems, companies, roles, company tags | `content/dsa/*.json`, `companies.json`, `roles.json`, `company-tags.csv` + `npm run import:companies` (see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)) |
| Which courses exist, their order, archived-course redirects, cheat sheet to course links | `server/catalog.js` (`COURSE_ORDER`, `ARCHIVED_COURSES`, `ARCHIVED_COURSE_IDS`, `RELATED_COURSE`) |
| Content status of every module | `node scripts/content-status.js` writes `content/CONTENT_PROGRESS.md` |
| Reviewed legal text | `content/legal/{terms,privacy,refund}.md` (see below) |
| Business name, address, GSTIN | `.env` (`BUSINESS_*`) |
| FAQ and the placeholder legal drafts | `public/pages.js` |

## Environment variables

All settings live in `server/config.js` and are listed in `.env.example`, except `DEV_DB_FILE` (read by the dev database scripts, from the environment or `.env`) and `PW_CHANNEL` (a shell variable for the e2e tests).

| Variable | Purpose |
|---|---|
| `PORT`, `SITE_URL`, `BRAND_NAME`, `NODE_ENV` | Basics. `SITE_URL` is used in emails, canonical URLs, the sitemap and share links. |
| `HOST` | Interface to listen on. Default `127.0.0.1` (this computer only). Use `0.0.0.0` only behind a reverse proxy or in a container with a published port (`docker run -e HOST=0.0.0.0 ...`). |
| `GOOGLE_FONTS` | `true` loads the Inter font from Google Fonts. Default off: the system font is used and pages make no third-party requests. |
| `ADMIN_EMAILS` | Comma-separated emails with admin access. The server warns while a placeholder such as `admin@dailyai.local` is listed. |
| `CONTACT_EMAIL`, `CONTACT_WHATSAPP`, `CONTACT_WHATSAPP_DISPLAY` | Contact details shown on the site; `CONTACT_EMAIL` also receives contact-form messages. Values still copied from `.env.example` are hidden on the site (footer, contact page, WhatsApp button) and named in the startup warnings and the admin overview. |
| `ROADMAPS_FILE`, `ROADMAP_TOPICS_FILE`, `DSA_DIR` | Where the roadmaps, the roadmap topic library and the DSA data folder are read from (the tests and e2e servers point them at fixtures). |
| `BUSINESS_NAME`, `BUSINESS_ADDRESS`, `BUSINESS_GSTIN`, `GST_RATE` | Footer, legal pages and invoices. With a GSTIN set, invoices are "Tax invoice" and show the GST included in the price. |
| `SHOW_DEV_OTP` | `true` returns login codes to the browser (dev only). Defaults to `false` in production. |
| `PAYMENT_MODE` | `mock` (dev) or `razorpay`. The server refuses to start with `mock` when `NODE_ENV=production`. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Required in `razorpay` mode. |
| `RAZORPAY_API_BASE` | Test-only override of the Razorpay API URL. |
| `SMS_PROVIDER` | `msg91` or `twilio`; empty prints messages to the console (login codes masked; use `SHOW_DEV_OTP=true` to see codes in development). |
| `MSG91_AUTH_KEY`, `MSG91_OTP_TEMPLATE_ID` | MSG91 OTP API (DLT-approved template with the `##OTP##` variable). |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` | Twilio SMS. |
| `EMAIL_PROVIDER`, `RESEND_API_KEY`, `EMAIL_FROM` | Resend for email; empty prints emails to the console (codes masked). |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_REMINDER_TEMPLATE`, `WHATSAPP_TEMPLATE_LANG` | Optional WhatsApp Cloud API reminders (template with 4 body variables: name, session type, time, meeting link). |
| `PLAUSIBLE_DOMAIN`, `GA4_MEASUREMENT_ID`, `LINKEDIN_PARTNER_ID` | Analytics and ad tags, loaded only after the visitor accepts the cookie banner. The CSP allows only the hosts you enable. |
| `RATE_AUTH_REQUEST_PER_IP`, `RATE_AUTH_VERIFY_PER_IP`, `RATE_API_PER_IP` | Per-IP limits (10 and 30 per 10 min, 300 per min by default). |
| `ALLOWED_ORIGINS` | Extra origins allowed to make state-changing requests (same-origin is always allowed). |
| `LOG_FORMAT` | `json` (default in production) or `text`. |
| `DB_FILE`, `BACKUP_DIR`, `BACKUP_EVERY_HOURS`, `BACKUP_KEEP` | Database path and backups (see Operations). |
| `JOBS_ENABLED` | Set `false` to disable reminders, cleanup and scheduled backups in this process. |
| `DEV_DB_FILE` | Only for `npm run seed:dev` / `reset:dev` / `start:dev-db`: the demo database (default `data/dailyai-dev.db`; the main database is refused). |
| `PW_CHANNEL` | Only for `npm run test:e2e`: the installed browser to use (`msedge` by default, or `chrome`). Set it in the shell (PowerShell: `$env:PW_CHANNEL='chrome'`); it is not read from `.env`. |

## How access works
- Cheat sheets: free, sign-in required.
- Paid items: chapter 1 is a public preview; the rest is only sent to users with a matching entitlement (`item`, `section` or `all`).
- Practice flashcards follow the same rules: course and project questions for owners (and free course modules for anyone signed in), cheat-sheet questions for anyone signed in.
- Bookmarks, private notes and reading position belong to one user and are only ever shown to them.
- Ratings: only people who bought the item through an order (not a manual grant) can rate it; refunded buyers stop counting.
- Buying a section or Pro (the all-access pass, SKU `all`) drops redundant lines from the cart. If you already own single items in a section and buy that section's bundle, what you paid for them is credited (never below zero) and shown as a line in the cart and on the order.
- 1:1 calls are credits: each paid call becomes one bookable session.
- Orders: `created` -> `paid` (or `failed` / `abandoned`) -> optionally `refunded`. `fulfillOrder()` only acts on the first transition to `paid`, so webhook replays and double confirmations are harmless.

## Learner features
- **Interview practice** (`#/practice`): every "Interview Questions" chapter and the rapid-fire cheat sheet become flashcards. Learners say their answer, reveal the model answer and grade themselves. Leitner boxes schedule each card: missed cards come back tomorrow, known ones after 2, 4, 8 and 16 days. "Today's review" mixes due cards with up to 10 new cards a day; the dashboard shows the cards due today and a day streak. Interview chapters in the reader have a practice mode too.
- **DSA practice** (`#/dsa`, nav link "DSA"): about 160 interview problems in 15 topics, each with an importance tier (Must know / Very likely / Good to know), sortable by importance, difficulty, topic or name, and filterable by topic, level, importance, role and company (the filters are in the address, e.g. `#/dsa?role=ai-engineer`). `#/dsa/roles` lists problems per role, `#/dsa/companies` per company and `#/dsa/patterns` per pattern; the company and pattern views and the company filter appear only once there is data for them. Problems live in `content/dsa/*.json` (`core.json`, `python.json` with solutions, and any file you add); company tags come only from the owner through `content/dsa/company-tags.csv` and `npm run import:companies`, and no company data ships with the app. Clicking a problem opens LeetCode; GeeksforGeeks links are a site-restricted search. **Locked until the first purchase**: everyone sees the titles, topics, companies and roles, but judge links, hints and solutions need a paid order (not refunded) or an access grant (`hasPurchased` in `server/auth.js`; admins always have access). Solved ticks are stored in the browser only.
- **Quiz history**: the dashboard lists past quiz attempts and the best score per course.
- **Reader**: per-chapter bookmarks and private notes (up to 2,000 characters, listed under My Learning), the reading position is saved and resumed, a table of contents for chapters with three or more sections (links like `#/read/hb-rag/rag-foundations/the-naive-rag-pipeline` work and can be shared), a print stylesheet, and "Download PDF" for free cheat sheets (built with `server/pdf.js`, no dependencies).
- **Verified-buyer ratings**: 1-5 stars and an optional comment, one per buyer per item, editable. Item pages show the average, count and comments only from 5 ratings up; nothing is shown before that.
- **Profile**: devices & sessions (device, signed-in and last-active time; sign out one device or all others; only a summary and a hash of the user agent are stored) and notification preferences (session reminders, newsletter), which the server honours.

## Payments (Razorpay)
1. Set `PAYMENT_MODE=razorpay` and the three Razorpay variables (use test keys first).
2. In the Razorpay dashboard add a webhook to `https://<your-domain>/api/webhooks/razorpay` with the same secret as `RAZORPAY_WEBHOOK_SECRET` and the events `payment.captured`, `order.paid` and `payment.failed`.
3. Flow: `POST /api/orders` creates the Razorpay order (amount in paise, computed only from the catalog) -> Checkout opens in the browser -> the browser calls `POST /api/orders/:id/verify` with the signature and the webhook confirms server-side. Either path grants access once. A tampered signature, a signature for a different order or a payment for the wrong amount grants nothing.
4. Closed windows and failed payments keep the cart and the order, so the buyer can retry; unpaid orders older than 24 hours are marked `abandoned`.
5. Refunds: "Mark refunded" in the admin revokes the access the order granted. Return the money from the Razorpay dashboard (the admin does not call the refund API).

## Email, SMS and WhatsApp
Providers are chosen by env vars and fall back to the console when keys are missing. Emails are sent for purchase receipts, booking confirmations, cancellations, meeting-link updates, 24 h and 1 h session reminders, contact-form messages (to the owner), replies from the admin, and newsletter sign-ups. Provider errors are logged but never shown to users. A failed OTP send returns a friendly 502.

## 1:1 call fulfilment
- Admin (`#/admin/calls`): set or change the meeting link (the customer is emailed), mark a session done or no-show, and add private notes that customers never see.
- Customers see the link in My Learning and can download an `.ics` calendar file.
- Admin (`#/admin/slots`): edit weekly availability per weekday (IST, `HH:MM`) and block dates. Customers can book up to 14 days ahead and at least 12 hours before the start.
- Reminders run from the in-process job runner every minute (each reminder is claimed in the database so it is sent once).

## Admin panel (`#/admin`)
Overview (totals plus the last 30 days: revenue and paid orders per day as inline SVG charts, a sign-up to purchase funnel, top items, coupon usage and UTM sources), Orders (search, filter, pagination, CSV export, mark refunded), Users (search, grant or revoke access), Calls, Slots, Messages (reply by email, mark handled), Coupons (code, percent, expiry, usage limit, active), Feedback (hide or show rating comments) and an Audit log of every admin change. Coupon usage counts paid orders, so a refund frees a use. Day-to-day operations are described in [docs/ADMIN_GUIDE.md](docs/ADMIN_GUIDE.md).

## Content
- **Courses**: one folder per course in `content/courses/`, with `course.json` (the outline) and one file per lesson, mini project or quiz. There are six courses: Python for AI and Prompt & Context Engineering (free for signed-in learners), then AI Engineer (Generative & Agentic AI, in six parts from foundations through RAG and agents to production and a capstone; it absorbed the former Agentic AI Engineer and RAG Engineer courses), AI/ML Engineer (currently an empty course shell), Forward Deployed Engineer and AI Product Management (paid, ₹299 each or the Courses bundle for all four). `course.json` supports a course-level `free`, modules shared between courses (`sharedFrom`), module `part` headings, lesson `level` badges, optional deep dives and placement quizzes; the lesson template and all fields are in [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md). Older courses are archived in `content/_archive/courses/` and their URLs redirect. Tests use the fixture courses in `test/fixtures/courses/` (set by `COURSES_DIR`), so writing real lessons never breaks them.
- **Navigation**: signed-out `Courses | Cheat Sheets | Roadmaps | Practice | Pricing`, signed-in `Home | My Learning | Courses | Cheat Sheets | Roadmaps | Practice` plus a Profile menu (Bookmarks, Profile & account, Admin, Log out); on phones a bottom bar gives Home, Courses, Cheat Sheets, Practice and Profile. The signed-in home shows continue learning, progress, the next topic of the roadmap you follow, flashcards due and DSA. **One catalogue**: `#/courses` lists all six courses in learning order with a price block (`Free`, or the price and "Included in Pro"); `#/courses/free` and `#/courses/paid` redirect to it. Courses with no written lessons show "Coming soon" and a Notify me button (a per-course waitlist, counted in the admin overview; nothing is emailed). **Roadmaps** (`#/roadmaps`) are detailed skill roadmaps: stages, collapsible topic groups and topics with progress you can tick (`#/roadmaps/<id>/<topic>` is a topic page); a topic is also done when every lesson it links to is complete, and "Follow this roadmap" drives the home page's recommended next topic. Search (`#/search`) covers courses, lessons, cheat sheets, projects, roadmap topics and DSA problems. Bookmarks are at `#/bookmarks`.
- **Quizzes**: a list of `{ "q": "...", "options": ["a","b","c","d"], "answer": 0, "explain": "..." }`, as a quiz lesson or a course's final `quiz.json`. Answers are never sent to the browser before a submission, and every attempt is stored.
- **Diagrams**: put an inline SVG inside `<figure class="diagram">...</figure>` in the markdown with no blank lines inside the block. Reuse the `d-box`, `d-txt`, `d-sub`, `d-line` classes in `public/styles.css`.
- **Legal text**: when `content/legal/terms.md`, `privacy.md` or `refund.md` exists it replaces the draft text on the site.
- **Reading time**: about 200 words per minute of prose plus 6 seconds per line of code.

## Security and operations
- Listens on `127.0.0.1` unless `HOST` says otherwise; startup warnings for risky combinations (placeholder admin emails, login codes or mock payments on a network-facing host, unknown payment mode, database inside `public/`, ...).
- Per-IP rate limits (OTP request/verify and a general API limiter) plus the existing per-identifier limits.
- Security headers with a Content-Security-Policy, HSTS in production, and an `Origin` check on state-changing requests.
- Structured JSON request logs with redaction (login codes, session tokens, provider keys and signatures are masked), graceful shutdown on SIGTERM/SIGINT, `GET /healthz`, hourly cleanup of expired sessions and OTPs. Error responses never include internals.
- Performance: gzip/deflate with Node's `zlib`, ETags, and year-long caching for versioned JS/CSS URLs (the version changes whenever a file in `public/` changes); admin lists are paginated.
- `Dockerfile` (healthcheck included). Mount volumes for `/app/data` and `/app/backups`, set `NODE_ENV=production`, `HOST=0.0.0.0` (the container must accept connections on its published port), real payment and messaging settings, and `SHOW_DEV_OTP=false`.
- **Backups**: `npm run backup` writes a consistent snapshot (`VACUUM INTO`) to `BACKUP_DIR` and keeps the newest `BACKUP_KEEP`. Schedule it with cron / Windows Task Scheduler, or set `BACKUP_EVERY_HOURS` to let the app do it.
- **Database choice**: `node:sqlite` is experimental in Node 22, but fits a single-server deployment with WAL and online backups. `server/db.js` is the only module that touches the engine (everything else uses its `db` and `tx` exports with plain SQL), so moving to Postgres later means re-implementing that seam. A Postgres option is not included.

## SEO and marketing
- Shareable path URLs (`/item/ai-engineer`, `/section/courses`, `/legal/privacy`) are served with their own title, description, canonical, Open Graph and Twitter tags and a crawlable summary, then mapped onto the SPA. `sitemap.xml` and `robots.txt` are generated from the catalog; each page sets `document.title`.
- Share image: `public/og-image.png` (1200x630). Regenerate with `npm run og-image` after changing the brand.
- Cheat sheets have copy-link and LinkedIn share buttons. The footer has a newsletter form (admin can export subscribers).
- `utm_*` parameters from the first visit are stored in the browser and saved on the user at sign-up and on each order.

## Compliance (India)
Business details in the footer and legal pages, a PDF invoice per paid order (with the GST breakdown when `BUSINESS_GSTIN` is set), data export (`/api/me/export`) and account deletion (personal data is erased; paid orders are kept without personal details for tax records). The legal pages are drafts until you add reviewed text in `content/legal/`.

## Tests
`npm test` covers `quote()` (including credits), access rules, OTP, Razorpay verification and webhooks, bookings and reminders, the admin API, analytics and the audit log, invoices, SEO, security headers, rate limits, log redaction and startup warnings, flashcard access and scheduling, notes and bookmarks, the cheat-sheet PDF, ratings, sessions and preferences, compression and caching, and the dev database scripts. `npm run test:e2e` runs real-browser flows in the installed Edge (sign-up, purchase, reading, quiz, practice, admin, accessibility and mobile checks, mock and Razorpay-mode checkout against a fake gateway) against throwaway databases in `.tmp/`.

## Still to do
- Real legal text from your lawyer (drop it into `content/legal/`).
- Write the lessons and quizzes for the 14 course outlines in `content/courses/` (module titles and descriptions are in place; chapters and lessons are added course by course).
- Run a Razorpay test-mode payment with your own keys and register the webhook (see [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md)).
