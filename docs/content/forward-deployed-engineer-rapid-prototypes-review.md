# Module 9 `rapid-prototypes`: independent review

Reviewer subagent. In progress; appended as checks complete.

## Build rebuild (verified)
Extracted every ``### `path` `` block from module 2's `build-waterline-skeleton.md` and this
module's `build-four-day-slice.md` into a clean dir `.tmp/review-proto/project`.
- `python -I -m pytest tests -q` -> **54 passed**. CONFIRMED.
- Module 2's four test files alone -> **35 passed**, untouched. CONFIRMED.
- The two new test files alone -> **19 passed**; each also runs standalone via `python -I tests/test_x.py`.
- No `waterline/policy.py` anywhere. CONFIRMED.
- `intake.py`/`draft.py` reference `sqlite3` only as a type hint; never call `connect`. CONFIRMED.
- `pence`/`refund_needs_human` defined only in `db.py`; `draft.py` calls `db.refund_needs_human`. CONFIRMED.
- Two gates tested separately (`test_the_review_gate_fires_on_the_flag_alone`,
  `test_a_rule_without_the_flag_still_has_its_ceiling` at 250/260). CONFIRMED.
- No CREATE/ALTER TABLE, no new seed row, no network import, no key string. CONFIRMED.
- `amount_gbp` only ever formatted or passed through `db.pence`. CONFIRMED.
- Pasted demo output, failure-path output and `python tests\test_draft.py` output all match a real
  run byte for byte. CONFIRMED.

## Lesson code blocks
All four `python` blocks run with `python -I`, rc=0, no installs; every `Output:` block matches
byte for byte. Case File and Interview contain no code blocks (correct).

## HTTP render method (reusable by the remaining modules)

The writer's 403 was because the course is paid. The fix is to create a user via the dev-OTP
login and then insert an `entitlements` row with `scope='all'` into the throwaway DB.

```powershell
# 1. Start the server on a throwaway DB. Record the PID from the log line "(node:NNNNN)".
$env:DB_FILE=".tmp/review-<mod>/db/tw.db"; $env:PORT="8793"; $env:HOST="127.0.0.1"; $env:SHOW_DEV_OTP="true"
node server/index.js
```

```bash
B=http://127.0.0.1:8793/api; J=.tmp/review-<mod>/cookies.txt
# 2. SHOW_DEV_OTP=true makes /auth/request return the code in `devOtp`.
OTP=$(curl -s -X POST $B/auth/request -H 'Content-Type: application/json' \
      -d '{"identifier":"reviewer@example.com"}' | python -c "import sys,json;print(json.load(sys.stdin)['devOtp'])")
# 3. Verify -> creates the user and sets the httpOnly `sid` cookie into the jar.
curl -s -c $J -X POST $B/auth/verify -H 'Content-Type: application/json' \
     -d "{\"identifier\":\"reviewer@example.com\",\"code\":\"$OTP\",\"name\":\"Reviewer\"}"
# 4. Grant everything. catalog.hasAccess() accepts scope 'all' | 'section' | 'item'.
node -e "process.env.DB_FILE='.tmp/review-<mod>/db/tw.db';const {db}=require('./server/db');
const u=db.prepare('SELECT id FROM users WHERE email=?').get('reviewer@example.com');
db.prepare('INSERT OR IGNORE INTO entitlements (user_id,scope,target,created_at) VALUES (?,?,?,?)').run(u.id,'all','all',Date.now());"
# 5. Now every unit is 200 and `access` is "granted".
curl -s -b $J "$B/items/<course>/chapters/<unit>"
# 6. Quiz over HTTP (POST, graded, answers revealed only on submit):
curl -s -b $J -X POST "$B/items/<course>/chapters/<quiz>/quiz" \
     -H 'Content-Type: application/json' -d '{"answers":[...]}'
# 7. Flashcards (note: /practice/session, not /practice/cards):
curl -s -b $J "$B/practice/session?item=<course>&chapter=<interview-unit>&mode=all"
```

Notes that cost time to find:
- curl sends no `Origin`/`sec-fetch-site`, so `server/app.js`'s cross-site guard lets POSTs through.
- The client route for a unit is `#/read/<course>/<unit>`, **not** `#/item/...`.
- `catalog` is cached in the server process: **restart your own PID** after editing content.
- 360 px: `@playwright/test` and chromium are already installed. Inject the `sid` cookie with
  `ctx.addCookies`, set `viewport {width:360}`, and assert
  `documentElement.scrollWidth === clientWidth`. Code inside `<pre>` may exceed 360 (it scrolls);
  **inline** `<code>` spans may not, and that is what breaks pages.

## HTTP results for this module
All 8 units 200, `access: granted`. h2 counts: 6 per lesson, 5 Case File, 9 Build; 1 `<svg>` in
`week-sized-slice`; quiz loads 8 questions. Quiz POSTed: **8/8** on the independently derived key,
**0/8** on a deliberately wrong set. Flashcards: **11 cards** from `interview-prototypes`, and one
graded over HTTP (box 2, streak recorded). 360 px: all 8 units, no horizontal page scroll after
the fix below.

## Case File verdict
Filings obtained from SEC EDGAR (accession 0001617640-21-000085): the 8-K body `z-20211102.htm`,
EX-99.1 `q32021991.htm`, EX-99.2 `q32021992.htm`, EX-99.3 `exhibit993.htm`.
Every figure and every quoted fragment CONFIRMED verbatim. No individual named. The body never
asserts a pilot phase (the filings do not use "pilot"); the **unit title does**, which lives in
`course.json` and is out of this reviewer's scope - flagged for the orchestrator.
All five reasons are present. They are NOT in the documents' own order: the shareholder letter
puts the equity-capital/ROE judgement **second**, the lesson puts it fourth. First (forecasting)
and last (customer reach) match every document. Substance is right; the writer's note overstates
"in the documents' own order and weight".

## Fixes applied by this reviewer
1. `case-pilot-scaled-too-fast.md`: "the two exhibits filed with it" -> "two of the exhibits
   filed with it" (the 8-K has three: 99.1, 99.2, 99.3).
2. `build-four-day-slice.md` Self-check items 160-161: split two 69-character inline `<code>`
   spans. They were not inside `<pre>`, so they did not scroll and pushed the page to 393 px at a
   360 px viewport. Verified fixed in a real headless browser.
3. `prototype-code-and-product-code.md`: change-gate row "(module 17)" -> "(modules 12 and 17)";
   change-management gates are module 12 per orchestrator ruling 5.

## Final state
Rebuilt suite 54 passed (35 module 2 + 19 new) after the edits. `npm test` 157 pass, 0 fail.
Originality: "No matching titles." Server PID 23648 stopped; no other process touched.
