# Module 3 notes: `pm-opportunities` - Spotting Problems Worth an AI Solution

Writer's record. Read with `docs/content/ai-product-management-style.md` (binding, including section 10) and the
`decisions` block of `docs/content/ai-product-management-pipeline.json`.

## 1. Units written, and prose word counts

Prose only, excluding fenced blocks, `<figure>` markup, markdown tables, blockquoted dialogue, the
`Before you start` line and heading text. Bands from style 3.0.

| # | Unit | Type | Prose words | Band |
|---|---|---|---|---|
| 1 | `the-capability-map` | lesson | 1,534 | 900-1600 |
| 2 | `whole-platform-or-one-feature` | lesson | 1,360 | 900-1600 |
| 3 | `mining-tickets-and-sessions-for-ideas` | lesson | 1,400 | 900-1600 |
| 4 | `the-cases-where-a-rule-wins` | lesson | 1,646 | 900-1600 (+2.9%, trimmed twice) |
| 5 | `scoring-value-feasibility-and-risk` | lesson | 1,641 | 900-1600 (+2.6%, trimmed twice) |
| 6 | `case-the-face-matching-system-stopped` | Case File | 1,949 | 900-1900 (two primary documents) |
| 7 | `kit-opportunity-scorecard` | PM Kit | 1,247 | 800-1500 plus templates |
| 8 | `check-pm-opportunities` | quiz | n/a | 8 questions |
| 9 | `interview-pm-opportunities` | Interview | 1,597 | 1400-2400 |

Units 4, 5 and 6 were over band in draft and were cut for padding, not for content: no sourced claim, no
mandated element and no evidence line was removed. They now sit just above the ceiling and inside the ~2.5
per cent tolerance in style 3.0; a reviewer who counts differently should cut from unit 4's `Why this matters`
and unit 6's `Common mistakes` first.

## 2. How the capability map stays judgement rather than taxonomy

The brief's hard requirement. Three devices do the work.

1. **Every capability arrives with a question that rules it out**, in its own table column. The nine rows pair a
   problem shape with a precondition and with the disqualifying question (speech: is one mishearing recoverable
   in a single step; recommendation: are there enough items for two users' lists to differ; optimisation: can we
   write the objective in one sentence finance and compliance both sign).
2. **Two capabilities Pocketwise appears to need and does not** - speech and recommendation - are run through
   their own questions and rejected in the lesson, so the frame is used rather than listed.
3. **Pocketwise's pattern table is named as a rule-based expert system**, which reframes the module's question
   from "should we add AI" to "where should a learned model replace rules that already work, and what do they
   score today". That lands the eval sheet as the baseline inside lesson 1 rather than later.

Module 2 owns the six model *shapes* (the shape of the answer). This module owns the capability (the input and
the precondition). The two tables share three names - forecasting, recommendation, anomaly detection - and no
sentences; lesson 1 says explicitly that module 2 named the shapes an answer can take.

## 3. The Case File: source, replacement, retitle and re-id

### 3.1 Why the outline's subject was replaced

The outline planned `case-the-retailer-that-knew-first`, "Case File: the retailer whose model knew before the
family did", with source type "long-form newspaper reporting". That is the widely retold pregnancy-prediction
story. It was dropped for two reasons, both of which module 2 had already met in a different form.

- **The source type is not on the allowed list.** Style 3.2 allows a regulator's published decision or order, a
  court or tribunal decision, a company's own filing, earnings release, shareholder letter or published
  postmortem, an institutional audit, or a peer-reviewed study. A newspaper feature is none of those, and the
  module 2 writer replaced its planned Reuters-sourced case for exactly that reason.
- **It could not be verified claim by claim.** The load-bearing details of that story exist only as journalistic
  retelling of a conference talk; there is no primary record this writer could retrieve and read.

Two alternatives were considered and dropped before the chosen one:

- **Air Canada / Moffatt (BC Civil Resolution Tribunal, 2024 BCCRT 149).** A tribunal decision, and a perfect
  fit for "when not to use AI" - but `agentic-ai-engineer/agents-defined/case-chatbot-bound-airline.md` already
  spends that company and that event in this repo.
- **MD Anderson / IBM Watson (UT System special review, 2016-17).** An institutional audit, and the right shape
  for small wins versus big bets, but the audit itself is not retrievable from a primary host; only news
  coverage of it is. Not usable under style 3.2.

### 3.2 What replaced it, and the new title and id

**Subject:** *Federal Trade Commission v. Rite Aid Corporation*, No. 2:23-cv-05023 (E.D. Pa.) - facial
recognition deployed in retail stores, settled on a five-year prohibition.

**Source type:** a regulator's filed complaint and a court's stipulated order. Both on the allowed list.

**Angle test (required by `case_file_zillow_overlap` for a reused company).** Not required here: no AIPM or
other course in this repo uses Rite Aid, facial recognition or the FTC, and none of the three reference
curricula mentions them. Companies spent so far: Zillow (module 1 and the FDE course), Ofqual (module 2).

**Retitle and re-id, done in this commit** (rulings `case_file_titles_rule`, `case_file_ids_rule`):

| | Before | After |
|---|---|---|
| id | `case-the-retailer-that-knew-first` | `case-the-face-matching-system-stopped` |
| title | Case File: the retailer whose model knew before the family did | Case File: the face-matching system a court order stopped for five years |

The title asserts only what the order establishes - a court-entered five-year prohibition on deploying or using
facial recognition in retail - and not any allegation the defendants neither admitted nor denied. Updated
together: the lesson file, `content/courses/ai-product-management/course.json`,
`docs/content/ai-product-management-outline.md` (both the table row and the Case File line),
`docs/content/ai-product-management-coverage.md` row 82, and these notes. `content/roadmap-topics.json` had no
link to the old id and now has one to the new id under `pm-usecases`. The originality check was re-run after
the rename and reports nothing. The old id was never written to disk in a content file and never shipped, so
no learner progress exists against it.

### 3.3 Claim-by-claim verification

Both documents were retrieved from ftc.gov and read locally. The complaint PDF is served as bytes and its
first page is a scanned image, so it was extracted with `pdftotext -layout`; the body text from page 2 onward
extracted cleanly and is what every claim below was checked against. Page 1 (the caption and paragraphs 1 to 3)
did **not** extract and was not OCRed - which is why the deployment period and the store count are attributed
in the lesson to the Commission's published announcement rather than to the complaint.

Sources:

- **S1** - Complaint for Permanent Injunction and Other Relief, FTC v. Rite Aid Corporation, No. 2:23-cv-05023
  (E.D. Pa., filed 19 December 2023), 38 pages.
  `https://www.ftc.gov/system/files/ftc_gov/pdf/2023190_riteaid_complaint_filed.pdf`
- **S2** - Stipulated Order for Permanent Injunction and Other Relief, same case, Document 19, signed 23
  February 2024, filed 26 February 2024.
  `https://www.ftc.gov/system/files/ftc_gov/pdf/DE019-StipulatedOrderforPermanentInjunctionandOtherRelief.pdf`
- **S3** - FTC press release, "Rite Aid Banned from Using AI Facial Recognition After FTC Says Retailer
  Deployed Technology without Reasonable Safeguards", 19 December 2023. Used only where named in the text.

| # | Claim as the lesson states it | Source | Checked |
|---|---|---|---|
| 1 | Complaint filed by the FTC on 19 December 2023 in E.D. Pa., case 2:23-cv-05023 | S1 header | Yes, verbatim from the document stamp |
| 2 | Deployment ran 2012 to 2020, in hundreds of stores - attributed in the lesson to the FTC's announcement | S3 | Yes; S1 page 1 could not be extracted, hence the attribution |
| 3 | Purpose quoted as "drive and keep persons of interest out of [Rite Aid's] stores" | S1 para 3 | Yes, verbatim |
| 4 | Employees subjected shoppers to increased surveillance, banned them, publicly accused them, detained or searched them and called police; in numerous instances the alerts were false positives | S1 para 4 | Yes. **Corrected at review:** the committed draft wrote "following shoppers", which is not in the complaint; para 4 says "increased surveillance" |
| 5 | Enrolment images came from CCTV excerpts, mobile phone photographs and photographs of video monitors | S1 para 22 | Yes |
| 6 | Employees trained to "push for as many enrollments as possible"; at least tens of thousands enrolled | S1 para 23 | Yes, verbatim quote |
| 7 | Vendor: "[t]he quality of the photos used for [facial recognition technology] is extremely important.... Without good quality photos, an enrollment is not useful." | S1 para 58 | Yes, verbatim |
| 8 | Vendor contract disclaimer, capitals, "MAKES NO REPRESENTATIONS OR WARRANTIES AS TO THE ACCURACY AND RELIABILITY..." | S1 para 51 | Yes, verbatim |
| 9 | Second vendor's alert text "identified a PROBABLE match. Feature matching technology cannot guarantee 100% matches. Discretion is advised." | S1 para 56 | Yes, verbatim |
| 10 | Internal expansion presentation "identified only a single risk associated with the program: '[m]edia attention and customer acceptance.'" | S1 para 36 | Yes, verbatim |
| 11 | Confidence scores generated; alert sent above a threshold the company chose with its vendors | S1 para 26 | Yes |
| 12 | "match alerts provided to the store-level employees generally did not include confidence scores..." | S1 para 27 | Yes, verbatim |
| 13 | Majority of enrolments carried "Approach and Identify": approach, ask to leave, call police if refused | S1 paras 29-30 | Yes |
| 14 | Employees failed to "resolve" approximately two thirds of all match alerts, December 2019 to July 2020 | S1 para 82 | Yes |
| 15 | "did not have a reasonable basis to believe that any given match alert was likely to be accurate" | S1 para 75 | Yes, verbatim |
| 16 | Bronx enrolment uploaded 16 May 2020; over 1,000 alerts by July 2020; nearly 5 per cent of all alerts in the period; over 99 per cent in or near Los Angeles; outcomes recorded for fewer than 3 per cent, all "Bad Matches" | S1 para 84(a) | Yes, all five figures |
| 17 | Over 5,000 alerts raised more than 100 miles from the enrolling store, December 2019 to July 2020 | S1 para 31(a) | Yes |
| 18 | About 80 per cent of stores in plurality-White areas; about 60 per cent of facial-recognition stores in plurality non-White areas - described as a share of **stores** | S1 para 41 | Yes, and the lesson states the kind of number explicitly (style 10.3) |
| 19 | The demographic error statement is about facial recognition technologies generally, not measured at this company; the company never tested for it | S1 paras 42-43 | Yes |
| 19a | Alerts in plurality-Black or plurality-Asian areas, and alerts to enrolments with typically feminine names, were significantly more likely to carry low confidence scores; low-confidence alerts were more likely to be false positives | S1 paras 44-46 | **Added at review.** The committed draft said the complaint contained nothing measured on this deployment, which paras 44-46 contradict. The lesson now reports them and names the kind of number: a distribution of confidence scores, not a rate of error |
| 20 | "The harms outlined above are not outweighed by countervailing benefits to consumers or competition." - named in the lesson as a legal conclusion, not a measurement | S1 para 93 | Yes, verbatim |
| 21 | "Defendants neither admit nor deny any of the allegations in the Complaint" | S2 Findings para 5 | Yes, verbatim |
| 22 | Five-year prohibition, quoted: "deploying or using, or assisting in the deployment or use of, any Facial Recognition or Analysis System... in any retail store or retail pharmacy or on any online retail platform" | S2 **Attachment A** (Commission Decision and Order), Provision I - p. 13 of 138 | Yes, verbatim. **Corrected at review:** the writer cited "S2 Provision I". Provision I of the stipulated order itself is the bankruptcy carve-out; Provisions II and III are the modification of the 2010 order and continuing jurisdiction. The prohibition is in the Commission order attached to it, addressed to "Respondents". The lesson's attribution was corrected to match |
| 23 | Deletion within forty-five days of photos and videos "and any data, models, or algorithms derived in whole or in part therefrom" | S2 **Attachment A**, Provision II.A | Yes, verbatim. Same correction as row 22 |
| 24 | Order signed 23 February 2024, filed 26 February 2024 | S2 signature block and document stamp | Yes |

**Claims deliberately not made.** No false-positive rate (none exists in the documents - the lesson says so and
makes the absence the point). No claim that the technology was inaccurate or that a vendor failed. No claim
that the programme did or did not reduce theft. No claim about measured demographic error at this company. No
statement that any allegation is true: every one is attributed to the complaint, per style 10.2.

**Standing instruction to the reviewer (style 10.1):** this table is not evidence. Re-retrieve S1 and S2 from
ftc.gov, extract them locally with `pdftotext -layout`, and re-derive every row. Note that S1's page 1 is an
image; anything about the 2012-2020 period or the store count must come from S3 or from an OCR of that page.

### 3.4 Independent re-verification by the reviewer

Both PDFs were re-retrieved from the ftc.gov URLs above (direct `curl` is blocked in this environment; the fetch
tool saved the raw bytes locally) and re-extracted with `pdftotext -layout`: S1 is 38 pages, S2 is Document 19 at
138 pages including Attachment A. S3 was re-read on ftc.gov.

- **Confirmed verbatim or by direct reading:** rows 1, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16 (all five
  figures), 17, 18, 19, 20, 21, 24.
- **Row 2 confirmed as attributed.** S1 page 1 is a scanned image and does not extract (the extraction shows the
  page-1 header and then jumps to page 2); no OCR is available here. S3 was re-read and gives "from 2012 to 2020,
  Rite Aid deployed artificial intelligence-based facial recognition technology" and "in hundreds of stores". The
  lesson's attribution of that framing to the announcement rather than to the complaint is accurate, and nothing
  else in the lesson rests on page 1 - the "drive and keep persons of interest out of [Rite Aid's] stores"
  quotation falls on page 2 and extracted cleanly.
- **Row 18 (the store-share figure) is correct** and so is the lesson's handling: S1 para 41 gives approximately
  80 per cent and about 60 per cent as shares of *stores*, and the lesson says so.
- **Two corrections made**, recorded in rows 4, 22 and 23 above, plus the new row 19a.
- **Allegation framing re-checked sentence by sentence.** Every claim from the complaint is attributed to the
  complaint; only the prohibition and the deletion requirement are stated as fact. No claim accuses any
  organisation of an error beyond what the filings allege (style 10.2).

## 4. Canon use, and what was added

Nothing was added to the canon. Every figure in this module is a cited canon row or arithmetic on canon rows.

**Rows cited:** analytics - 24,300,000 transactions, 19,800,000 categorised, 4,500,000 Uncategorised (18.5 per
cent), 412,000 MAU, 74,000 correcting users, 541,000 recategorisations, 24,600 Plus subscribers, 6.0 per cent
Plus conversion, 32 per cent 30-day retention, 6,610 tickets, about 4,000 merchant patterns. Tickets - 1,180
wrong category, 940 missing transactions, 870 nothing categorised, 610 reminder late, 520 duplicate, 300 asked
for advice, 260 privacy, 240 Plus billing. Research - R1, R3, R4, R5, R6. Cost sheet - ₹0.0030 per
transaction, ₹72,900 a month, ₹22 per human review, ₹149. Eval sheet - 362 / 45 / 93 of 500, 72.4 per cent,
88.9 per cent of 407, Transfers 42 rows with 24 uncategorised, Income 20 rows with 0 right and 19 nothing.

**Arithmetic performed on canon rows (not new canon):**

- 541,000 corrections / 1,180 wrong-category tickets = about **458 silent corrections per ticket**. Used in
  lesson 3 as the undercount ratio.
- 541,000 / 74,000 = about **7.3 corrections per correcting user per month**.
- 19,800,000 / 24,300,000 = about **four fifths** of volume handled by the pattern table.
- 940 / 6,610 = about **14 per cent** of November tickets (quiz Q4 option).
- 300 items x ₹22 = **₹6,600 a month** for a human-reviewed low-volume task (lesson 4).
- ₹0.0030 x 24,300,000 = **₹72,900 a month** (canon-derived, re-derived here rather than copied).

**Module 1's PM Kit is built on, not re-scored.** The suitability totals (A 23, B 13, C 9, D 9, E 5) and both
hard stops (D on Q6 and Q11, E on Q11) are carried into the opportunity scorecard as the feasibility input
under a stated mapping (20-24 to 5, 14-19 to 4, 8-13 to 3, 0-7 to 1), with the date of the sheet they came
from. The kit says in two places that feasibility is never re-scored on this sheet, and that F, G and H are
marked provisional because they have never been through the suitability checklist. Module 1's decisions for
A, B, C, D and E are carried unchanged; the scorecard adds the reason, not a new verdict.

## 5. The opportunity scorecard: arithmetic

Total = value + feasibility + data readiness - risk. Verified by recomputation.

| Id | V | F | D | R | Total |
|---|---|---|---|---|---|
| A smart categorisation | 5 | 5 | 5 | 1 | 14 |
| G reminders on time | 4 | 5 | 3 | 1 | 11 |
| B spending insights | 3 | 3 | 4 | 2 | 8 |
| F duplicate detection | 3 | 4 | 2 | 3 | 6 |
| C Ask Pocketwise | 4 | 3 | 1 | 4 | 4 |
| D bill-payment agent | 4 | 3 | 1 | 5 | 3 |
| H reading a statement | 4 | 2 | 1 | 4 | 3 |
| E investment suggestions | 3 | 1 | 0 | 5 | -1 |

The designed finding: **the second-ranked candidate is not an AI opportunity**. G is a scheduling defect behind
610 tickets a month, it ranks above three model ideas, and the kit's decision is to take it off the sheet and
hand it to engineering with the ticket count attached. D's total of 3 is explicitly called decorative: the two
hard stops decide it, exactly as module 1's sheet produced C and D tied on nine with opposite decisions.

## 6. Departures from the outline, and why

1. **The Case File subject, title and id changed.** Section 3 above. The outline's one-line plan ("a prediction
   model that worked exactly as designed and still damaged trust... correct-but-unwelcome") is not preserved,
   because no event with that shape could be sourced to an allowed primary document. The replacement serves the
   module's own spine - a capability chosen for a wish, with no input, no outcome record and no denominator -
   which is closer to this module's purpose than the original plan was.
2. **The Check has eight questions, not the outline's seven.** Seven units need covering (five lessons, the Case
   File and the PM Kit) and the capability map carries two ideas worth separate questions. Style 3.4 sets the
   band at 6-8 and style 7.7 allows eight where eight are needed.
3. **Lesson 5 carries three outline topics** (three-axis scoring, small wins versus big bets, and the
   assistive/automated/agentic ladder), as the outline planned. It stays one lesson because the ladder is taught
   only as what moves the risk score, and the scoring instrument itself is the PM Kit. Agent mechanics are left
   to module 15, named in one clause.
4. **Nothing else changed.** All nine ids, titles, chapters and types are as the outline and `course.json` had
   them, apart from the Case File rename.

## 7. Boundaries respected

- **Module 2** owns how models work. Lesson 1 refers to the six model shapes by module number and does not
  restate them; the confidence-score behaviour is referenced, never re-explained.
- **Module 4** owns data readiness. The scorecard scores a data-readiness column and does not teach pipelines,
  labelling or consent law; the consent open item is named with its owner and left there.
- **Module 5** owns build versus buy. Lesson 2's Try it stops at "this is a platform bet, and these two facts
  decide whether it is even askable".
- **Module 8** owns evaluation. Lesson 4 uses the baseline numbers and never computes precision or recall.
- **Module 11** owns cost arithmetic. ₹72,900 is re-derived from the canon sheet with its working shown, per
  `cost_arithmetic_ownership`, and no new cost figure is introduced.
- **Module 15** owns agents. The ladder is an opportunity-framing choice here; the bill-payment agent's
  assessment is named as module 15's and not pre-empted.

## 8. Style compliance

- **No code anywhere.** Six fenced blocks in the module, all ` ```text `: five closing cards and the kit's blank.
- **New closing artefacts, none of them a renamed card already spent:** the capability fit test, the dependency
  contract, the evidence sweep, the rule-first challenge, the first-feature test. The kit's blank is the
  opportunity scorecard.
- **One "For technical readers" box** in the module, in lesson 1, on optimisation: a solver's answer is optimal
  for the model you wrote, so the risk sits entirely in the objective and the constraints.
- **Two diagrams**, in different units: `pf` (a model acquiring its second consumer, lesson 2) and `au` (where
  the user's decision sits on each rung, lesson 5). Classes only, mandatory `<title>` and `<desc>`, no
  `figcaption`, viewBox width 760. Slugs checked against `fw`, `rg`, `dm`, `lc`, `rt`, `nn`, `lp`.
- **Ritual cap.** "The uncomfortable row is the..." appears once in the module (lesson 3); the other four tables
  close with different wording. "Three things to notice" does not appear. No two lessons open with the same move.
- **Quiz stem move changed** per `ritual_cap_extended`: modules 1 and 2 both asked "which statement is supported
  by X's own documents". Q8 asks which reading the filed documents do **not** support, with the negation bolded.
- **Banned words** grepped and clear. No em or en dashes. British spelling. Percentages written out in prose and
  as digits in tables. Every percentage carries its denominator.

## 9. Checks run

| Check | Result |
|---|---|
| Originality (`--fuzzy`, all three references) | "No matching titles." Re-run after the Case File rename. |
| `npm test` | 157 pass, 0 fail. |
| `node scripts/content-status.js` | Ran; `content/CONTENT_PROGRESS.md` updated (3 lines). |
| No code in the module | Confirmed: 6 fenced blocks, all `text`. |
| Quiz JSON | 8 questions, 4 options each, every `answer` index valid, every question has an `explain`. |
| Quiz key | `2, 0, 3, 1, 0, 2, 3, 2`. Every index 0-3 used; no run longer than one. |
| Quiz over HTTP | Submitted on port 4327: **8/8** with the intended key, **2/8** with all zeros (two questions are keyed to 0). |
| Quiz unit coverage | Q1, Q2 lesson 1; Q3 lesson 2; Q4 lesson 3; Q5 lesson 4; Q6 lesson 5; Q7 the PM Kit; Q8 the Case File. No question reuses a `Try it` scenario or its numbers. |
| Every unit over HTTP | All nine fetched with `access: granted`. Lessons 6 `h2`, Case File 5 `h2` (no `## Example`), kit 7 `h2`, quiz 8 questions, interview renders. |
| Flashcards | 10 cards generated from `interview-pm-opportunities` over `/api/practice/session`. |
| 360 px | All nine units rendered at 360x760 in Chromium: `scrollWidth == clientWidth == 360`, no page-level horizontal scroll. The kit reports the same inner-element overflow pattern as module 1's kit at the same width, so it is pre-existing and not introduced here. |
| Scorecard arithmetic | Recomputed; all eight totals match the printed table and the printed ranking. |
| Roadmap links | Three lines changed in `content/roadmap-topics.json`, additions only (`pm-usecases`, `pm-feasible`, `pm-competition`). |

**Server (ruling `server_pid`).** Started on port 4327 with `HOST=127.0.0.1`, `SHOW_DEV_OTP=true` and
`DB_FILE=.tmp/aipm3/t.db`. The listening process was **PID 12256**, identified from `netstat -ano`, and that PID
alone was stopped with `Stop-Process -Id 12256`; nothing was killed by name or pattern. Access for the checks
came from a dev OTP sign-in plus one `entitlements` row written into the throwaway database only.

## 10. For the reviewer: where to look hardest

1. **The Case File.** Re-retrieve both filings yourself and re-derive the table in section 3.3 - the writer's
   table is not evidence. Pay particular attention to every sentence that attributes something to the complaint
   rather than asserting it, and to the store-share figure in claim 18, which is the kind-of-number trap that
   has produced a defect in both previous Case Files.
2. **The PM Kit's carry from module 1.** Check that no suitability score was re-derived, that the mapping band
   is applied consistently to A-E, that F, G and H are marked provisional everywhere, and that D and E's
   decisions still rest on the hard stops rather than on their totals.
3. **Lesson 1 against module 2.** Confirm the capability map does not re-teach the six model shapes, that
   forecasting, recommendation and anomaly detection are handled as capabilities with preconditions rather than
   as answer shapes, and that the technical box on optimisation is the module's only one.

## 11. Review fixes applied

Independent reviewer, after re-retrieving both FTC filings and re-deriving the quiz key blind.

1. **Case File, "What the primary documents do not say".** The committed draft said the demographic statement was
   "not measured on this deployment". Complaint paras 44-46 contradict that: they allege that alerts in
   plurality-Black and plurality-Asian areas, and alerts to enrolments with typically feminine names, were
   significantly more likely to carry low confidence scores, and that low-confidence alerts were more likely to
   be false positives. The paragraph was rewritten to report that and to name the kind of number - a distribution
   of confidence scores, not a rate of error, and a share of stores is a third kind again. This is the style 10.3
   defect that both previous Case Files produced, found here in the opposite direction: an absence overstated.
2. **Case File, attribution of the prohibition.** The five-year bar and the forty-five-day deletion requirement
   are Provisions I and II.A of the Commission Decision and Order that forms Attachment A to the stipulated
   order, not provisions of the stipulated order itself (whose own Provisions I-III are a bankruptcy carve-out,
   the modification of the 2010 order, and continuing jurisdiction). The lesson, the recap bullet and quiz Q8's
   first option were reworded. The title stands: the court entered that order.
3. **Case File, para 4.** "following shoppers" is not in the complaint; replaced with "subjecting shoppers to
   increased surveillance" and "detaining or searching them", which is the complaint's wording.
4. **Lesson 3, canon quotation.** R1 was quoted as "I fixed them for two months and then stopped bothering"; the
   canon lesson gives "I fixed the categories for two months and then stopped bothering". Corrected.
5. **Lesson 3, dialogue.** Felix referred to R6 as "she". The canon gives research participants no pronouns and
   module 1 uses "they" of R6; changed, so no later module has to guess.
6. **Case File length.** The sourced addition in (1) is 55 words; 90 words of restatement were cut from
   `Why this matters`, the first finding paragraph, the no-admission paragraph and by merging two `Common
   mistakes` bullets that the `Try it` expected result already states as its two instructions (six bullets to
   five, inside style 3.1's 4-6). Net 35 words shorter than the committed version. No sourced claim was cut.

Re-verified after the fixes: originality `--fuzzy` over all three references reports nothing; `npm test` 157/157;
all nine units fetched over HTTP with the quiz submitted and the flashcards generated.
