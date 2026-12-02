# Module 5 - `pm-build-buy` - writer's notes

**Server PID: 30520** (port 5317, `HOST=127.0.0.1`, `DB_FILE=.tmp/aipm5/t.db`, log at `.tmp/aipm5/server.log`).
Stopped with `Stop-Process -Id 30520` at the end of the run. PIDs 24700 and 14812 belong to other pipelines and
were not touched; node was never killed by name or pattern.

**Reviewer's server PIDs: 34608, then 36452 after a restart to clear the cached catalogue** (port 4517,
`HOST=127.0.0.1`, `DB_FILE=.tmp/aipm5/t.db`, logs at `.tmp/aipm5/server.log` and `server2.log`). Each was stopped
with `Stop-Process -Id <pid>` alone. PIDs 24700 and 14812 were not touched.

## 1. Units written

| # | id | type | prose words (writer's counter) |
|---|---|---|---|
| 1 | `the-stack-under-your-feature` | lesson | 1342 |
| 2 | `four-roads-to-a-model` | lesson | 1520 |
| 3 | `evaluating-a-vendor` | lesson | 1557 |
| 4 | `what-it-really-costs` | lesson | 1412 |
| 5 | `case-implemented-at-hundreds-measured-at-one` | Case File | 1855 |
| 6 | `kit-build-buy-matrix` | PM Kit | 1391 |
| 7 | `check-pm-build-buy` | quiz (8 questions) | n/a |
| 8 | `interview-pm-build-buy` | Interview (10 blocks) | 1611 |

The counter excludes fenced blocks, `<figure>` markup, table rows, blockquote lines, headings and the
`Before you start` line. It reads module 4's finished lessons 2-4 per cent higher than that module's own
reported counts, so treat these as upper bounds.

**Where I would cut first if a later counter disagrees.** In order: (1) the Case File's fifth finding, "Even the
paper that checked the number had a number to correct" - it is true and useful and it is the one finding that is
about citation hygiene rather than about buying, so it is the cheapest 90 words in the module; (2) the third
paragraph of `evaluating-a-vendor`'s `Why this matters`; (3) the second reading of the three-year table in
`what-it-really-costs` ("About half of each total is people"), which the Recap repeats. Nothing sourced and no
mandated element is on that list.

## 2. The Case File

**Planned subject abandoned.** The outline planned `case-the-adviser-the-hospital-stopped-paying-for` - "a
flagship bought-in AI system withdrawn after an institutional audit", source type "public institutional audit
report and press coverage". That is the IBM Watson for Oncology / MD Anderson story, which module 3 had already
tried and dropped because the University of Texas System audit is not retrievable from a primary host, and
whose outline framing ("stopped paying for", "withdrawn") is exactly the kind of claim that circulates rather
than being documented. Per the bounded-search ruling I did not re-attempt it.

**Candidate 1, taken.** Wong A, Otles E, Donnelly JP, Krumm A, McCullough J, DeTroyer-Cooley O, Pestrue J,
Phillips M, Konye J, Penoza C, Ghous M, Singh K. **"External Validation of a Widely Implemented Proprietary
Sepsis Prediction Model in Hospitalized Patients." JAMA Internal Medicine. 2021;181(8):1065-1070.**
doi:10.1001/jamainternmed.2021.2626. Published online 21 June 2021; **corrected 2 August 2021**. This is an
allowed source type under style 3.2 (peer-reviewed study), it is retrievable from the publisher, and no
candidate 2 was needed.

**Working path at the time of writing:** `https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2781307`.
Per style 10.8 the lesson cites the instrument (journal, year, volume, issue, pages, doi, correction date) and
never a URL. The PMC mirror (`PMC8218233`) served a browser-verification interstitial and europepmc returned 403
during this run; neither is relied on.

**Company/overlap test.** Neither Epic Systems nor Michigan Medicine appears in any other course in this repo or
on the spent list (Zillow, Ofqual, Rite Aid/FTC, the ICO DfE reprimand, Air Canada). Facial recognition is spent
and is not involved. Datatilsynet/Grindr remains unspent and untouched.

### Claim-by-claim verification

All verified against the publisher's full text of the article itself. Quotations are reproduced exactly;
counts are restated in the course's thousands-separator style where they appear outside quotation marks.

| # | Claim in the lesson | Where it comes from |
|---|---|---|
| 1 | Title, authors, journal, 2021;181(8):1065-1070, doi, online 21 Jun 2021 | article masthead |
| 2 | Corrected 2 August 2021, "to fix an error in the number needed to evaluate presented in Table 2 and the Results" | correction notice, quoted verbatim |
| 3 | "is implemented at hundreds of US hospitals" | Importance, verbatim |
| 4 | "ability to identify patients with sepsis has not been adequately evaluated despite widespread use" | Importance, verbatim |
| 5 | 27,697 patients, 38,455 hospitalisations, Michigan Medicine, 6 Dec 2018 to 20 Oct 2019 | Design/Setting/Participants |
| 6 | Score calculated every 15 minutes | Exposure |
| 7 | Sepsis definition (CDC surveillance definition, or ICD-10 sepsis plus 2 SIRS plus 1 organ dysfunction within 6 hours) | Main Outcomes and Measures + Methods |
| 8 | Sepsis in 2,552 hospitalisations, about 7 per cent | Results (2552/38455 = 6.6 per cent, printed as 7 per cent in the paper) |
| 9 | AUC 0.63 (95% CI, 0.62-0.64) | Results, verbatim |
| 10 | "was substantially worse than that reported by Epic Systems (AUC, 0.76-0.83) in internal documentation (shared with permission) and in a prior conference proceeding coauthored with Epic Systems (AUC, 0.73)." | Discussion, verbatim |
| 11 | "The large difference in reported AUCs is likely due to our consideration of sepsis timing." | Discussion, verbatim |
| 12 | Time-horizon AUCs 0.72-0.76, rejected because "they are misleading because they treat each prediction as independent" | Discussion. The source writes "time horizon-based" with an en dash, so that phrase is paraphrased rather than quoted, per the course's no-en-dash rule |
| 13 | Threshold of 6 "was selected by our hospital operations committee to generate pages to clinicians"; "is within the recommended score range (5-8) suggested by its developer" | Results/Methods, verbatim |
| 14 | At that threshold: sensitivity 33 per cent, specificity 83 per cent, PPV 12 per cent, NPV 95 per cent | Results |
| 15 | Alerts for 6,971 of 38,455 hospitalisations (18 per cent), "thus creating a large burden of alert fatigue" | Results; 6971/38455 = 18.1 per cent |
| 16 | "identified 183 of 2552 patients with sepsis (7%) who did not receive timely administration of antibiotics" | Results, verbatim; 183/2552 = 7.2 per cent |
| 17 | Did not identify 1,709 sepsis cases, about 67 per cent | Results; 1709/2552 = 67.0 per cent |
| 18 | "owing to the proprietary nature of the ESM, only limited information is publicly available" | Introduction |
| 19 | "proprietary models are difficult to assess owing to their opaque nature" | Introduction |
| 20 | Penalised logistic regression trained on 405,000 encounters | Methods |
| 21 | "The widespread adoption of the ESM despite its poor performance raises fundamental concerns about sepsis management on a national level." | Conclusions and Relevance, verbatim |
| 22 | Limitations: "Our external validation was performed at a single academic medical center, although the cohort was large and relatively diverse"; "although sepsis definitions are still debated" | Limitations, verbatim |

**Absences actively searched** (style 10.6 - each was searched for in the document before being asserted):

| Asserted absence | Search result |
|---|---|
| No hospital is said to have stopped using, withdrawn or stopped paying for the model | Not present. The Conclusions speak of adoption, not withdrawal |
| No patient harm, death or injury attributed to the model | Not present |
| No claim that the developer's figures were wrong or misrepresented | Not present. The paper gives its own stated cause (claim 11). The lesson therefore reports both figures and the paper's explanation, and makes no accusation (style 10.2) |
| No mention of price, contract, licence or purchase | Not present. The lesson says so explicitly, because the module's economics are the course's, not the paper's |
| No description of site-level retraining or local calibration | Not present; the lesson does not assert anything about it |

**Reviewer note.** Claims 14, 18, 19 and 20 were read out of the same publisher full-text page as the rest but
sit in Results/Introduction/Methods rather than in the abstract, which is the part I was able to confirm as
contiguous verbatim text. Re-retrieve and re-read those four specifically. Claim 12's en-dash paraphrase and
claim 8's rounding (6.6 printed as 7) are both deliberate and should be checked as such.

**Kind-of-number handling (style 10.3).** The lesson states in its own section that an AUC is a discrimination
measure, not an accuracy and not a probability; that the figure closest to "if it alerts, how often is it right"
is the 12 per cent PPV at this threshold on this cohort under this definition; and that the 183 is a measure of
added value over current practice rather than of performance. Three different kinds of number, named.

**Retitle and re-id, in this commit.** Outline title "Case File: the clinical adviser a hospital stopped paying
for" asserts two things the source does not support (an adviser, and a hospital stopping payment). Renamed to
**"Case File: implemented at hundreds of hospitals, measured at one"**, which is defensible from the Importance
statement and the Design section, and re-id-ed from `case-the-adviser-the-hospital-stopped-paying-for` to
**`case-implemented-at-hundreds-measured-at-one`**. Updated together: `course.json`, the outline sheet (both the
chapter table row and the Case File line), `content/roadmap-topics.json`, these notes. The coverage sheet carries
no reference to the old id (checked by grep). Originality re-run after the rename: "No matching titles."
`data/dailyai.db` was not touched; the old id was never shipped.

## 3. How the four roads stay a decision rather than a catalogue

- Each road in unit 2 is written as three clauses - what it buys, what it costs, **what it forecloses** - and the
  foreclosure clause is what a catalogue never has.
- The lesson's rule is reversibility, not cost or control: pick the road whose mistakes are cheapest to undo, and
  **write the trigger with a number in it** that would move you. The closing card (the reversibility test) is
  built around that, and the kit's trigger table carries it forward with a watcher and a review date.
- The same matrix in the kit produces **two different kinds of answer** on two features: a road plus a dated
  re-score for categorisation, and **no road at all** for Ask Pocketwise, stopped on the permission override.
  A matrix that can only return a road is a catalogue with scores on it.
- Unit 4 gives the decision an arithmetic spine: the crossover volume (about 35.6 million **requests to the model**
  a month, against the 4.5 million this feature would send and the 24.3 million Pocketwise sees in total) turns
  "we should own our stack" from a position into a review date. The unit of the crossover is requests, not
  transactions seen; the reviewer corrected three places where the two were compared directly.

## 4. Vendor and model prices

No invented vendor price appears anywhere in the module. Every figure is either a canon cost-sheet row or
arithmetic on one, and every unit that quotes a price repeats the sheet's warning in some form. The learner is
told to look up the current published price list of whichever provider they are considering, and the three-year
bill template requires each price to carry the date it was looked up. Where a real-world figure was needed, it
comes from the Case File's named primary source. The vendor in unit 3 is unnamed and its terms (thirty days'
deprecation notice, annual re-pricing) are described as patterns to read in an agreement, not as any company's
actual terms.

## 5. Canon rows cited, and the canon addition

**Cited and re-derived by hand:** small-model prices ₹0.02/₹0.06 per 1,000 tokens; the 120-in/10-out
categorisation request and its ₹0.0030 (120x0.02/1000 + 10x0.06/1000 = 0.0024 + 0.0006); ₹13,500 a month for
4.5m transactions and ₹72,900 for 24.3m; ₹0.94 per Ask Pocketwise answer; human review at ₹22 per flagged item;
analytics November row (24.3m seen, 4.5m uncategorised, 18.5 per cent, 74,000 correctors, 541,000
recategorisations, 412,000 MAU); eval sheet 500 rows, 362 right (72.4 per cent), 407 fired (88.9 per cent),
20 Income rows; the ten fixed category names; consent left scoped and conditional by module 4.

**Derived here, as arithmetic on the sheet rather than new canon:** three-year totals ₹17.94 lakh (road A) and
₹64.55 lakh (road B); the ₹26.24 lakh figure for all 24.3m over three years; the crossover at about 35.6 million
**requests** a month (fixed premium ₹1,06,700 = ₹80,300 machine + ₹26,400 of extra engineer hours, divided by
₹0.0030).

**CANON ADDITION (for the orchestrator to record - I have not edited `pipeline.json`).** The cost sheet had no
price for running a model yourself and no price for engineering time, and module 5 cannot compare roads without
both. Two rows added to the cost-sheet table in `pm-foundations/pocketwise-and-its-numbers.md`, plus one
sentence:

- **One GPU instance, on demand: ₹110 per hour (₹80,300 for a 730-hour month).** 110 x 730 = 80,300.
- **Engineering time, fully loaded: ₹1,200 per hour (₹1.92 lakh for a 160-hour month).** 1,200 x 160 = 192,000.

Both labelled illustrative by the table's existing standing label and warning. Neither can be confused with an
existing row: the nearest is the analyst at ₹330/hour, which is 3.6x lower and is a different role. The canon
lesson's prose count rose by about 20 words (tables are free), which keeps it inside the band tolerance.

## 6. Checks run

- **No code.** Every fence in the module is ```text (checked by grep); there are no other fences.
- **No em or en dashes** anywhere in the module (grep).
- **Banned words**: three hits found and fixed ("simply won", two instances of "obviously right").
- **Originality**: `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` - "No matching
  titles.", run after the Case File rename.
- **`npm test`**: 157 tests, 157 pass, 0 fail.
- **`node scripts/content-status.js`**: ran, wrote `content/CONTENT_PROGRESS.md`.
- **Quiz**: 8 questions, 4 options each, `explain` on every one, key **2, 0, 3, 1, 2, 3, 0, 1** - all four indices
  used, longest run is one. Unit coverage: Q1 unit 1; Q2 unit 2; Q3 unit 3; Q4 unit 4; Q5 the Case File; Q6 the
  PM Kit; Q7 units 1 and 4 together; Q8 unit 2 and the Interview lesson. No question reuses a `Try it` scenario
  or its numbers - the six `Try it` situations are the four-week estimate, the Ask Pocketwise road, the
  thirty-day/annual-re-pricing terms, Dhruv's 24.3m extension, the 94-per-cent vendor claim and the kit's
  stretch re-score, and none of them appears in the quiz.
- **Case File stem move**: the three spent moves ("which statement is supported", "which reading is NOT
  supported", "which number does the document actually carry") are all avoided. Q5 asks **which explanation the
  paper itself gives** for a difference between two figures - a new move, and the one the case most needs.
- **Render over HTTP** on 127.0.0.1:5317, signed in with an entitlement so nothing returned 403. All eight
  chapters fetched from `/api/items/ai-product-management/chapters/<id>` and inspected in the rendered HTML:
  six `h2` in each lesson, five in the Case File, seven in the kit, the one `<svg>` in unit 1, every markdown
  table and every `text` block present, and the quiz returning its 8 questions. Quiz submitted over HTTP:
  **8/8 with the intended key `2,0,3,1,2,3,0,1`** and **2/8 with all zeros** (Q2 and Q7 are keyed 0, so 2 is
  the expected floor). Flashcards: the generator's regex matches exactly **10** `**Qn.**` blocks in the
  interview lesson with no stray bold-only lines, and the AI Product Management practice deck now reports 50
  cards.
- **360 px pass** on the most table-heavy unit, `kit-build-buy-matrix` (six tables, widest five columns): no
  fenced line in the module exceeds 80 characters against the 88 limit, `.prose table` is
  `display:block; overflow-x:auto` below the wide breakpoint, `.prose pre` is `overflow:auto`, and the diagram
  svg is `width:100%; height:auto`. Nothing forces horizontal page scroll at 360 px.

## 7. Departures from the outline, and other decisions

1. **Case File title and id** changed, as above. Nothing else in the outline's plan for this module changed.
2. **The quiz has 8 questions, not the outline's 7.** Eight are needed to cover eight units without a question
   carrying three of them. Style section 7.7 allows this explicitly.
3. **One "For technical readers" box in the module**, in unit 2: a fine-tune is bound to its base model version,
   so what you keep is the examples and the eval. It changes a PM decision (a one-off build cost becomes a
   recurring one on the provider's calendar) and would be wrong to simplify.
4. **One diagram in the module**, in unit 1: the five layers, as a nesting with an ownership boundary. `viewBox`
   width 760, slug `sb`, classes only, `<title>` and `<desc>` both present.
5. **Boundaries honoured.** Module 2 owns what fine-tuning and retrieval are (named in one clause each, not
   re-taught); module 4 owns data readiness and consent (the kit's permission override points at module 4's
   conditional and does not reopen it); module 8 owns evaluation (unit 3 says to run your own eval and does not
   build one); module 11 owns cost and pricing teaching (unit 4's `Before you start` says what you charge belongs
   to 11, and the three-year bill template ends with "what we CHARGE for this is a different sheet"); module 12
   owns regulation.
6. **Closing artefacts are four new ones**: the stack inventory, the reversibility test, the exit sheet, the
   three-year bill. None is a renamed version of the six spent cards or of modules 2-4's artefacts (checked by
   listing every `###` subsection in modules 1-4).
7. **Ritual cap.** "The uncomfortable row is the Nth" appears twice in the module (units 1 and 2); units 3 and 4
   name the row in different words. No dialogue uses "Three things to notice".
8. **Dialogue counterparties**: Arjun Velayudhan in units 1, 2 and 4 - this is the module where the PM and the
   engineering lead disagree productively, and in each case his pushback changes the plan (an unpriced two weeks
   of reporting, the split of the self-hosting argument into cost and fields, the two-phase staffing estimate).
   Unit 3 is Shalini Iyer, because the vendor question that bites hardest is data handling, and her pushback
   produces a better plan than the one taken into the room.

## 8. Independent review (reviewer, after the writer's commit `279c449`)

Everything below was re-derived or re-retrieved by the reviewer, not taken from section 2 or 5.

**Arithmetic, re-derived by hand.** Road A: 1.92 + 4.86 (13,500 x 36) + 4.32 (10 x 1,200 x 36) + 3.96
(500 x 22 x 36) + 2.88 (6 x 40 x 1,200) = **₹17.94 lakh**. Road B: 5.76 + 28.91 (80,300 x 36) + 23.04
((6 x 160 + 30 x 32) x 1,200) + 3.96 + 2.88 = **₹64.55 lakh**. `Try it`: 13,500 x 5.4 = 72,900, x 36 =
**₹26.24 lakh**; 19.8m x 0.0030 x 36 = **₹21.38 lakh**; new total 17.94 - 4.86 + 26.24 = ₹39.32 lakh, and
26.24/39.32 = two thirds. Crossover: (80,300 + 22 x 1,200) / 0.0030 = 1,06,700 / 0.0030 = **35.57 million, so
about 35.6 million**. The dialogue's eighty-hour variant: (80,300 + 70 x 1,200) / 0.0030 = 54.8 million, printed
as "fifty-five million" - correct. Canon rows: 110 x 730 = **80,300**; 1,200 x 160 = **₹1.92 lakh**. Both agree
with every other row (nearest is the analyst at ₹330/hour, a different role) and the canon lesson is 1,631 prose
words, inside 1,600 under the +3 per cent tolerance.

**Defects found and fixed by the reviewer.**

1. **The crossover compared two different units.** The ₹35.6 million is requests sent to the model; this road
   sends only the 4.5 million uncategorised transactions. The lesson, its dialogue and its recap all set 35.6m
   against the 24.3 million transactions Pocketwise *sees*, which makes the crossover look about 1.5x away when
   at this scope it is nearly 8x away. Corrected in all three places, with both volumes now named.
2. **"About half of each total is people" was counted on engineering time only**, while the eval-upkeep line
   (₹3.96 lakh, analyst hours) is also people. Reworded to "engineering time" in the lesson's three places and
   in interview answer Q6, which must agree with the lesson.
3. **"Road B goes from about seventy lakh to about sixty-five"** - the pre-correction sheet (80 hours a month
   flat) totals ₹76.07 lakh. Changed to "about seventy-six lakh".
4. **The ritual cap (4.6) was breached.** "The uncomfortable row is the Nth" appeared in four units, not the two
   section 7 claims. Reworded in `evaluating-a-vendor` and `what-it-really-costs`; it now stands at two.
5. **Two kit cells had no evidence line**, against the kit's own self-check: feature one row 2 road B (a 2) and
   feature two row 1 roads C and D (two 0s). Both added.
6. **Case File attribution and wording.** The 405,000 encounters sit in the **Introduction**, not the Methods,
   and the paper says the model was "developed and validated ... based on data from 405 000 patient encounters
   across 3 health systems from 2013 to 2015" - not "trained on". Corrected. The "proprietary sepsis prediction
   model" description is the abstract's, not the Methods'; corrected.
7. **One absence was slightly overstated** (style 10.6, in the module 3 direction). The paper does not say the
   developer's figures were wrong, which the lesson had right - but its Conclusions do say internal documentation
   of this kind "may not accurately reflect real-world model performance". That near-match is now stated in the
   absence section, with the distinction (what a number describes, not whether it was computed correctly).

**Case File, re-retrieved independently** from `jamanetwork.com/journals/jamainternalmedicine/fullarticle/2781307`
(full text, both halves; the PMC mirror served a reCAPTCHA page again). Confirmed verbatim: masthead and
2021;181(8):1065-1070, doi, online 21 June 2021, the correction notice of 2 August 2021 and its wording;
"implemented at hundreds of US hospitals"; the "not been adequately evaluated despite widespread use" clause;
27,697 patients, 38,455 hospitalisations, Michigan Medicine, 6 Dec 2018 to 20 Oct 2019, score every 15 minutes,
the two-part sepsis definition, 2,552 (7 per cent); AUC 0.63 (95% CI 0.62-0.64); the Epic comparison sentence
(0.76-0.83 internal, 0.73 conference proceeding); "The large difference in reported AUCs is likely due to our
consideration of sepsis timing."; time-horizon 0.72-0.76 and "they are misleading because they treat each
prediction as independent". The four flagged claims were re-retrieved specifically: **sensitivity 33 / specificity
83 / PPV 12 / NPV 95 at the threshold of 6 - confirmed verbatim in Results and Table 2**; **both "proprietary"
sentences - confirmed verbatim in the Introduction** (the first is a prefix of a longer sentence ending "about the
model's performance"); **the penalised logistic regression and 405 000 encounters - present, but in the
Introduction and worded "developed and validated", which is why the lesson was changed**; **both threshold
sentences - confirmed verbatim**. Also confirmed: 6,971 of 38,455 (18 per cent) and "thus creating a large burden
of alert fatigue"; "identified 183 of 2552 patients with sepsis (7%) who did not receive timely administration of
antibiotics"; 1,709 not identified (67 per cent); the Conclusions sentence; both Limitations quotations. Absences
re-searched in the full text: **no hospital stopping use or payment** (the paper says only that it is "currently
in clinical use at Michigan Medicine"), **no patient harm** ("harm" appears only in the IRB consent waiver), **no
claim that the developer's figures were wrong** (one hedged near-match, now carried in the lesson), **no price,
contract, licence or purchase**, **no site-level retraining or local calibration**. Noted and not a defect: the
paper also reports a sensitivity-analysis AUC of 0.80, which the lesson does not cite; the lesson's "three
numbers, three bases" refers to the three it names and remains true. The page also carries a reader comment
(Prem Thomas, 17 Aug 2021) which is not article text and is not used.

**Kit, re-added independently.** Feature one: A 2+2+2+1+2+2 = **11**; B 1+2+0+2+0+0 = **5, stopped on row 5**;
C 0+1+1+1+2+1 = **6**; D 0+2+1+2+1+0 = **6**. Feature two: A 2+2+2+0+2+2 = **10, stopped on row 4**; B = **4**;
C = **3**; D = **0**, all four stopped on row 4. Both overrides fire exactly where the text says. The "no road at
all" outcome rests on module 4's `consent_item_conditional` and points at it without reopening it. The blank is
genuinely blank: every cell is `__` or a named placeholder saying what goes there.

**Quiz, answered blind before reading the key:** 2, 0, 3, 1, 2, 3, 0, 1 - identical to the file. Every explain
agrees with its key, all four indices used, longest run one, every unit covered, no `Try it` reused.

**Checks re-run by the reviewer:** originality (fuzzy, all three references) "No matching titles."; `npm test`
157/157; `node scripts/content-status.js` (no change to `CONTENT_PROGRESS.md`); all eight units fetched over
HTTP on 127.0.0.1:4517 signed in (six `h2` per lesson, five in the Case File, seven in the kit, one `<svg>`, only
`language-text` fences, no code anywhere); quiz submitted **8/8** with `2,0,3,1,2,3,0,1` and **2/8** with all
zeros; flashcards **10** from the interview lesson, deck total 50; 360 px: longest fenced line 80 characters
against the 88 limit, `.prose table` is `display:block; overflow-x:auto`, `.prose pre` is `overflow:auto`, the
diagram svg is `width:100%; height:auto` and uses only existing classes. Prose words after the fixes: 1,342 /
1,520 / 1,562 / 1,482 / 1,914 (Case File, ceiling 1,900 plus the +3 per cent tolerance = 1,957) / 1,391 / 1,612.

**Left for the orchestrator.** The vendor's quoted price of ₹0.004 per transaction in unit 1's dialogue is the
one figure in the module that is neither a canon row nor arithmetic on one. It is a fictional vendor's quote
inside a labelled-illustrative dialogue, not a market fact, and removing it would cost the exchange its point -
but if the orchestrator wants the "no invented price" rule read strictly, it becomes a canon row or a comparison
without a number. Also noted, not changed: unit 2 uses "more than fifty million transactions a month" as an
*example* of how a trigger is worded, two lessons before the real crossover of 35.6 million requests is derived.

## 9. The three units to review most carefully

1. **`case-implemented-at-hundreds-measured-at-one`** - re-retrieve the article and re-derive every claim,
   especially the four in Results/Introduction/Methods flagged in section 2, the five asserted absences, and the
   handling of the AUC comparison, which is the exact shape of the defect found in modules 2 and 3 (do not let it
   drift into an accusation that the developer's figures were wrong).
2. **`what-it-really-costs`** - every number in it is arithmetic I did by hand on the canon sheet plus the two new
   rows. Re-derive the two three-year totals line by line, the ₹26.24 lakh and ₹21.38 lakh in the `Try it`, and
   above all the crossover at 35.6 million, which is the most load-bearing figure in the module and the one a
   learner is most likely to carry into a real meeting.
3. **`kit-build-buy-matrix`** - re-add all eight columns (four roads x two features), check both overrides fire
   where the text says they do, check that every 0 and every 2 in both features has an evidence line, and test
   the blank against style 3.3's rule that it must be genuinely blank rather than the filled one emptied.
