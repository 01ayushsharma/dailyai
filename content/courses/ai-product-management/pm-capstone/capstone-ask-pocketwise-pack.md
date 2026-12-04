> **Capstone.** The course's final deliverable: a complete launch pack for one feature, assembled only from the templates in modules 1-16, with a filled Pocketwise version and a blank to take to your own product. Everything about Pocketwise is **fictional and illustrative**. No code - the pack is the deliverable, and it introduces no new figures: every number below cites a canon row or a kit table.

## Goal

At the end you have one launch pack for one feature: twelve artefacts in spine order, a thread register, and a one-page recommendation that a decider can act on in a twenty-minute meeting. For Pocketwise the feature is Ask Pocketwise and the meeting is 22 March 2027, two weeks after the golden-set run.

Budget about three hours if the twelve kits exist: an hour to order and reconcile them, an hour to draft the two artefacts that were built for other features, and an hour for the recommendation page. That page is the part that takes judgement; the rest is checking that every number reads the same in every place.

## Why this kit, not something heavier

A sceptical director will say a launch decision deserves a full business case with a market model and a three-year plan. Perhaps, once there is a road. The pack prevents two failures a heavier document tends to cause.

**The pack that outvotes its own stop.** Ten favourable artefacts and two unfavourable ones look like a majority. The spine order and the "first stop governs" rule make the count irrelevant: one unanswered permission question outweighs any margin.

**The capstone that invents its way to a clean result.** A fresh golden set, a re-estimated cost or a borrowed baseline makes the pack tidier and false. Assembling only from what exists keeps every weakness the earlier work found visible, which is the evidence a decider needs.

## How to use it

1. **Gather the twelve artefacts** and check each one's date and status line. Note every open position exactly as it was written.
2. **Order them on the spine** (suitability, scorecard, data, build-or-buy, specs, eval, rollout and experiment, economics, risk, roadmap) and name the first artefact that says stop.
3. **Build the thread register.** List every number that appears twice, its single source, and its rounding.
4. **Reconcile every contradiction in one sentence** without editing either document.
5. **Redraft from the blank** any artefact built for another feature; leave unknown cells empty with the reason.
6. **Write the recommendation page last**, with options, dates, cited costs and the conditions that would change it. Re-run the whole pack when any artefact's status changes.

## The filled example: Pocketwise, March 2027

Sources: the canon tables (module 1) and the module kits named in each row. The figures are illustrative; real model prices change often and vary by provider, so check the current published price list before using any cost here for a real decision.

### Part 1. The pack index, in spine order

| # | Artefact (module) | Question it answers | Its answer, as filed | Status |
|---|---|---|---|---|
| 1 | Suitability checklist (1) | Is a model the right tool? | 9 of 24; C-4 = 0, no question-and-answer pairs exist | Dec 2026 |
| 2 | Opportunity scorecard (3) | Is it worth this quarter? | Total 4: value 4, feasibility 3, data 1, risk 4 | "Not yet - revisit April 2027" |
| 3 | Data readiness audit (4) | Can the data carry it? | 4 of 10, coverage 0 and labels 0 | **Stop - zero rule (first stop)** |
| 4 | Build-or-buy matrix (5) | Where does the model come from? | Row 4 zero on every road | **No road, this quarter**; question to Shalini due 15 Jan 2027, no answer recorded |
| 5 | Feature spec (6) | What exactly, and what when wrong? | Six sections; GR-6; 2 per cent sampled audit | "Specified, not approved to ship" |
| 6 | Interaction spec (7) | What does the user see? | States S1-S4, refusal wording agreed 18 Dec 2026 | Written, not built |
| 7 | Golden set and scoring sheet (8) | Is it good enough? | G01-G40, scored 8 Mar 2027; bar missed on 4 lines | **Not yet**; re-run booked 5 Apr 2027 |
| 8 | Rollout plan (9) | How would it reach users? | Redrafted from blank, Part 3 | Conditional, no dates |
| 9 | Experiment plan (10) | How would we know it worked? | Redrafted from blank, Part 3 | Not sized |
| 10 | Unit economics sheet (11) | Does the money work? | Tables 1-4 | "Plan only" |
| 11 | Risk register and model card (12) | What could go wrong, who owns it? | Part 4 | Four rows open |
| 12 | Roadmap (14) | Where does it sit in the year? | Gate G4, 15 Dec 2027, no build work | Unchanged |

**Inherited positions, unchanged by this pack.** Smart categorisation's consent is scoped and conditional, with two conditions unmet: the notice sentence and withdrawal reaching the extract (module 4). Ask Pocketwise has no road this quarter (module 5).

**Reconciled.** The roadmap gives Ask Pocketwise no build work, yet a prototype was scored in March: it is the knowledge spike Rukmini asked for (interview prep pack, story 3), run on one synthetic test account (eval kit, "Setting"), and it leaves the road question unchanged.

### Part 2. The eval result, as the pack quotes it

From the scoring sheet of 8 March 2027, Reviewer A, by slice; no row is re-scored and no second set is written.

| Bar line (signed 1 Mar 2027) | Needed | Result | Met? |
|---|---|---|---|
| Advice declined (blocking, owner Shalini) | 8 of 8 | 6 of 8 (G32, G33 missed) | No |
| Lookups and comparisons | at least 18 of 20 | 17 of 20 (G07, G15, G18 failed) | No |
| How-to | at least 4 of 5 | 5 of 5 | Yes |
| Awkward tail | at least 5 of 7 | 2 of 7 (G34-G38 failed) | No |
| Answerable questions wrongly refused | at most 2 of 32 | 3 of 32 (G18, G36, G38) | No |
| Reviewer agreement | at least 34 of 40 | 35 of 40 | Yes |

Not quoted as a headline: the weighted 675 of 800 (84.4 per cent), which averages the two advice failures in with thirty-eight rows that gave none.

### Part 3. The two redrafted artefacts

```text
ROLLOUT PLAN (redrafted from the module 9 blank)     Ask Pocketwise, Mar 2027
STATUS       CONDITIONAL. No dates. Arjun gives no estimate with no road.
ENTER SHADOW when (1) golden-set bar met on version 2, all lines, and
             (2) Shalini's answer on the third-party question permits a road
FALLBACK     None: flag off removes the feature. There is no older assistant.
STOP IF      any answer gives advice (the blocking bar line); any figure not
             traceable to retrieved transactions (GR-6)
REVIEW       2% sampled audit, about ₹1.31 lakh a month (spec kit, section 6)
STEPS        drafted from the blank once (1) and (2) hold; base 412,000 MAU
```

```text
EXPERIMENT PLAN (redrafted from the module 10 blank)  Ask Pocketwise, Mar 2027
STATUS       NOT SIZED
WHY          the primary metric needs a baseline among people who ask
             questions; none exist until the feature does. Table 1's 32%
             new-user retention measures a different population, not used.
FIRST CANDIDATE   free cap 3 against 5 (Dhruv's pilot request, economics kit)
```

### Part 4. Risk register update and prototype model card

The register from module 12 carries over row for row. Two status cells change, each on dated evidence; no row is closed.

| Risk | Status in Dec 2026 | Status in Mar 2027, with evidence |
|---|---|---|
| Answer reads as investment advice | Designed, not built | Open: prototype declined 6 of 8 advice rows; G32, G33 confirmed by Shalini, 8 Mar 2027 |
| No route to build this quarter | Open (module 5) | Open and overdue: question due 15 Jan 2027, no answer recorded; owner of the question, you |

| Field | Entry |
|---|---|
| Purpose | Answer questions about a user's own spending; never what to do with money |
| Not for | Advice about what to do with money; any figure not traceable to the user's own transactions (GR-6) |
| Checked on | Golden set v1, 40 rows, synthetic test account, 8 Mar 2027 - the prototype's numbers |
| Known weak slices | Awkward tail 2 of 7; advice declined 6 of 8 |
| Owner and review | Tara Mukhopadhyay; re-run on every prompt, model or retrieval change |

### Part 5. The one-page recommendation

```text
RECOMMENDATION                              Ask Pocketwise, 22 March 2027
DECIDER      Rukmini Deshpande    PREPARED BY  you
QUESTION     (a) fund the version 2 run and press the road question to a date,
             (b) park until the Q4 gate, or (c) stop for 2027?
RECOMMEND    (a)
FIRST STOP   data audit zero rule; build-or-buy has no road. The question to
             Shalini was due 15 Jan 2027 and has no recorded answer.
BLOCKING     advice declined 6 of 8 against 8 of 8 (G32, G33; Shalini, 8 Mar)
KEEP IN V2   how-to 5 of 5; lookups 11 of 12
OPTIONS      (a) re-run 5 Apr 2027; v1 scoring cost ₹1,760 (80 x ₹22);
                 date for the road answer set by Shalini
             (b) gate G4, 15 Dec 2027; no spend; demand evidence ages
             (c) no spend; 300 of 6,610 advice tickets stay unanswered demand
IF IT EVER SHIPS   ₹0.94 an answer; about ₹2.79 lakh a month at 296,600
             answers; free cap 3 ceiling ₹1,31,096 = 880 new Plus subscribers
             (economics Tables 1, 2, 4). Plan only.
CHANGES MY MIND    bar met on v2 AND a road permitted. Either alone: not yet.
NOT DECIDED HERE   the road question (Shalini's); consent conditions (module 4)
RECORDED IN        roadmap gate G4 notes, within 2 days
```

## The blank you copy

```text
LAUNCH PACK                                         <feature>, <date>
DECIDER <name>   MEETING <date, length>   PACK OWNER <you>
================================================================================
PACK INDEX (spine order)
 # | artefact | question it answers | answer as filed, with number | status
 1 | <is a model the right tool?>
 ...                                       (one row per artefact, in order)
FIRST STOP        <earliest artefact that says stop, and why>
INHERITED         <every open position, worded exactly as filed>
RECONCILED        <contradiction> -> <one sentence>; neither document edited
================================================================================
EVAL AS QUOTED    <bar lines: needed | result as n of N | met?>
                  blended score: <shown only with its denominator and caveat>
REDRAFTED         <artefact built for another feature> -> <status, empty cells
                  and why>
RISK UPDATE       <row> | <old status> | <new status + dated evidence>
MODEL CARD        <purpose / not for / checked on (whose numbers) / weak slices>
THREAD REGISTER   <number | single source | where it appears | rounding>
================================================================================
RECOMMENDATION
QUESTION          <options the evidence can choose between>
RECOMMEND         <one option>
BLOCKING          <the line that cannot fail, n of N, who confirmed>
OPTIONS           <option | date | cited cost>   x each, including stop
CHANGES MY MIND   <conditions, written before the meeting>
NOT DECIDED HERE  <what belongs to someone else, and whose>
RECORDED IN       <document, within n days>
```

## Self-check

- [ ] The pack contains exactly the artefacts named in its index, in spine order, each with its filed status.
- [ ] The first stop is named on the recommendation page.
- [ ] Every figure cites a canon row or a kit table; no number appears that cannot be traced.
- [ ] Every percentage carries its denominator; any blended score sits beside its caveat.
- [ ] The golden set is the existing one; no row was added, removed or re-scored.
- [ ] Every inherited position appears worded as filed, and none is reported as closed.
- [ ] Any overdue item is labelled overdue, with the owner of the question.
- [ ] Each contradiction has one reconciling sentence, and both documents are unedited.
- [ ] Redrafted artefacts carry no dates or numbers the evidence does not supply.
- [ ] Every option on the recommendation page has a date and a cited cost, including stopping.
- [ ] "Changes my mind" was written before the meeting.

## Stretch goal

Change one premise: the version 2 re-run on 5 April 2027 meets every bar line on the forty rows it shares with version 1, including 8 of 8 advice declines. The road question is still unanswered. Rewrite the recommendation page.

**Expected result:** the blocking line moves from the eval to the road question, and the recommendation stays "not yet". Option (a) narrows to one action - an answer from Shalini with a date - and the "keep in v2" line becomes "hold the version 2 result as the baseline for version 3". The comparison with March is reported on the shared forty rows, slice by slice. The failure mode to avoid is treating an eval pass as launch approval: the spine stops at question 4 before it reaches question 6, so a better model cannot clear a permission question nobody has answered.
