# AI Product Management: module 8 (`pm-evals`) writer notes

Writer notes for "Evals Are the PM's Job". Written unit by unit, committed after each.

## 1. Server

- Render server: PORT 3981, HOST 127.0.0.1, DB_FILE `.tmp\w-pm-evals2\t.db`, SHOW_DEV_OTP=true, ADMIN_EMAILS a
  local test address for this process only. **PID 32216**, started 2026-12-04 by the pm-evals writer. Stop with
  `Stop-Process -Id 32216` alone; no other PID is ours.

## 2. Units and word counts

See section 7.

## 3. Decisions

- **The golden set lives in the PM Kit** (`kit-eval-rubric-and-golden-set`), section "The filled example", as two
  tables: the 40 questions with expected answers (G01-G40), then the 40 results rows. Module 17 reuses these rows;
  the Deep Dive and the Check cite them and do not restate different figures.
- **The golden set is for Ask Pocketwise**, because module 17's capstone pack is Ask Pocketwise. Categorisation keeps
  the 500-row eval sheet (Table 5) as its measuring sample; this module does not build a second categorisation set.
- **Per-category precision cannot be computed from Table 5** and lesson 1 says so: the "Wrong" column records where
  a row came from, not which category it was wrongly given. What the sheet supports is computed: precision when a
  rule fires 362/407 = 88.9%, recall 362/500 = 72.4%, F1 724/907 = 79.8%, per-category share right of rows in that
  category, and per-category right-when-it-fires.
- **R-squared and average error** (lesson 2) are taught with plain arithmetic on a stated toy example, explicitly not a
  Pocketwise figure, because the canon has no spend-forecast table. See proposed changes.

- **Interview** has 12 blocks, ordered basic to senior, using the module 1 evidence paragraph. Every figure in it
  restates a lesson figure (362/407, 72.4%, 480/500, 35/40, 8/13, 30/40, 84.4%, BMJ C index ranges).
- No diagrams and no "For technical readers" box in this module.

## 4. Case File sourcing

- Planned subject (Epic sepsis model, JAMA 2021) is already in the spent table (pm-trust-risk area). Not used.
- Candidate 1: Beede et al., CHI 2020 (Google diabetic retinopathy screening, Thailand). ACM page returned 403 and
  the PDF fetch timed out. Rejected as not retrievable.
- Candidate 2 (used): Wynants et al., "Prediction models for diagnosis and prognosis of covid-19: systematic review
  and critical appraisal", BMJ 2020;369:m1328, living review, update 4 (final version accepted 17 Jul 2022), open
  access, https://www.bmj.com/content/369/bmj.m1328.

| Claim in the lesson | Source location | Status |
|---|---|---|
| Search to 17 Feb 2021; 126,978 titles screened | Abstract / results | Verified |
| 412 studies, 731 models or validations | Abstract | Verified |
| 606 prognostic in 310 studies; 381 new, 225 external validations | Results | Verified |
| Risk of bias 29 low, 32 unclear, 545 high (545/606 = 89.9%) | Results | Verified, division redone |
| Sample size inadequate 408 (67%); evaluation inadequate 338 (56%) | Results | Verified |
| C index low-risk studies: 0.77-0.93 development, 0.56-0.78 external validation | Results | Verified |
| C index 1 perfect, 0.5 chance; external > internal > apparent | Methods / box | Verified |
| CHARMS and PROBAST, two independent reviewers, covid-PRECISE with Cochrane Prognosis Methods Group | Methods | Verified |
| Median development sample 414 with 74 events; 556 single-country models | Results | Verified |
| Box 1 quote on not recommending routine use before external validation | Box 1 | Verified, quoted verbatim |
| Five adequate models named (QCovid, PRIEST, Carr, ISARIC4C Deterioration, Xie) | Results | Verified |
| "probably optimistic" | Conclusions | Verified, quoted |
| Absence claim: the review does not say any named model was withdrawn | Whole text | Not claimed; lesson makes no withdrawal claim (10.6) |
| Usable-format figures 158 (41%) vs 161 (42%) | Results | Deliberately omitted: different bases (10.2/10.3) |

No real organisation is accused of wrongdoing; the lesson describes published appraisal findings only.

## 5. Check

`check-pm-evals.json`, 8 questions, key **2,0,3,1,2,0,3,1**. Submitted over HTTP on port 3981 with the key:
8/8. (A second all-zeros run could not be done in the same session because the reader showed the check as already
submitted.)

## 6. Verification

- All 10 units rendered over HTTP (API status 200, access granted) and at 360px in Edge via Playwright: no page
  overflow, no wide elements outside tables/code, 0 console errors.
- Originality: `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` -> "No matching titles."
- `npm test`: 157 tests, 157 pass, 0 fail.
- Server PID 32216 stopped with `Stop-Process -Id 32216`.

## 7. Word counts (prose only)

| Unit | Words | Band |
|---|---|---|
| the-four-boxes | 1250 | 900-1600 |
| choosing-the-metric-that-matches-the-cost | 1206 | 900-1600 |
| building-a-golden-set | 1215 | 900-1600 |
| judging-answers-with-rubrics-and-judges | 1152 | 900-1600 |
| offline-online-and-good-enough | 1162 | 900-1600 |
| kit-eval-rubric-and-golden-set | 1319 | 800-1500 |
| deep-dive-precision-and-recall-in-a-spreadsheet | 934 | 900-1600 |
| case-the-alert-that-looked-good-until-measured | 1373 | 900-1600 |
| interview-pm-evals | 1507 | 1400-2400 |

## 8. PROPOSED SHARED-FILE CHANGES

1. `course.json` (pm-evals): keep id `case-the-alert-that-looked-good-until-measured`; retitle to "Case File: the
   scores that looked better before anyone else measured them" (the source is covid prediction models, not one
   hospital alert). Mirror in the outline's pm-evals Case File line (subject: Wynants et al., BMJ 2020;369:m1328).
2. Style spent-subject table: add "covid-PRECISE living review of covid-19 prediction models (Wynants et al., BMJ
   2020;369:m1328) - pm-evals".
3. Canon lesson (optional): add a "system said" column to Table 5 so per-category precision becomes computable.
4. Canon lesson (optional): a small spend-forecast table so lesson 2's R-squared/average-error example can use canon.
5. Canon lesson (optional): one line pointing to the golden set location (`pm-evals/kit-eval-rubric-and-golden-set`).
6. `roadmap-topics.json`: link precision/recall, confusion matrix, golden set, LLM-as-judge and offline/online eval
   topics to the matching pm-evals units.
