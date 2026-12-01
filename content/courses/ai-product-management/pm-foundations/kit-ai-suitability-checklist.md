> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce one sheet that answers a single question for every AI idea on your list: **is this a good fit for a model, and if not, what is it a good fit for?**

Twelve questions, each scored 0, 1 or 2, two of which can stop an idea on their own regardless of the total. Running one idea takes about twenty minutes once you have the numbers. Running the five on your list takes a morning, and at the end you have a ranked sheet, a decision per idea, and - the part that earns its keep - a written reason for every no that you can hand to the person whose idea it was.

You come out of it with two things. A **scored sheet** of every candidate, which goes into module 3's opportunity scorecard as its feasibility input. And a **short decision line per idea**: build now, build with these fixes first, not yet and here is what would change it, or no and here is whose line it crosses.

## Why this kit, not something heavier

A full business case is the obvious alternative and it is the wrong tool at this point, for two reasons that come up at every company.

**Failure one: the idea that should have been a rule.** Somebody demos a model doing something a sorted list would do, the demo is impressive because models are impressive, and four weeks later you are evaluating, monitoring and paying per request for arithmetic. Question 2 on this sheet exists entirely to catch that, and in the Pocketwise run below it is the question that reshapes an entire feature.

**Failure two: the idea that is stopped by something no amount of engineering can fix.** Consent that does not cover the use, or a regulatory line the output would cross. These are yes-or-no facts, they cost an afternoon to establish, and teams routinely discover them in month three. Questions 6 and 11 are therefore **hard stops**: a zero on either ends the assessment whatever the other ten say, and the sheet records who confirmed it.

A business case can answer neither of those, because it is built to argue for something. This sheet is built to find the reason not to, early, while saying no is still cheap.

## How to use it

- **Run it on everything at once, not one idea at a time.** Scores are only useful comparatively, and a single idea scored alone always looks reasonable.
- **Fill the numbers from your own analytics before the meeting.** Question 1 and question 8 need figures. An idea where nobody can supply them scores 0 on both, which is correct and is itself the finding.
- **Score with the person who would build it in the room.** Questions 4, 5 and 12 are factual and your data scientist will have a different answer from yours. The disagreement is the useful part.
- **Get questions 6 and 11 answered by the people who own them**, not by you guessing. At Pocketwise that is Shalini Iyer. "Probably fine" scores 1, not 2.
- **Re-run it when something changes.** An idea in single figures today can be in the high teens after the first feature ships and starts producing labels. Date every sheet and keep the old ones; the movement is the argument for sequencing.
- **Never change a score after seeing the total.** If the total is wrong, the questions are wrong, and you fix the questions in the open.

## The filled example: Pocketwise, December 2026

### The twelve questions

| # | Question | 0 | 1 | 2 |
|---|---|---|---|---|
| 1 | Is the problem sized with a number from our own data? | no number | an estimate | a measured figure |
| 2 | Have we established that a rule, a form or a sort will not do it? | a rule would do it | partly | tried, and it does not |
| 3 | Can the user undo a wrong answer themselves? | no | with support | in one or two taps |
| 4 | Do examples of the right answer already exist? | none | some, inconsistent | many, usable |
| 5 | Will new examples keep arriving after launch? | no | only if we ask | automatically, from use |
| 6 | **Does our consent and policy cover this use?** (hard stop) | no | unclear | confirmed by name |
| 7 | Can we define "correct" so two people agree? | no | with a rubric | in one sentence |
| 8 | Is there a baseline number this must beat? | none | a proxy | a measured baseline |
| 9 | Does the cost of an error stay fixed as volume grows? | it grows | partly | it stays fixed |
| 10 | Can the user tell when the answer is wrong? | never | sometimes | usually |
| 11 | **Does the output stay on the right side of the regulatory line?** (hard stop) | no | needs wording work | clearly yes |
| 12 | Can we afford it at full volume? | no | material | comfortably |

**Bands.** 20-24 build now. 14-19 build, with the named fixes first. 8-13 the model is not the answer yet: either a rule does most of it, or something has to change before it is worth starting. Below 8, no. **A zero on question 6 or 11 overrides the total.**

### The five Pocketwise ideas, scored

| # | A: smart categorisation | B: spending insights | C: Ask Pocketwise | D: bill-payment agent | E: investment suggestions |
|---|---|---|---|---|---|
| 1 sized | 2 | 1 | 1 | 1 | 1 |
| 2 not a rule | 2 | **0** | 2 | 1 | 2 |
| 3 undoable | 2 | 1 | 0 | **0** | 0 |
| 4 examples exist | 2 | 1 | 0 | 1 | 0 |
| 5 new examples | 2 | 1 | 1 | 1 | 0 |
| 6 consent | 1 | 2 | 1 | **0** | 1 |
| 7 define correct | 2 | 1 | 1 | 2 | **0** |
| 8 baseline | 2 | 0 | 0 | 1 | 0 |
| 9 error cost fixed | 2 | 2 | 1 | **0** | 0 |
| 10 user can tell | 2 | 1 | **0** | 1 | 0 |
| 11 regulatory | 2 | 1 | 1 | **0** | **0** |
| 12 affordable | 2 | 2 | 1 | 1 | 1 |
| **Total** | **23** | **13** | **9** | **9** | **5** |
| **Hard stop** | - | - | - | **Q6, Q11** | **Q11** |

### The evidence behind the scores that decided it

| Score | Idea | Evidence |
|---|---|---|
| A-1 = 2 | categorisation | 4,500,000 transactions Uncategorised in Nov 2026; 74,000 users corrected a category |
| A-2 = 2 | categorisation | 4,000 hand-written merchant patterns over six years; still 18.5 per cent uncovered |
| A-4 = 2 | categorisation | 541,000 user corrections a month, already stored |
| A-6 = 1 | categorisation | Consent covers display. Shalini Iyer to confirm training use by 9 Jan |
| A-8 = 2 | categorisation | 362 right of 500 hand-labelled: 72.4 per cent, eval sheet of Nov 2026 |
| B-2 = 0 | insights | "38 per cent above your three-month average" is arithmetic. Only the wording needs a model |
| B-8 = 0 | insights | No equivalent feature exists, so nothing to beat |
| C-4 = 0 | Ask Pocketwise | No question-and-answer pairs exist anywhere in the product |
| C-10 = 0 | Ask Pocketwise | A wrong figure looks exactly like a right one. R6 left over one |
| D-6 = 0 | agent | Displaying a bill and paying one are different permissions. Nothing covers the second |
| D-9 = 0 | agent | A wrong payment is money gone; reconciliation cost rises with volume |
| D-11 = 0 | agent | Initiating payments is regulated. Shalini Iyer, 4 Dec: not without separate work |
| E-7 = 0 | investments | Nobody can write a sentence defining a correct investment recommendation |
| E-11 = 0 | investments | Shalini Iyer, 4 Dec: outside what Pocketwise is permitted to say. Not a wording problem |

### The decision line per idea

| Idea | Score | Decision | Written reason given to the person who proposed it |
|---|---|---|---|
| A smart categorisation | 23 | **Build now** | Highest score, free labels, reversible errors, measured baseline. One open item: consent for training, Shalini by 9 Jan. First feature |
| B spending insights | 13 | **Build, as rules with generated wording** | The number is arithmetic and does not need a model. Compute it in code; use a model only to phrase it, from approved templates Shalini signs. Ships alongside A |
| C Ask Pocketwise | 9 | **Not yet - revisit April** | Blocked on three things, all fixable: no examples, no baseline, and the user cannot tell when it is wrong. A supplies the corrections; module 8's golden set supplies the rest. Dhruv, this is a sequencing no, not a no |
| D bill-payment agent | 9 | **Stop, pending a separate assessment** | Two hard stops. Payment consent does not exist and payment initiation is regulated. Revisit only with a specific legal route, as its own project |
| E investment suggestions | 5 | **No** | Hard stop on Q11, and Q7 is unanswerable. Not a wording problem and not a model problem. If the demand is real - 300 tickets in Nov - the answer is content, not a recommendation |

Two things this sheet produced that the scores alone do not show. **Idea B stopped being an AI feature and became a better feature**: a computed number, phrased by a model from approved templates, which is cheaper, testable and signable. And **idea C's no has a date and a dependency**, which is what lets you say no to the head of growth without the idea coming back every fortnight. Notice also that C and D score the same nine and get opposite decisions: the total ranks ideas, and the hard-stop row decides them.

## The blank you copy

```text
AI SUITABILITY CHECKLIST                         <product>, <date>, v<n>
================================================================================
IDEAS ASSESSED   A <one line, what the user sees>
                 B <...>      C <...>      D <...>      E <...>
IN THE ROOM      <PM>, <who would build it>, <whoever owns consent and policy>
================================================================================
SCORE EACH 0 / 1 / 2                                  A   B   C   D   E
 1 sized with a number from our own data             __  __  __  __  __
 2 established that a rule / form / sort will not do  __  __  __  __  __
 3 the user can undo a wrong answer themselves       __  __  __  __  __
 4 examples of the right answer already exist        __  __  __  __  __
 5 new examples keep arriving from normal use        __  __  __  __  __
 6 consent and policy cover this use   [HARD STOP]   __  __  __  __  __
 7 "correct" can be defined so two people agree      __  __  __  __  __
 8 there is a baseline number to beat                __  __  __  __  __
 9 the cost of an error stays fixed as volume grows  __  __  __  __  __
10 the user can tell when the answer is wrong        __  __  __  __  __
11 output stays the right side of the line [HARD STOP] __  __  __  __  __
12 affordable at full volume                         __  __  __  __  __
                                              TOTAL  __  __  __  __  __
                                          HARD STOP  __  __  __  __  __
================================================================================
BANDS   20-24 build now | 14-19 build, fixes first | 8-13 not the answer yet
        0-7 no | a zero on 6 or 11 overrides the total
================================================================================
EVIDENCE FOR EVERY 2 AND EVERY 0        <- a score with no evidence line is a 1
  <id>  <score>  <the number, the document or the named person, with a date>

DECISION PER IDEA
  <id>  <build now / build with fixes / not yet, revisit <date> / no>
        reason, in the words I will send to whoever proposed it:
        "<one or two sentences>"
        open item: <what> | owner: <name> | due: <date>

WHAT CHANGED SINCE v<n-1>
  <idea>  <score then> -> <score now>, because <what happened>
```

## Self-check

Before you call the sheet finished:

- [ ] **Every 2 and every 0 has an evidence line** with a number, a document or a named person and a date. An unsupported 2 is a 1.
- [ ] **Question 1 cites your own analytics**, not an industry figure or a conference slide.
- [ ] **Questions 6 and 11 were answered by the person who owns them**, and their name and the date are on the sheet. Your own reading of the policy is a 1.
- [ ] **At least one idea scores badly on question 2.** If none does, you have not put a boring idea on the list, and the sheet cannot show you the thing it is best at finding.
- [ ] **Question 3's answer is about the user, not support.** "Support can fix it" is a 1 and is a cost line somewhere else.
- [ ] **Question 9 was argued, not assumed.** Say out loud what one error costs at 100 uses a day and at 100,000.
- [ ] **Every idea has a decision line**, including the obvious yes and the obvious no.
- [ ] **Every no is written in the words you will actually send**, not in internal shorthand. If you would not send it, it is not finished.
- [ ] **Every "not yet" has a date and a named dependency.** "Not yet" without those is "no" with better manners, and it comes back every two weeks.
- [ ] **No score was changed after the total was computed.** If one was, the question is wrong and should be rewritten in the open.
- [ ] **The sheet is dated and versioned**, because its value is in the movement between versions.

## Stretch goal

Re-run the sheet for idea C, Ask Pocketwise, as it would stand **in April 2027**, assuming smart categorisation shipped in March and has been live for a month. Change only the scores that the shipped feature actually changes, and leave the rest.

**Expected result:** two scores move for real and one is tempting and should not. Question 4 moves from 0 towards 2, because a month of live categorisation plus the existing corrections gives you material a golden set can be built from. Question 8 can move to 1 or 2 once you have an agreed sample and a measured starting score. Question 10 - can the user tell when the answer is wrong - **does not move**, because nothing about shipping a categoriser changes the fact that a wrong rupee figure in a sentence looks identical to a right one. If your re-run has C arriving at 18 or more, check whether you moved question 10 or question 3 on the strength of general progress rather than a specific change. That is the failure mode this exercise exists to show: scores drift upwards as a team becomes attached to an idea, which is why the sheet is dated, versioned and never edited after the total.
