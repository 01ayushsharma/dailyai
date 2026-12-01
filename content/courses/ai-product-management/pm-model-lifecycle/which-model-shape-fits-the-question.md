> **Before you start:** read "Four ways a machine learns, and the product each one suits" first. No maths and no code. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Six weeks into a build, somebody will say "it is not really answering the question". They will be right, and the cause will usually be a decision made in a corridor months earlier, when a question that wanted a ranked list was turned into a model that produces a number, or a question about one person was turned into a model about groups.

This is module 1's second PM decision - what the model is being asked to predict - made concrete. You do not choose the algorithm. You do choose the **shape of the answer**, because that is a statement about what appears on a screen and what counts as being wrong. Six shapes cover nearly everything a product team ships, and each one makes a different promise.

## The idea

### Start from the sentence a user would read

Before any shape is named, write the sentence the product would show. "Food and dining" is a label. "You will spend about ₹18,400 next month" is a number. "These five merchants look like your usual ones" is a ranked list. "This payment is unlike your others" is a flag. Four different sentences, four different models, four different ways of being wrong, and you can tell them apart without knowing anything technical.

### The six shapes

**Classification** picks one answer from a fixed list. Pocketwise categorisation is the course's example: ten categories, a known set of possible wrong answers, and an error that costs a tap. The product decision is **the list itself** - the ten categories are a product artefact, not a technical one, and adding an eleventh changes every number in the eval sheet.

**Regression** predicts a number. "What will this user's grocery spend be this month?" The error is a distance rather than a right-or-wrong, so the question "how wrong is acceptable" has to be answered in the unit the user cares about - rupees, not a score. A regression that is out by ₹200 on a ₹20,000 bill and one that is out by ₹200 on a ₹400 bill are the same error and not the same product.

**Forecasting** is regression where time is the point: the same number, but for a future period, and the quality depends on how far ahead you ask. "Next week" and "next quarter" are different features with different accuracies, and saying which horizon you need is a product decision people routinely skip.

**Clustering** finds groups nobody named. It answers "what kinds of users do we have?" and never "what should this user see?". A clustering result is an input to strategy, and turning it into a screen requires a second decision about what each group gets.

**Recommendation** produces a ranked list for one person. The important property is that **there is no single right answer** - several lists are defensible - so it cannot be scored the way a classifier can, and it changes what the user does, which then changes the data it learns from. Pocketwise's plausible version is suggesting which recurring bills to add a reminder for.

**Anomaly detection** flags the unusual. It is tempting at Pocketwise because duplicates generated 520 tickets in November, and it is the shape with the sharpest trap: **unusual is not the same as wrong**. A user's first rent payment in a new city is highly unusual and entirely correct. Every anomaly feature needs a decision about what happens to a flagged item, because the flag on its own is an accusation.

### The same Pocketwise problem in four shapes

One request - "help users understand their spending" - can become any of these, and the choice is yours.

| Shape | The sentence on the screen | What being wrong costs | What you must decide |
|---|---|---|---|
| Classification | "Food and dining" | a tap to fix | the list of categories, and what shows when unsure |
| Regression | "about ₹18,400 this month" | a plan made on a bad number | the acceptable error, in rupees, per spend size |
| Forecasting | "you will be short by the 24th" | a warning that did not arrive, or arrived wrongly | the horizon, and what the user does with it |
| Anomaly detection | "this payment looks unusual" | an accusation about a correct transaction | what happens to a flagged item, and who sees it |

### Two shapes that look alike and are not

**Classification and anomaly detection** both end in a flag, and teams swap them without noticing. The difference is where the examples come from. A classifier needs examples of each answer, including the rare ones; Pocketwise has 42 Transfers rows and 20 Income rows in the 500-row eval sheet, which is thin but is something. Anomaly detection is used precisely when you cannot collect examples of the thing you want to find, so it learns what normal looks like and reports distance from it. If you have examples of the bad case, you almost always want a classifier, because it can be measured.

**Regression and classification** blur whenever somebody suggests "bands". "Will this user spend high, medium or low?" is a classifier that was a regression until a meeting. Bands are often the right product choice - they are easier to explain and easier to be nearly right about - but the decision belongs in writing, because once the model predicts a band, the underlying number is gone and the next request for "show the actual figure" is a rebuild.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A new request arrives | "Can we predict spending?" | "Which sentence does the user read, and is it a label, a number or a list?" |
| Deciding the categories | Take the ten we already have | Decide the ten deliberately, knowing every eval number is measured against them |
| Specifying a number prediction | "Within 10 per cent" | "Within ₹500 on monthly spend under ₹20,000; the per cent hides the small bills" |
| A forecast is requested | Agree, and ask engineering for a date | Ask for the horizon first, because one week and one quarter are different features |
| A clustering lands with five groups | Design a screen per group | Ask what we would do differently for each, then design for the ones with an answer |
| Anomaly detection is proposed | Build the detector | Write what happens to a flagged item before anyone builds the detector |

The honest row is the third. "Within 10 per cent" is a perfectly respectable criterion and will pass a review, which is why it is the dangerous one: a percentage spreads the error across spend sizes and quietly says that being ₹40 out on a ₹400 forecast is as bad as being ₹2,000 out on a ₹20,000 one. The rupee version is uglier and is the one you can defend to a user.

## Example

This fictional exchange is the Thursday review, with Shalini Iyer and Felix Noronha.

> **Felix Noronha:** I have mocked up the overspend warning. "You are on track to overspend by ₹4,200 this month."
>
> **Shalini Iyer:** What does the user do after reading it?
>
> **Felix:** Spend less?
>
> **Shalini:** Then it is a prediction about their finances that invites an action, and I need to know how wrong it can be. Is ₹4,200 a measurement or a guess?
>
> **You:** A guess, and the shape matters here. What Felix has drawn is a forecast: a number, for a period that has not finished. It is right on average and wrong for individuals, and the users it is most wrong about are the ones with irregular income, who are the ones the warning is for.
>
> **Shalini:** So the sentence asserts a figure we cannot stand behind.
>
> **Felix:** What if it does not give the number? "You are spending faster than usual this month."
>
> **You:** That is a different shape. It is a comparison against this user's own history, which is arithmetic, and the only guess in it is the word "usual". We can define usual in one sentence and show the working.
>
> **Shalini:** I can sign that. I cannot sign ₹4,200.
>
> **You:** Then the forecast stays out of the first release, and we revisit it when we can say how wrong it is, in rupees, for the people who need it most.

Notice what moved the decision. Shalini's question was not about models, and it reclassified the feature: an action-inviting number is a forecast and carries a forecast's obligations. Felix's second mock-up was not a smaller version of the first, it was a different shape with a different error - and the cheapest way to make a feature signable is usually to change what it claims rather than to improve how accurately it claims it.

## Common mistakes

- **Letting the shape be chosen by whoever builds first.** The shape decides what appears on screen and what counts as wrong, which makes it yours. Write the user-facing sentence in the brief and the shape follows from it.
- **Specifying a number prediction as a percentage.** Percentages hide which users the error lands on. State the tolerance in the unit the user reads, and state it per size of value where sizes vary.
- **Asking for a forecast without a horizon.** "Predict spending" is not a request anybody can build. Next week, this month and next quarter have different accuracies and different uses.
- **Treating a cluster as a segment.** A clustering tells you groups exist. Whether they are groups you should treat differently is a product judgement no algorithm makes for you.
- **Shipping an anomaly flag with no decision behind it.** The flag is a claim about one of a user's own transactions. If nothing happens to a flagged item except that it is marked, you have shipped an accusation.
- **Quietly turning a number into bands.** Bands are often right and are never free: the original number stops existing. Decide it in the open and record why.

## Try it

Dhruv Bhatia wants a feature that tells a Pocketwise user which of their recurring payments they could cancel to save money. He has a name for it and a slot in the April release.

Decide which of the six shapes this is, and write the one sentence you would put in the brief that fixes what the model predicts.

**Expected result:** as described, it is a **recommendation** - a ranked list of a user's own subscriptions - and that is the shape with no single right answer, which is exactly the problem, because "could cancel" is a judgement about someone's life rather than a fact about their data. The brief sentence that makes it buildable removes the judgement: **"for each recurring payment, predict whether the user has used the service in the last 60 days, from transaction data alone"**, which is a classification with a checkable answer, and the ranking becomes arithmetic on top of it. The product then shows what it knows and lets the user conclude, which is also the version Shalini can sign. If you answered "classification, cancel or keep", look again at who is being predicted: you would be building a model whose training labels are other people's cancellations, which teaches it that this user should do what similar users did. That may be true and it is not something you can defend to the one user it is wrong about.

### The prediction sentence

One sentence per model, written before anything is built. If you cannot complete it, the feature is not specified, whatever else is in the document.

```text
PREDICTION SENTENCE                              <feature>, <date>
================================================================================
For <the unit: one transaction / one user / one month>,
predict <the output>, which is a
      LABEL from this list: <the exact list>
      NUMBER in <unit>, acceptable error <value> at <size>, <value> at <size>
      RANKED LIST of <what>, <n> items
      FLAG meaning <the exact claim being made about the item>
from <the inputs we are allowed to use>,
where the right answer is defined by <whose judgement, or what observable event>,
over a horizon of <none / n days / n months>.
--------------------------------------------------------------------------------
THE SENTENCE THE USER READS   "<exact words on the screen>"
WHEN WE CANNOT ANSWER         "<exact words>"  decided by <name>
IF FLAGGED, WHAT HAPPENS      <the action>, seen by <whom>
```

## Recap

- Six shapes cover nearly every shipped feature: classification, regression, forecasting, clustering, recommendation and anomaly detection. The shape is a product decision because it decides what the screen says and what counts as wrong.
- Work backwards from the sentence a user reads. A label, a number, a ranked list and a flag are four different features even when they answer the same business question.
- State a number prediction's tolerance in the user's unit and per size of value; a percentage hides which users carry the error.
- Clustering produces findings, not screens; recommendation has no single right answer and changes the data it learns from; anomaly detection flags the unusual, which is not the same as the wrong.
- Pocketwise figures are illustrative. Before any build, complete one sentence: for this unit, predict this output, from these inputs, where right is defined by this, over this horizon.
