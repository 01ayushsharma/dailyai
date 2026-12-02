# Module 4 - `pm-data`, Data as a Product Input: writer's notes

Written against `docs/content/ai-product-management-style.md` (including section 10), the `decisions` block of
`docs/content/ai-product-management-pipeline.json`, `AIPM_COURSE_PIPELINE.md`, `CONTENT_MODULE_PROMPT.md`,
`docs/CONTENT_GUIDE.md` and the module's row in `docs/content/ai-product-management-outline.md`.
Eight units, all written, all saved, all opened over HTTP.

---

## 1. Units and prose word counts

Counted with a local counter applying style 3.0's exclusions (fenced blocks, `<figure>` markup, markdown tables,
blockquotes, headings). Calibration: the same counter reads module 1's finished lessons at 1455-1619 where the
module 1 notes report 1432-1596, and module 1's Case File at 1910 where the notes report 1894 - so it runs about
**1 per cent high** against the pipeline's reference counter. Figures below are this counter's.

| # | Unit | Type | Prose | Band | In band |
|---|---|---|---|---|---|
| 1 | `is-your-data-ready` | lesson | 1659 | 900-1600 (+3% = 1648) | yes, inside the tolerance once calibrated (~1642) |
| 2 | `where-data-lives` | lesson | 1414 | 900-1600 | yes |
| 3 | `who-decides-what-is-correct` | lesson | 1639 | 900-1600 (+3%) | yes, calibrated ~1622 |
| 4 | `consent-retention-and-the-law` | lesson | 1695 | 900-1600 (+3%) | **~2.9% above the tolerated ceiling** - see below |
| 5 | `case-the-database-access-never-checked` | Case File | 1761 | 900-1900 (two primary sources) | yes |
| 6 | `kit-data-readiness-audit` | PM Kit | 1334 | 800-1500 + templates | yes |
| 7 | `check-pm-data` | quiz | n/a | 6-8 questions | 8 |
| 8 | `interview-pm-data` | Interview | 1565 | 1400-2400 | yes |

**Where I would cut first if a later counter disagrees** (required by `band_tolerance`):

1. **Unit 4, the four retention decisions**, items 1 and 2, which can lose about 40 words of explanation without
   losing either decision. Then item 4's second sentence.
2. **Unit 4, `## Why this matters`**, second paragraph, about 25 words.
3. **Unit 1, the `Try it` expected result**, which can lose its final sentence (about 30 words) at the cost of the
   named plausible wrong answer - so this is third, not first.

What I will **not** cut from unit 4 is the two statutory sections. (**Reviewer's correction:** "530 words of direct
statutory citation" was wrong. The two statutory sections are about 530 words in total, but only **73 of those words
are inside quotation marks**, and `statutory_quotation_excluded` excludes *quoted source text*, not a writer's
paraphrase of a statute. See section 13.4 for the recount that follows from the correct figure.)
`lesson_length_band` says accuracy outranks the count, and a lesson that
names provisions without quoting their operative words is the version this module exists to replace. Unit 4 was
already trimmed from 2042 by removing restatement: a three-question section collapsed into two, a recap that
repeated every provision reduced to the provision numbers, and roughly 180 words of throat-clearing.

---

## 2. The Case File: planned source abandoned, replaced, retitled and re-id-ed

**Planned (outline):** `case-the-face-database-regulators-ordered-deleted`, "the face database that regulators
ordered deleted" - a scraped-face-database company fined and ordered to delete in several countries.

**Rejected before any drafting**, per style section 10's spent list: facial recognition is spent as a Case File
subject (module 3), and the FTC is spent (module 3, *FTC v. Rite Aid*). The obvious company for that outline row
is a facial-recognition company, so the planned subject is unusable on both counts. This is the fourth module in a
row to replace the outline's Case File source, exactly as `case_file_source_attrition` predicts.

**Considered and dropped:** the Norwegian Data Protection Authority's administrative fine against Grindr LLC. The
decision PDF is retrievable and was downloaded and extracted locally, but the case runs through an advance
notification at a different amount, a reduced final decision, a Privacy Appeals Board decision, a district court
judgment and a 2025 Court of Appeal judgment, several of them published only in Norwegian. Getting the kind of
number right at every step (notified amount versus imposed amount, decision versus judgment) is the exact defect
style 10.3 is about, and I judged the risk high for a module whose lesson is about consent rather than about
appeals. Recorded here so a later writer knows it is available and unspent.

**Chosen:** the United Kingdom Information Commissioner's Office reprimand to the **Department for Education**,
2 November 2022, case reference INV/0538/2020, over third party access to the Learning Records Service database.

**Renamed in the same commit**, per `case_file_titles_rule` and `case_file_ids_rule`:

- title: **"Case File: the database access that was never checked"**
- id: **`case-the-database-access-never-checked`**
- updated together in `content/courses/ai-product-management/course.json`, the outline sheet (both the table row
  and the module's Case File line), these notes and `content/roadmap-topics.json`. The coverage sheet
  (`ai-product-management-coverage.md`) does **not** reference module 4's Case File id - its three module 4 rows
  point at `where-data-lives` and `is-your-data-ready` - so it needed no change; verified by grep.
- the title is defensible from the reprimand's own finding: "The investigation found no regular checks were
  carried out on a user's activities which left the LRS database vulnerable to misuse." It asserts no myth and
  names no company, which keeps it honest in a catalogue listing.
- originality check re-run after the rename: **"No matching titles."**

### 2.1 Sources actually read

| Source | How obtained | How read |
|---|---|---|
| ICO reprimand to the Department for Education, 2 November 2022, case reference INV/0538/2020 (`ico.org.uk/media2/migrated/4022280/dfe-reprimand-20221102.pdf`) | fetched; served as binary PDF | extracted locally with `pdftotext -layout` and read in full, all six pages |
| ICO Annual Report and Financial Statements 2022/23 (`ico.org.uk/media2/migrated/4025864/annual-report-2022-23.pdf`) | fetched with curl | extracted with `pdftotext -layout`; the November 2022 timeline entry and footnote 28 read directly |

The ICO's own news item for this case could not be read: both the enforcement landing page and the news URL cited
at footnote 28 of the Annual Report return HTTP 404. **Nothing in the lesson rests on it.** The lesson says so,
in `What the primary documents do not say`, and uses it only to explain where the gambling framing comes from.

### 2.2 Claim-by-claim verification

Every row below was checked against the extracted text of the document named, not against a summary. A writer's
table is not evidence (style 10.1); this is a record of what I read, and the reviewer should re-retrieve both PDFs
and re-derive each line.

| # | Claim in the lesson | Source | Status |
|---|---|---|---|
| 1 | Reprimand issued to the DfE on 2 November 2022 | reprimand, header | verbatim |
| 2 | Case reference INV/0538/2020 | reprimand | verbatim |
| 3 | Addressed to the department's Data Protection Officer | reprimand, address block | verbatim |
| 4 | DfE is the data controller for the LRS database | reprimand | verbatim |
| 5 | "contains both personal and special category data and at the time of the incident there were 28 million records stored on it" | reprimand | quoted verbatim |
| 6 | "some of those records would have pertained to children aged 14 and over" | reprimand | quoted verbatim |
| 7 | The one-sentence account of the failure ("The DfE permitted third party access ... without appropriate control or oversight") | reprimand | quoted verbatim |
| 8 | "was processed in an insecure manner and for purposes that were not initially intended" | reprimand | quoted verbatim |
| 9 | "failed to be transparent about that processing" | reprimand | quoted verbatim |
| 10 | Non-compliance with Article 5(1)(a) and Article 5(1)(f) | reprimand, Key Compliance Issues | verbatim, both article numbers as printed |
| 11 | "shared with third parties and further processed without an appropriate lawful basis and without the data subject's awareness" | reprimand, Details of reprimand | quoted verbatim |
| 12 | "failed to have adequate measures in place to prevent unauthorised or unlawful access to the LRS database" | reprimand | quoted verbatim |
| 13 | Reprimand issued under Article 58 | reprimand | verbatim |
| 14 | "considered issuing a fine of £10,030,000 (UK Sterling)"; "effective, proportionate and dissuasive"; reprimand instead "due to a revised approach by the Commissioner to the public sector" | reprimand | quoted verbatim, three separate quotations |
| 15 | "does not detract from the seriousness of this incident" | reprimand | quoted verbatim |
| 16 | "The investigation found no regular checks were carried out on a user's activities which left the LRS database vulnerable to misuse." | reprimand, Further Action Required | quoted verbatim |
| 17 | The five registration-process changes, applied to all organisations since February 2020, including "an estimate of the number of learners per annum", "select the reason for access from a defined list rather than writing free text" and checks "routinely run to identify excessive use and to de-register organisations" | reprimand | quoted verbatim, each clause checked separately |
| 18 | The five required measures, and that the first is transparency "so Data Subjects are aware and are able to exercise their Data Subject rights" | reprimand | quoted verbatim |
| 19 | Required measure 4 cites Articles 35 and 36 and "a thorough and detailed Data Protection Impact Assessment" | reprimand | verbatim |
| 20 | The February 2020 compulsory audit "did not arise as a consequence of this incident" | reprimand | quoted verbatim |
| 21 | Access granted to the third party "has been permanently removed by the DfE" | reprimand | verbatim |
| 22 | The ICO Annual Report 2022/23 timeline for November 2022 reads "Department for Education reprimanded over misuse of the personal information of up to 28m children" | annual report, page 19 area of the extracted text | quoted verbatim |
| 23 | That report cites at footnote 28 a news item whose address reads "department-for-education-warned-after-gambling-companies-benefit-from-learning-records-database" | annual report, footnote 28 | verbatim; the URL itself is quoted, not its contents |

### 2.3 The absences, each of them searched for (style 10.6)

An absence is a claim. Each of these was established by searching the extracted reprimand text, not by not
noticing it:

- **No third party is named.** No proper noun other than the DfE, the ICO and the LRS appears.
- **No count of records reached.** The only scale figure in the document is 28 million records stored. I grepped
  every numeric token in the file; the complete list is 28 million, age 14, £10,030,000, the article numbers,
  the five measures, three months, February 2020, 2 November 2022 and the case reference.
- **No mention of gambling.** `grep -ci gambl` over the reprimand returns 0.
- **No period for the access or the processing.** No start date, end date or duration appears.
- **No finding of harm.** No distress, loss or damage to any data subject is alleged or found; the word "damage"
  appears only inside the quoted text of Article 5(1)(f).
- **No attack.** The document describes access that the department permitted through its own registration process;
  what the ICO calls unauthorised is the **processing**.

### 2.4 The kind-of-number point, written so it accuses nobody (style 10.2, 10.3)

The reprimand gives a **database size** (28 million records stored at the time). The ICO's Annual Report timeline
entry gives a **ceiling for people** ("up to 28m children"). The lesson reports both, attributes each to its own
document, and says plainly that both statements are the same organisation's and neither is wrong - they answer
different questions. No claim is made that the ICO was inconsistent, and the transferable lesson is stated as
*say what your number counts*, which needs no accusation. Quiz Q7 tests exactly this and keys to "the reprimand
does not say".

### 2.5 Case File stem move (style 10.4)

Modules 1 and 2 asked "which statement is supported"; module 3 asked "which reading is NOT supported". Module 4
changes the move again: Q7 is a scenario in a design review that asks **what the accurate answer to a colleague's
question is**, which tests the characterisation of a figure rather than the support for a sentence.

---

## 3. Canon

### 3.1 Rows cited, re-derived from module 1's tables by hand

| Figure | Where used | Re-derivation |
|---|---|---|
| 24,300,000 transactions, Nov 2026 | units 1, 6 | analytics table row |
| 4,500,000 Uncategorised (18.5%) | unit 1 | 4.5/24.3 = 18.52% |
| 541,000 recategorisations, 74,000 users | units 1, 3, 6, 8 | analytics table rows |
| 74,000 of 412,000 MAU = 18 per cent | units 1, 3 | 74/412 = 17.96% - matches module 1's stated 18% |
| 500-row eval sample, 20 Income rows | units 1, 3, 6 | eval sheet, Income row |
| 42 Transfers rows, 24 left uncategorised | unit 6 | eval sheet, Transfers row |
| 362 of 500 right | unit 3 | eval sheet total |
| 940 missing-transaction tickets; 6,610 total | unit 6 | ticket sample |
| R2 (business and personal cards in one list) | unit 3 | research notes |
| Module 1 suitability sheet: consent scored 1 of 2, Shalini Iyer to confirm | units 1, 4 | `kit-ai-suitability-checklist`, row A-6 |
| Module 3 scorecard: C data readiness 1, H feasibility 2 provisional | unit 6 | scorecard evidence table |

`362/407 = 88.9%` is not quoted in this module, so there was nothing to get wrong; `72.4%` is quoted once, in
unit 3, with its denominator.

### 3.2 ADDED TO CANON - the orchestrator must record this per `canon_arithmetic`

This module needed a number the canon did not have: how often the two support analysts agreed. A lesson about
labeller agreement with no agreement figure would have had to invent a local one, which `canon_arithmetic` bans.
So one paragraph was added to `content/courses/ai-product-management/pm-foundations/pocketwise-and-its-numbers.md`,
immediately after the eval-sheet table:

> **The double-labelling check.** Illustrative. Both analysts labelled all 500 rows independently. They agreed on
> **437 of 500** (87.4 per cent) and disagreed on **63** - 27 Groceries against Food and dining, 12 Shopping
> against Entertainment, 24 across other pairs. The 63 were settled in review, and the "True category" column
> above is that settled answer.

Why these values, and why they are safe:

- **437 + 63 = 500**, and **27 + 12 + 24 = 63**. Both sum.
- **437/500 = 87.4 per cent**, deliberately chosen to sit clear of 88.9 per cent (362/407) so the two cannot be
  confused in a later module.
- It answers a question module 1 itself raised: its `idea-to-retirement` `Try it` already names "two analysts who
  disagree about Groceries versus Food and dining" as an open risk. The added row makes that the largest pair, so
  the canon now agrees with the prediction module 1 printed.
- It contradicts nothing: module 1 already says two analysts labelled the sample by hand, and the True category
  column is unchanged.
- The canon lesson's prose count after the addition is **1653** on this counter (about 1635 calibrated), still
  inside the 900-1600 band with the +3 per cent tolerance. The addition was cut twice to keep it there.

**I did not edit `ai-product-management-pipeline.json`.** Its `decisions` and `modules[].notes` blocks have been
written by the orchestrator in every previous module, and the brief limits me to the module files, the notes, the
outline, the coverage sheet, `course.json` and the roadmap. The orchestrator should add this addition to the
`decisions` block (suggested key `canon_addition_double_labelling`).

### 3.3 One fiction event introduced here that later modules will inherit

Module 1 left the consent question open with Shalini Iyer's name and a date. **Module 4 resolves it, and the
resolution is deliberately not a yes.** In unit 4's dialogue Shalini declines an open permission and gives a
scoped one, on two conditions: a sentence in the notice saying corrections improve categorisation, and a deletion
path that reaches the training extract. The retention period agreed is **eighteen months**, with the reason stated
as quarterly retraining on the last four quarters. The kit records both conditions as open, with owners and dates.
Later modules should treat the permission as **scoped and conditional**, not as settled, until those two
conditions close - and must not have Shalini give legal advice, which she does not do here either.

---

## 4. Regulation: how DPDP and GDPR were handled without giving legal advice

Style 5.3 and the brief both require high level, official source named, a note to involve legal or compliance,
and no legal advice. What was done:

- Every statement about law is a statement about **what a named published text says**, in the form "section 6(1)
  sets what consent has to be" followed by the operative words. Nothing is said about what any reader's company
  must do.
- The `Before you start` blockquote of unit 4 says in terms that nothing in the lesson is legal advice, that it
  describes two published instruments so the reader can ask a precise question, and that every real decision
  belongs to legal or compliance. The last recap bullet repeats it.
- Shalini Iyer is the canon character and she answers in the fiction. Her dialogue never interprets a statute;
  she asks for a purpose, fields and a period, and sets two conditions. That keeps the lesson's rule - the PM
  reads the text to ask a good question, the owner answers it - true inside the fiction as well as outside it.
- **Confidence was held to the source.** The DPDP Act's commencement is described as being by notification under
  its own section 1(2); the Rules are described as notified **in November 2025** without an exact day, because two
  Press Information Bureau pages give 13 and 14 November and I could not settle it from a single document (style:
  use the year, or in this case the month, where the exact date is not certain, and never manufacture an
  inconsistency claim about a real body). The eighteen-month phased compliance period is attributed to the PIB's
  published backgrounder, which states it. The lesson then says which obligations bind a company on a given date
  is a question for compliance.

### Provisions named, each read in the official text

**India, the Digital Personal Data Protection Act, 2023** (Act No. 22 of 2023, Gazette of India Extraordinary,
11 August 2023; PDF from meity.gov.in, extracted with `pdftotext -layout` and read):

| Provision | What the lesson says it does | Read |
|---|---|---|
| s.1(2) | commencement by notification | yes |
| s.4(1) | lawful purpose; consent or certain legitimate uses | yes |
| s.5(1) | notice accompanying or preceding the consent request | yes |
| s.6(1) | consent "free, specific, informed, unconditional and unambiguous with a clear affirmative action", "limited to such personal data as is necessary for such specified purpose" | yes, quoted verbatim |
| s.6(4) | withdrawal at any time, ease "comparable to the ease with which such consent was given" | yes, quoted verbatim |
| s.6(10) | burden on the Data Fiduciary to prove notice and consent | yes |
| s.8(7)(a) | erasure on withdrawal or when the purpose is no longer served, whichever is earlier, unless retention is necessary for compliance with law | yes |

The telemedicine contact-list illustration cited in the lesson is the Act's own illustration under section 6(1).

**The GDPR, Regulation (EU) 2016/679, 27 April 2016** (EUR-Lex HTML, downloaded and read):

| Provision | What the lesson says it does | Read |
|---|---|---|
| Art 4(11) | definition of consent | yes, verbatim |
| Art 5(1)(b) | purpose limitation, "specified, explicit and legitimate purposes" | yes, verbatim |
| Art 5(1)(e) | storage limitation | yes, verbatim |
| Art 5(2) | accountability, controller must demonstrate compliance | yes, verbatim |
| Art 6(1), point (a) | six lawful bases, consent is one of them | yes; the list was read in full |
| Art 7(3) | "It shall be as easy to withdraw as to give consent" | yes, quoted verbatim |
| Art 17(1)(a),(b) | erasure | yes, verbatim |
| Art 35(1) | assessment of high-risk processing, "in particular using new technologies" | yes, quoted verbatim |

Articles 5(1)(a) and 5(1)(f) are additionally named in the Case File, because they are the two the ICO found
against; both were read in the EUR-Lex text as well as in the reprimand's own paraphrase of them.

**Boundary with module 12.** Unit 4 states in one sentence that AI-specific regulation - risk classification, the
EU AI Act, model cards and risk registers - belongs to module 12, and stops. No EU AI Act provision is named, no
risk register is designed, and the Case File draws no fairness or bias conclusion.

---

## 5. Data moats: how the claim was punctured

Module 3 had already said the model is not the moat and the corrections might be. Repeating that would have been
module 3's reading in module 4's words, which `fde_quote_overlap_corrected` warns against. So this module extends
it rather than restating it: **even the corrections are a moat only if four conditions hold at once**, and the
lesson names which one Pocketwise fails.

- **Exclusive** - a competitor can get equivalent transaction data from its own users' feeds, so the transactions
  fail immediately. The corrections are the only candidate.
- **Permitted** - the condition Pocketwise has not established, and the one that connects the moat straight to
  unit 4 and to module 1's open item.
- **Compounding** - the curve flattens, and the slices where you hold least are the hardest to fill: 541,000
  corrections a month and 20 Income rows in 500 are the same product producing a flood and a drought.
- **Fresh** - merchant strings, prices and habits decay, so a moat is a loop rather than a store.

The lesson's thesis sentence is that the useful question is never how much data you have but **what you can do
that a competitor with a general-purpose model and no data cannot** - and that where the answer is something a
bought model already does, the rows are a cost rather than a wall. The closing card, **the moat test**, makes it
checkable, and quiz Q8 tests it with a competitor shipping the same feature using a general model and no history,
which is the cleanest possible falsification of exclusivity.

---

## 6. Boundaries respected

| Owner | How this module touched it |
|---|---|
| Module 2 (how models work) | no learning types, no model shapes; "feedback loop" is defined as a product mechanism, not a training method |
| Module 3 (opportunity framing, capability map) | cited by number only; the 4,000-pattern table is not re-explained |
| Module 5 (build/buy, vendors) | not touched |
| Module 8 (evaluation, golden sets) | unit 3 says explicitly that corrections train and a drawn sample measures, and that module 8 owns the measuring sample and what it tells you. No precision, no recall, no golden set, no 40 rows |
| Module 12 (bias, fairness, safety, EU AI Act) | one clause, by number |

Cross-module references are all by module number, never by title or lesson id. Within-module prerequisites are
named by lesson title in the `Before you start` lines of units 2, 3 and 4.

---

## 7. Mandated elements and style compliance

- **Three mandated elements** in each of the four lessons: a good/bad table with six rows and a named
  uncomfortable row with the honest column argued; a dialogue with real pushback that changes the outcome (Tara on
  correction bias, Arjun on the nightly job, Felix refusing the correction prompt and narrowing it, Shalini
  refusing an open permission); and a new closing artefact in a fenced `text` block.
- **Four new closing cards**, none of them a renamed spent artefact: **the moat test**, **the reachability
  check**, **the disagreement log**, **the permission ledger**. Checked against the spent list in style 3.1 and
  against every `###` card heading in modules 1-3. The disagreement log is deliberately distinct from module 2's
  **label bill**, which asks "do two people agree - checked on `<n>` examples" and leaves it blank; this module
  fills that line in and the log is the running record behind it, not a second bill.
- **One "For technical readers" box in the module**, in unit 2, on backfilled columns: a value written after the
  fact is not available at prediction time, so every input in an acceptance criterion carries an as-of time. It
  changes a PM decision and would be wrong to simplify, and it contains no code.
- **One diagram in the module**, in unit 2: the journey of one transaction, `viewBox 0 0 760 248`, slug `dj`,
  classes only, `<title>` and `<desc>` present, the `<desc>` describing the whole flow including the dashed
  live/copies divide. No `figcaption`, no inline fills.
- **No code anywhere.** All five fenced blocks in the module are ```` ```text ````, verified by `grep`.
- **British spelling, spaced hyphens, no em or en dashes** (grepped: zero), straight quotes, rupees with the
  symbol, percentages written out in prose and as digits in tables, thousands separators outside templates.
- **Ritual cap:** "the uncomfortable row" appears once in the module, "Three things to notice" zero times; the
  other three good/bad tables name their row in different words. Two banned words found on a self-grep
  ("obviously", "simply") and removed. The not-X-but-Y reframe appeared twice in unit 2 and one was rewritten, so
  every unit now has at most one.
- Research participants are coded (R2 in unit 3). The two support analysts stay unnamed. No seventh cast member.

---

## 8. The quiz

Eight questions, four options each, every `explain` giving why the key is right and why each distractor is wrong.

**Key: 2, 0, 3, 1, 2, 0, 1, 2.** Every index 0-3 used; longest run of one index is one.

| Q | Unit tested | Keyed |
|---|---|---|
| 1 | `is-your-data-ready` (coverage per slice) | 2 |
| 2 | `where-data-lives` (as-of time, failed job) | 0 |
| 3 | `who-decides-what-is-correct` (sorting disagreements) | 3 |
| 4 | `consent-retention-and-the-law` (the question to send compliance) | 1 |
| 5 | `consent-retention-and-the-law` (deletion reaching every copy) | 2 |
| 6 | `kit-data-readiness-audit` (the refusal override) | 0 |
| 7 | `case-the-database-access-never-checked` (which number, and what it counts) | 1 |
| 8 | `is-your-data-ready` (the moat's four conditions) | 2 |

Every content unit is covered. No question reuses a lesson `Try it`: unit 1's exercise is the board deck, unit 2's
is the "groceries last month" lookup, unit 3's is training on all 541,000 corrections, unit 4's is the city
comparison, the Case File's is the model confidence brief, the kit's is the April 2027 re-run - and each quiz
stem is a different situation with different numbers.

The key was re-derived from the questions as served over HTTP, with the explanations stripped, before being
compared with the file. Submitted over HTTP: **8 of 8** with the intended key, **2 of 8** with all zeros (two
questions are legitimately keyed to index 0, which is the spread rule working).

---

## 9. Checks run

| Check | Result |
|---|---|
| `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` | **No matching titles** - run after the Case File rename |
| `npm test` | **157 pass, 0 fail** |
| `node scripts/content-status.js` | ran, wrote `content/CONTENT_PROGRESS.md` |
| No code in the module | 5 fenced blocks, all `text` |
| Canon arithmetic | re-derived by hand from module 1's tables; table in section 3.1 |
| Case File claims | 23 claims checked against the extracted primary text; 6 absences searched for |
| Word counts | section 1 |
| Roadmap links | additions only, two lines edited |
| Render over HTTP | all eight units opened, section 10 |
| 360 px | section 10 |

### 9.1 Server

Started on **port 3917**, `HOST=127.0.0.1`, `SHOW_DEV_OTP=true`, `DB_FILE=.tmp/aipm4/t.db` (throwaway, created
fresh). Logged PID **34452**. Stopped that PID alone with `Stop-Process -Id 34452`, and confirmed port 3917 had no
remaining listener. No process was killed by name or pattern at any point; `data/dailyai.db` and `.env` were not
touched.

---

## 10. Render results

All eight units fetched over HTTP as a signed-in owner (dev OTP sign-in, then an `all` entitlement inserted into
the throwaway database):

| Unit | HTTP | access | type | `h2` | tables | svg | `pre` |
|---|---|---|---|---|---|---|---|
| `is-your-data-ready` | 200 | granted | lesson | 6 | 1 | 0 | 1 |
| `where-data-lives` | 200 | granted | lesson | 6 | 2 | 1 | 1 |
| `who-decides-what-is-correct` | 200 | granted | lesson | 6 | 1 | 0 | 1 |
| `consent-retention-and-the-law` | 200 | granted | lesson | 6 | 1 | 0 | 1 |
| `case-the-database-access-never-checked` | 200 | granted | lesson | 5 | 0 | 0 | 0 |
| `kit-data-readiness-audit` | 200 | granted | task | 7 | 5 | 0 | 1 |
| `check-pm-data` | 200 | granted | quiz | - | - | - | 8 questions |
| `interview-pm-data` | 200 | granted | lesson | - | - | - | 10 cards |

Six `h2` on every lesson, five on the Case File (no `## Example`), seven on the kit: the three templates render as
intended. Flashcards generated from `interview-pm-data`: **10 cards**, first "What is a data readiness check, and
what is in it?", last "What is hardest about being accountable for data you did not collect?".

**360 px** (headless Chromium at 360x800, signed in): `kit-data-readiness-audit` (five tables), `where-data-lives`
(the diagram), `is-your-data-ready`, `check-pm-data` and the Case File all render with
`document.scrollWidth == window.innerWidth == 360`, so no horizontal page scroll. The kit reports the same
container-level overflow flags as the already-accepted module 1 and module 3 kits, checked side by side, so that
is pre-existing behaviour of the reader shell and not introduced here.

---

## 11. Departures from the outline, and why

1. **The Case File subject, title and id** - section 2. The outline's planned subject is spent twice over.
2. **The moat material stayed in unit 1**, as the outline's one-line plan says, rather than becoming its own
   section elsewhere. It is about 260 words plus the closing card.
3. **The quiz has eight questions, not the outline's seven**, per style open question 7: eight were needed to
   cover six content units with two units carrying a second question each.
4. Nothing else moved. All eight lesson ids, titles, chapters and the chapter order are exactly as the outline and
   `course.json` had them, apart from the Case File rename.

## 12. For the reviewer, in priority order

1. **Unit 4** (`consent-retention-and-the-law`). Re-read every provision against the Gazette PDF and the EUR-Lex
   text. The specific risks are: a provision cited at the wrong subsection; a sentence that states an obligation
   more confidently than the text does; and the length, which is about 2.9 per cent above the tolerated ceiling
   with the cut order recorded in section 1.
2. **The Case File.** Re-retrieve both PDFs, extract them locally, and re-derive all 23 claims and all 6 absences.
   Pay particular attention to the 28 million / "up to 28m children" passage, which is the module's deliberate
   kind-of-number teaching and the easiest place to slip into accusing the ICO of something.
3. **The canon addition** in `pocketwise-and-its-numbers.md`. Check that 437 + 63 = 500, that 27 + 12 + 24 = 63,
   that 87.4 per cent is right, that it contradicts nothing module 1 already says, and that module 1's prose count
   is still in band after it.

---

## 13. Independent review (second reviewer, after the first stalled)

### 13.1 Server

Review server started on **port 3942**, `HOST=127.0.0.1`, `SHOW_DEV_OTP=true`,
`DB_FILE=.tmp/aipm4r/t.db` (throwaway, created fresh). **PID 37656**, recorded here at start; restarted after the review edits as **PID 33804**, then once more on a fresh throwaway database as **PID 20452**.
Both stopped with `Stop-Process -Id <pid>` alone; no process killed by name or pattern. The two other
pipelines' servers (PIDs 24700 and 14812) were not touched.

### 13.2 Sources re-retrieved independently (style 10.1)

The ICO has reorganised its site since the module was written. **Both of the writer's retrieval paths now 404**, and
so does the ICO's reprimands index. The documents are still served from the migrated media path, and these are the
addresses a later reviewer should use:

- Reprimand (PDF, 365,761 bytes, 6 pages): `ico.org.uk/media2/migrated/4022280/dfe-reprimand-20221102.pdf`
- Annual Report and Financial Statements 2022/23 (PDF): `ico.org.uk/media2/migrated/4025864/annual-report-2022-23.pdf`
- DPDP Act 2023 Gazette PDF: `meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf`
- GDPR: EUR-Lex `CELEX:32016R0679` (HTML)

Both PDFs were downloaded again and extracted with `pdftotext -layout`; the GDPR HTML was stripped to text locally.
Nothing in the lesson text depends on a URL, so no content change was needed; the 404s are recorded here only so the
next reviewer does not conclude the source is gone.

### 13.3 Statutory provisions, each re-read in the official text

| Provision | Verdict |
|---|---|
| DPDP s.1(2) commencement by notification | correct |
| DPDP s.4(1) lawful purpose, consent or certain legitimate uses | correct |
| DPDP s.5(1) notice accompanying or preceding the consent request | correct (the lesson gives clause (i) only; not misleading) |
| DPDP s.6(1), three quoted phrases | all three verbatim |
| DPDP s.6(4) withdrawal, ease "comparable to" | quotation correct; **the gloss was overstated and is fixed**, see 13.5 |
| DPDP s.6(10) burden of proof on the Data Fiduciary | correct |
| DPDP s.8(7)(a) erasure, with the compliance-with-law carve-out | correct, and the carve-out is kept |
| GDPR Art 3(2) territorial scope | correct |
| GDPR Art 4(11) consent definition | correct |
| GDPR Art 5(1)(a), 5(1)(b), 5(1)(e), 5(1)(f) | correct, quotations verbatim |
| GDPR Art 5(2) accountability | correct |
| GDPR Art 6(1) and point (a), six bases | correct, (a) to (f) counted |
| GDPR Art 7(3) "as easy to withdraw as to give consent" | verbatim |
| GDPR Art 17(1)(a) and (b) | correct |
| GDPR Art 35(1) "in particular using new technologies" | verbatim |
| GDPR Art 58, in the Case File | correct - the reprimand says "in accordance with Article 58 of the GDPR" |

The DPDP Rules are left as **"notified in November 2025"** with no day, and the PIB backgrounder's eighteen-month
phasing is attributed to the PIB rather than asserted. No manufactured date, and no claim that the Act and the Rules
are inconsistent. The question of what binds a reader is sent to compliance in four separate places.

### 13.4 Unit 4 recount under `statutory_quotation_excluded`

The writer's "530 words of direct statutory citation" was wrong: the two statutory sections run to about 530 words,
but only **73 words sit inside quotation marks**. Paraphrase of a statute is the writer's own prose and counts.

| | Words |
|---|---|
| Unit 4 prose as the writer left it | 1706 |
| less quoted statutory text, 62 words then | 1644 |
| ceiling, 1600 plus 3 per cent | 1648 |

So the unit was **in band by 4 words**, not by the comfortable margin the notes claimed. After the review edits
(which add a quotation and a cross-reference) the unit was trimmed by 65 words of restatement - one `Common mistakes`
bullet that duplicated a good/bad row, the duplicate "tie the period to the purpose" clause, and a sentence
restating the `Before you start` line - and now reads **1714 prose, 73 quoted, 1641 net**, inside 1648.

**The padding condition was tested quotation by quotation.** Seven statutory quotations; six are read and then
applied (the s.6(1) minimum-data clause drives the purpose question; s.6(4) and Art 7(3) drive retention decision 4;
Art 5(1)(b) drives "state the purpose specifically"). The seventh, Art 35(1)'s "in particular using new
technologies", was the only one displayed without being used, so rather than cut a sourced provision the sentence
now says why that phrase is the one an AI feature meets first and points at this module's own Case File, where a
regulator requires exactly that assessment. No quotation is now display-only.

### 13.5 Defects found and fixed

1. **Unit 4, an unhedged legal conclusion.** "Displaying and training are two sentences, and a permission for one is
   not a permission for the other" states a conclusion the lesson's own dialogue refuses to state (Shalini: "closer
   is not yes", "the distance is the whole question"). Rewritten as a question somebody has to answer.
2. **Unit 4, an obligation stated more confidently than the source.** "DPDP section 6(4) and GDPR Article 7(3) set
   the user-facing bar: withdrawing is as easy as consenting." Section 6(4) says "comparable to"; only Article 7(3)
   says "as easy as". Both standards are now quoted separately.
3. **Unit 4, style 10.5.** "Module 3's Case File ... that order required deletion" attributed the deletion
   requirement to the stipulated order, when module 3 itself locates the operative provisions in the Commission's
   Decision and Order at Attachment A. Now "the Commission order attached to that settlement".
4. **Case File, an overstatement of the ICO's own words.** The lesson said the ICO "found" the amount of GBP
   10,030,000 "effective, proportionate and dissuasive"; the letter says it "was considered to be". Changed to
   "considered".
5. **Case File, the instrument was never named.** The reprimand says the case was "considered under the General Data
   Protection Regulation (the GDPR)" while its five required measures are written against the **UK GDPR**. A reader
   arriving from unit 4, where the GDPR is defined as Regulation (EU) 2016/679, would have drawn the wrong
   conclusion. One sourced sentence added.
6. **Case File, an absence stated too widely (style 10.6).** Under a heading reading "What the primary documents do
   not say", the harm bullet said "no number of affected people is given" - but the annual report's timeline entry
   gives "up to 28m children", as the same section says four paragraphs earlier. Scoped to the reprimand, and the
   rights finding the reprimand does record ("were unaware of the processing and could not object or otherwise
   withdraw") is now quoted, so the absence is not overstated in the other direction either.
7. **Unit 3, a canon contradiction.** The `Try it` said part of the eval sheet's "true" column is "one person's
   unrecorded judgement". The canon addition says the 63 disagreements "were settled in review". Rewritten to say
   what is actually wrong with it: the review's reasoning was never written down, so the judgement cannot be
   re-applied to the next row.
8. **Unit 1, a good/bad row that was module 3's row in new words.** "Rukmini asks what our moat is / The corrections
   ... Here is the monthly volume and here is what we have not established" is close to module 3's "An investor asks
   about the moat / The corrections. Here is the monthly volume and here is who owns them" (rule 4.6). Replaced with
   a row about working the four conditions one at a time, which is this module's own move.
9. **The PM Kit's stretch goal opened with module 1's stretch-goal sentence** ("Re-run the sheet ... as it would
   stand in April 2027, assuming smart categorisation shipped in March and has been live for a month"). Reframed
   around this kit's own artefact - the two fixes closing - with the exercise and the expected result unchanged.
10. **Unit 2, money style (4.4).** "a 4,000 rupee transaction" is now written with the symbol.
11. **The notes' own "530 words" figure**, corrected in section 1 and recounted in 13.4.

### 13.6 Checked and found correct

- **All 23 Case File claims and all 6 asserted absences**, re-derived from the extracted reprimand and annual report.
  The reprimand contains no occurrence of "gambl"; the only scale figure is the 28 million records; February 2020
  appears exactly twice (the compulsory audit, which the letter says "did not arise as a consequence of this
  incident", and the date from which the strengthened registration process applied); no period, no third-party name.
  Annual report: footnote 28 cites the news address quoted, and the November 2022 timeline entry reads exactly as
  quoted. **The cited news address 404s today**, as the lesson says - checked with and without the trailing slash.
- **The 28 million passage.** It names a database size against a ceiling for people, says both are the same
  organisation's and that they answer different questions. No accusation of inconsistency anywhere (style 10.2), and
  the kind of number is named each time (10.3).
- **The five salvaged fixes** are all correct and complete. The "unauthorised" reading is right: the word attaches to
  processing ("unauthorised processing by third parties"), to sharing ("prevented further unauthorised sharing") and,
  under Article 5(1)(f), to access ("prevent unauthorised or unlawful access"). The Article 5(1)(f) finding is real
  and the reprimand does locate it in oversight ("failed to have appropriate oversight"). Article 3(2) is quoted
  correctly and the application question goes to counsel. The module 3 deletion detail matches module 3's own
  quotation. The roadmap addition is a single add-only line.
- **The canon addition.** 437 + 63 = 500, 27 + 12 + 24 = 63, 437/500 = 87.4 per cent, 63/500 = 12.6 per cent as unit
  3 says. Labelled illustrative, consistent with "two support analysts labelled the 500-row sample" (style 7.8-7.9),
  and 87.4 cannot be confused with the 88.9 rules-fire figure. Module 1's canon lesson counts **1611** prose words
  with the addition in it, inside 1600 plus 3 per cent. Used consistently in unit 3, the kit's evidence table and
  quiz Q3.
- **The data-moat argument.** All four conditions are tested against Pocketwise, the failing one is named
  (permitted, with Shalini Iyer's name and an open date), and the claim is punctured rather than restated: a quantity
  of rows establishes none of the four, three out of four is a cost base. It goes beyond module 3, which only says
  the corrections are the candidate and permission is open.
- **The quiz.** Key derived independently before reading the file: **2, 0, 3, 1, 2, 0, 1, 2** - identical to the
  file. All four indices used, no run. Every unit carries a question (Q1 and Q8 unit 1, Q2 unit 2, Q3 unit 3, Q4 and
  Q5 unit 4, Q6 the kit, Q7 the Case File); the interview unit has none, as in modules 1-3. No `Try it` scenario or
  its numbers reused. The Case File stem changes the move again, as `ritual_cap_extended` requires: modules 1 and 2
  asked "which statement is supported", module 3 asked which reading is **not** supported, module 4 puts the learner
  in a meeting and asks which number the document actually carries.
- **Must-cover row.** Readiness, sources/pipelines/warehouse/lake, labelling and feedback loops, privacy and consent
  (DPDP and GDPR at a high level), moats and limits: no gap.
- **Boundaries.** No golden set, no precision or recall, no vendors, no bias or safety review, no model cards or risk
  registers beyond the single clause pointing at module 12. Cross-module references are module numbers only.
- **No code.** Five fenced blocks, all `text`. No em or en dashes, no smart quotes; the only non-ASCII characters in
  the module are the pound, rupee and e-acute signs.

### 13.7 Checks re-run by the reviewer

| Check | Result |
|---|---|
| Originality, `--fuzzy` over all three reference files | No matching titles, re-run after the edits |
| `npm test` | 157 pass, 0 fail, run before and after the edits |
| `node scripts/content-status.js` | ran; `content/CONTENT_PROGRESS.md` unchanged |
| All 8 units over HTTP, signed in | 200, six `h2` per lesson, five on the Case File, seven on the kit, 8 questions, 10 interview blocks |
| Quiz submitted over HTTP | 8 of 8 with the derived key, 2 of 8 with all zeros |
| Flashcards | 10 cards generated from `interview-pm-data` over HTTP |
| 360 px, headless Chromium | document width equals window width equals 360 on all six units checked; the kit's container-level flags are identical to the accepted module 1 and module 3 kits, checked side by side |
| Prose counts after the edits | 1629 / 1396 / 1641 / 1714 (1641 net of quotation) / 1890 (1528 net) / 1308 / 1560 - all in band |

### 13.8 For the orchestrator

1. **`statutory_quotation_excluded` is doing less work than its text implies.** Unit 4 passes on 73 excluded words,
   not 530. The ruling is sound as written; what is not sound is a writer counting paraphrase as citation, and the
   next module that quotes a statute will be tempted the same way. Worth restating in the style file that the
   exclusion covers quoted words only.
2. **The ICO's published reprimand is no longer at the address it was fetched from**, and nor is the ICO's
   reprimands index. Nothing in the module depends on a URL, but Case Files resting on a regulator's web estate will
   keep decaying; the migrated path is recorded in 13.2.
3. No structural problem was found. The module is a pass after the eleven fixes in 13.5.
