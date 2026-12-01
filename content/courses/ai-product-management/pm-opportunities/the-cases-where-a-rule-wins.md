> **Before you start:** read "Where AI ideas actually come from" first, and have module 1's AI suitability checklist to hand - this lesson is the judgement behind its second question. No maths beyond multiplication. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Module 1's suitability sheet scored five Pocketwise ideas and gave spending insights a zero on one question: has anybody established that a rule, a form or a sort will not do this? The idea survived and changed shape. "Your food spend is 38 per cent above your own three-month average" is arithmetic over data the product already holds, and the only part of it that needed a model was the wording.

That is the cheap version of this discovery. The expensive version arrives in month three, when the model is built, the evaluation sheet exists, somebody is monitoring drift, there is a per-request line on the invoice, and a new engineer asks why the duplicate detector does not compare the amount and the timestamp. This lesson is six shapes where the answer is no, and the question that settles it before anyone estimates anything.

## The idea

### Six shapes that should not get a model

**One: the answer is already written down.** Somewhere there is a policy, a price list, a schedule or a database field that contains the answer exactly. Pocketwise's 240 Plus billing tickets in November are questions whose answers sit in the subscription record. A model asked to produce them will produce something that reads like them, which is a different and worse thing.

**Two: the rule is short and exact.** A duplicate is the same amount, from the same merchant, within a few minutes, from two feeds. That is a sentence anybody can read, argue with and fix. Replace it with a model and you have made an exact thing approximate, lost the ability to explain any decision, and gained nothing, because there was no judgement in it to learn.

**Three: the output is arithmetic.** Percentages, averages, totals and differences are computed, not predicted. If the number on the screen is a calculation over data you hold, the model's only job is phrasing, and phrasing can be done from templates somebody has approved.

**Four: being wrong is not recoverable.** Module 1's bill-payment agent carries two hard stops - payment consent does not exist and payment initiation is regulated - and neither is about accuracy. Where one wrong answer moves money or crosses a legal line, you have a permission problem, and no amount of model quality converts it into a modelling one.

**Five: the volume is too small to pay for the machinery.** Take a problem that happens 300 times a month and can be handled by a person. At the cost sheet's illustrative ₹22 per human review, that is **₹6,600 a month**, with no build, no evaluation sample, no monitoring and no drift. Against that sits a model that costs engineering weeks, needs a labelled sample before anyone can say whether it works, and then bills per request. Below a certain volume the human is not a stopgap; the human is the correct architecture.

**Six: nobody can define correct.** Module 1's investment-suggestions idea could not answer the suitability sheet's seventh question - can "correct" be defined so that two people agree - and that is fatal before any regulatory argument. No definition means no evaluation sample, which means no bar, which means the ship decision is settled by whoever is most senior in the room.

### The question that settles it in one meeting

Put this to the person who would build it, in the room, with a whiteboard: **write the rule that would get this right most of the time. Now. How long did that take?**

- **Ten minutes, and nobody argues with it.** You have version one and your baseline. Ship the rule, measure it, and the model becomes a proposal to beat a number that now exists.
- **An hour, with a real argument about the edge cases.** The argument is the finding. Those edge cases are where the judgement lives and are what a model would have to learn, so scope the model to the residual rather than the whole problem.
- **Nobody can start.** Good. You have a genuine model candidate, and you now know why, which is the sentence you will use when someone asks you to justify the spend.

The exercise is not there to humiliate the idea. It is there because most teams never attempt the rule, so they never learn which of the three answers they were looking at.

### The rule is the baseline, not the enemy

Pocketwise's pattern table gets **362 of 500** hand-labelled November transactions right - 72.4 per cent - and 88.9 per cent right on the 407 rows where a rule fired at all. Those are the numbers a model has to beat, measured on the same sample, and a proposal that cannot say which of them it beats is not yet a proposal.

Hybrids are the normal outcome. Rules handle the cases that are exactly defined, the model handles what is left, the split is written down and each half is measured separately. Module 1 already made one such call in dialogue - Income is a rules problem - and the eval sheet shows why: 0 of 20 Income rows right, 19 left with nothing at all.

### What it costs to find out late

Four costs begin on the day an idea is accepted as a model rather than a rule, and only the first is visible when the decision is made.

| What starts | When you feel it |
|---|---|
| The build | immediately, and it is the smallest of the four |
| A labelled evaluation sample | before launch, and somebody's week every time it is refreshed |
| Monitoring and a retrain story | from launch, for ever |
| A per-request bill | from launch, multiplied by your volume |

The fourth surprises product managers. Running a model over every Pocketwise transaction costs about **₹72,900 a month** at the illustrative ₹0.0030 per transaction and 24,300,000 transactions: affordable, and also a number that grows with success and never goes away.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| An idea arrives with "AI" in its name | Scope the model | "Write the rule on the board. How long did that take?" |
| The rule covers most cases but not all | Abandon the rule, build the model | Ship the rule, measure the residual, scope the model to the residual |
| Someone asks what the model must beat | "The current experience" | "362 of 500, and 0 of 20 on Income, on the November sample" |
| A low-volume problem needs judgement | Automate it to look serious | Price the human version: 300 items at ₹22 is ₹6,600 a month |
| Two reviewers disagree on the right answer | Average their scores and proceed | Stop. There is no evaluation and therefore no ship decision |
| The rule is called a hack by an engineer | Agree, and promise to replace it | Agree it is unglamorous, and make it the measured baseline in the spec |

The row that deserves an argument is the fourth. Automating a 300-item-a-month task removes a dull job and scales if the business grows ten times. It is still usually the wrong call this quarter, because the evaluation sample will cost more than the labour, and because the person doing it by hand is generating the examples any future model would need.

## Example

This fictional exchange is a Monday triage, with Dhruv Bhatia, the head of growth.

> **Dhruv Bhatia:** Duplicates. 520 tickets last month. Can the model catch them?

> **You:** Before we scope a model - write me the rule. Same amount, same merchant, within ten minutes, two different feeds. What does that miss?

> **Dhruv:** The merchant string. The card feed says SWIGGY BANGALORE and the UPI one says Swiggy*Order. Same payment, two names. Your rule will not fire.

> **You:** How often is that?

> **Dhruv:** I do not know. It is common enough that I knew the example.

> **You:** Then the rule ships anyway, because it catches the exact ones today and it costs nothing to run. And it hands us the thing we do not have, which is a set of confirmed duplicate pairs.

> **Dhruv:** And the ones it misses?

> **You:** Become a measured number instead of an anecdote. If the residual is large, that is the model proposal, with a baseline and labels attached. If it is small, we have fixed duplicates for ₹0 a month.

> **Dhruv:** I want the residual counted this month, not next quarter.

> **You:** Agreed. Tara counts near-matches for one week, and whichever way it goes we have an answer by the 20th.

Dhruv's objection was correct and did not change the decision, which is the shape most of these arguments take. What it changed was the next step: the rule stopped being the whole answer and became the instrument that measures the part a model would have to do.

## Common mistakes

- **Never attempting the rule.** The ten-minute whiteboard version tells you which of three situations you are in. Teams that skip it spend a quarter discovering the one they were already in.
- **Treating a hybrid as a compromise.** Rules for the exact cases and a model for the residual is the normal shape of a working system. Write the split down and measure each half.
- **Comparing a model to nothing.** The existing rules get 362 of 500 right on the November sample. A proposal that does not name the number it beats, measured the same way, has not been specified.
- **Automating low-volume judgement to look modern.** Price the human version at a real rate per item first. If the labour is cheaper than the evaluation sample, you have your answer and you keep the examples.
- **Hearing "we cannot define correct" as a research problem.** It is a stop, however good the demo looks.
- **Forgetting that the per-request bill starts at launch and grows.** ₹0.0030 a transaction is small; over 24,300,000 a month it is a permanent line that scales with the success you are hoping for.

## Try it

Tara Mukhopadhyay proposes that the new categorisation model own all ten categories, including Income, on the grounds that a single model is simpler to serve than a model plus a set of exceptions. The eval sheet shows the current rules getting **0 of 20** Income rows right, with 19 of those 20 left uncategorised.

Decide, and write the one line you would add to the brief.

**Expected result:** Income is the clearest rule case in the product and should be carved out, which is the call module 1 made in dialogue and this evidence supports. A salary credit is a credit, from a payer who repeats, at an interval that repeats - a short rule anybody can read - and the model has almost nothing to learn from, with 20 Income rows in the whole 500-row sample. The line for the brief: **"Income is detected by rule, not by the model; the model owns the other nine categories and its evaluation is reported on those nine, with the Income rule measured separately."** Note what that does to the headline number: the model's score stops being comparable to the 72.4 per cent, and saying so in the brief is what stops somebody comparing them in a board deck anyway. If you decided to keep Income in the model and collect more examples, price it - you need enough labelled salary credits to learn from and enough to measure on, and the measuring sample alone has to be larger than the 20 rows that exist today.

### The rule-first challenge

Run this before any AI idea is estimated. If any box is ticked, the rule version is written first and the model becomes a proposal to beat it.

```text
RULE-FIRST CHALLENGE                             <idea>, <date>
================================================================================
TICK WHAT IS TRUE
 [ ] the answer already exists, written down somewhere  <where>
 [ ] the rule is short and exact                        <write it here>
 [ ] the output is arithmetic over data we already hold
 [ ] one wrong answer is unrecoverable (money, law, safety)
 [ ] volume x cost of doing it by hand < cost of building and running a model
     <n per month>  x  <cost per item>  =  <monthly human cost>
 [ ] two reviewers cannot agree what "correct" means   <- a stop, not a risk
================================================================================
THE TEN-MINUTE RULE   <written on the board, by whoever would build it>
  it took         <minutes>
  it misses       <the cases, named>
  residual size   <number>  of  <denominator>   [or: counted by <name>, <date>]
================================================================================
IF WE BUILD THE MODEL, THESE START
  build <weeks>  |  eval sample <who, how often>  |  monitoring <who>
  per-request cost <unit cost> x <volume> = <per month, and it grows>
THE NUMBER TO BEAT    <baseline>, measured on <sample>, by <whom>, <date>
DECISION   rule only / rule now + model on the residual / model, because <reason>
```

## Recap

- Six shapes do not get a model: the answer is already written down, the rule is short and exact, the output is arithmetic, being wrong is unrecoverable, the volume is too small to pay for the machinery, or nobody can define correct.
- Settle it by asking for the rule on a whiteboard. Ten minutes means version one and a baseline; an hour of argument shows you where the judgement is; a blank board is a genuine model candidate with a reason attached.
- A rule is the baseline, not a rival. Pocketwise's rules get 362 of 500 right on the November sample and 0 of 20 on Income, and any proposal has to name which number it beats.
- Choosing a model starts four costs, and the invisible one is the per-request bill: ₹0.0030 a transaction over 24,300,000 transactions is about ₹72,900 a month, growing with success. These figures are illustrative.
- Hybrids are normal. Write the split into the brief, measure each half separately, and say plainly when the model's score stops being comparable to the old one.
