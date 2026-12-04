# pm-ai-native: writer notes

Module 13, "Leading AI Teams and Stakeholders". Writer only; no separate reviewer (owner ruling), so the writer
self-checks. Units follow the outline ids and types unchanged.

## Server

Render server started 4 Dec 2026: PID **596**, PORT 3986, HOST 127.0.0.1, DB_FILE `.tmp\w-pm-ainative2\t.db`, SHOW_DEV_OTP=true, ADMIN_EMAILS a local test address. Only this PID is stopped.

## Word counts (prose only, style 3.0 exclusions)

| Unit | Type | Prose words | Band |
|---|---|---|---|
| who-you-need-and-when | lesson | 1350 | 900-1600 |
| estimating-work-that-might-not-work | lesson | 1142 | 900-1600 |
| one-page-for-the-executive | lesson | 1124 | 900-1600 |
| your-own-tools-and-your-own-network | lesson | 1099 | 900-1600 |
| case-the-demo-that-promised-more-than-the-product | Case File | 1445 | 900-1600 (tested for padding; two sources) |
| kit-stakeholder-and-team-plan | PM Kit | 845 | 800-1500 + templates |
| check-pm-ai-native | quiz | 8 questions | 6-8 |
| interview-pm-ai-native | Interview | 1447 (12 blocks) | 1400-2400 |

## Canon used

- Table 1 / 2.1: one data scientist (Tara), two support analysts, ~4,000 patterns.
- Table 5: 500-row eval sheet labelled by the two analysts.
- Inherited open positions kept open: training consent scoped and conditional, two conditions unmet (module 4);
  Ask Pocketwise "no road, this quarter".

## Case File: Google Duplex launch posts, 8 May 2018

Planned subject (outline: "a famous assistant demo ... led the company to commit publicly to disclosure") was
taken as Google Duplex at I/O 2018. Spent table checked: Google is not listed (Microsoft/Tay, module 9, is a
different company and event). Sourcing time-boxed; general web search was unusable (bot walls / spam results), so
only the two Google-hosted primary documents are used.

Sources (retrieved 4 Dec 2026, full text saved locally and searched):

- A. Google Research blog, "Google Duplex: An AI System for Accomplishing Real-World Tasks Over the Phone",
  Yaniv Leviathan (Principal Engineer) and Yossi Matias (Vice President, Engineering), 8 May 2018.
  Working path: https://research.google/blog/google-duplex-an-ai-system-for-accomplishing-real-world-tasks-over-the-phone/
  (originally ai.googleblog.com/2018/05/duplex-ai-system-for-natural-conversation.html, as linked from B - moved host).
- B. Google company blog (The Keyword), "The future of the Google Assistant: Helping you get things done to give you
  time back", Scott Huffman (VP, Engineering, Google Assistant), 8 May 2018.
  Working path: https://blog.google/products-and-platforms/products/assistant/io18/ (old /products/assistant/io18/ redirects).

| # | Claim in lesson | Source | Status |
|---|---|---|---|
| 1 | Both published 8 May 2018, day of announcement at I/O | A "Today we announce", B "Today at I/O", both dated May 8 2018 | Confirmed |
| 2 | Authors and titles as named | A, B bylines | Confirmed |
| 3 | Quote "a new technology for conducting natural conversations to carry out 'real world' tasks over the phone" | A para 2 | Confirmed |
| 4 | Recordings of salon and restaurant calls; "conversations between a fully automatic computer system and real businesses" | A | Confirmed |
| 5 | "this summer" ... "start testing" restaurant reservations, salon appointments, holiday hours | B (also A) | Confirmed |
| 6 | Disfluencies quote and "in user studies ..." quote | A, Sounding Natural | Confirmed |
| 7 | "less than 100ms" latency in some situations; adds latency to feel natural | A | Confirmed (kind: engineering latency in named situations, not an accuracy figure) |
| 8 | Transparency paragraph quoted in full (3 sentences) | A | Confirmed verbatim |
| 9 | "Even though the calls will sound very natural, the Assistant will be clear about the intent of the call..." | B | Confirmed verbatim |
| 10 | Closed domains / "cannot carry out general conversations" / human operator fallback / "majority of its tasks fully autonomously" | A, System Operation | Confirmed; "majority" has no denominator in source |
| 11 | "60 percent of small businesses who rely on customer bookings don't have an online booking system" from Google's own research, method not stated | B | Confirmed; kind named as company's own research figure |
| 12 | ABSENCE: neither doc contains "disclose"/"identify"; no promise to say the caller is automated | Full-text search of A and B: disclos 0/0, identif 0/0 | Confirmed (10.6) |
| 13 | ABSENCE: "Turing" in neither | search 0/0 | Confirmed |
| 14 | ABSENCE: no public reaction or later commitment recorded | same-day documents; read in full | Confirmed |

Not used: press coverage of criticism and Google's later statements on disclosure (not retrievable from a primary
host within the time-box). The lesson says so explicitly rather than asserting them. No organisation is accused of
error (10.2); the reading is about what launch materials specify versus postpone.

**Title.** The outline title "the demo that promised more than the product" is not supported by the sources (they
do not show the product falling short of the demo). Proposed title: **"Case File: the launch posts that left
disclosure for later"** (A: "We'll be experimenting with the right approach over the coming months"). The id is
left as the outline id in this commit because course.json is a shared file; see proposed changes.

## PROPOSED SHARED-FILE CHANGES

1. **Case File title and id** (rulings `case_file_title_myth`, `case_file_titles_rule`, `case_file_ids_rule`).
   - Title: "Case File: the demo that promised more than the product" -> **"Case File: the launch posts that left
     disclosure for later"**.
   - Id: `case-the-demo-that-promised-more-than-the-product` -> `case-the-launch-that-left-disclosure-for-later`.
   - Every place: `content/courses/ai-product-management/course.json` (pm-ai-native > teams-apply lesson entry id
     and title); rename the file `pm-ai-native/case-the-demo-that-promised-more-than-the-product.md`; the outline
     row 5 and the "Case File:" line under pm-ai-native in `docs/content/ai-product-management-outline.md` (also
     its plan text: "drew immediate criticism and led the company to commit publicly to disclosure" is not
     supported by the primary sources used); `docs/content/ai-product-management-coverage.md` if it names the
     unit; any `content/roadmap-topics.json` link to the old id; `content/CONTENT_PROGRESS.md` via
     `node scripts/content-status.js`; this notes file. Re-run the originality check after renaming.
2. **Spent-subject table** (style 10.x) - add row:
   `| 13 | Google / Duplex launch posts, 8 May 2018 | Google Research blog post (Leviathan, Matias); Google company blog post (Huffman) |`
3. **No new canon rows.** Every figure used is a canon row or a direct division of one: 362/500 = 72.4%,
   93/500 = 18.6%, 15/42 = 35.7% (Transfers right, eval sheet), 0 of 20 Income, 240 Plus-billing tickets of 6,610,
   Plus conversion 6.0% of 412,000 MAU (Nov). Quiz Q2 deliberately states no spike result figure.
4. **Roadmap links** (`content/roadmap-topics.json`, add only) - not made, shared file: team shapes/hiring ->
   `who-you-need-and-when`; estimating uncertain work -> `estimating-work-that-might-not-work`; executive
   communication and hype -> `one-page-for-the-executive`; AI tools in a PM's own work ->
   `your-own-tools-and-your-own-network`.

## Quiz key

`2, 0, 3, 1, 0, 2, 3, 1`. Coverage: Q1 who-you-need; Q2 estimating; Q3 one-page; Q4 one-page (hype);
Q5 own-tools; Q6 Case File (asks which reading is NOT supported, per 10.4); Q7 PM Kit; Q8 estimating +
interview Q9. No question reuses a Try it scenario. Over HTTP: intended key 8/8, all-zeros 2/8.

## Checks

- Render over HTTP, all 8 units at 360 px (Playwright, msedge): 200 + granted, headings as per anatomy, overflow 0,
  no console errors. Server PID 596 stopped with Stop-Process -Id 596.
- Originality (`--fuzzy` A, B, C): "No matching titles."
- `npm test`: 157 pass, 0 fail.
- No code, no em/en dashes, banned-word grep clean ("just" appears only inside a quoted board question).
- One "For technical readers" box: none used. No diagrams.
- Ritual phrases: "The uncomfortable row is the Nth" 0 times; "Three things to notice" 0 times.