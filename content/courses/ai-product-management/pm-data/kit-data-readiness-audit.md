> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce one sheet that answers, per feature, whether the data you have can carry it: five questions scored the same way for every candidate, each score backed by a number or a named person, and a verdict of go, fix first or stop with the fixes named and dated.

It is stage two of the eight stages made physical, and it is deliberately narrower than the sheets that came before it. Module 1's suitability checklist asked whether a model is the right tool. Module 3's scorecard asked which candidate deserves the quarter. This one asks a question neither of them can answer: given that we picked this, does the data exist, in the shape we need, that we are allowed to use.

Auditing four candidates takes a morning plus whatever the counts take. The counts are the work - a count per category, a date from a pipeline owner, one sentence from compliance - and the morning is only the part where you write them down. You come out with the scored sheet, a verdict per feature, and a short list of **open counts**: the cells you could not fill, each with an owner and a date, which is the most useful page in the document because it is the only one that admits what you do not know.

## Why this kit, not something heavier

The objection from a senior engineer is reasonable: there is a data catalogue, the data team knows what exists, and a product manager scoring data quality out of two is a committee reinventing a tool. Two failure modes answer that, and both are failures of the product manager rather than of the data team.

**Failure one: the readiness assumed from the volume.** A catalogue tells you a table exists and how many rows it has. It does not tell you that 20 of your 500 sampled rows are the category the feature has to get right on payday, and it cannot, because that question only exists once somebody has named the feature. Readiness is per feature, and a count of rows answers none of it. This sheet forces the count to be taken slice by slice, which is why the open-counts list exists.

**Failure two: the permission discovered in month three.** Every other cell on this sheet is a cost. The permission cell is a yes or a no, it is cheap to ask, and it invalidates the work built on the other side of it. Putting it on the same sheet as the engineering questions, with the same scoring and the same evidence requirement, is what stops it being the one thing nobody chased - and recording a refusal as a stop rather than a low score is what stops a total arguing with it.

## How to use it

- **Score one feature at a time, with the names of the feature's outputs in front of you.** "Our transaction data" is not auditable. "The category shown for a transaction, from the ten in the eval sheet" is.
- **Send the permission question the day the sheet is opened**, before any of the counting starts, because it has the longest lead time and the shortest answer.
- **Leave a cell blank rather than estimating it.** A blank with an owner and a date is information. A guess is a number that will be quoted back to you in a board meeting in February.
- **Re-run it when a count changes, not on a calendar.** The sheet is a snapshot of what you knew; a new count, a shipped feature or a pipeline change is what makes it stale, and nothing else does.
- **Expect your best candidate to come back as fix first.** If every feature scores a go, the questions were asked too generously, and the sheet has told you nothing you did not already believe.
- **Give it to the person who will build the fixes.** Three of the five columns turn into engineering work, and the sheet is the argument for why that work is scheduled before the model is.

## The filled example: Pocketwise, December 2026

### The five questions and how they are scored

| # | Question | 0 | 1 | 2 |
|---|---|---|---|---|
| 1 | **Coverage.** Do we hold rows from the situations this feature will meet, counted per slice? | no rows, or no count taken | rows, with a named thin slice | counted per slice, none thin |
| 2 | **Labels.** Does anything record what the right answer was? | nothing | some, biased or unmeasured | enough, with agreement measured |
| 3 | **Freshness.** Is the data current by the time the feature answers? | not available in time | behind, and the user cannot tell | current, or stale with its date shown |
| 4 | **Consistency.** Does the same real thing look the same every time? | known collisions, unhandled | known, with a fix priced | handled, or does not arise |
| 5 | **Permission.** May we use this data for this purpose? | not asked, or refused | asked, scoped answer open with an owner and a date | confirmed in writing, for this purpose |

Three rules sit on top of the scores, and all three exist because a total should never be able to win an argument it has no information about. **A refusal recorded in question 5 is a stop**, whatever the total. **A zero on coverage or labels is a stop for any feature that predicts**, because there is nothing to learn from and nothing to measure against. And a question that genuinely does not apply is marked **n/a with its reason**, which lowers the denominator rather than scoring a free 2.

Bands, as a share of the questions that applied: **80 per cent or more is go**, 40 to 79 per cent is **fix first**, below 40 per cent is **stop**.

### The scores

| Feature | 1 Cover | 2 Labels | 3 Fresh | 4 Consist | 5 Permit | **Total** | **Verdict** |
|---|---|---|---|---|---|---|---|
| A smart categorisation | 1 | 2 | 2 | 1 | 1 | **7 of 10** (70%) | **Fix first** |
| B spending insights | 2 | n/a | 1 | 1 | 1 | **5 of 8** (63%) | **Fix first** |
| C Ask Pocketwise | 0 | 0 | 2 | 1 | 1 | **4 of 10** (40%) | **Stop - zero rule** |
| H reading an uploaded statement | 0 | 0 | n/a | 0 | 0 | **0 of 8** (0%) | **Stop** |

### The evidence behind every 0 and every 2

| Cell | Evidence |
|---|---|
| A coverage 1 | 24,300,000 transactions in Nov 2026, and 20 Income rows in the 500-row eval sample. Thin slice named: Income, and Transfers to people at 42 rows with 24 left uncategorised |
| A labels 2 | 541,000 corrections in Nov 2026 from 74,000 users, plus 500 hand-labelled rows; analysts agreed on 437 of 500, disagreements listed by pair |
| A freshness 2 | Transactions arrive on the live feed; corrections are written to the product record immediately |
| B coverage 2 | The inputs are amounts and categories the product already holds; the output is arithmetic, not a prediction |
| B labels n/a | No right answer to record - the number is computed. Reason carried from module 3 |
| C coverage 0 | No question-and-answer pairs exist anywhere in the product. Suitability sheet C-4 = 0, Dec 2026 |
| C labels 0 | Same. Nothing records whether an answer was good, because no answers have ever been given |
| C freshness 2 | Everything it would read is current in the product record |
| H coverage 0 | No statements collected, no layouts held. Arjun Velayudhan, 9 Dec 2026 |
| H labels 0 | Nothing labelled, and the right answer would be a full transaction list per document |
| H consistency 0 | A file whose layout changes twice a year, per bank, with a user-supplied password. Arjun Velayudhan, 9 Dec 2026 |
| H permission 0 | Not asked. A user-uploaded document is a different collection from a connected feed |

### The verdict per feature, with the fixes

| Feature | Verdict | What has to be true, by when |
|---|---|---|
| A smart categorisation | **Fix first - two fixes, both scheduled** | **Permission**: Shalini Iyer's scoped answer of Dec 2026 is open on two conditions - a sentence in the notice saying corrections improve categorisation, and a deletion path that reaches the training extract. Owner: me and Arjun, both before any training run. **Coverage**: decide Income by rule or by labelling before the brief is written, owner me, 10 Jan 2027 |
| B spending insights | **Fix first - one fix, one day of work** | **Freshness**: today's corrections must reach the three-month average at read time, or the feature contradicts something the user just did. Owner Arjun, priced at a day, 6 Jan 2027 |
| C Ask Pocketwise | **Stop for now - the zero rule, not the total** | Two zeroes that no amount of engineering closes this quarter. The thing that changes them is A shipping and running: answers and corrections become material a measuring sample can be drawn from. Re-run this sheet one month after A is live |
| H reading an uploaded statement | **Stop - nothing to audit yet** | Before this returns, one count: how many of the 940 missing-transaction tickets in Nov 2026 are banks we cannot connect to at all. Owner Felix Noronha, 20 Jan 2027. If the answer is small, the feature was never the fix |

### The open counts

The cells nobody could fill in the room. Each is a question with an owner, not a risk with an adjective.

| What we do not know | Why it matters | Owner | Due |
|---|---|---|---|
| How often the two feeds name one merchant differently | Sets the price of the consistency fix for A and B | Tara Mukhopadhyay | 15 Jan 2027 |
| How long a merchant-name pattern stays accurate | The freshness answer for A is currently an impression | Tara Mukhopadhyay | 15 Jan 2027 |
| How long a withdrawal takes to reach the training extract | A condition of A's permission; we promised a number | Arjun Velayudhan | 8 Jan 2027 |
| Which bank feeds are missing entirely | Decides whether H is a data problem or a partnership one | Felix Noronha | 20 Jan 2027 |

Two things this sheet produced that the scores alone do not show. **The feature everyone had already agreed to build came back as fix first**, and both of its fixes are cheap in December and expensive in March - which is the whole argument for running this before the build rather than during it. And **C's total of 4 is decorative**: it is stopped by two zeroes, and if a sheet ever lets a percentage outvote a cell that says there is nothing to learn from, the sheet is broken rather than close.

## The blank you copy

```text
DATA READINESS AUDIT                        <product>, <date>, v<n>
================================================================================
IN THE ROOM    <PM>, <who would build it>, <whoever owns permission>
FEATURE        <the output, named as a user would see it - never a feature name>
               "<what this predicts or computes, for whom, how often>"
================================================================================
SCORE 0 / 1 / 2.  n/a WITH A REASON LOWERS THE DENOMINATOR.
 1 COVERAGE    rows from the situations it will meet, COUNTED PER SLICE
               slices counted: <name> <n>, <name> <n>, <name> <n>
               thinnest slice: <name>, <n> of <denominator>              __
 2 LABELS      what records the right answer?  <source>
               how many exist <n>   arriving per month <n>
               produced by <users / paid / nobody yet>
               two people agree on <n> of <n>, checked <date>            __
 3 FRESHNESS   needed at <moment>   available at <moment>
               one row stays true for <period>                           __
 4 CONSISTENCY the same thing appears as <form> and <form>
               handled by <what> / unhandled, priced at <cost>           __
 5 PERMISSION  purpose, in the words of a notice: "<...>"
               fields: <list>        kept <period> because <reason>
               asked of <name, role> on <date>
               answer: confirmed / open on <condition> / REFUSED         __
================================================================================
TOTAL  <n> of <n applicable>  = <%>     80%+ GO | 40-79% FIX FIRST | <40% STOP
OVERRIDES   refusal in Q5 = STOP        zero in Q1 or Q2 = STOP if it predicts
VERDICT     go / fix first / stop
================================================================================
EVIDENCE - REQUIRED FOR EVERY 0 AND EVERY 2
  <question> <score>   <the number, the document, or the named person + date>
================================================================================
THE FIXES  (only on a "fix first")
  <what must be true>   owner <name>   by <date>   costs <estimate>
  "this feature is not estimated until these are closed"
OPEN COUNTS  (cells left blank on purpose)
  <the question>   why it matters <one line>   owner <name>   due <date>
RE-RUN WHEN   a count changes / a dependency ships / permission moves
              NOT on a calendar                       previous version: <date>
```

## Self-check

- [ ] **The feature is named as an output a user would see**, not as a project name.
- [ ] **Coverage is a count per slice**, and the thinnest slice is named with its denominator.
- [ ] **Every 0 and every 2 has an evidence line** with a number, a document or a named person and a date.
- [ ] **The permission question was sent before the counting started**, and the sheet records the date it was sent.
- [ ] **The permission cell records a sentence**, not a verdict - the purpose, the fields and the period in the words somebody confirmed.
- [ ] **Every n/a carries its reason**, and no n/a appears in question 5.
- [ ] **No cell was estimated.** Anything unknown is blank and appears in the open counts with an owner and a date.
- [ ] **At least one cell is blank.** A sheet with no open counts was filled in from memory.
- [ ] **Overrides are applied before the band is read**, and the sheet says which override fired.
- [ ] **Every "fix first" names its fixes with owners and dates**, and says the feature is not estimated until they close.
- [ ] **The re-run trigger is an event, not a quarter.**
- [ ] **The person who would build the fixes has read the sheet** before anyone senior has.

## Stretch goal

It is **April 2027** and both of A's fixes have closed: the notice sentence went out with smart categorisation in March, and the deletion path now reaches the training extract with a number against it. One month of the shipped feature has run. Re-run the audit on that, changing only the cells a named event changed and writing one line per change naming the event.

**Expected result:** A moves to a go, because its two fixes closed and both have dates. C's labels cell moves off zero for the first time, since a month of live categorisation plus the existing corrections is material a measuring sample can be drawn from. C's coverage cell moves only if Ask Pocketwise questions have actually been collected somewhere, which shipping a categoriser does not do by itself - so the honest sheet still has a zero there, and the feature is still stopped. The failure mode this exercise exists to produce is the opposite: a re-run where C arrives at a go on general progress, with "we have much more data now" in the evidence column and no count behind it. If that is your answer, read your own evidence lines back - every one of them should name a thing that happened on a date, and "the product improved" is not one.
