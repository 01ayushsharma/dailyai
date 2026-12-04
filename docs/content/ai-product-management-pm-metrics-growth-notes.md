# AI Product Management: module 10 (`pm-metrics-growth`) writer notes

Writer notes for "Measuring Value and Growth". Written unit by unit, committed after each. No separate reviewer
(owner ruling); the writer self-checks.

## 1. Server

- Render server: PORT 3983, HOST 127.0.0.1, DB_FILE `.tmp\w-pm-metrics2\t.db`, SHOW_DEV_OTP=true, ADMIN_EMAILS a
  local test address for this process only. **PID 38732**, started 2026-12-04 by the pm-metrics-growth writer.
  Stop with `Stop-Process -Id 38732` alone; no other PID is ours.

## 2. Decisions

- **The north star for categorisation is "transactions carrying a category the user did not change"**, per 100
  transactions seen. Table 1 does not split manual recategorisations into "changed a label" and "filled a blank",
  so the November baseline is given as a bound by division, 79.3% to 81.5% (19,259,000 / 24,300,000 and
  19,800,000 / 24,300,000), not as a point. See proposed canon row.
- **No tool prices are quoted** in "The measurement stack". The canon has no tool-price row and section 5.2 forbids
  invented real-world prices, so the lesson computes the billing drivers (tracked users, events) from Table 1 and
  tells the learner to read the vendor's published price list.
- **A/B test, treatment and control are not re-defined**; module 9 defines them and defers design to this module.
- **Sample size** uses the common rule of thumb n per group = 16 x p(1-p) / d^2 (about 80% power, 5% two-sided),
  stated as a rule of thumb, with p from Table 1 (32% 30-day retention).
- **New users per month**: Table 1 gives registered users only, so 23,000 a month (991,000 - 968,000 and
  1,014,000 - 991,000) is **net** growth in registrations, a floor on gross sign-ups. Every unit that uses it says so.
- Inherited open positions kept open: consent for training on corrections is scoped and conditional with two
  conditions unmet (module 4); Ask Pocketwise is "no road, this quarter" (module 5).

## 3. Case File

See section 5.

## 4. Word counts (prose only)

| Unit | Words | Band |
|---|---|---|
| the-metric-tree | 1327 | 900-1600 |
| adoption-retention-and-trust | 1149 | 900-1600 |
| proving-it-was-you | 1139 | 900-1600 |
| okrs-and-growth-loops | 1207 | 900-1600 |
| the-measurement-stack-and-its-bill | 1141 | 900-1600 |
| case-the-growth-metric-that-turned-overnight | 1297 | 900-1600 |
| kit-experiment-design | 819 | 800-1500 (+ templates) |
| check-pm-metrics-growth | 8 questions, key 1,3,0,2,3,0,2,1 | 6-8 |
| interview-pm-metrics-growth | 1560 (12 blocks) | 1400-2400 |

Quiz coverage: Q1 tree, Q2 trust, Q3 attribution, Q4 OKRs, Q5 loops, Q6 stack, Q7 Case File (asks which reading the
filing does NOT support, per 10.4), Q8 kit. No question reuses a Try it scenario or its numbers.

## 6. Checks

- Originality (`--fuzzy` A, B, C): "No matching titles."
- `npm test`: 157/157 pass.
- Render over HTTP on PID 38732: all 9 units 200/granted, headings as per anatomy, 360 px: no overflow, no page
  errors; diagram text fits its boxes at 1100 px. Quiz over HTTP: key 8/8, all-zeros 2/8.
- Server PID 38732 stopped with `Stop-Process -Id 38732`.
- `content-status.js` not run: it rewrites `content/CONTENT_PROGRESS.md`, a shared file.
- One "For technical readers" box in the module (peeking, in `proving-it-was-you`).
- Departure: the outline's "the bill at a million users" is taught as billing drivers (412,000 actives vs
  1,014,000 profiles; 24,300,000 transactions as events), not as rupee prices, because the canon has no tool-price
  row (5.2).

## 5. Case File verification

**Subject:** Chegg, Inc., Q1 2023 results (planned subject per outline; first candidate, succeeded; not in the
spent table; no other course in `content/` mentions Chegg - grep checked).
**Source (single primary):** Form 8-K filed with the SEC on 1 May 2023, accession 0001364954-23-000067, Exhibit
99.01 "Chegg Announces First Quarter 2023 Earnings" (press release + prepared remarks of CEO and CFO). Working path:
`https://www.sec.gov/Archives/edgar/data/1364954/000136495423000067/a9901-financialresultsq120.htm`
(retrieved 2026-12-04 via EDGAR with a declared User-Agent; text extracted locally). Call Q&A not in the filing and
not used. Time spent sourcing: about 15 minutes.

| # | Claim in the lesson | Source text | Status |
|---|---|---|---|
| 1 | 8-K filed 1 May 2023 with Exhibit 99.01, Q1 = three months ended 31 March 2023 | EDGAR index; exhibit opening line | Confirmed |
| 2 | Santa Clara, California; NYSE listed | "SANTA CLARA, Calif."; "(NYSE:CHGG)" | Confirmed |
| 3 | Prepared remarks of Dan Rosensweig (CEO) and Andy Brown (CFO) | "Prepared Remarks - Dan Rosensweig, CEO & President"; "Prepared Remarks - Andy Brown, CFO" | Confirmed |
| 4 | Total net revenues $187.6m, down 7% YoY | Highlights bullet | Confirmed; kind: YoY revenue change |
| 5 | 5.1m Subscription Services subscribers, down 5% YoY | Highlights bullet | Confirmed; kind: YoY change in subscriber count |
| 6 | "saw no noticeable impact ... meeting expectations on new sign-ups" | CEO remarks, verbatim | Confirmed |
| 7 | "since March ... significant spike ... We now believe it's having an impact on our new customer growth rate" | CEO remarks, verbatim | Confirmed; kind: management belief, unquantified |
| 8 | "very strong retention rates"; positive recovery in enrollment trends expected | CEO remarks | Confirmed |
| 9 | Met or exceeded revenue and adjusted EBITDA guidance | CFO: "met or exceeded our revenue and adjusted EBITDA guidance" | Confirmed |
| 10 | CFO guidance quote, current quarter only | CFO remarks, verbatim | Confirmed |
| 11 | Q2 total revenue guidance $175m-$178m | Business Outlook | Confirmed; kind: forecast range |
| 12 | Evaluating areas to reduce existing expenses and CAPEX | CFO remarks | Confirmed |
| 13 | CheggMate "in cooperation with OpenAI", beta later that month | CEO remarks | Confirmed |
| 14 | "85% of students would prefer to have human experts involved", company research, no sample or method given | "Based on our research, 85% ..."; no sample/method in exhibit | Confirmed (absence checked: no "survey", no sample size) |
| 15 | ABSENCE: no figure for new-account growth or retention rate | Searched "new account" (2 hits, both qualitative), "retention" (4 hits, none numeric for students) | Confirmed |
| 16 | ABSENCE: no description of how the change was linked to ChatGPT | Searched "cohort", "holdout", "survey": 0 hits; ChatGPT 5 hits, none methodological | Confirmed |
| 17 | ABSENCE: no stated cause for the 5% / 7% YoY falls | Highlights carry no causal language | Confirmed |
| 18 | "overnight" appears once, in "these transitions don't happen overnight" | Search: 1 hit, CEO remarks | Confirmed |
| 19 | ABSENCE: no word for reversal; no share-price figure or market reaction | "revers", "share price", "stock price": 0 hits | Confirmed |

No real organisation is accused of an error (10.2). The lesson's readings are framed as what the filing allows a
PM to learn, not as judgements on Chegg's management.


## PROPOSED SHARED-FILE CHANGES

1. **Case File title (ruling `case_file_title_myth`).** "Case File: the growth metric that turned overnight" is not
   defensible: the filing's only "overnight" says transitions "don't happen overnight", and the change is dated
   "since March". Proposed title: **"Case File: the new-customer growth that changed after March"**. Optional id
   rename to `case-the-growth-rate-that-changed-after-march` (ruling `case_file_ids_rule`). Every place to change:
   `content/courses/ai-product-management/course.json` (lesson title, and id if renamed);
   the file name `pm-metrics-growth/case-the-growth-metric-that-turned-overnight.md` (only if id renamed);
   `docs/content/ai-product-management-outline.md` row 6 of `pm-metrics-growth` (title, id, one-line plan: replace
   "growth reversed" with "new-customer growth rate was affected, by its own account"); any
   `content/roadmap-topics.json` link to the old id; these notes.
2. **Spent-table row (style file, 10.6 table):** `| 10 | Chegg, Inc., Q1 2023 results | SEC Form 8-K, 1 May 2023, Exhibit 99.01 (release + prepared remarks) |`.
3. **Canon row proposal (pocketwise-and-its-numbers.md, Table 1):** split "Manual recategorisations" into
   "changed an existing category" and "filled an Uncategorised transaction". Derivation: today the module can only
   bound the north star, 19,259,000 / 24,300,000 = 79.3% to 19,800,000 / 24,300,000 = 81.5%. Values for the split
   would have to be set by the orchestrator (must sum to 512,000 / 528,000 / 541,000); this module does not invent them.
4. **Canon note:** "new users per month" is not a Table 1 row; this module uses net registered-user growth,
   23,000 a month in Oct and Nov (991,000 - 968,000; 1,014,000 - 991,000), always labelled net. A gross sign-ups row
   would let later modules size experiments properly.
5. **Roadmap links** (`content/roadmap-topics.json`, add only): north star / metric tree -> `the-metric-tree`;
   vanity metrics, retention, adoption -> `adoption-retention-and-trust`; attribution, holdout,
   difference-in-differences -> `proving-it-was-you`; OKRs, growth loops, product-led growth ->
   `okrs-and-growth-loops`; analytics tools / CDP / warehouse -> `the-measurement-stack-and-its-bill`;
   A/B test design / sample size -> `kit-experiment-design`.

