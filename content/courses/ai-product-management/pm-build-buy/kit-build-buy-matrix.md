> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce two things in one sitting: a matrix that scores the four roads to a model against one named feature, and the agenda for the meeting in which you and your engineering lead sign the result together. What comes out is a road, a written trigger that would change it, and a list of what the decision depends on that nobody had checked.

It takes about ninety minutes once the three-year bill from the previous lesson exists, and roughly a day if it does not, because two of the six rows need numbers somebody has to go and get.

The matrix is stage three of the eight stages made physical, and it is deliberately narrow. Module 1's suitability checklist asked whether a model is the right tool at all. Module 3's scorecard asked which candidate deserves the quarter. Module 4's audit asked whether the data can carry it. This one assumes all three said yes and asks the only question left: where does the model come from, who operates it, and what does it cost to change our mind.

## Why this kit, not something heavier

A senior engineer will say that this is an architecture decision, that it belongs in a design document, and that scoring it out of two is a product manager putting a number on something they cannot assess. That is fair about the technology and wrong about the decision. Two failure modes answer it, and both are the product manager's.

**Failure one: the road chosen on a preference and defended forever.** "We should own our stack" and "never build what you can buy" are both reasonable instincts and neither is evidence. Without a sheet, the argument is won by whoever is most senior in the room that day, and because nothing was written down, it is re-fought every quarter with the same force and no new facts. The trigger row is the fix: a road that is right today with a number that would make it wrong tomorrow is a decision; a road that is right because somebody believes it is a position.

**Failure two: the road that nobody can operate.** Every road except a hosted API needs a standing human being - to upgrade the serving stack, to produce and keep the fine-tuning examples, to be paged at 3 a.m. The sheet makes that a named person in a cell rather than an assumption, and a blank in that cell stops the road whatever its total. That is the failure this artefact exists to prevent, because it is the one that is invisible on the day of the decision and expensive for the following two years.

## How to use it

- **Score one feature at a time, named as an output a user sees.** "AI" is not scoreable. "The category shown for a transaction, from the ten in the eval sheet" is.
- **Bring the three-year bill with you, or expect to stop halfway.** Two rows are numbers rather than judgements, and guessing them turns the sheet into the argument it was meant to end.
- **Fill the sheet separately, then compare.** You and the engineering lead score it alone and meet with two copies. Where you agree, move on; where you differ by two, that cell is the meeting.
- **Treat a blank operator cell as a stop, not a low score.** The same for a permission cell that has not been asked.
- **Re-score when a trigger fires, not on a calendar.** A volume crossing, a price change, a deprecation notice or a permission answer makes this sheet stale. Nothing else does.
- **Expect at least one road to be stopped rather than scored low.** If all four come back with a total and none with a stop, the hard questions were asked too generously.

## The filled example: Pocketwise, December 2026

### The six rows and how they are scored

| # | Row | 0 | 1 | 2 |
|---|---|---|---|---|
| 1 | **Time to a measured answer.** How soon do we have a score on our own sample? | a quarter or more | weeks | days |
| 2 | **Fit.** Does this road solve the failure we actually have? | solves a different problem | helps, untested | directly addresses it |
| 3 | **Three-year cost.** From the three-year bill, all seven lines. | highest, by more than 2x | middle | lowest |
| 4 | **Data and permission.** May we send what this road requires, for this purpose? | not asked, or refused | asked, scoped answer open with owner and date | confirmed in writing |
| 5 | **Who operates it.** Is there a named person with the hours? | nobody named | named, hours not agreed | named, hours agreed and in a plan |
| 6 | **Cost of changing our mind.** Engineer-weeks to move off this road. | a quarter or more | a month | under two weeks |

Two overrides sit on top of the totals, because a total should never win an argument it has no information about. **A zero on row 4 is a stop**, whatever the score. **A zero on row 5 is a stop for any road that needs an operator**, which is every road except a hosted API. A stopped road is recorded with its total so the next re-score can see what moved.

### Feature one: the category shown for an uncategorised transaction

| Row | A: hosted API | B: open weights, self-run | C: fine-tune | D: train our own |
|---|---|---|---|---|
| 1 Time to a measured answer | 2 | 1 | 0 | 0 |
| 2 Fit | 2 | 2 | 1 | 2 |
| 3 Three-year cost | 2 | 0 | 1 | 1 |
| 4 Data and permission | 1 | 2 | 1 | 2 |
| 5 Who operates it | 2 | 0 | 2 | 1 |
| 6 Cost of changing our mind | 2 | 0 | 1 | 0 |
| **Total of 12** | **11** | **5, STOPPED** | **6** | **6** |

**Decision: road A now, with road D re-scored on 15 April 2027.** Road B is stopped on row 5 rather than beaten on points, and that is the honest reason - the three-year arithmetic is against it too, but the sheet would have stopped it even if the money had been level. Road D is the interesting six: a ten-category classifier over short merchant text is the kind of narrow problem a small model you train has always been good at, and the only reason it scores 0 on row 1 is that nothing is measured yet. Once road A has produced a baseline on the 500-row eval sample, row 1 becomes answerable and D is worth a second sheet.

### The evidence behind every 0 and every 2

| Row, road | Score | Evidence |
|---|---|---|
| 1, A | 2 | A pilot on 2,000 transactions can be scored against the 500-row eval sample inside a week. Agreed with Tara Mukhopadhyay, 9 Dec 2026 |
| 2, A | 2 | The failure is 4.5 million transactions a month shown as Uncategorised, 18.5 per cent of 24.3 million. A categoriser addresses exactly that |
| 2, B | 2 | The same model, served by us rather than called: it addresses the identical failure, and the 500-row eval sample scores it the same way. Agreed with Tara Mukhopadhyay, 9 Dec 2026 |
| 2, D | 2 | Ten fixed categories, short merchant text, 541,000 user corrections a month - the shape a purpose-built classifier fits |
| 3, A | 2 | Three-year bill of 10 Dec 2026: ₹17.94 lakh for road A against ₹64.55 lakh for road B. Illustrative figures, course cost sheet |
| 3, B | 0 | Same sheet: ₹80,300 a month for one machine before any person, against ₹13,500 of inference |
| 4, B | 2 | Nothing leaves our account on this road; confirmed with Shalini Iyer, 11 Dec 2026 |
| 4, D | 2 | Same reason as B |
| 5, A | 2 | Arjun Velayudhan, 10 hours a month, in the January plan |
| 5, B | 0 | No named operator. Arjun's estimate is 160 hours a month for six months, then 32, and no such person exists in the January plan |
| 5, C | 2 | Arjun, same hours as A, plus Tara owning the examples |
| 6, A | 2 | Arjun, 10 Dec 2026: moving off a hosted API is under two weeks because the glue is ours |
| 6, B | 0 | Same conversation: a quarter, because the serving stack and the on-call rota would both be ours |
| 6, D | 0 | The quarter spent training it is not recoverable |
| 1, C | 0 | A fine-tune cannot be scored until road A has produced the baseline it must beat |
| 1, D | 0 | Same reason, plus a labelled training set that does not exist yet |

### Feature two: the answer Ask Pocketwise gives to a question about your own spending

| Row | A: hosted API | B: open weights, self-run | C: fine-tune | D: train our own |
|---|---|---|---|---|
| 1 Time to a measured answer | 2 | 1 | 0 | 0 |
| 2 Fit | 2 | 2 | 0 | 0 |
| 3 Three-year cost | 2 | 1 | 1 | 0 |
| 4 Data and permission | 0 | 0 | 0 | 0 |
| 5 Who operates it | 2 | 0 | 1 | 0 |
| 6 Cost of changing our mind | 2 | 0 | 1 | 0 |
| **Total of 12** | **10, STOPPED** | **4, STOPPED** | **3, STOPPED** | **0, STOPPED** |

**Decision: no road, this quarter.** This is the same sheet producing a different kind of answer, and it is the more useful one. Road A scores 10 and is still stopped, because row 4 is a zero on every road for a reason that has nothing to do with roads: answering a question about one user's own spending means putting that user's transactions in front of the model at the moment it answers, and nobody has asked Shalini whether we may do that, for that purpose, with that third party. Module 4 left Pocketwise's consent position scoped and conditional, and this is one of the places that bites. Row 2 also records that fine-tuning scores 0 on fit here: it changes how a model behaves, not what it knows about one person's transactions, so it cannot be the route to this feature whatever else is true.

### The evidence behind feature two's zeros and twos

| Row, road | Score | Evidence |
|---|---|---|
| 4, all four | 0 | Not asked. No question has gone to Shalini Iyer about sending a user's own transaction records to a third party at answer time |
| 2, C and D | 0 | A fine-tune or a trained model changes behaviour and learns general patterns; neither holds one user's transactions, which is what every question here asks about. Module 2's route lesson |
| 2, A and B | 2 | Both can be handed the user's own records at answer time, which is what the feature requires |
| 1, A | 2 | A hosted model can be prompted against a sample of real questions in days. Agreed with Tara Mukhopadhyay, 9 Dec 2026 |
| 3, A | 2 | Course cost sheet: ₹0.94 an answer, against a machine kept warm for a feature with no measured volume. Illustrative |
| 1, C and D | 0 | A quarter or more before either could be scored at all: there is no baseline to beat and no labelled set of real questions. Same reason as feature one |
| 3, D | 0 | A research programme, costed by Arjun Velayudhan on 10 Dec 2026 as "more than a quarter and I would not sign the estimate" |
| 5, A | 2 | Arjun, inside the same monthly hours as feature one, in the January plan |
| 5, B and D | 0 | No named operator, same gap as feature one |
| 6, A | 2 | Arjun, 10 Dec 2026: the retrieval and prompt layer is ours, so moving provider is under two weeks |
| 6, B and D | 0 | A quarter or more, same reasoning as feature one |

**The open item, with an owner.** Ask Shalini Iyer whether a user's own transaction records may be sent to a named third party at answer time, for that purpose, and what notice the user must have seen. Owner: you. Due 15 January 2027. Until it is answered, this sheet has no road and Ask Pocketwise has no estimate - which is a better position than an estimate built on a question nobody asked.

### The triggers, written down on the day

| Road | Trigger that would change this decision | Who watches it | Review |
|---|---|---|---|
| A to B | uncategorised volume passes 35.6 million transactions a month | Arjun Velayudhan | at the crossover, or 15 Apr 2027 |
| A to B | our provider's deprecation notice drops below 60 days | you | at renewal |
| A to D | road A's measured score on the 500-row sample is published | Tara Mukhopadhyay | 15 Apr 2027 |
| any road, Ask Pocketwise | Shalini's answer on row 4 | you | 15 Jan 2027 |

## The blank you copy

Two artefacts. The matrix, then the agenda for the meeting that signs it.

```text
BUILD / BUY / FINE-TUNE MATRIX            <product>, <date>, v<n>
================================================================================
FEATURE   "<the output as a user sees it, never a project name>"
THE FAILURE IT ADDRESSES   <one sentence, with the number in it>
SCORED SEPARATELY BY  <PM> and <eng lead>, compared on <date>
THREE-YEAR BILL  dated <date>   /   NOT DONE YET  <- stop here if not done
================================================================================
SCORE 0 / 1 / 2                        A       B       C       D
                                  hosted  self-run  fine-tune  own
1 TIME TO A MEASURED ANSWER         __      __       __       __
2 FIT - solves the failure named    __      __       __       __
3 THREE-YEAR COST  (from the bill)  __      __       __       __
4 DATA AND PERMISSION               __      __       __       __
5 WHO OPERATES IT - a person        __      __       __       __
6 COST OF CHANGING OUR MIND         __      __       __       __
--------------------------------------------------------------------------------
TOTAL OF 12                         __      __       __       __
OVERRIDES   row 4 = 0  -> STOPPED, whatever the total
            row 5 = 0  -> STOPPED for any road needing an operator
================================================================================
EVIDENCE - REQUIRED FOR EVERY 0 AND EVERY 2
  <row>,<road>  <score>  <the number, the document, or a named person + date>
================================================================================
DECISION    road <...>    because <one sentence>
            roads stopped: <...>  on row <n>, which is a reason, not a score
TRIGGERS    we move from <road> to <road> when <metric> passes <value>
            watched by <name>        review on <date>
OPEN ITEMS  <the question>   asked of <name>   due <date>
            "this feature is not estimated until these are answered"
================================================================================

JOINT DECISION MEETING - 60 MINUTES            <feature>, <date>
IN THE ROOM  <PM>, <eng lead>, <whoever owns data permission>, <data person>
BEFORE       both sheets filled independently; neither has seen the other
--------------------------------------------------------------------------------
 0-05  read both sheets in silence; mark every cell differing by 2
 05-20  those cells only, one at a time: what does the other person know
 20-30  the three-year bill, line 3 "running it" read out loud by <eng lead>
 30-40  the overrides: row 4 and row 5 on every road, out loud, by name
 40-50  the decision, and the one sentence that justifies it
 50-60  the triggers: the metric, the value, the watcher, the review date
--------------------------------------------------------------------------------
LEAVES THE ROOM   a road, a sentence, a trigger with a number, a list of open
                  items with owners and dates.  NOT a document to be finished.
IF NO DECISION    name the single fact that would produce one, and who gets it
```

## Self-check

- [ ] **The feature is named as an output a user would see**, with the failure it addresses and a number in that sentence.
- [ ] **The three-year bill exists and is dated**, and row 3 was taken from it rather than estimated in the room.
- [ ] **Both people filled the sheet before seeing the other's**, and the comparison date is recorded.
- [ ] **Every 0 and every 2 carries an evidence line** with a number, a document, or a named person and a date.
- [ ] **Row 5 names a human being and a number of hours a month**, not a team.
- [ ] **Row 4 records who was asked and when**, including when the answer is still open.
- [ ] **At least one road is marked STOPPED on an override**, with its total still shown.
- [ ] **The decision is one sentence** that somebody who was not in the room could repeat.
- [ ] **Every trigger has a metric, a value, a named watcher and a review date.** "If it gets expensive" is not a trigger.
- [ ] **Row 6 is in engineer-weeks**, agreed with the engineering lead, not an adjective.
- [ ] **Open items have owners and dates**, and the sheet says the feature is not estimated until they close.

## Stretch goal

Re-score feature one as though the volume had already crossed the trigger: Pocketwise is categorising all 24.3 million transactions a month rather than the 4.5 million uncategorised ones. Change only the cells that the volume actually touches, and say what the sheet now recommends.

**Expected result:** row 3 moves, because the hosted road's inference line goes from ₹13,500 to ₹72,900 a month, and nothing else in the sheet changes by itself. The failure mode to avoid is re-scoring row 5 or row 6 to match the new answer: the number of hours somebody must spend operating a serving stack does not fall because your volume rose, and neither does the cost of changing your mind. If road B now wins, it should win on row 3 alone with rows 5 and 6 unchanged and still stopping it until an operator is named - and if your re-scored sheet quietly improved three rows at once, what you produced is a justification rather than a decision.
