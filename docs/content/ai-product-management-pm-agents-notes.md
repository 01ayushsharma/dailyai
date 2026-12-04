# pm-agents: writer notes

Module 15, "Agents and the Next Wave of Products". Writer only; no separate reviewer (owner ruling), so the writer
self-checks. Units follow the outline ids and types unchanged; the Case File title change is proposed below, not
made (course.json is a shared file).

## Server

Render server started 4 Dec 2026: PID **16884**, PORT 3988, HOST 127.0.0.1, DB_FILE `.tmp\w-pm-agents2\t.db`,
SHOW_DEV_OTP=true, ADMIN_EMAILS a local test address for this process only. Stopped with `Stop-Process -Id 16884`
after the render; no other PID touched. (A first start attempt from the working tree, PID 36516, exited by itself:
see below.)

**Why the server ran from an export.** The shared working tree carries another pipeline's uncommitted changes
(deleted `agentic-ai-engineer` files, an `ai-engineer` course.json with a duplicate module id `mastering-cursor`), and
the catalogue refuses to load. Those files are not ours and were not touched. The render therefore ran from a
`git archive` of HEAD (which includes every pm-agents commit) extracted to `.tmp\w-pm-agents2\tree`, with a junction
to the repo's `node_modules`.

## Word counts (prose only, style 3.0 exclusions)

| Unit | Type | Prose words | Band |
|---|---|---|---|
| what-an-agent-can-actually-do-today | lesson | 1259 | 900-1600 |
| the-autonomy-dial | lesson | 1163 | 900-1600 |
| what-is-arriving-next | lesson | 1089 | 900-1600 |
| reading-the-hype-curve | lesson | 1035 | 900-1600 |
| case-the-driverless-permits-a-regulator-suspended | Case File | 1649 | up to 1900 (three primary documents; tested for padding) |
| kit-agent-go-no-go-memo | PM Kit | 849 | 800-1500 + templates |
| check-pm-agents | quiz | 8 questions | 6-8 |
| interview-pm-agents | Interview | 1436 (10 blocks) | 1400-2400 |

## Canon used (re-derived by division)

- Eval sheet: 362 right of 407 fired = 88.94%; 0.8894 to the fourth power = 0.626 (illustrative independence
  assumption, labelled as such). Bills and utilities 51 of 58 = 87.9%; 3 of 58 = 5.2%.
- Analytics: 4,500,000 of 24,300,000 uncategorised = 18.5%.
- Tickets: reminder fired late 610 of 6,610 = 9.2%; nothing categorised 870.
- Cost sheet: human review ₹330 / 15 = ₹22 per item.
- Research: R1, R3, R5, R6 as in canon.
- Inherited open positions kept open: training consent scoped and conditional, two conditions unmet (named in the
  kit as a separate consent the memo does not change); Ask Pocketwise "no road, this quarter" untouched.
- Module 1 hard stops for the bill-payment helper restated unchanged and not softened.
- Invented, labelled numbers: the trend reports in `reading-the-hype-curve` (241 of 340; 12 of 96) and quiz Q5
  (660 of 1,200) are labelled inventions for exercises, not canon and not market facts. No new canon row needed.

## Case File: California DMV suspension of Cruise LLC's driverless permits, October 2023

Planned subject per outline (autonomous service suspended by its regulator; state regulator order and company
statements). Spent table checked: Cruise and the California DMV are not listed. Tesla/NHTSA (module 7) is a
different company, regulator action and reading; Air Canada/Moffatt not used. Sourcing time-boxed (~40 minutes).

Sources (retrieved 4 Dec 2026; PDFs extracted locally and searched):

- A. California DMV press statement, "DMV Statement on Cruise LLC Suspension", 24 October 2023.
  `https://www.dmv.ca.gov/portal/news-and-media/dmv-statement-on-cruise-llc-suspension/`
- B. NHTSA Part 573 Safety Recall Report, recall 23E-086, manufacturer recall 23-02, Cruise LLC, submission date
  shown NOV 07, 2023. `https://static.nhtsa.gov/odi/rcl/2023/RCLRPT-23E086-7725.PDF`
- C. Cruise LLC, "Equipment Recall Report (Section 573.6)" attached to the recall, submission date November 2, 2023.
  `https://static.nhtsa.gov/odi/rcl/2023/RMISC-23E086-4326.pdf`
- Document list found via `api.nhtsa.gov/safetyIssues/byNhtsaId?filter=nhtsaId&nhtsaId=23E086&name=recalls`.

Not used (not retrievable by fetch: bot wall / 403): the DMV order of suspension PDF (guessed path 404), the US
Attorney N.D. Cal. press release on Cruise (interstitial), NHTSA consent-order release (403). Nothing from them is
in the lesson; the lesson makes no claim about later proceedings.

| # | Claim in the lesson | Source and where | Status |
|---|---|---|---|
| 1 | DMV suspended deployment and driverless testing permits, effective immediately, 24 Oct 2023 | A, para 2 | Confirmed |
| 2 | Four grounds: 13 CCR 228.20(b)(6), 228.20(b)(3), 227.42(b)(5), 227.42(c), with the plain-words paraphrases given | A, bullet list | Confirmed; paraphrases track the bullet text |
| 3 | Safety-driver testing permit not affected; no set time; reinstatement to DMV's satisfaction | A, paras 1-2 | Confirmed |
| 4 | 2 Oct 2023 driverless-mode collision; human-driven vehicle struck pedestrian, propelled into AV path | B Chronology; C Chronology | Confirmed |
| 5 | AV braked aggressively, still made contact; after initial stop attempted to pull over, pulling the pedestrian forward | B Description of Defect; B/C Chronology | Confirmed |
| 6 | "inaccurately characterized the collision as a lateral collision" | B Description of Defect | Confirmed, quoted |
| 7 | 3 Oct: met DMV, NHTSA, other San Francisco officials; briefed CPUC; reported to NHTSA under Standing General Order | B/C Chronology | Confirmed |
| 8 | Review about three weeks, completed 23 Oct | B/C Chronology | Confirmed |
| 9 | 26 Oct estimate: collision with risk of serious injury could recur every 10m-100m miles on average | C Chronology | Confirmed; named as an estimated recurrence interval (10.3) |
| 10 | Findings, "the recent decision by the California DMV" and trust led to pausing driverless fleet | C Chronology; B Safety Risk dates pause 26 Oct | Confirmed |
| 11 | 950 units of driverless software; remedy is a software update; would have remained stationary | B Population, Remedy | Confirmed; named as a count of software units |
| 12 | Supervised fleet remained in operation | B/C Remedy | Confirmed |
| 13 | ABSENCE: no distance in B or C | Searched B and C for "feet", "distance": 0 hits | Confirmed (10.6) |
| 14 | ABSENCE: no mention of video in B or C | Searched "video": 0 hits | Confirmed |
| 15 | ABSENCE: A does not describe the incident or what was misrepresented | A read in full | Confirmed |
| 16 | ABSENCE: B and C do not use "misrepresent" or "suspen"; refer to DMV only as "the recent decision" | Searched: 0 hits; "DMV" appears only for the 3 Oct meeting and "the recent decision" | Confirmed |
| 17 | Location of the incident | Not stated in B or C beyond "San Francisco officials" | Cut from the lesson |

No accusation is made against Cruise or the DMV (10.2): the misrepresentation point is attributed to the DMV's
cited ground and the lesson says it makes no claim about what was or was not shown to whom.

## Quiz key

`1, 3, 0, 2, 3, 0, 3, 1` (Q1-Q2 unit 1; Q3 autonomy dial; Q4 arriving next; Q5 hype curve; Q6 Case File; Q7 PM Kit;
Q8 interview/stopping). No Try it scenario or numbers reused. Submitted over HTTP: intended key **8/8**, all zeros
**2/8**.

## Checks

- Render over HTTP (port 3988, signed in with dev OTP, item access granted via admin endpoint): all 8 units return
  `granted`, every heading set as expected, no horizontal overflow at 360 px, no console errors.
- Originality: `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` -> "No matching titles."
- `npm test` on the HEAD export: 156 of 157 pass. The one failure (`round4-dsa.test.js`) is `Cannot find module
  'bytes'` from `raw-body`: `node_modules\bytes` is absent in this checkout. A missing installed dependency, not a
  content issue; no installs were made (rule).
- No code anywhere; one "For technical readers" box in the module (prompt injection, unit 1). No diagrams.
- Ritual cap: "The uncomfortable row is the Nth" not used; dialogue closers vary.

## PROPOSED SHARED-FILE CHANGES

1. **Case File title and id** (ruling `case_file_titles_rule` / `case_file_ids_rule`). The source says permits were
   *suspended*, with a route to reinstatement and one permit unaffected; "lost its permit" overstates it.
   - Proposed title: **"Case File: the driverless permits a regulator suspended"**
   - Proposed id: **`case-the-driverless-permits-a-regulator-suspended`**
   - Every place to change: `content/courses/ai-product-management/course.json` (pm-agents, chapter `agents-apply`,
     lesson id and title); rename the file
     `content/courses/ai-product-management/pm-agents/case-the-driverless-permits-a-regulator-suspended.md`;
     `docs/content/ai-product-management-outline.md` row 5 of pm-agents (id, title, and "lost its permit" wording in
     the plan); any `content/roadmap-topics.json` link added for it; this notes file; then re-run originality.
2. **Spent table** (style 10, "Companies and bodies spent by this course"), add:
   `| 15 | Cruise LLC and the California DMV (driverless permit suspension, Oct 2023) | DMV statement 24 Oct 2023; NHTSA Part 573 recall 23E-086 and Cruise's attached report |`
3. **Canon:** no new row needed.
4. **Roadmap links:** to add (add-only) for agents/autonomy/emerging-areas topics, pointing at the module.
