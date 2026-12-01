> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

Produce one page that a product manager and a data scientist fill in together, before any model is built, and that both of them sign. It answers ten questions in the order in which getting them wrong is expensive: what decision this changes, what exactly is being predicted, where the examples come from, what it must beat, what each kind of error costs, what happens when it is unsure, which rows you already expect to be weak, what starts a retrain, and what is out of scope.

It takes about ninety minutes once the numbers are to hand, and the numbers are the slow part: a baseline measured on a named sample, and a count of how many usable examples exist. Teams that cannot fill those two lines have just discovered their first two weeks of work, which is the cheapest possible finding.

You come out with two things. A **signed one-page brief** that engineering can estimate against and that survives a change of model, because nothing in it names a model. And a **list of open items with names and dates** - usually three or four - which is the honest version of a project plan at this stage.

## Why this kit, not something heavier

The obvious alternative is to go straight to the product requirements document, and module 6 will have you write one properly. Writing it now is the wrong order, for two reasons that recur at every company.

**Failure one: the spec that specifies the wrong prediction.** A requirements document describes screens, states and copy, all of which are downstream of what the model is asked to predict. Get that wrong - predict a band when the product needs a figure, predict for a group when the decision is about a person - and every page of the document is internally consistent and aimed at the wrong thing. The Case File in this module is a national-scale version of exactly that. Line 2 of this sheet is a single sentence that cannot be completed without settling it.

**Failure two: the quality bar set after the result is known.** Once a model exists and someone has seen a number, the bar becomes a negotiation among people who now have something to lose. Lines 5 and 6 are written before anything is built, which is the only condition under which they are worth anything. If your team genuinely cannot say what one error costs, that is the finding and it goes on the sheet as an open item with a name against it.

A full business case answers neither. It argues for the project; this sheet exists to find the thing that makes the project a different project.

## How to use it

- **Fill it in the same room as the person who would build it.** Lines 2, 3 and 8 produce disagreement, and the disagreement is the output. A sheet filled in alone is a wish list with headings.
- **Draft it at the end of the data check**, before build-or-buy. It is what makes the build-or-buy conversation possible, because routes are compared against a prediction sentence and a bar, not against an idea.
- **Leave lines blank rather than guessing.** A blank with a name and a date against it is a plan. A plausible figure invented to fill a cell becomes a board slide within a month.
- **Re-run it when the prediction changes.** Narrowing scope - taking a category out of the model, changing the unit from a user to a transaction - invalidates the baseline and the error costs. New version, new date, keep the old one.
- **Read line 8 out loud before anyone estimates.** Naming the rows you already expect to be weak changes the estimate, because it is usually those rows that take the time.
- **Sign it, by name.** Four signatures: product, data science, engineering, and whoever owns the lines you must not cross. If somebody will not sign, that is information you want in week one.

## The filled example: Pocketwise, December 2026

**Feature:** smart categorisation, replacing the 4,000-pattern merchant table. **Version 1, 18 December 2026.** All figures illustrative.

| # | Line | The answer |
|---|---|---|
| 1 | The decision this changes | Whether a transaction shows a category or shows "Uncategorised". Nothing else in the app changes |
| 2 | The prediction sentence | For **one transaction**, predict **one label from the ten eval-sheet categories**, from **merchant text and amount only**, where the right answer is **what the user would pick**, with no time horizon |
| 3 | Learning type and label bill | **Supervised**, in practice semi-supervised. Labels arrive free from user corrections. Nobody is paid to label except for the eval sample |
| 4 | The data | 24,300,000 transactions seen in Nov 2026; 541,000 user corrections that month; 500 rows hand-labelled by two support analysts. **Missing:** anything labelled by a user who never corrects |
| 5 | The baseline to beat | 362 right of 500 = **72.4 per cent** overall; **88.9 per cent** (362 of 407) when a rule fires at all. Bar: beat 72.4 overall **and** no category below its current count |
| 6 | The two errors, and what each costs | **Wrong category:** one tap to fix, and the tap becomes a label. **Nothing shown:** a shrug, no ticket, no label. Wrong is worse than nothing for a transaction that was previously right; nothing is worse than wrong for one that was never categorised |
| 7 | When it is unsure | Below the threshold, show **Uncategorised** with "tell us what this was". Threshold owned by product and design, not by data science. Initial value to be set from the first evaluation, not before |
| 8 | Rows we expect to be weak | **Income** (0 right of 20 today) and **Transfers to people** (15 of 42). Both are thin in the sample and thin in the corrections. Groceries against Food and dining is the confusion pair to watch: 9 wrong of 74 |
| 9 | Retrain triggers | (a) overall falls below the launch score by more than 2 points on the monthly re-measure; (b) a new bank feed or description format goes live; (c) 200,000 new corrections in rows 8 names. **Not** a trigger: a newer model from a provider |
| 10 | Out of scope, and refusals | No category is used to trigger a payment, a limit or a notification about money. No model output reaches a user without the Uncategorised fallback behind it |

### The evidence behind the lines that decided it

| Line | Evidence |
|---|---|
| 2, truth source | Module 1's seven decisions put "what counts as correct" with product. "What the user would pick" is the only definition the correction loop can verify |
| 4, label volume | 541,000 manual recategorisations, November 2026 product analytics table |
| 4, what is missing | 74,000 users corrected at least one category of 412,000 monthly actives - about 18 per cent. The other 82 per cent supply no labels |
| 5, baseline | Eval sheet, 500 hand-labelled November 2026 transactions: 362 right, 45 wrong, 93 nothing |
| 6, error cost | R6 in the research notes left over one wrong figure. 1,180 wrong-category tickets in November against 870 for nothing-categorised |
| 8, Income | 0 right of 20. Tara Mukhopadhyay, week three: salary credits are regular and are a rules problem, not a model one |
| 8, Transfers | 15 right of 42, 24 left uncategorised. The merchant text carries no signal about purpose |
| 9, trigger (b) | New bank partner scheduled; 40,000 users move feeds. Arjun Velayudhan, December |
| 10, refusals | Module 1 kit, hard stops Q6 and Q11 against the payment agent. Shalini Iyer, 4 December |

### The open items this sheet produced

| Open item | Owner | Due |
|---|---|---|
| Does consent cover using transaction data to train, as opposed to display? | Shalini Iyer | 9 January |
| Confirm two analysts agree on Groceries against Food and dining, on 100 rows | product, with the two analysts | 16 January |
| Decide whether Income leaves the model and becomes a rule | product, with Tara Mukhopadhyay | 23 January |
| Count of usable Transfers corrections per month | Tara Mukhopadhyay | 16 January |

Two things this sheet produced that no line of it states. **Line 6 changed the rollout rather than the model**: once "wrong is worse than nothing for a transaction that was previously right" is written down, shipping to everybody on day one stops being arguable, because the people who lose a correct answer are the ones who complain. And **line 8 moved a category out of the project**: Income is a rules problem, and discovering that in December costs a conversation, while discovering it in March costs a release.

## The blank you copy

```text
MODEL BRIEFING SHEET                    <feature>, <date>, v<n>
================================================================================
 1 THE DECISION THIS CHANGES
     <what is different on a screen, or in a process, because this exists>
     <and what is explicitly unchanged>

 2 THE PREDICTION SENTENCE          <- if this cannot be completed, stop here
     For <one ____: transaction / user / month / document>,
     predict <label from this exact list ____ | number in ____ | ranked list of
     ____ | flag meaning ____>,
     from <the inputs we are allowed to use>,
     where the right answer is defined by <whose judgement / what event>,
     over a horizon of <none / ____>.

 3 LEARNING TYPE AND LABEL BILL
     type: supervised / unsupervised / semi-supervised / reinforcement / none
     one example = <input> + <answer>
     who produces an answer: <users, free> / <paid, ____ each> / <nobody yet>

 4 THE DATA
     exists today: <number> examples, of which <number> are a person's answer
     arriving: <number> per month, from <which users>
     MISSING: <whose data is not in here, named>

 5 THE BASELINE AND THE BAR         <- both written before anything is built
     today: <value> on <named sample of n>, measured by <name> on <date>
     bar to ship: <value> overall AND no <slice> below <value>
     what blocks a release: <the drop>

 6 THE ERRORS, AND WHAT EACH COSTS
     error A <name it>: costs <who> <what>, reversible by <whom> in <n> steps
     error B <name it>: costs <who> <what>, reversible by <whom> in <n> steps
     the worse one is <A/B> because <reason>  <- not "both are bad"

 7 WHEN IT IS UNSURE
     below <threshold> the user sees: "<exact words>"
     threshold decided by <name>, set after <which measurement>
     note: a confidence score is distance from the next answer, not a
     probability of being right. It will not catch confidently wrong answers

 8 ROWS WE ALREADY EXPECT TO BE WEAK
     <row>: <why - thin data / no signal in the input / genuine ambiguity>
     confusion pair to watch: <A> against <B>
     worst user type, and how we will see it: <who>, <the slice>

 9 RETRAIN TRIGGERS                 <- agreed before any result is seen
     a measured drop: <metric> below <value>, or <slice> below <value>
     an input change: <the named events>
     new examples: <number>, of which <number> in the weak rows
     NOT a trigger: a newer model from a provider; one loud complaint

10 OUT OF SCOPE, AND WHAT WE WILL NOT DO
     <the action this output may never trigger>, because <reason>
     whose line it is: <name>
================================================================================
OPEN ITEMS      <item> | owner <name> | due <date>
SIGNED          product <name>   data science <name>
                engineering <name>   policy or compliance <name>
NEXT VERSION    when <what changes>
```

## Self-check

Before you call the sheet finished:

- [ ] **Line 2 is one grammatical sentence** with no "and" joining two different predictions. Two predictions is two models and two sheets.
- [ ] **Line 2 names the unit, and the unit matches what the decision affects.** If the decision is about a person and the prediction is about a group, write that mismatch down here.
- [ ] **Line 4 separates answers a person stood behind from unreviewed output.** Rows the old system produced and nobody disagreed with are not labels.
- [ ] **Line 4 names who is missing from the data**, not only who is in it.
- [ ] **Line 5 cites a sample by name, a date and who measured it.** "About 70 per cent" with no denominator does not count.
- [ ] **Line 5 was written before anybody saw a model result**, and the sheet is dated so that can be checked.
- [ ] **Line 6 names which error is worse and why.** "Both matter" means the trade has not been made and will be made by default.
- [ ] **Line 7's threshold is owned by a named person who is not the data scientist.**
- [ ] **Line 8 is not empty.** Every model has rows it will be weak on, and a blank line 8 means nobody looked at the data by slice.
- [ ] **Line 9's triggers were agreed by people who had not yet seen a result**, and one of them is an input change rather than a number.
- [ ] **Line 10 names a person, not a policy document.** Lines you must not cross have owners.
- [ ] **Every open item has an owner and a date**, and at least one of them can stop the project.

## Stretch goal

Fill a second sheet for **Ask Pocketwise** - the assistant that answers questions about a user's own money - without changing anything about the categorisation sheet. Do it from the same ten lines.

**Expected result:** three lines break, and noticing which ones break is the exercise. **Line 2** cannot be completed as a single prediction, because an assistant does several things in one answer - it retrieves figures, it decides what the question meant, and it writes a sentence - so the honest version is either three sheets or an admission that this is not one model. **Line 5** has no baseline at all, because nothing in the product does this today, which means the bar has to be built rather than beaten, and that is module 8's golden set. **Line 6** has no cheap error: a wrong rupee figure in a fluent sentence looks exactly like a right one, so there is no equivalent of the tap. The failure mode to avoid is a sheet that completes smoothly: if your Ask Pocketwise sheet fills in as easily as the categorisation one, you have written "answer the user's question correctly" on line 2, which is not a prediction, cannot be measured, and is the sentence module 1's data scientist refuses to accept.
