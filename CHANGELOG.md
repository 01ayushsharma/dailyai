# Changelog

## Unreleased

### Courses
- **AI Engineer absorbs Agentic AI Engineer and RAG Engineer.** `ai-engineer` is now "AI Engineer: Generative & Agentic AI" (short title still AI Engineer, prices unchanged): 37 modules in six parts (Foundations, LLM Apps & Prompting, RAG & Retrieval, Agents, Production & Responsible AI, Capstone), shown as small headings in the course outline through a new optional module field `part` (validated at startup, returned by the catalog API, never inherited through `sharedFrom`). The 19 written agentic lessons and quizzes (`agents-defined`, `model-as-component`) were copied in under their own ids; the other agentic and RAG topics are outline-only modules (`ingestion-chunking`, `hybrid-search-reranking` and `rag-security-production` in Part 3, `designing-tools` to `agent-design-studio` in Part 4, `agent-capstone` in Part 6), and the earlier placeholder ids `tool-calling`, `langgraph-advanced`, `memory-long-running`, `evaluating-agents`, `agentic-system-design` and `google-adk-agents` redirect to their replacements (`MOVED_MODULES`). Both old courses stay soft-deleted in `content/_archive/courses/`: `/item/<old>` and `/read/<old>/...` answer 301 (a carried-over lesson opens at `/read/ai-engineer/<lesson>`, also for in-app links), buyers keep access through `ARCHIVED_COURSE_IDS`, and neither appears in the sitemap, the course list or the Courses bundle (now four paid courses). Roadmap topic links and milestones, cheat-sheet related courses and the Forward Deployed Engineer shared agent-loop module point at `ai-engineer` instead.

### Content
- Prompt & Context Engineering handbook written (8 modules, 48 lessons): each module has one chapter with four lessons, a quiz and a hands-on task (`content/courses/prompt-engineering/`). The course outline gains `outcomes`, lesson `level`s and real `plannedLessons` counts; course id, module ids, order, `level` and `free` are unchanged.

## 1.4.0

### Round 4: one catalogue, detailed roadmaps, DSA companies and roles
- **One course catalogue**: `#/courses` lists all seven courses in learning order with one shared card and price block (`Free`, or the price and "Included in Pro"); the free/paid tabs, menu entries and footer links are gone and `#/courses/free`, `#/courses/paid` redirect. Level filter and text search only. Course titles are consistent (`AI Engineer`; the longer line stays the tagline). Courses with nothing written show "Coming soon" and **Notify me** (new `waitlist` table, admin counts and CSV, included in data export and deletion; no email is sent). The pricing table describes free courses in one "Courses" row.
- **Roadmaps** rebuilt as `Roadmap -> Stage -> Topic group -> Topic`: a topic library (`content/roadmap-topics.json`, 491 topics) and six roadmaps (AI Engineer with 14 stages, Beginner to AI Engineer, Agentic AI Engineer, RAG Engineer, Forward Deployed Engineer, AI Product Manager), validated at startup. Topic ticks (`topic_progress`) plus automatic completion from finished lessons, counts per group, stage and roadmap, Continue, Follow this roadmap (home "Recommended next"), topic pages with related cheat sheets and DSA, a sticky stage map, and redirects for the old roadmap ids. Structure only: titles, one-line summaries and links to existing material.
- **DSA**: problems moved from code to `content/dsa/*.json` (any number of files, validated); the 159 existing problems load unchanged (test with a baseline). New optional `companies`, `roles` and `patterns`, `companies.json`, `roles.json` (six roles with editorial topic lists), `company-tags.csv` and `npm run import:companies`. No company data ships. New filters (company multi-select with counts, role) kept in the address, company chips with sources, `#/dsa/roles`, `#/dsa/companies`, `#/dsa/patterns`, and an admin "DSA data" tab. Access rules are unchanged.
- **Review fixes**: placeholder contact details are hidden and reported (startup warnings, admin overview); the WhatsApp button moves above the bottom bar, is smaller on phones, is hidden while reading, on DSA problems, in quizzes and dialogs; sideways scrolling fixed at 320, 360 and 390 px; one global search across courses, lessons, cheat sheets, projects, roadmap topics and DSA problems, grouped by type; course pages show estimated hours, what you will build, linked prerequisites and the roadmaps a course is on; coming-soon states with Notify me.
- Database: new tables `waitlist` and `topic_progress` and column `users.roadmap_id` (back up first with `npm run backup`).
- Tests: `test/round4-*.test.js`, `e2e/round4.spec.js`, `e2e/dsa-round4.spec.js`, `e2e/review-round4.spec.js`. Decisions: [docs/DECISIONS_ROUND4.md](docs/DECISIONS_ROUND4.md); report: [docs/ROUND4_REPORT.md](docs/ROUND4_REPORT.md).

## 1.3.0

### Round 3: catalogue, navigation and pages
- **Seven courses**: Python for AI and Prompt & Context Engineering (free for signed-in learners), then AI Engineer, Agentic AI Engineer, RAG Engineer, Forward Deployed Engineer and AI Product Management. Eight earlier courses (`genai-under-the-hood`, `genai-essentials`, `llm-engineer`, `llm-evaluation`, `mcp`, `google-adk-agents`, `agentic-system-design`, `python-for-beginners`) moved to `content/_archive/courses/`; their old URLs redirect to the course that now covers the topic, they are removed from the sitemap, and anyone who bought one keeps access to its replacement. The database had no rows for them. Module skeletons (titles, descriptions, planned counts, no chapters) were added for every course except `ai-engineer`, whose outline and lessons are unchanged.
- **Course features** in `course.json`: course-level `free` (price 0, no buy button, never in the cart), shared modules (`sharedFrom`, same files, prefixed lesson ids, "Also in ..." label, no chains or cycles), lesson `level` and `optional` (deep dive, not counted in progress or the certificate), and placement quizzes (a "Start from: module" result that completes nothing else).
- **Navigation**: new top bar (`Courses ▾ | Cheat Sheets | Roadmaps | Practice ▾ | Pricing`, and `Home | My Learning | ...` plus a Profile menu when signed in), a phone bottom bar, and `Log in` / `Start free` buttons. `#/explore` and `#/programs` redirect.
- **Pages**: a landing page for signed-out visitors, a signed-in home (continue learning, progress, recommended next step, flashcards due, DSA), `#/courses`, `#/courses/free`, `#/courses/paid`, `#/roadmaps` (five paths from `content/roadmaps.json`, validated at startup, with progress and "Coming soon" steps), `#/bookmarks`, a four-plan pricing page, "Related course" links on cheat sheets, and level, deep-dive and "Also in" badges on the course page.
- **Courses bundle** now covers the five paid courses only (price unchanged). `GET /api/catalog` also returns `redirects`.
- **Content tooling**: `scripts/content-status.js` writes `content/CONTENT_PROGRESS.md`; `docs/CONTENT_GUIDE.md` has the new fields and a fixed lesson template.
- Tests: `test/round3.test.js`, `test/redirects.test.js`, `e2e/round3.spec.js`.

## Earlier unreleased changes

### Courses (replaces AI Engineer Handbooks)
- The "AI Engineer Handbooks" section is now **Courses** (`#/section/courses`, SKU `section:courses`). Existing access to the old section bundle carries over automatically.
- 14 courses, each organised as **course -> modules -> chapters -> lessons / quizzes**: AI Engineering: From Python to Production, Agentic AI Engineering, Forward Deployed Engineer: Interview Prep, RAG Engineering: From Retrieval to Production, Generative AI Under the Hood, MCP: Model Context Protocol, Become an LLM Engineer, Agentic System Design: Real-World Case Studies, LLM Evaluation: Building Reliable AI Systems, Generative AI Essentials, Python for Absolute Beginners, AI Agents with Google ADK, AI Product Management, Prompt & Context Engineering. Their 175 modules (titles, descriptions, planned lesson counts, free flags) are in place; chapters and lessons are added course by course. (Applied AI Engineer was dropped because it was assembled from modules of the other courses; its one unique module, Building AI Chatbots, moved into AI Engineering.)
- Courses are defined by `content/courses/<id>/course.json` plus one markdown file per lesson and one JSON file per quiz (format in [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)). Outlines and quizzes are validated at startup, with an error message naming the file and the problem.
- Course page: collapsible modules with chapters and lessons, "Coming soon" for lessons not written yet, free modules (readable after sign-in, e.g. Python Essentials Part 1 and 2 and RAG with Plain Python in AI Engineer), and an optional end-of-course quiz. The reader groups the sidebar by module and chapter and shows quiz lessons inline. Quizzes are graded on the server, and submitting one marks the lesson complete.
- The 8 earlier handbooks moved, in the new format, to `test/fixtures/courses/` (the tests use them through `COURSES_DIR`), so writing real lessons never breaks the test suite.
- Tests: `test/courses.test.js`, `e2e/courses.spec.js`.
- **AI Engineering: From Python to Production** is fully written: 19 modules, 72 lessons (about 5 h 50 min of reading), 18 module quizzes, 4 Streamlit project builds plus project lessons in fine-tuning, FastAPI and chatbots, and a 10-question final quiz. Module descriptions now describe exactly what the lessons cover.
- The reader sidebar scrolls to the current lesson in long courses.

### Navigation & Pro
- The header now has three menus with dropdowns: **Explore** (Cheat Sheets, Practice, DSA), **Programs** (Handbooks, Projects, 1:1 Calls) and **Pricing** (Go Pro, Compare plans, Contact). On mobile they show as grouped lists. The footer uses the same groups (`NAV` in `public/lib.js`).
- New pages: `#/explore` and `#/programs` (hub pages) and `#/pricing` (Free vs Pay as you go vs Pro plans, a comparison table at `#/pricing/compare`, section bundles, 1:1 calls and pricing FAQ). All three get server-rendered meta tags and are in the sitemap.
- The Full Course (SKU `all`) is now presented as **Pro - All Access**: it unlocks every handbook and project, which also unlocks every practice deck and DSA. Still a one-time payment with lifetime access; 1:1 calls stay separate. A "Go Pro" button sits in the header (a PRO badge once owned), with Pro upsells on the hub, section, dashboard, paywall, practice and DSA pages.
- `/api/catalog` also returns `dsaCount`.

### DSA practice
- New section at `#/dsa` (nav link "DSA") with about 160 interview problems in 16 topics. Each has an importance tier, and the list sorts by importance (default), difficulty, topic or name and filters by topic, level, importance and text.
- Clicking a problem opens it on LeetCode in a new tab; each row also links to GeeksforGeeks and to a page (`#/dsa/<id>`) with hints, the pattern and complexity, and Python solutions from brute force to optimal with an interview pitch and edge cases.
- Locked until the first purchase: titles are public, but links, hints and solutions need a paid order or an access grant. A refund locks it again. Enforced by the API (`GET /api/dsa` drops links, `GET /api/dsa/:id` returns 401/403).
- Tests: `test/dsa.test.js`, `e2e/dsa.spec.js`.

### Content
- All eight handbooks expanded from short drafts into full lessons (about 80-115K characters each), with new diagrams and 24-25 interview questions per handbook. Existing chapter titles and question wording are unchanged, so progress, notes and flashcard history carry over.
- Two new projects built from real systems: `pj-hr-assistant` (precedence-aware HR assistant: OCR, hybrid search, access filtering, tools with confirm-before-write) and `pj-incident-copilot` (multi-agent incident copilot over an MCP server, with a grounding critic and human-approved writes). Each build is split into four parts.
- New free cheat sheet `cs-fastapi` with 38 flashcards.

## 1.2.0

### 1. Trustworthy test suite
- The "booking made inside 24h" test asserts on its own booking's reminder flags and emails, so data left by other tests and the time of day no longer change the result.
- Real bug fixed in `sendDueReminders()`: after downtime, a booking already inside its last hour could still be sent the stale "in 24 hours" reminder. That reminder is now claimed but not sent; the 1-hour reminder goes out as normal (covered by a test).
- Playwright uses the installed Microsoft Edge (`PW_CHANNEL`, default `msedge`), so no browser download is needed. Test and end-to-end databases live in the git-ignored `.tmp/` folder, and old e2e databases are removed at the start of each run.
- Share buttons open the native share sheet only on touch devices; desktop browsers copy the link (this was the real e2e failure in Edge).

### 2. Safer local defaults
- New `HOST` setting (default `127.0.0.1`); the startup log prints the address actually bound, and a port that is already in use gives a clear message instead of a stack trace. `/healthz` is unchanged.
- `configWarnings()` in `server/config.js` warns (never crashes) at startup about risky settings: placeholder admin emails, `SHOW_DEV_OTP` or mock payments on a non-loopback `HOST`, `SHOW_DEV_OTP` in production, unknown `PAYMENT_MODE`, `SITE_URL` mismatches, and `DB_FILE`/`BACKUP_DIR` inside `public/`.
- Logs are redacted: secret-looking keys (tokens, passwords, cookies, OTPs, codes, signatures), bearer/basic credentials, session ids, JWTs, long hex strings, API keys and every configured secret value. Sign-in codes therefore no longer appear in the console; use `SHOW_DEV_OTP=true` in development. Covered by `test/secrets.test.js`, which also checks invoices and error responses.
- Body-parser errors return short, consistent messages. Google Fonts are opt-in (`GOOGLE_FONTS=true`); by default the site uses system fonts and makes no font requests to Google.

### 3. Interview practice
- Each handbook's "Interview Questions" chapter (16 cards per handbook) and the free rapid-fire cheat sheet (40 cards) are parsed into question/answer flashcards.
- A new Practice page and a practice mode in the reader: reveal the answer, then grade "knew it" or "didn't". Access rules are unchanged: owned items only, the first chapter stays a public preview, and free cheat-sheet cards need a sign-in.
- Spaced repetition with Leitner boxes: a missed card comes back the next day, and known cards after 2, 4, 8 and 16 days. Up to 10 new cards a day, plus a daily streak (days follow India time).
- The dashboard shows "N cards due today", the streak, and past quiz attempts and scores per handbook.
- Tests: `test/practice.test.js` (access control and scheduling) and `e2e/practice.spec.js`.

### 4. Reader improvements
- Per-user bookmarks and private notes on each chapter (up to 2,000 characters, visible only to their author, escaped on output); bookmarks and notes are listed on the dashboard.
- The reader remembers your position in each chapter and returns to it.
- Long chapters get a table of contents with anchor links that work under hash routing.
- A print stylesheet for chapters and cheat sheets, and "Download as PDF" for free cheat sheets, built with the existing `server/pdf.js` (now multi-page; no new dependencies).

### 5. Verified-buyer feedback
- Buyers can leave one 1-5 rating and an optional comment (up to 500 characters) per item, and edit or delete it. Only purchases count: admin grants do not, and refunded buyers are excluded.
- The average and count appear only once an item has at least 5 ratings; there are no placeholder numbers and no seeded reviews.
- Admins can hide or unhide comments in a new Feedback tab. Ratings are included in the account export and removed on account deletion.

### 6. Account and session management
- "Devices & sessions" in Profile lists active sessions with created time, last used and an approximate device ("Edge on Windows"). You can revoke one session or all others. Only a user-agent summary and hash are stored.
- Notification preferences in Profile: opt out of booking reminders (email and WhatsApp) and the newsletter. The reminder job and the subscriber list honour both.

### 7. Admin analytics and tooling
- An Analytics tab: revenue and orders per day for the last 30 days, a sign-up-to-purchase funnel, top items, coupon usage and UTM sources. Charts are inline SVG with data tables (no chart library).
- An audit log, shown in a new Audit tab, of access grants and revocations, refunds, coupon changes, slot and blocked-date changes, booking updates, message replies and status changes, and comment moderation.
- Admin bookings and messages are paginated, and indexes were added for this round's queries.
- `npm run seed:dev` fills a separate dev database (`DEV_DB_FILE`, default `data/dailyai-dev.db`) with demo users, orders, bookings and progress. `npm run reset:dev -- --yes` deletes only that file, and `npm run start:dev-db` runs the app on it. All three refuse to run with `NODE_ENV=production` or against the main database.

### 8. Performance and robustness
- `public/` assets are served with ETags, gzip or deflate (using Node's `zlib`, skipping images and other already-compressed files), and versioned `?v=` URLs, including rewritten JS imports. Versioned assets are cached for a year as immutable; other assets revalidate.
- Dynamic responses are compressed too, and API responses are sent with `Cache-Control: private, no-cache`.
- Unbounded lists are limited or paginated.
- Front-end errors are recoverable: a global error notice with a reload button, in-place retry when loading the cart or booking slots fails, and a visible message when signing out fails.

### 9. Quality pass
- Duplicated helpers are consolidated (`server/errors.js`, `errBox` in `public/lib.js`) and unused imports removed. A malformed cookie no longer causes an error.
- Prices and dates in user-facing text all go through the shared formatters.
- Keyboard and screen-reader fixes: focus stays put when a button is briefly disabled, an unlabeled input now has a label, and date inputs show a focus ring.
- Mobile fixes at 360 px and 390 px: headings sat flush against the screen edge, and several tap targets were too small.
- `/api/legal/:kind` returns `{html: null}` instead of a 404 when no reviewed text exists.
- `e2e/quality.spec.js` checks that no third-party requests are made with analytics off, that third-party script errors are ignored, that no page scrolls sideways at 360/390/1280 px, and keyboard focus.

### 10. Project guides
- All six guides in `content/projects/` are now complete build guides. Each has prerequisites, a folder layout, full code for every step with expected output, an architecture diagram in the existing `<figure class="diagram">` style, a Troubleshooting chapter and a Self-Check Checklist chapter.
- Chapter 1 is still the free preview. The 90-second pitches are labelled as examples, with placeholders instead of numbers. Sample metrics in expected outputs are placeholders too.
- Each guide now has five chapters instead of three, so earlier "project complete" progress (and certificates based on it) needs the two new chapters.

### 11. Documentation
- New `docs/ARCHITECTURE.md`, `docs/ADMIN_GUIDE.md` and `docs/LAUNCH_CHECKLIST.md` (a checklist only; it performs nothing).
- `README.md` and `.env.example` updated for `HOST`, `GOOGLE_FONTS` and `DEV_DB_FILE`, the new learner and admin features and the dev database scripts. The README also covers `PW_CHANNEL`, a shell variable for the e2e tests.
- Not changed: the Dockerfile and deployment files. Because of the new `HOST` default, a container needs `HOST=0.0.0.0` (see README). No new npm dependencies were added.

## 1.1.0

### 1. Real payments (Razorpay)
- `POST /api/orders` creates a Razorpay order (amount in paise from the catalog) when `PAYMENT_MODE=razorpay` and returns `{orderId, razorpayOrderId, keyId, total}`; the mock path is unchanged.
- `POST /api/orders/:id/verify` checks the Checkout signature; `POST /api/webhooks/razorpay` checks the webhook signature over the raw body and the paid amount. Both call the idempotent `fulfillOrder()`.
- Failed, dismissed and abandoned payments are handled (retry on the same order, `failed`/`abandoned` statuses, cleanup job). Free (100% coupon) orders skip the gateway.
- Front end loads Razorpay Checkout in `openPayment()`, and waits for the webhook if the confirmation call is lost.

### 2. Real OTP SMS and email
- `server/notify.js` supports MSG91 and Twilio (SMS), Resend (email) and the WhatsApp Cloud API, selected by env vars, with a console fallback.
- Emails for receipts, booking confirmation and cancellation, meeting-link updates, reminders, contact messages and replies.
- The API never returns the OTP when `SHOW_DEV_OTP=false` (covered by tests).

### 3. 1:1 call fulfilment
- Meeting link per booking, shown in My Learning and emailed; `.ics` download; admin can mark done / no-show and add private notes.
- Weekly slots and blocked dates are now configured in the database/admin instead of `SLOT_HOURS`.
- 24 h and 1 h reminders by email and, when configured, WhatsApp.

### 4. Admin panel
- Tabbed panel: orders (search, pagination, CSV export, mark refunded), users (search, grant or revoke access), calls, slots, messages (reply, mark handled) and database-backed coupons (percent, expiry, usage limit).

### 5. Fair bundle upgrades
- `quote()` credits what the user already paid for single items when buying that section's bundle (never below zero); shown as a cart line and stored on the order.

### 6. Content quality
- Interview chapters grown to 16 questions in all 8 handbooks.
- Diagrams for RAG, the agent loop, MCP and LoRA; a 5-question quiz per handbook with attempts saved in the database.
- Four new cheat sheets: vector databases, LLM evaluation, prompt-injection defence, LangGraph.
- Reading-time estimate now accounts for prose length and code lines.
- Not done: expanding every main chapter to a 15-40 minute lesson.

### 7. Production hardening
- Per-IP rate limits, CSP and other security headers, `Origin` checks, cleanup job, structured logs, graceful shutdown, `/healthz`, Dockerfile, backup script and optional scheduled backups.
- The data layer decision is documented in the README (SQLite kept behind `server/db.js`; no Postgres option).
- Test suite: `node:test` unit/integration tests and Playwright end-to-end tests.

### 8. SEO and LinkedIn marketing
- Server-rendered meta tags for path URLs, JSON-LD for courses, `sitemap.xml`, `robots.txt`, 1200x630 share image and per-route `document.title`.
- Cookie banner with Plausible, GA4 and LinkedIn Insight Tag loaded only after consent; first-touch `utm_*` stored on users and orders; newsletter sign-up; share buttons on cheat sheets.

### 9. Compliance (India)
- Business details in config, footer and legal pages; PDF invoice per paid order with GST breakdown; data export and account deletion; reviewed legal text can be supplied as markdown in `content/legal/`.

### 10. Polish
- Focus trapping and focus return in dialogs, working skip link, ARIA labels and states, keyboard-friendly controls.
- Section filters and a site-wide search, "continue where you left off", PDF completion certificates, loading, error and offline states.
