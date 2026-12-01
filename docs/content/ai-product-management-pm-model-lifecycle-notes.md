# AI Product Management, module 2 (`pm-model-lifecycle`): writer's notes

Module: **How Models Work, for Decision Makers**, 12 units (11 required + 1 optional Deep Dive).
Written against `docs/content/ai-product-management-style.md` (binding), the `decisions` block of
`docs/content/ai-product-management-pipeline.json`, `AIPM_COURSE_PIPELINE.md` section 2 (module 2 "Must cover"),
`CONTENT_MODULE_PROMPT.md`, `docs/CONTENT_GUIDE.md`, the outline, and every unit of module 1 as the style reference.

---

## 1. Units written, with prose word counts

Counted with the section 3 exclusions: fenced blocks, `<figure>` markup, markdown tables, blockquotes (dialogue, the
`Before you start` line, the standing Case File and PM Kit blockquotes, the technical-readers box) and `##`/`###`
heading text. The same counter run over module 1 reproduces its reported figures to within about 12 words, so these
read ~12 low against the module 1 numbers in the pipeline file.

| # | Unit | Type | Prose words | Band |
|---|---|---|---|---|
| 1 | `four-ways-a-machine-learns` | lesson | 1,582 | 900-1600 |
| 2 | `which-model-shape-fits-the-question` | lesson | 1,506 | 900-1600 |
| 3 | `neural-networks-and-how-we-got-here` | lesson | 1,569 | 900-1600 |
| 4 | `language-models-tokens-and-the-bill` | lesson | 1,523 | 900-1600 |
| 5 | `five-ways-to-point-a-model-at-your-problem` | lesson | 1,447 | 900-1600 |
| 6 | `wrong-in-predictable-ways` | lesson | 1,585 | 900-1600 |
| 7 | `the-loop-from-training-to-drift` | lesson | 1,564 | 900-1600 |
| 8 | `deep-dive-a-classifier-in-twenty-lines` | lesson, `optional: true` | 1,500 | 900-1600 |
| 9 | `case-the-grading-model-that-predicted-the-centre` | Case File | 1,908 | 900-1900 (multi-source) |
| 10 | `kit-model-briefing-sheet` | task (PM Kit) | 1,226 | 800-1500 + templates |
| 11 | `check-pm-model-lifecycle` | quiz, 8 questions | n/a | 6-8 questions |
| 12 | `interview-pm-model-lifecycle` | Interview Questions, 10 blocks | 1,727 | 1,400-2,400 |

Every unit over 1,400 was read again for padding after drafting; the Case File was cut from 1,959 to 1,908 by
removing a restating paragraph in `Why this matters` and tightening two findings. It sits above the 1,900 ceiling
and inside the style file's ~2.5 per cent tolerance (1,947), which it carries because it quotes three separate
primary documents.

## 2. How depth was kept without maths

The constraint was that every idea had to arrive as something a PM can decide with. The devices used:

- **Every lesson's technical content is expressed as a bill or a decision.** Learning types are a *data bill* (who
  produces one example), model shapes are a *sentence the user reads*, architecture is *what it costs to serve at
  your volume and how reversible it is*, tokens are *three levers moved in design reviews*, routes are *three
  symptoms with one route each*, error patterns are *four places errors gather*, and the lifecycle is *five stages
  with an owner each plus three written triggers*.
- **No formula appears anywhere.** The only arithmetic is percentages with denominators, multiplication of the canon
  cost sheet, and counting rows. Precision and recall are deliberately *not* computed (style file open question 11:
  module 2 may name the shape of the error pattern; module 8 owns the metrics), and the lesson says module 8 does it.
- **Architecture is taught as a question you may not answer.** Lesson 3 names CNN/RNN/transformer and what each was
  built for, then spends its decision weight on what rides on the choice, serving cost at 24.3 million transactions,
  and reversibility. The dialogue explicitly ends without the PM choosing an architecture.
- **The Deep Dive does the abstraction-breaking.** Twenty lines of standard-library Python let a reader watch a model
  be maximally confident and wrong, which is the one idea that is hard to believe from prose alone. The PM Kit covers
  the same decisions (briefing sheet line 7 carries the confidence warning in words) for readers who skip it.

## 3. Canon rows cited, and arithmetic re-derived by hand

Every figure is a canon row from `pm-foundations/pocketwise-and-its-numbers`, re-derived from the table rather than
copied out of another unit.

| Figure | Where used | Re-derivation |
|---|---|---|
| 24,300,000 transactions seen, Nov 2026 | lessons 1, 4, 3; kit | analytics table |
| 19.8m + 4.5m = 24.3m; 18.5% uncategorised | lessons 1, 7 (dialogue) | invariant 1 and 2 |
| 541,000 manual recategorisations | lessons 1, 5; kit | analytics table |
| 74,000 correcting users of 412,000 MAU = ~18% | lessons 1, 6, 7; kit | 74,000 / 412,000 = 17.96% |
| 362 / 500 = 72.4% | lesson 6; kit; quiz Q-free | invariant 5 |
| 362 / 407 = **88.9%** (never 89.0) | lesson 6; kit | invariant 6 |
| 45 / 500 = 9.0% | lesson 6 (implicit, via "wrong overall") | invariant 5 |
| Income 0 right of 20; Transfers 15 of 42 | lessons 1, 5, 6, 8; kit | eval sheet rows |
| Food 81/96, Transport 54/63, Bills 51/58, Groceries 9 wrong of 74 | lesson 6 | eval sheet rows |
| ₹0.0030 per transaction categorised | lessons 3, 4 | 120x0.02/1000 + 10x0.06/1000 |
| 24.3m x ₹0.0030 = ₹72,900/month | lesson 4 | re-multiplied |
| 4.5m x ₹0.0030 = ₹13,500/month | lesson 4 | re-multiplied |
| ₹0.94 per answer (₹0.60 + ₹0.22 = ₹0.82, +8% = ₹0.07, + ₹0.05) | lesson 4 | invariant 7 |
| 296,600 answers x ₹0.94 = ₹2.79 lakh/month | lesson 4 | re-multiplied (₹278,804) |
| 24,600 x ₹149 = ₹36.65 lakh | lesson 4 | invariant restated as ₹36.7 lakh |
| ₹22 per human-reviewed item | not used in this module | - |
| R1 correction fatigue, R2 two financial lives, R3 trusts the total, R6 one wrong figure | lessons 6, 7; case Try it; kit | research table |
| 1,180 wrong-category tickets, 870 nothing-categorised, 520 duplicates | lessons 2, 6; kit | ticket sample |

**One new derived figure in lesson 4:** lengthening an Ask Pocketwise answer from 220 to 450 output tokens gives
2,400x0.25/1000 + 450x1.00/1000 = ₹1.05, +8% = ₹0.08, + ₹0.05 = **₹1.18**, a difference of ₹0.24 per answer and about
₹71,000 a month at 296,600 answers. This is arithmetic *on* the canon sheet, not a new canon figure, and nothing is
added to the canon lesson.

**Illustrative numbers that are not canon, and why they are safe.** Lesson 6's dialogue and lesson 7's `Try it` use a
post-model score of "about 91 per cent", which module 1 had already printed twice (`what-breaks-in-the-old-playbook`
`Try it` and `check-pm-foundations` Q4). An earlier draft of lesson 6's dialogue invented a full per-row model result;
that was removed, because `canon_arithmetic` forbids inventing figures and a model result does not belong in the canon
lesson (which describes pre-AI Pocketwise). Tara now reports the two weak rows qualitatively. **Module 8 is free to
set the real post-model numbers.** Lesson 6's `Try it` invents one forward ticket count (1,180 -> 1,430) inside an
exercise, which is the same device module 1's `what-breaks` `Try it` used (1,180 -> 1,520).

## 4. The Case File: source, verification claim by claim, and the retitle

### 4.1 Departure from the outline, and why

The outline planned "an experimental recruiting model scrapped after it was found to downgrade candidates on a
pattern in its training data", source type "news agency investigation and company confirmation" (the Reuters report
of October 2018 on Amazon's experimental recruiting tool). **This was not used, for two independent reasons.**

1. **The source type is not on the style file's allowed list.** Section 3.2 permits a regulator's published decision
   or order, a court or tribunal decision, a company's own filing, earnings release, shareholder letter or published
   postmortem, an institutional audit, or a peer-reviewed study. A news-agency investigation is none of these. The
   style file post-dates the outline and is binding where it is more specific.
2. **The source could not be retrieved to verify it claim by claim.** `www.reuters.com` refuses automated fetches
   from this environment; both canonical article URLs failed. The style file forbids writing from memory or from a
   summary, and an archived-copy fetch was blocked by this session's permission classifier. Writing the lesson would
   have meant asserting figures and quotations nobody had checked against the document.

A replacement was chosen that teaches the same lesson - a model built on historical group data reproduces that
history - from documents that are primary, institutional and retrievable.

### 4.2 The sources actually used

All three are published by **Ofqual** (the Office of Qualifications and Examinations Regulation, England) on GOV.UK:

- **A.** Factsheet, *"Standardising grades in summer 2020"*, issued to centres and stakeholders before results day
  (`assets.publishing.service.gov.uk/.../902736/Standardising_grades_in_summerx_2020_-_factsheet_-_20200721_1529.pdf`).
  Text extracted from the PDF directly and read verbatim.
- **B.** *Statement from Roger Taylor, Chair, Ofqual*, 17 August 2020
  (`gov.uk/government/news/statement-from-roger-taylor-chair-ofqual`).
- **C.** Research report, *"Grading gaps in summer 2020: who was affected by differences between centre assessment
  grades and calculated grades?"*, Ofqual, page updated 2 August 2021
  (`gov.uk/government/publications/evaluation-of-centre-assessment-grades-and-grading-gaps-in-summer-2020/...`).

These are a regulator's own published design document, its own public statement and its own retrospective analysis.

### 4.3 Claim-by-claim verification

| Claim in the lesson | Source | Status |
|---|---|---|
| Exams cancelled; Ofqual asked by the Secretary of State to produce grades without exams | B | confirmed |
| Centres submitted a centre assessment grade per student per subject and a rank order | A | confirmed, verbatim |
| "all grades will be standardised by exam boards, using a model developed by Ofqual" | A | confirmed, verbatim |
| "The model will ensure that national results are broadly in line with those in previous years." | A | confirmed, verbatim |
| "consider each centre individually, comparing centre assessment grades to the centre's historical results taking into account the prior attainment of the current students..." | A | confirmed, verbatim |
| "...adjust the grades of some or all of those students upwards or downwards accordingly, using the rank order" | A | confirmed, verbatim |
| "We have extensively tested the model to ensure that as far as possible it gives students fair and accurate results and that students are not advantaged or disadvantaged on the basis of their socio-economic background or particular protected characteristics." | A | confirmed, verbatim |
| Appeals available where "the process this summer was not followed correctly" in a student's case, plus centre-level appeals | A | confirmed, verbatim |
| Fewer than five candidates: "the CAG was used without standardisation" | C | confirmed, verbatim |
| Five to 15: "a taper was used which applied a linear weighting between the CAG outcomes and the calculated grades" | C | confirmed, verbatim |
| 59 per cent of A level entries had calculated grade equal to the CAG | C | confirmed |
| Calculated grades higher than CAGs "in a small proportion of cases (just over 2%)" | C | confirmed, verbatim |
| Teachers' assessments higher in 39 per cent of entries | C | confirmed |
| 38 per cent of all entries differed by exactly one grade | C | confirmed |
| 41 per cent of entries where the calculated grade "was not equal to the CAG" | C | confirmed, verbatim |
| A level results issued 13 August 2020 | C and A | confirmed |
| "Ofqual instructed awarding bodies to reissue candidates' grades, awarding whichever was the higher of the CAG and calculated grade for each A level qualification." | C | confirmed, verbatim |
| 17 August 2020 switch applied to AS and A level | B | confirmed |
| "it has also caused real anguish and damaged public confidence" | B | confirmed, verbatim |
| "For all of that, we are extremely sorry." | B | confirmed, verbatim |
| Free school meals 10.9% vs 10.7%; IDACI quintiles 9.8% to 11.6%, for a three-grade gap | C | confirmed - Table A2; these are **raw shares of candidates**, not model probabilities, and the lesson now says "raw share" |
| Taking centres and subject choices into account, no evidence socio-economic background was associated with a three-grade gap; FSM odds ratio 1.02 | C | confirmed - Table 4a / A3a Model 3, odds ratio 1.02, p 0.675. The report's words are "no evidence that ... were associated", not "no significant association"; the lesson now uses the report's framing |
| Differences between centres accounted for more than 30 per cent of the probability of a three-grade gap | C | confirmed |
| No bug, calculation error or model malfunction is described in any of the three documents | A, B, C | confirmed by absence; stated in the lesson as what the documents do *not* say |

**What was deliberately not asserted.** The full text of the sentence in B beginning "We have therefore decided that
students be awarded their centre assessment..." could not be retrieved intact (the retrieval tool truncates quotes at
125 characters), so the lesson does not quote it; the reversal is reported instead through C's complete sentence,
which says the same thing. No figure from the 319-page interim report of 13 August 2020 is used, because that
document was not read. Nothing about GCSE or vocational qualifications is claimed. No individual student, school or
official other than the named Chair of Ofqual is mentioned.

### 4.4 The retitle (ruling `case_file_titles_rule`)

- **Lesson id kept:** `case-the-grading-model-that-predicted-the-centre` (not learner-visible; roadmap links resolve).
- **Outline title:** "Case File: the hiring model that learned the wrong lesson from history".
- **New title:** **"Case File: the grading model that predicted the centre, not the candidate"**.

Defensible from source A, which states that the model considered each centre individually against the centre's
historical results and the current cohort's prior attainment, and placed students using the centre's rank order; and
from source C, which reports differences between centres accounting for more than 30 per cent of the probability of a
three-grade gap. The title asserts the mechanism the documents describe and does **not** assert the myth the lesson
refutes ("the algorithm downgraded poor pupils"), per `case_file_title_myth`.

Changed together in: `content/courses/ai-product-management/course.json`, `docs/content/ai-product-management-outline.md`
(both the module table row and the module's Case File summary line). **The coverage sheet needed no change**: grep
confirms `docs/content/ai-product-management-coverage.md` never cites this lesson id or title (its only Case File
reference is module 3's). Originality re-run after the rename: no matching titles.

### 4.5 Company-overlap test

Ofqual is not used by any other course in this repo (`grep -ril "ofqual"` over `content/courses/` and the three
reference files returns nothing), so no `case_file_zillow_overlap` angle test is required. Zillow stays spent.

## 5. The Deep Dive

- `optional: true`, badged "Deep dive", prerequisite stated in the `Before you start` line, and explicitly marked as
  not a prerequisite for anything.
- **Two Python blocks, standard library only, Python 3.11, offline, no installs, no network, no keys** - per ruling
  `deep_dive_code`. numpy, pandas and matplotlib were **not** used and were not needed.
- Both blocks were extracted from the lesson file by `.tmp/extract-and-run.py` into
  `.tmp/check/deep-dive-a-classifier-in-twenty-lines-{1,2}.py` and **run** with `python -I` (not parse-checked).
  Exit code 0 for both. The output printed in the lesson is pasted from those runs, character for character.
- The `Try it` prediction (adding one Income example changes only the salary row, to Income at 0.63, and moves
  nothing else) was executed and confirmed before being written down.
- Anatomy: the six lesson headings, with the code inside `## The idea` and the dialogue in `## Example`, because
  style section 3.1 reserves `## Example` for the dialogue while 3.6 allows code only in this unit. The closing
  artefact is a five-item checklist ("The confidence check"), which section 3.1 permits in place of a card.
- `## Common mistakes` was missing from the first draft and was caught by the HTML render check (five `h2` instead of
  six) rather than by reading. Added.

## 6. Decisions and departures

1. **Case File source and title changed** - section 4 above. This is the one substantive departure from the outline.
2. **Precision and recall are named but not computed** (style open question 11). Lesson 6 describes the shape of the
   error pattern and points at module 8.
3. **Module boundaries respected by reference only:** module 4 (labelling agreement, consent), module 5 (route
   choice, vendors, exit plans), module 7 (showing confidence on a screen), module 8 (metrics, golden sets),
   module 9 (running the loop, incidents), module 11 (cost and pricing arithmetic), module 12 (regulated
   explainability), module 15 (agents). Each reference is a clause naming a module number only, never a title, id,
   link or conclusion.
4. **One "For technical readers" box** in the module, in lesson 3: that "transformer" names an architecture, not a
   training objective, so "we already use a transformer" answers none of a PM's questions. Verified as the only one.
5. **Eight new closing artefacts**, none a renamed module 1 card (the four-word triage card, promise card, six-habit
   audit, decision card, stage card and product card are spent): the label bill, the prediction sentence, the depth
   trade sheet, the context budget, the route card, the error map, the retrain trigger sheet, the confidence check.
6. **Three diagrams**, one each in lessons 3, 5 and 7 (slugs `nn`, `rt`, `lp`), `viewBox` width 760, classes only, no
   inline fills, `<title>` and `<desc>` on each, no `figcaption`. Lessons 1, 2, 4, 6, the Deep Dive and the Case File
   have none, because what they carry is a list or a comparison rather than a flow.
7. **Real-world facts outside the Case File** are limited to two dated, checkable research landmarks in lesson 3: a
   deep network winning the 2012 ImageNet competition, and the 2017 paper "Attention Is All You Need". The lesson
   states that the dates come from published papers the reader can look up, and **deliberately quotes no error
   figure** for the 2012 result, because reported figures differ by configuration between sources - a point the
   lesson turns into the vendor-benchmark warning.
8. **The ritual cap holds:** "The uncomfortable row is the Nth" appears **0** times and "Three things to notice"
   **0** times in this module. Each good/bad table is followed by its own wording naming which row is honest, and
   each dialogue by its own wording naming what worked. No two consecutive lessons open with the same move.
9. **`"type": "lesson"` is not added** to any plain lesson in `course.json` (ruling `lesson_type_absent`). The Deep
   Dive keeps `optional: true` and `level: advanced` only; the kit keeps `type: task`, the check `type: quiz`.

## 7. The Check (quiz)

Eight scenario questions, four options each. Key, re-derived independently from the question text before the file was
submitted over HTTP: **1, 3, 0, 2, 1, 3, 0, 2**. Every index 0-3 is used twice and no index repeats consecutively
(module 1's key was 2, 1, 3, 0, 2, 1, 2, 1).

| Q | Units covered | Answer |
|---|---|---|
| 1 | `four-ways-a-machine-learns` (reward design) | 1 |
| 2 | `which-model-shape-fits-the-question` (bands, the percentage trap) | 3 |
| 3 | `neural-networks-and-how-we-got-here` (architecture is not yours) | 0 |
| 4 | `language-models-tokens-and-the-bill` (output is the expensive direction) | 2 |
| 5 | `five-ways-to-point-a-model-at-your-problem` (facts are retrieval, not fine-tuning) | 1 |
| 6 | `wrong-in-predictable-ways` **and** `deep-dive-a-classifier-in-twenty-lines` (confidence is not probability) | 3 |
| 7 | `the-loop-from-training-to-drift` **and** `kit-model-briefing-sheet` (line 9, retrain triggers) | 0 |
| 8 | `case-the-grading-model-that-predicted-the-centre` | 2 |

**Every unit has a question except the Interview Questions lesson**, which matches module 1's precedent (its eight
questions likewise leave `interview-pm-foundations` uncovered). **Q6 is answerable without having read the optional
Deep Dive**, because `wrong-in-predictable-ways` teaches the same point; the Deep Dive is the place it is shown
rather than asserted.

**No question reproduces a lesson `Try it`.** Checked one by one against all ten exercises: Q1 against lesson 1's
Transport-comparison exercise, Q2 against the cancel-subscriptions exercise, Q3 against the "should we use a
transformer" exercise, Q4 against the eight-turn-session exercise, Q5 against Shalini's corrected-category
requirement (Q5 was rewritten away from an early draft that was too close to it, and now turns on Plus product facts
rather than per-user facts), Q6 against the add-an-Income-example exercise, Q7 against the slow-decline exercise and
Q8 against the sampling exercise. Every `explain` says why the keyed option is right and why each wrong option is
wrong, and every wrong option is a position a real PM holds.

## 8. Checks run

| Check | Result |
|---|---|
| Deep Dive code extracted from the lesson and **run** (`.tmp/extract-and-run.py`) | 2 blocks, exit 0 both, output matches the lesson exactly. 0 failures |
| No code anywhere else in the module | confirmed: every other fence is `text` (cards and templates) |
| Quiz: valid indices, 4 options each, explanations agree, key re-derived independently | pass; submitted over HTTP: **8/8** with the intended key, **2/8** with all zeros (the floor, since the key contains two 0s) |
| `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` | **No matching titles** (re-run after the Case File rename) |
| `npm test` | **157/157 pass**, 0 fail |
| `node scripts/content-status.js` | ran; `content/CONTENT_PROGRESS.md` updated |
| Server render, every unit over HTTP | 12/12 return 200 with rendered HTML; 6 `h2` per lesson, 5 for the Case File, 7 for the kit, 8 questions for the quiz, 0 for the interview lesson (correct); no unrendered markdown |
| Real browser (Chromium via the already-installed Playwright, no install) at 1200 px | all 12 units; 3 SVG diagrams render; tables and `pre` blocks present; **no JS errors** |
| 360 px pass | 5 units including the two most table-heavy and the Deep Dive: **horizontal overflow 0 px** on every one |
| Quiz submit in the browser | 32 radio inputs (8 x 4) present on the rendered page |
| Flashcards from the interview lesson | **10 cards** generated (course total 20, i.e. module 1's 10 plus these) |
| Banned words and tics | `simply` found 5 times and removed; one minimising `just` removed; the remaining `just` uses are temporal or inside a source quotation ("just over 2%"). No em or en dashes anywhere; the only non-ASCII character in the module is `₹` |
| Ritual cap | both capped phrases appear 0 times |
| Roadmap links | 12 link additions, no change or removal; `git diff --stat` shows 12 insertions / 12 deletions on `content/roadmap-topics.json` (one topic per line) |

### 8.1 Server PID (ruling `server_pid`)

Two servers were started on **port 4387** with `HOST=127.0.0.1`, `SHOW_DEV_OTP=true` and `DB_FILE=.tmp/aipm2/t.db`
(a throwaway database; `data/dailyai.db` was never touched). PIDs **36440** and, after a restart to clear the
catalogue cache following a content fix, **15828**. Both were stopped by PID with `Stop-Process -Id`, and the second
was verified gone. **No process was killed by name or pattern at any point**, and no other pipeline's server was
touched.

## 9. Roadmap links added

Only additions; no existing link changed or removed; edited line by line.

| Topic | Added |
|---|---|
| `ml-kinds` | `four-ways-a-machine-learns` |
| `llm-context` | `language-models-tokens-and-the-bill` |
| `ctx-budget` | `language-models-tokens-and-the-bill` (topic had no links) |
| `pm-ml-dl` | `four-ways-a-machine-learns`, `neural-networks-and-how-we-got-here` |
| `pm-train` | `the-loop-from-training-to-drift` |
| `pm-monitor` | `the-loop-from-training-to-drift` |
| `pm-versions` | `the-loop-from-training-to-drift` |
| `pm-feasible` | `kit-model-briefing-sheet` |
| `pm-cost-metrics` | `language-models-tokens-and-the-bill` |
| `pm-tradeoffs` | `language-models-tokens-and-the-bill` |
| `pm-risks` | `case-the-grading-model-that-predicted-the-centre` |
| `pm-eng` | `neural-networks-and-how-we-got-here` |

`pm-llm`, `pm-can-do`, `pm-halluc` and `pm-context` already point at this module's lessons from the outline stage and
were left alone.

### 4.6 Reviewer's independent verification (review pass)

The reviewer re-retrieved all three documents without relying on this table.

- **Source A (factsheet).** The GOV.UK asset serves raw PDF bytes that the fetch tool cannot read, so the
  reviewer extracted the text locally with `pdftotext -layout` from
  `assets.publishing.service.gov.uk/.../902736/Standardising_grades_in_summerx_2020_-_factsheet_-_20200721_1529.pdf`
  (also served at `.../media/5f16fc17e90e07456d7e5a87/...`; Ofqual/20/6641, July 2020, 3 pages). **All five
  load-bearing quotations are verbatim and exact**, including the two the writer flagged - the "consider each
  centre individually..." sentence and the "We have extensively tested the model..." sentence. The appeals
  wording, the centre-level systemic appeal, the CAG-plus-rank-order submission and "exams have been cancelled
  because of coronavirus" are all confirmed verbatim. The factsheet is dated July 2020, before results day.
- **Source B (Taylor statement).** "it has also caused real anguish and damaged public confidence" and "For all
  of that, we are extremely sorry." are exact; published 17 August 2020; "Ofqual was asked by the Secretary of
  State to develop a system for awarding calculated grades" confirmed. Note the statement itself says the switch
  applied to AS and A level **and** to that week's GCSE results; the lesson claims only AS and A level, which is
  accurate and narrower.
- **Source C (Grading gaps).** Items 1-12 re-checked against the HTML report (Ofqual/21/6816/2, updated 2 August
  2021), read in full including the tail. One claim was **wrong and has been corrected**: see below.
- **319-page interim report:** confirmed, nothing in the lesson is drawn from it.

**Defect found and fixed.** The lesson asserted that the research report "is not internally consistent about the
total, giving 41 per cent in one place and 39 in another". That is false. 41 per cent is the share of all entries
where the calculated grade was not equal to the CAG; 39 per cent is the share where it was **lower**; just over
2 per cent is the share where it was **higher**; and 38 per cent of all entries differed by exactly one grade.
The figures agree. Accusing a named regulator's published report of an internal inconsistency it does not have
is exactly what a Case File may not do, and the paragraph was rewritten to report the three figures correctly and
to keep the real lesson (read the direction and the denominator before quoting).

Two further wording corrections: the 10.9 / 10.7 per cent figures are Table A2 **raw shares**, not model
probabilities, and are now labelled as such; and "no significant association" was replaced by the report's own
"no evidence that ... was associated", in the lesson, the Common mistakes bullet, the Recap and quiz Q8's
explanation.

## 10. For the reviewer and the orchestrator

- **Read the Case File first.** It is a replacement for the planned source, it carries three primary documents, and
  section 4.3 is the claim-by-claim table to challenge. The two quotations extracted from the PDF by hand
  (the "consider each centre individually..." sentence and the "extensively tested the model..." sentence) are the
  load-bearing ones; the PDF is a GOV.UK asset and can be re-extracted.
- **Open question for the orchestrator:** the lesson id still says `hiring`, while the lesson is about grading. The
  ruling says to keep the id, and the id is not learner-visible, but if the orchestrator would rather rename the file
  and repoint `content/roadmap-topics.json` (`pm-risks`) and `course.json`, that is a three-line change.
- **Module 8 note:** this module sets no post-model per-row numbers. "About 91 per cent" overall is reused from
  module 1; everything else about a trained model's results is left qualitative deliberately, so module 8's golden
  set and metrics can fix them.
- **Module 11 note:** the only new arithmetic on the cost sheet here is the ₹1.18-per-answer figure for a longer
  answer (lesson 4), derived in full from the canon rows. Module 11 owns the teaching and may restate the working;
  it must not re-base ₹0.94.
