# Module 6 - `pm-specs` - writer notes

## 0. Server PID

Two PIDs, one after the other, both on port 4319 with `HOST=127.0.0.1 SHOW_DEV_OTP=true
DB_FILE=.tmp/aipm-specs/t.db` (throwaway), log at `.tmp/aipm-specs/server.log`:

- **PID 37752** - first start, stopped with `Stop-Process -Id 37752` alone after the sign-in rate limiter
  blocked a second OTP request in the same process.
- **PID 33160** - restart that carried out the render pass; stopped with `Stop-Process -Id 33160` alone.

PIDs 24700 and 14812 belong to other pipelines and were never touched. Node was never killed by name,
image name or pattern, and `taskkill /IM` was never used.

**Reviewer's server: PID 3756**, port 4321, `HOST=127.0.0.1 SHOW_DEV_OTP=true
DB_FILE=.tmp/aipm-specs-rev/t.db`, log at `.tmp/aipm-specs-rev/server.log`. Stopped with
`Stop-Process -Id 3756` alone. PIDs 24700 and 14812 untouched by the review pass as well.

## 1. Units written, and prose word counts

Counted with a local counter that excludes fenced blocks, `<figure>` markup, markdown tables, blockquoted
dialogue and quotations, headings and the `Before you start` line.

| # | Unit | Type | Prose | Band |
|---|---|---|---|---|
| 1 | `specs-that-survive-a-model-swap` | lesson | 1381 | 900-1600 |
| 2 | `examples-are-the-specification` | lesson | 1285 | 900-1600 |
| 3 | `thresholds-and-what-happens-below-them` | lesson | 1586 | 900-1600 |
| 4 | `where-a-human-stays-in-the-loop` | lesson | 1512 | 900-1600 |
| 5 | `case-the-explanation-no-law-required` | Case File | 2142 gross, **1329 excluding 813 quoted source words** | 900-1900 |
| 6 | `kit-ai-feature-spec` | PM Kit | 1534 | 800-1500, +3 per cent tolerance = 1545 |
| 7 | `check-pm-specs` | quiz | n/a - 8 questions | n/a |
| 8 | `interview-pm-specs` | interview | 1605 | 1400-2400 |

The Case File's quoted-word figure was counted mechanically (every quoted passage of 15 characters or more),
per style 10.7: it is quoted words, not the sections that discuss them. Every quotation is then read or applied
in the surrounding prose; none is only displayed.

**Reviewer's recount after the review fixes**, on an independent counter that runs 25-50 words above the writer's
on these files (it excludes the same things but splits on whitespace rather than on word characters):

| # | Unit | Reviewer's prose | Band, with the +3 per cent tolerance |
|---|---|---|---|
| 1 | `specs-that-survive-a-model-swap` | 1295 net (1399 gross, 104 quoted) | in |
| 2 | `examples-are-the-specification` | 1238 net (1309 gross, 71 quoted) | in |
| 3 | `thresholds-and-what-happens-below-them` | 1622 net (1655 gross, 33 quoted) | in, ceiling 1648 |
| 4 | `where-a-human-stays-in-the-loop` | 1503 net (1537 gross, 34 quoted) | in |
| 5 | `case-the-explanation-no-law-required` | **1595 net** (2211 gross, 616 quoted) | in, ceiling 1900 |
| 6 | `kit-ai-feature-spec` | 1555 net (1601 gross, 46 quoted) | ceiling 1545 on this counter, 1502 on the writer's; inside the counter noise the ruling `band_tolerance` names, so not trimmed further |
| 8 | `interview-pm-specs` | 1606 | in |

**Where I would cut first** if a later counter disagrees, in order:

1. Unit 3, `## The idea`, the paragraph beginning "Read the Ask Pocketwise column" - about 60 words, the least
   load-bearing restatement of arithmetic that the table above it already carries. (Also unit 4's equivalent.)
2. Unit 3, the paragraph under the cost row re-deriving ₹13,500 - the figure is in the table; 45 words.
3. Unit 6, `## Goal` paragraph 3 - already trimmed once; another 30 words available without losing the stage framing.
4. Case File, the remedies clause at the end of the roll-out finding - 25 words, already trimmed once.

Nothing on that list is a sourced claim, a mandated element or an arithmetic step.

## 2. The Case File

**Planned subject dropped without a second attempt.** The outline planned Air Canada / Moffatt (published
tribunal decision). The agentic-ai-engineer course has already spent it and module 3 of this course had
already tried and rejected it for the same reason, so it was not re-attempted.

**Candidate 1, taken. No fallback needed, and the second candidate was never opened.**

> **New York State Department of Financial Services, *Report on Apple Card Investigation*, March 2021.**

Findable by citation alone: issuing body, title, month and year. The report carries no day of the month and no
named author. Working path at the time of writing (style 10.8 - record it here, never in the lesson):
`https://www.dfs.ny.gov/system/files/documents/2021/03/rpt_202103_apple_card_investigation.pdf`, with a
DocumentCloud mirror at `https://s3.documentcloud.org/documents/20521283/rpt_202103_apple_card_investigation.pdf`.
The PDF was fetched, served as bytes, and extracted locally with `pdftotext -layout`; every quotation in the
lesson comes from that extraction, not from news coverage or memory.

**Page numbering, for the reviewer.** The cover is unnumbered and the body carries printed footers 1 to 18, so
**PDF page = printed page + 1**. Every page cite in the lesson is the printed footer number.

**Retitle and re-id, done in the same commit** (rulings `case_file_titles_rule` and `case_file_ids_rule`), in
`course.json`, the outline sheet (both the table row and the chapter summary line) and these notes together;
the coverage sheet does not name individual Case File ids, so it needed no change, and `roadmap-topics.json`
carried no link to the old id. Originality re-run afterwards: **No matching titles.**

| | Old | New |
|---|---|---|
| id | `case-the-chatbot-promise-a-tribunal-enforced` | `case-the-explanation-no-law-required` |
| title | Case File: the chatbot promise a tribunal made the company keep | Case File: the credit limit no law required anyone to explain |

The new title is defensible from the report's own sentence at printed page 9: "the federal law mandates that
lenders explain only credit denials to applicants, not the reasons for the amount and terms of credit granted."
It does not assert the myth the lesson refutes.

### Claims, and where each one sits

| # | Claim in the lesson | Where in the report |
|---|---|---|
| 1 | Issuing body, title, March 2021, no day, no author | Cover page |
| 2 | Purpose, and the Apple / Goldman Sachs Bank USA roles, "a New York State-chartered bank" | p. 1 |
| 3 | "created by Apple, not a bank"; Goldman Sachs responsible for credit policy, underwriting and customer service | p. 3 |
| 4 | Launch August 2019 | p. 3 |
| 5 | The Consumer, tweets from 7 November 2019, "20 times higher than her offer", ascribed to sex discrimination - reported as his allegations | p. 4, Section II.c |
| 6 | Bank raised both women's limits within days and eliminated the six-month waiting period at that time | pp. 4-5 |
| 7 | Headline finding: "did not produce evidence of deliberate or disparate impact discrimination but showed deficiencies in customer service and transparency, which the Bank and Apple have since taken steps to remedy" | p. 1 |
| 8 | "nearly 400,000 New York applicants", "covering applications dating from the launch of Apple Card until the time of the initial discrimination complaints" | p. 6, Section III.a |
| 9 | "used regression analysis, a standard technique"; "did not bear out violations of fair lending laws" | p. 6 |
| 10 | "the federal law mandates that lenders explain only credit denials to applicants, not the reasons for the amount and terms of credit granted" | p. 9 |
| 11 | "although the law requires lenders to explain underwriting decisions to applicants only in the event of a denial of credit, the Department notes that transparency as to account holders' credit terms supports consumer trust" | pp. 7-8 |
| 12 | "In each instance, the Bank was able to identify the factors that led to the credit decisions, such as credit score, indebtedness, income, credit utilization, missed payments, and other credit history elements"; "these decisions appeared to be consistent with the Bank's credit policy" | p. 7 |
| 13 | "requiring account holders to wait six months to appeal credit terms frustrated applicants..."; "the Bank's prompt change in policy demonstrated that the Bank was capable of reviewing credit terms and offering modifications more quickly than initially allowed" | p. 7 |
| 14 | The roll-out passage: "in the rush to roll out Apple Card... compounded by internal deadlines and pressure... a more nimble policy for credit term review..." | p. 9 |
| 15 | Programme introduced June 2020 for declined applicants; the website "now provides an explanation for the credit terms issued by Goldman Sachs" | pp. 8-9 |
| 16 | "the use of credit scoring in its current form and laws and regulations barring discrimination in lending are in need of strengthening and modernization to improve access to credit" | pp. 12-13 |
| 17 | "unequal access to credit is a systemic problem in need of a remedy"; the outcome "does not prove otherwise" | p. 12 |

### Absences, each actively searched (style 10.6)

| Absence asserted | How it was searched |
|---|---|
| The report never calls the model machine learning or AI in its own voice | Full-text search: "machine learning" appears exactly twice (p. 1, the public conversation; p. 4, the Consumer's concerns), "artificial intelligence" once (p. 1, as a topic addressed), "black box" once (p. 8, the Consumer's suggestion). In its own voice: "complex underwriting model" (p. 9) and "underlying statistical model" (p. 6) |
| No finding that customer service agents could not explain decisions | That statement appears only inside the description of the Consumer's tweets (p. 4). The Department's own words are "deficiencies in customer service and transparency" (p. 1) and nothing more specific |
| No count of complaints | Searched; the report says only "individuals who sent discrimination complaints to the Department" (p. 7) and "almost all" of the complainants (p. 12) |
| No limitations section and no numbered recommendations | Searched for "could not", "unable", "beyond the scope", "did not evaluate". The only hit is the Consumer's complaint at p. 4. There is no caveat on the analysis and no Recommendations heading; the two-sentence conclusion (p. 18) is about the Department's own regulatory approach |

### Deliberately not claimed

- **No day-level date.** The document bears only "March 2021"; a day would have to come from a press release.
- **No regression detail.** The report says "regression analysis, a standard technique" and no more. It does not
  disclose the model form, the controls, or how applicant sex was obtained, and the lesson does not imply it does.
- **No claim that other protected classes were statistically tested.** The disparate-treatment sentence mentions
  "women or members of other protected classes"; the statistical description does not.
- **Kind of number named** (style 10.3): the lesson states in terms that "nearly 400,000 New York applicants" is a
  count of applicant records in one state over about three months, "not a national figure, a rate, or a probability
  that any individual decision was correct".
- **No accusation against the Department, the Bank or Apple** (style 10.2). Allegations are written as the
  Consumer's allegations; the finding is written as the Department's finding.
- Two screenshots on printed pp. 9-10 carry no extractable text and nothing in the lesson rests on them.

**Overlap:** neither Goldman Sachs nor Apple appears as a Case File subject in any other course in this repo, and
the spent list in style section 10 (Zillow, Ofqual, Rite Aid / FTC, facial recognition, the ICO DfE reprimand,
Epic / Michigan Medicine) is clear of it. No orchestrator overlap note needed.

## 3. Canon

**No canon addition was needed and none was made.** Every figure is either a canon row or arithmetic on canon rows,
re-derived by hand rather than copied from another unit:

| Figure used | Derivation |
|---|---|
| 24.3m transactions, 4.5m uncategorised, 18.5 per cent | Analytics table, November |
| 74,000 correcting users, 541,000 recategorisations | Analytics table, November |
| 362/500 = 72.4 per cent, 45/500 = 9 per cent, 93 left uncategorised | Eval sheet |
| 362/407 = 88.9 per cent | Eval sheet; written 88.9, never 89.0 |
| 1,180 "wrong category" tickets | Ticket sample |
| Transfers 15 of 42 right, 24 left uncategorised; Income 0 of 20 | Eval sheet rows |
| ₹0.0030 per transaction; 4.5m x ₹0.0030 = ₹13,500/month | Cost sheet |
| ₹0.94 per answer; 296,600 answers ≈ ₹2.79 lakh/month | Cost sheet, canon-derived row |
| ₹22 per flagged item; ₹330/hour at 15 items/hour | Cost sheet |
| 1 per cent of 4.5m = 45,000 items = ₹9.9 lakh; 45,000/15 = 3,000 hours = ~19 analysts at 160 h | New arithmetic on canon rows |
| All 4.5m reviewed = ₹9.9 crore; 4.5m/15/160 = ~1,875 analysts | Same |
| 2 per cent of 296,600 = 5,932 items x ₹22 = ₹1.31 lakh/month | Same |
| Every answer gated = 296,600 x ₹22 = ₹65.25 lakh; /15/160 = ~124 analysts; 65.25/2.79 = 23x the model bill | Same |
| 30 items/day = 2 analyst hours = ₹660 | Same, both routes agree |
| 70 per cent of 93 = 66 rows; 10 per cent = 10 rows | Eval sheet, uncategorised column |

The cost-sheet warning about published model prices moving is repeated in units 1, 3 and 6.

## 4. Decisions, and departures from the outline

- **The Case File subject and title changed**, as above. Nothing else in the outline's plan for this module moved:
  the eight unit ids, their order and their chapter assignment are exactly as planned.
- **The PM Kit specifies both canon features**, not only smart categorisation. The outline's kit line names the
  categorisation PRD and that is still the filled example; Ask Pocketwise is specified in section 6 of the same
  document and reaches **"specified, not approved to ship"**. That is the owner's brief made concrete and it is
  where the two inherited positions are honoured rather than quietly resolved: module 4's consent position stays
  **scoped and conditional** with both conditions named and open, and module 5's matrix outcome of **no road at
  all** stays as it was. No module 6 unit closes either one.
- **Five thresholds, not one**, and the second (an error ceiling) is the module's own addition to the outline's
  "acceptance thresholds" line. The reason is in unit 3: being wrong and saying nothing are different failures and
  a single accuracy figure cannot separate them, which is also what makes the `Try it` work.
- **Review volume is specified as a fixed daily count rather than a percentage.** This is a deliberate opinion and
  is stated as one: a percentage clause becomes a hiring plan the first time the feature succeeds.
- **One "For technical readers" box in the module**, in unit 2, on stability and why "the same answer twice"
  cannot be a **must**. It leans on module 1's temperature-zero point rather than restating it.
- **One diagram in the module**, in unit 3: the path of one transaction with the three downward fallbacks. Slug
  `fb`, viewBox 760 x 248, classes only, `<title>` and `<desc>` both present, no `figcaption`.
- **Boundaries held.** Module 7 is named once for the interface and once for whether to show a confidence number;
  module 8 twice for the golden set and the measuring of a confidence line; modules 4 and 5 for the inherited
  positions; module 17 once in the kit. Each is one clause with a module number and no title, id or link.

## 5. Checks

| Check | Result |
|---|---|
| No code; every fence is `text` | Confirmed - `grep` over all fences in the module returns only ```` ```text ```` |
| Banned words and tics | Scanned; one "simply" removed from the Case File. No em or en dashes, no curly quotes, no emoji (character scan over all eight files) |
| Ritual cap (4.6) | "The uncomfortable row is the Nth" and "Three things to notice" appear **zero** times in this module; each good/bad table and each dialogue names its move in its own words |
| Originality | `node scripts/check-originality.js --fuzzy <A> <B> <C> ai-product-management` - **No matching titles**, re-run after the rename |
| `npm test` | 157 pass, 0 fail |
| `node scripts/content-status.js` | Ran; `content/CONTENT_PROGRESS.md` updated |
| Quiz | 8 scenario questions, 4 options each, every unit covered, key `1, 3, 0, 2, 3, 1, 2, 0` - all four indices used, no run |
| Render | See section 6 |
| Roadmap links | Four lines edited, additions only |

**Quiz coverage, unit by unit:** Q1 unit 1 · Q2 unit 2 · Q3 unit 3 · Q4 unit 4 · Q5 the Case File · Q6 the PM Kit ·
Q7 units 2 and 4 together (guardrail in code, not prompt) · Q8 the interview unit. No question reproduces a
lesson's `Try it`: Q3 uses a different feature and a different number from unit 3's exercise, Q4 is a clause review
rather than unit 4's pricing exercise, and Q6 asks what to tell the board rather than the kit's stretch goal.

**The Case File stem's move is new.** Spent moves were "which statement is supported", "which reading is NOT
supported", "which number does the document carry" and "which explanation does the paper itself give". Q5 instead
puts a colleague's draft sentence in front of the learner and asks **how much of that sentence the document
supports** - which makes them audit three separate claims inside one sentence rather than pick a supported one.

**Roadmap additions** (`content/roadmap-topics.json`, four lines, additions only, nothing changed or removed):

- `pm-specs` - added `examples-are-the-specification` and `where-a-human-stays-in-the-loop`
- `rel-guard` - added `where-a-human-stays-in-the-loop`
- `rel-retry` - added `thresholds-and-what-happens-below-them`
- `mem-human` - added `where-a-human-stays-in-the-loop`

## 6. Render pass

Over HTTP on `127.0.0.1:4319`, signed in and granted an item entitlement so nothing returned 403. Every unit
fetched from `/api/items/ai-product-management/chapters/<id>` and the returned HTML inspected. The catalogue is
cached in the process, and this server was started **after** the last content edit, so the text checked is the
text on disk.

| Unit | type | h2 | h3 | tables | `<pre>` | `<svg>` | non-`text` fences |
|---|---|---|---|---|---|---|---|
| `specs-that-survive-a-model-swap` | lesson | 6 | 5 | 2 | 1 | 0 | 0 |
| `examples-are-the-specification` | lesson | 6 | 5 | 2 | 1 | 0 | 0 |
| `thresholds-and-what-happens-below-them` | lesson | 6 | 7 | 3 | 1 | **1** | 0 |
| `where-a-human-stays-in-the-loop` | lesson | 6 | 6 | 3 | 1 | 0 | 0 |
| `case-the-explanation-no-law-required` | lesson | **5** | 2 | 0 | 0 | 0 | 0 |
| `kit-ai-feature-spec` | task | **7** | 6 | 4 | 1 | 0 | 0 |
| `check-pm-specs` | quiz | - | - | - | - | - | - (8 questions returned) |
| `interview-pm-specs` | lesson | 0 | 0 | 0 | 0 | 0 | 0 |

Six `h2` in each lesson, five in the Case File (no `## Example`), seven in the kit, none in the interview unit -
all as the anatomy requires. The one diagram is in unit 3 and nothing in the module renders as a code block.

**Quiz over HTTP:** **8/8** with the intended key `1, 3, 0, 2, 3, 1, 2, 0`, and **2/8** with all zeros, which is
the expected floor because Q3 and Q8 are the two questions keyed to index 0.

**Flashcards:** the generator finds exactly **10** `**Qn.**` blocks in `interview-pm-specs` with no stray bold-only
lines elsewhere in the file, and the AI Product Management practice deck goes from 50 cards to **60**.

**360 px pass**, run on the most table-heavy units (`kit-ai-feature-spec`, four tables; unit 3, three tables plus
the diagram): the longest fenced line anywhere in the module is **81 characters** against the 88 limit,
`.prose table` is `display:block; overflow-x:auto`, `.prose pre` is `overflow:auto`, and
`.prose figure.diagram svg` is `width:100%; height:auto; max-width:760px`. Nothing forces horizontal page
scroll at 360 px. Two diagram sub-labels were shortened after measuring them against their box widths at that
scale ("amount cap, inert text" and "one of ten only"); the `<desc>` still describes both checks in full.

The diagram uses only the existing classes - `d-box` with `alt`, `good` and `warn`, `d-txt`, `d-sub`, `d-line`
with `dash` - and no inline fills, so light mode is unaffected.

## 7. Independent review (module 6 reviewer)

Server for the review pass: **PID recorded in section 7.1 below**, port 4321, `HOST=127.0.0.1`,
`DB_FILE=.tmp/aipm-specs-rev/t.db`. PIDs 24700 and 14812 untouched; node never killed by name or pattern.

**Primary source re-retrieved independently.** The PDF was downloaded again from
`https://www.dfs.ny.gov/system/files/documents/2021/03/rpt_202103_apple_card_investigation.pdf` (still live,
457,386 bytes, PDF 1.6) and extracted with `pdftotext -layout`. 20 PDF pages: an unnumbered cover, printed
footers 1-18, and one trailing blank. **PDF page = printed page + 1**, as the writer's notes say. Every quotation
in the lesson was matched mechanically against that extraction; all matched, including the one that straddles the
pp. 4-5 page break.

**Page-citation defects found and fixed (eight).** The quotations are all genuine; several were cited to the wrong
printed page.

| Quotation | Was cited | Actually on |
|---|---|---|
| "did not produce evidence of deliberate or disparate impact discrimination..." | p. 1 | **p. 2** |
| "deficiencies in customer service and transparency" (absence section) | p. 1 | **p. 2** |
| "artificial intelligence" appears once | p. 1 | **p. 2** |
| "the federal law mandates that lenders explain only credit denials..." | p. 9 | **p. 8** |
| the roll-out passage, "in the rush to roll out Apple Card..." | p. 9 | **p. 8** |
| "although the law requires lenders to explain..." | pp. 7-8 | **p. 7** |
| "black box" | p. 8 | **p. 7** |
| "the use of credit scoring in its current form..." | pp. 12-13 | **p. 13** |
| "does not prove otherwise" | p. 12 | **pp. 12-13** (the sentence straddles the break) |

The retitle justification in section 2 above cites p. 9 for the federal-law sentence; it is **p. 8**. The title
itself is unaffected and remains defensible from that sentence.

**Quotation audit (ruling `statutory_quotation_excluded`, style 10.7).** Every quoted passage in the Case File was
tested against the condition that the lesson must read, apply or warn about it. Counted mechanically, the unit
carried **681 quoted words in 42 quotations** before the review (the writer's 813 is a looser count that includes
the quotation marks and the nested defined-term parentheticals); about 20 of those words are the lesson's own
phrasing in quotes rather than source text. **Two quotations failed the test and were cut:**

1. The 48-word self-description of the report's subject at p. 1, reproduced in full with its nested `("Apple
   Card")`, `("Apple")`, `("Goldman Sachs" or the "Bank")` definitions. Nothing in the lesson turned on the
   wording; it established authority. Paraphrased, keeping only "a New York State-chartered bank" in quotes,
   because the lesson does use that fact (it is why a New York regulator is the body writing).
2. The 34-word "although the law requires lenders to explain underwriting decisions to applicants only in the
   event of a denial of credit..." - its first 24 words restate the quotation immediately above it and were
   displayed, not applied. Trimmed to the operative clause and the lesson now does something with it.

**61 quoted words cut.** Recount after the fixes: **2211 gross prose words, 616 quoted, 1595 net** by the
reviewer's counter (which runs 25-50 words above the writer's on these files). In band against the Case File
ceiling of 1900 with the exclusion, and the exclusion is now earned quotation by quotation.

**All 17 claims re-derived, all confirmed** on the corrected pages. **All four asserted absences re-searched and
confirmed:** "machine learning" appears exactly twice (pp. 1 and 4) and never in the Department's own voice,
"artificial intelligence" once (p. 2), "black box" once (p. 7, the Consumer's word); "could not" appears on p. 4
only, inside the description of the tweets, so there is no finding about customer service agents; there is no
count of complaints; and there is no limitations section and no Recommendations heading - "Recommend" as a
heading does not occur, and the only lower-case "recommend" is the Apple Card website's advice to consumers on
p. 9. The conclusion at p. 18 is two sentences about the Department's own regulatory approach, as described.

**The three mis-cited points all hold.** "Nearly 400,000 New York applicants" is confirmed verbatim at p. 6 and is
a count of applicant records in one state; the window "from the launch of Apple Card until the time of the initial
discrimination complaints" is August to November 2019, so "about three months" is right, and the lesson names the
kind of number as style 10.3 requires. The method is described as "regression analysis, a standard technique" and
nowhere else; p. 6 adds only that CEU "specializes in statistical analysis of lending outcomes to detect disparate
impact", which is a description of the unit, not of a named method, and the lesson does not imply more. Allegations
stay allegations, the finding stays the finding, and no organisation is accused of an error.

**Unit 4's arithmetic re-derived from the canon rows, not read.** All nine figures correct:
45,000 x ₹22 = ₹9.9 lakh and 45,000/15/160 = 18.75, so ~19 analysts; 4.5m x ₹22 = ₹9.9 crore and 4.5m/15/160 =
1,875 analysts; 90,000 x ₹22 = ₹19.8 lakh; 5,932 x ₹22 = ₹1,30,504 = ₹1.31 lakh; 296,600 x ₹22 = ₹65,25,200 =
₹65.25 lakh and 296,600/15 = 19,773 hours, /160 = 123.6, so ~124 analysts; 296,600 x ₹0.94 = ₹2,78,804 = ₹2.79
lakh and 65,25,200/2,78,804 = 23.4, so 23x; 30 x ₹22 = ₹660 and 30/15 x ₹330 = ₹660, both routes agree;
4.5m x ₹0.0030 = ₹13,500 and 9,90,000/13,500 = 73.3, so "seventy-three times". Nothing to correct.

**Unit 3's threshold framing is correct.** The standard error of a proportion at p = 0.70 on n = 93 is
sqrt(0.7 x 0.3 / 93) = 4.75 percentage points, so a six-point gap between 70 and 76 per cent is about 1.3 standard
errors and the sample genuinely cannot separate them. The lesson's wrinkle stands and the `Try it` and the kit's
section 3 stand with it. **One arithmetic slip fixed in the same paragraph:** ten per cent of 93 is 9.3, so the
ceiling permits **nine** wrong rows, not the "10 rows" printed - 10 of 93 is 10.75 per cent and breaches the
clause the sentence is explaining.

**Defects found and fixed outside the Case File.**

- **The coverage threshold could never bind.** T3 was "predicts on at least 60 per cent of the rows it is
  offered", while the quality bar (right on 70 per cent of those rows) and the error ceiling (wrong on at most 10)
  together already force prediction on at least 80 per cent. A threshold that cannot be missed reads like a
  control and is not one. Raised to **85 per cent** in unit 3's behaviour table and in the kit's T3, with two
  sentences in unit 3 saying why the number has to clear 80.
- **The kit quietly resolved module 4's consent position.** Section 5 recorded GR-5 "as the clause that answers
  module 4's open consent question for this feature". GR-5 restricts the fields that leave the account; neither of
  module 4's two conditions (a notice sentence, a deletion path reaching the training extract) is a field list, so
  the sentence closed a position ruling `consent_item_conditional` leaves open. Rewritten to say what GR-5 does
  and to state that both conditions stay open. The rest of the module honours both inherited positions correctly:
  unit 3 and unit 4 each name the two open conditions and module 5's no-road outcome, and the kit's section 6
  status block reproduces module 5's own reason (nobody has asked whether a user's transactions may go to a third
  party at answer time) and its owner and 15 January 2027 date accurately.
- **The behaviour-table index in the kit lost a row.** The six kinds listed 19 of the 20 rows; **row 9** (a
  category the user has set is never changed by the model) appeared in no kind. Added to "the out of scope",
  which is the ledger's kind for input the feature must leave alone, and a half-sentence added saying all twenty
  are accounted for.
- **"Thirty rows" where the table has twenty**, three times: unit 2's opening ("do that thirty times"), unit 2's
  good/bad table ("send all thirty rows") and interview Q10 ("here are thirty cases"). All corrected to twenty,
  which is also what the lesson title promises.
- **The swap-test card pointed at the wrong section.** Item 6 read "WHO RE-RUNS SECTION 2 ON THE NEXT MODEL
  CHANGE"; section 2 is the behaviour examples and the re-run clause belongs to the acceptance section (section 3
  in the kit). Reworded to name the section rather than number it.
- Unit 3 and the kit were re-trimmed after these additions so both stay inside the band plus tolerance; the
  trimmed material is restatement only (the ₹13,500 re-derivation now states the three figures once, the kit's
  `Goal` paragraph 3 and two connective sentences).

**Not fixed, for the orchestrator to rule on.** Nothing structural. Two items worth recording:

1. Unit 1's good/bad table uses "at least 85 per cent right on the 500-row November sample" as its example of a
   well-formed bar, while units 3 and 6 set the real bar at 70 per cent of the 93 uncategorised rows. The two have
   different denominators and unit 1 is illustrating the *form*, so it is not wrong, but a learner reading quickly
   may carry 85 forward. Left as written.
2. Units 1, 3 and 4 describe module 5's outcome as "no road at all"; module 5's own heading is "no road, this
   quarter". The reading is the same and the orchestrator's brief uses the same phrase, so it was left.

### 7.1 Reviewer's checks

| Check | Result |
|---|---|
| Originality, `--fuzzy` over all three references | **No matching titles** (re-run after the edits) |
| `npm test` | **157 pass, 0 fail** |
| `node scripts/content-status.js` | ran; `content/CONTENT_PROGRESS.md` already current, no diff |
| Banned words, product mush | none in any of the eight files |
| Em/en dashes, curly quotes, emoji | none; character scan over all eight files |
| Ritual cap 4.6 | "the uncomfortable row is the Nth" and "three things to notice" appear zero times |
| One technical box | exactly one, in unit 2 |
| No code | every fence is ```` ```text ````; no other fence type anywhere |
| Fenced line length | longest line 81 characters against the 88 limit |
| Quiz key, derived blind | `1, 3, 0, 2, 3, 1, 2, 0` - identical to the file; all four indices used twice, no run |
| Quiz coverage | every unit including the Case File, the kit and the interview unit; no `Try it` reused |
| course.json | eight units, three chapters, no stray `"type": "lesson"` key |
| Must-cover row | behaviour examples, acceptance thresholds, failure modes and fallbacks, human-in-the-loop and guardrail requirements all owned here; no gap |
| Boundaries | module 7 named twice for the interface, module 8 twice for the sample and the measuring, modules 4 and 5 for the inherited positions, module 17 once; each one clause, number only |
| Render over HTTP | all eight units fetched from `/api/items/ai-product-management/chapters/<id>` on PID 3756 (started after the edits, so the cached catalogue holds the corrected text): 6 h2 in each lesson, 5 in the Case File, 7 in the kit, one `<svg>` in unit 3 only, no `language-` class other than `text` anywhere |
| Quiz over HTTP | **8/8** with `1,3,0,2,3,1,2,0`; **2/8** with all zeros, the expected floor since Q3 and Q8 are keyed to 0 |
| Flashcards | the AI Product Management practice deck returns **60** cards, the 50 from modules 1-5 plus this module's 10 |
| 360 px | `.prose table` is `display:block; overflow-x:auto`, `.prose pre` is `overflow:auto`, `.prose figure.diagram svg` is `width:100%; height:auto; max-width:760px`; longest fenced line 81 characters, so nothing forces horizontal page scroll |

## 8. For the reviewer (writer's note, kept)

The three units worth the most scrutiny:

1. **The Case File.** Re-retrieve the PDF, extract it, and re-derive all 17 claims and all four asserted absences.
   The three most mis-cited points in secondary coverage, and therefore the three to check hardest, are: the figure
   is "**nearly** 400,000 **New York** applicants" and not a national total; the testing is described only as
   "regression analysis" with no named disparate-impact method; and the report never calls the model a black box or
   a machine learning system in its own voice.
2. **Unit 4's arithmetic**, which carries more derived figures than any other unit in the module - ₹9.9 lakh,
   ₹9.9 crore, ₹19.8 lakh, ₹65.25 lakh, ₹1.31 lakh, 1,875 analysts, 124 analysts, 23x, ₹660. Each one is a
   division on a canon row and each should be re-done rather than read.
3. **Unit 3's threshold clause**, because the honest wrinkle in it is load-bearing: the bar is written against the
   93 uncategorised rows of a 500-row sample, which is too thin to separate 70 per cent from 76 per cent, and the
   lesson says so rather than hiding it. If that is wrong, the `Try it` and most of the PM Kit's section 3 move
   with it.
