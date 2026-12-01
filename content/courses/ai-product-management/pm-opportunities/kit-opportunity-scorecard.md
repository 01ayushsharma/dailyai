> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce one ranked sheet that answers a different question from module 1's suitability checklist. That sheet asked, idea by idea, whether a model is the right tool. This one asks which of the candidates should have your team's next quarter, and it has to survive being read by the person whose idea came seventh.

Four columns, each scored 0 to 5: **value**, **feasibility**, **data readiness** and **risk**, with risk subtracted from the other three. A hard stop recorded against an idea overrides the total, exactly as it does on the suitability sheet. Scoring eight candidates takes a morning once the evidence lines are gathered, and most of that morning is spent gathering them.

You come out with three things: a **ranked list** with an evidence line behind every score, a **written decision per idea** in the words you will send to whoever proposed it, and - the part that pays for the exercise - a short list of candidates that ranked high and **are not AI opportunities at all**, which leave this sheet for somebody else's backlog with a reason attached.

## Why this kit, not something heavier

The alternative is the prioritisation framework your company already has, with AI ideas scored in it alongside everything else. That is a reasonable instinct and it fails here in two specific ways.

**Failure one: the ranking that was decided before it was scored.** A generic framework scores effort and impact, both of which are judgements, and both of which move when the room wants a particular answer. This sheet resists that in three ways that cost nothing: feasibility is **carried** from the suitability checklist rather than re-scored in a meeting with fewer engineers in it, every 5 and every 0 needs an evidence line with a number or a named person and a date, and no score may be changed after the total is computed. If the total is wrong, a question is wrong, and you fix the question in the open.

**Failure two: the best idea on the sheet that was never an AI idea.** Run a column for data readiness and a rule-first check and something awkward happens: a defect, a rule or a sort ranks above most of your model ideas. A generic framework hides this, because every item on it is already "a feature". This sheet surfaces it and then makes you do the uncomfortable thing, which is to take your second-best item off your own roadmap and hand it to the team that should have had it.

## How to use it

- **Score every candidate in one sitting, with the suitability sheet open.** Feasibility is copied from it with the date it was scored. An idea that has never been through the suitability checklist is marked **provisional** on this sheet, and the mark stays until it has.
- **Write the risk sentence before the risk score.** One wrong answer does what, to whom, and can they tell. A number without that sentence is a mood.
- **Put value in the business's own unit.** How often it happens, times what one occurrence is worth. Mark which half is measured and which is assumed, in the cell.
- **Run the rule-first check on every row before scoring it.** Anything that passes it is not competing for the AI slot and should be marked for removal from this sheet.
- **Re-run it when a feature ships, not quarterly.** Movement between versions is the argument for sequencing: the ideas that climb are the ones the shipped feature unblocked, and that is the sentence you use when somebody asks why their idea is still waiting.
- **Give the whole sheet to the people whose ideas are on it.** A ranking that only circulates upwards is a decision you will have to defend eight separate times in corridors.

## The filled example: Pocketwise, December 2026

### The eight candidates

| Id | Candidate | Where it came from |
|---|---|---|
| A | Smart categorisation by model | 4,500,000 transactions Uncategorised in Nov 2026; 541,000 corrections |
| B | Spending insights | R4 wants a judgement; no equivalent feature exists today |
| C | Ask Pocketwise | 300 "asked for advice" tickets in Nov 2026 |
| D | Bill-payment agent | Named in the product plan; 610 late-reminder tickets |
| E | Investment suggestions | Same 300 advice tickets, read a different way |
| F | Duplicate detection | 520 duplicate-transaction tickets in Nov 2026 |
| G | Reminders that fire on time | 610 "reminder fired late" tickets in Nov 2026 |
| H | Reading an uploaded statement | 940 missing-transaction tickets; R5 would pay for it |

### The scores

Feasibility for A to E is carried from the AI suitability checklist of December 2026, using the stated mapping: a suitability total of 20-24 scores 5, 14-19 scores 4, 8-13 scores 3, and 0-7 scores 1. F, G and H have never been through that checklist, so their feasibility is **provisional**.

| Id | Value | Feasibility | Data readiness | Risk | **Total** | Hard stop |
|---|---|---|---|---|---|---|
| A smart categorisation | 5 | 5 (from 23) | 5 | 1 | **14** | - |
| B spending insights | 3 | 3 (from 13) | 4 | 2 | **8** | - |
| C Ask Pocketwise | 4 | 3 (from 9) | 1 | 4 | **4** | - |
| D bill-payment agent | 4 | 3 (from 9) | 1 | 5 | **3** | **Q6, Q11** |
| E investment suggestions | 3 | 1 (from 5) | 0 | 5 | **-1** | **Q11** |
| F duplicate detection | 3 | 4 *(prov.)* | 2 | 3 | **6** | - |
| G reminders on time | 4 | 5 *(prov.)* | 3 | 1 | **11** | - |
| H reading a statement | 4 | 2 *(prov.)* | 1 | 4 | **3** | - |

Total = value + feasibility + data readiness - risk. Ranked: **A 14, G 11, B 8, F 6, C 4, D 3, H 3, E -1.**

### The evidence behind the scores that decided it

| Score | Idea | Evidence |
|---|---|---|
| A value 5 | categorisation | 4,500,000 Uncategorised and 541,000 corrections in Nov 2026; 1,180 wrong-category and 870 nothing-categorised tickets |
| A data 5 | categorisation | 541,000 corrections a month already stored, plus 500 hand-labelled rows |
| A risk 1 | categorisation | One wrong category costs one user a tap and they can see it. 74,000 users already do this monthly |
| C data 1 | Ask Pocketwise | No question-and-answer pairs exist anywhere in the product (suitability C-4 = 0, Dec 2026) |
| C risk 4 | Ask Pocketwise | A wrong figure looks exactly like a right one; the user cannot tell. R6 left over one and still remembers it |
| D risk 5 | agent | A wrong answer moves money and the cost does not stop at the user. Hard stops carried, Shalini Iyer, 4 Dec 2026 |
| E value 3 | investments | Demand is real - 300 advice tickets in Nov 2026 - and "correct" is undefinable (suitability E-7 = 0) |
| F risk 3 | duplicates | Merging two real transactions hides one, which is worse than showing both. R3: "I trust the total" |
| G value 4 | reminders | 610 tickets in Nov 2026, out of 6,610 opened; the due date was never unknown |
| G feasibility 5 | reminders | Provisional. A scheduling defect with a known cause; no model, no eval sheet, no per-request cost |
| H feasibility 2 | statements | Provisional. Arjun Velayudhan, 9 Dec 2026: a file whose layout changes twice a year, with a user-supplied password |
| H data 1 | statements | No statements collected, no layouts held, nothing labelled |

### The decision per idea

| Rank | Idea | Decision | Written reason, in the words I will send |
|---|---|---|---|
| 1 | A smart categorisation | **Build now, automated with undo** | Highest on every column and lowest on risk. It also produces the corrections every later feature needs. First feature, March |
| 2 | G reminders on time *(prov.)* | **Remove from this sheet - engineering defect** | It ranks second and it is not an AI opportunity. 610 users a month are told about a bill after it was due, and the due date was never unknown. Goes to Arjun as a defect with the ticket count attached, this week |
| 3 | B spending insights | **Build alongside A, as arithmetic with approved wording** | Carried unchanged from the suitability sheet: the number is a calculation, and only the phrasing needs a model. Assistive - the user reads and judges |
| 4 | F duplicate detection *(prov.)* | **Rule first, residual counted** | The exact-match rule ships now and costs nothing to run. Tara counts the near-matches it misses for one week; if the residual is large it comes back to this sheet with a baseline and labels |
| 5 | C Ask Pocketwise | **Not yet - revisit April 2027** | Unchanged from the suitability sheet, and this sheet says why: data readiness 1 and risk 4. A supplies the first, and nothing about shipping A changes the second |
| 6 | D bill-payment agent | **Stop - separate assessment** | Two hard stops carried from the suitability sheet, not re-scored here. A total of 3 is not the reason; the stops are |
| 7 | H reading a statement *(prov.)* | **Not yet - needs a number first** | Real demand and no input. Before anything else, count how many of the 940 missing-transaction tickets are banks we cannot connect to at all. Owner Felix, due 20 Jan 2027 |
| 8 | E investment suggestions | **No** | Hard stop, and nobody can define a correct recommendation. The demand behind the 300 tickets is real and the answer to it is content, not a prediction |

Two things this sheet produced that the ranking alone does not show. **The second-best item on an AI opportunity sheet is not an AI opportunity**, and it only became visible because every row was scored on data readiness and run through the rule-first check; left on a generic roadmap it would have competed with A for the same engineers and lost, and 610 people a month would have gone on being told late. And **D's total of 3 is decorative**: it is stopped by two facts recorded in December, and if the sheet ever lets a total argue with a hard stop, the sheet is broken rather than close.

## The blank you copy

```text
OPPORTUNITY SCORECARD                        <product>, <date>, v<n>
================================================================================
IN THE ROOM    <PM>, <who would build it>, <whoever owns risk and consent>
SCORED AGAINST <the suitability sheet of <date>>   candidates: <n>
================================================================================
CANDIDATES   (one line each, from the evidence sweep - never a feature name)
  <id>  <what the user would get>   <the number that says it matters>
================================================================================
SCORE 0-5 EACH.  TOTAL = VALUE + FEASIBILITY + DATA - RISK
                                   VAL  FEAS  DATA  RISK  TOTAL  STOP
  <id>  <idea>                      __   __    __    __     __    __
  ...
  feasibility is CARRIED from the suitability sheet:
      20-24 -> 5 | 14-19 -> 4 | 8-13 -> 3 | 0-7 -> 1
      never scored here, and marked (prov.) if that sheet has not run
  risk sentence, per idea, written BEFORE the risk number:
      "one wrong answer does <what> to <whom>, and they can / cannot tell"
================================================================================
EVIDENCE FOR EVERY 5, EVERY 0 AND EVERY RISK >= 4
  <id> <column> <score>  <the number, the document or the named person + date>
================================================================================
RULE-FIRST CHECK   <- run on every row before it is scored
  <id>  rule version exists? y/n   if y: this row leaves the sheet, to <whom>
================================================================================
DECISION PER IDEA, IN RANK ORDER
  <rank> <id>  <build now / build alongside / rule first / not yet, <date> /
                stop / no / not an AI opportunity - goes to <team>>
         rung: assistive / automated with undo / agentic
         reason, in the words I will send: "<one or two sentences>"
         open item: <what>  owner: <name>  due: <date>
================================================================================
WHAT MOVED SINCE v<n-1>
  <id>  <total then> -> <total now>, because <what shipped or what we learned>
NOT ON THIS SHEET AND WHY
  <idea>  <who has it now>  <the number that goes with it>
```

## Self-check

- [ ] **Every 5, every 0 and every risk of 4 or more has an evidence line** with a number, a document or a named person and a date.
- [ ] **No feasibility score was produced in this meeting.** Each one is carried, with the date of the sheet it came from, or marked provisional.
- [ ] **Every idea has its risk sentence written above its risk number**, naming who carries the wrong answer and whether they can tell.
- [ ] **Value is stated as a frequency times a worth**, with the assumed half marked as assumed.
- [ ] **At least one candidate came off the sheet as a rule, a sort or a defect.** If none did, the rule-first check was not run.
- [ ] **No score changed after a total was computed.** If one needed to, the question was rewritten in the open and the version number moved.
- [ ] **Hard stops are copied, not re-argued**, and the sheet says which sheet and which question they came from.
- [ ] **No decision line reads "deprioritised".** Each says build now, build alongside, rule first, not yet with a date, stop, no, or goes to another team.
- [ ] **Every "not yet" has a named dependency, an owner and a date**, and every "no" is written in the words you will actually send.
- [ ] **The rung is named for everything you decided to build**, and it is the lowest rung that delivers the value.
- [ ] **Someone whose idea ranked in the bottom half has read the sheet** before it goes to anyone senior.
- [ ] **The sheet is dated and versioned**, and the previous version was kept.

## Stretch goal

Re-run the sheet for **April 2027**, assuming smart categorisation shipped in March, has been live a month, and the reminder defect was fixed in January. Change only the scores that a specific, named event actually changed, and write one line per change saying what moved it.

**Expected result:** three cells move for defensible reasons and one movement is the failure mode this exercise exists to show. C's data readiness rises from 1, because a month of live categorisation plus the existing corrections is material a golden set can be built from. G leaves the sheet entirely and its row becomes a line under "not on this sheet and why". F either returns with a measured residual and a baseline or disappears, depending on Tara's count, and either outcome is a result. What must **not** move is C's risk of 4: nothing about shipping a categoriser changes the fact that a wrong rupee figure in a confident sentence looks identical to a right one, and if your re-run has C arriving at 9 or 10 on the strength of general progress, you have found the drift this sheet is dated and versioned to catch.
