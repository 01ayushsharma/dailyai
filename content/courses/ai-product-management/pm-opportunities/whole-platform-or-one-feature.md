> **Before you start:** read "Nine capabilities, and the problem shape each one fits" first. No maths and no code. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Rukmini Deshpande has told two investors that Pocketwise is an AI company now. That sentence is cheap to say and expensive to be. It commits the company to a different kind of bet from the one you are actually proposing, and the difference shows up on the first Friday the model behaves badly.

If the categoriser is wrong that Friday, Pocketwise shows the wrong category and 74,000 people a month do what they already do, which is tap twice. If an AI company's model is wrong that Friday, there is nothing underneath it. Same technology, same team, same vendor bill, two completely different companies. Telling which one you are proposing is not a question of ambition, and it changes the team you need, the moat you can claim and what you are allowed to promise.

## The idea

### The removal test

Take the model out of the product and look at what is left.

**Feature-level AI** means the product still does its job without the model, worse. Remove Pocketwise's categoriser and every transaction reads Uncategorised, which is bad, and the spending tracker, the bill reminders and the savings goals all still work. The model made an existing job better.

**Platform-level AI** means that when you take the model out there is nothing left to use. An app whose entire promise is "ask anything about your money" has no degraded mode; the model is the product, and the rest is a login screen.

The test takes a minute and it settles arguments, because nobody can answer "what is left?" with a vision statement.

### What actually changes between them

| | Feature-level | Platform-level |
|---|---|---|
| The size of the bet | a quarter of one team | the company |
| What failure costs you | a worse feature and some tickets | no product that day |
| Where the moat is | the workflow around it and the corrections it produces | the model and its data, which must be hard for someone else to assemble |
| Rollback | turn the flag off, the old path is still there | there is no old path to turn back to |
| Who you must convince | your own team, once | the market, continuously |
| What the price covers | an existing price, with a new cost behind it | the model's cost plus whatever margin the market allows |

The right-hand column is not a more ambitious version of the left. It is a different company with different hiring, different funding and a different conversation about gross margin, and module 11 is where that conversation gets its numbers.

### The accidental platform

Most teams never decide to build platform-level AI. They arrive at it on the day a model acquires its **second consumer**.

Pocketwise's categoriser is a feature today. The spending-insights feature needs categories to compute "your food spend is 38 per cent above your own three-month average". Ask Pocketwise needs them to answer "how much did I spend on fuel last quarter?". The moment the second feature calls it, the categoriser has stopped being a feature and become an internal platform, whatever anyone calls it - because changing it now changes three things at once, and only one of them has your attention.

<figure class="diagram">
<svg viewBox="0 0 760 232" role="img" aria-labelledby="pf-t pf-d">
<title id="pf-t">When a model acquires a second consumer</title><desc id="pf-d">Three product features sit in a row across the top: smart categorisation, spending insights, and Ask Pocketwise. All three draw a line down to a single shared box at the bottom labelled the categorisation model. A horizontal dashed line sits between the features and the model, labelled the contract: what it promises, what it returns when unsure, and which version is live. The caption under the model notes that one change to it reaches all three features at once, which is why the line has to be written down before the second feature connects.</desc>
<rect class="d-box" x="24" y="24" width="220" height="52" rx="8"/>
<text class="d-txt" x="134" y="46">SMART CATEGORISATION</text>
<text class="d-sub" x="134" y="64">shipped first</text>
<rect class="d-box" x="270" y="24" width="220" height="52" rx="8"/>
<text class="d-txt" x="380" y="46">SPENDING INSIGHTS</text>
<text class="d-sub" x="380" y="64">second consumer</text>
<rect class="d-box" x="516" y="24" width="220" height="52" rx="8"/>
<text class="d-txt" x="626" y="46">ASK POCKETWISE</text>
<text class="d-sub" x="626" y="64">third consumer</text>
<line class="d-line" x1="134" y1="76" x2="134" y2="118"/>
<line class="d-line" x1="380" y1="76" x2="380" y2="118"/>
<line class="d-line" x1="626" y1="76" x2="626" y2="118"/>
<line class="d-line dash" x1="24" y1="122" x2="736" y2="122"/>
<text class="d-label" x="24" y="140">THE CONTRACT: what it promises, what it returns when unsure, which version is live</text>
<rect class="d-box alt" x="190" y="152" width="380" height="56" rx="8"/>
<text class="d-txt" x="380" y="176">THE CATEGORISATION MODEL</text>
<text class="d-sub" x="380" y="194">one change here reaches all three features at once</text>
</svg>
</figure>

The second consumer is the moment to act, not the third. What it needs is small and boring: a named owner, a version, and a written statement of what the model promises and what it returns when it is unsure. Without those, the first retrain is an incident in two features nobody warned.

### Telling an ambition from a bet

"Could this be a platform?" is almost always answered yes, and the answer is worthless. Three questions are worth asking instead, and all three are about the present.

- **Does a second product team already want it?** Internal demand you did not create is the only honest early signal.
- **Would the data still be ours?** Pocketwise's moat, if it has one, is 541,000 user corrections a month. Module 1's suitability sheet scored consent for training use at 1 and not 2, with Shalini Iyer to confirm, and that open item is a platform question long before it is a feature question.
- **What would we have to stop doing?** A platform bet is funded out of the same engineers who were going to fix the 940 missing-transaction tickets. Name what loses.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini tells investors we are an AI company | Correct her in the room | Ask which of the two bets she has promised, then write down what each would cost |
| Insights wants to call the categoriser | Expose it, note the dependency in a ticket | Write the contract and the version policy before the second consumer ships |
| The categoriser is retrained | Tell the team that owns it | Tell everyone whose feature changes, with what moved and what did not |
| Deciding whether to sell the model externally | Price it per call and see who buys | Establish first whether consent covers it, and who has to agree before anything changes |
| An investor asks about the moat | "Our model" | "The corrections. Here is the monthly volume and here is who owns them" |
| Scoping the first AI feature | Build the shared service now, use it later | Build the feature; build the service on the day a second team needs it |

The honest row is the last one, because both columns describe something real. Building the shared service up front is genuinely cheaper than retrofitting it, and it is still the wrong move, because most first features do not get a second consumer and the shared service becomes an unused abstraction that every later change has to respect.

## Example

This fictional exchange is a sprint planning session, with Arjun Velayudhan.

> **You:** Insights needs categories. Can it call the categoriser directly?

> **Arjun Velayudhan:** It can. Then I cannot change the categoriser.

> **You:** You can change it. You tell me first.

> **Arjun:** That is not what happens. Today I retrain it, your eval sheet moves by half a point and we ship. Once insights reads it, a change in how Transfers behave moves a sentence on a screen Felix designed, and nobody finds out until a user writes in.

> **You:** So what do you want?

> **Arjun:** Two things written down. What the categoriser promises - the ten categories, and what it returns when it is not confident - and a version number that does not change silently. Then I can change it as often as you like.

> **You:** And if insights wants an eleventh category?

> **Arjun:** Then that is a conversation with both features in the room, which is my point.

> **You:** Agreed. The contract goes in before insights ships, and Felix is in the room for category changes.

That exchange cost ten minutes and bought the thing most teams pay for later with an incident. Arjun's objection was not about architecture; it was that a shared model turns a private decision into a public one, and the useful response was to make it public on purpose rather than by accident.

## Common mistakes

- **Answering "feature or platform" with ambition.** The removal test is a fact about today's product. Ask what is left when the model is gone, and let the answer be boring.
- **Letting the second consumer connect without a contract.** The day two features read one model, every retrain is a change to both. A page naming the owner, the version and the unsure-case behaviour prevents most of what follows.
- **Claiming the model as the moat.** The model is the part a competitor can buy. The corrections, the workflow and the permission to use them are the parts they cannot, and only one of those three is settled at Pocketwise.
- **Building the shared service before anyone shares it.** A platform with one consumer is a feature with extra meetings, and the abstraction will be wrong in the way that only the second real consumer could have told you.
- **Pricing a platform bet like a feature.** A feature carries its cost inside an existing price. A platform's price has to cover the model, the serving and the people who keep it current, which is a different business and not a line item.
- **Forgetting that platform-level means no degraded mode.** If your answer to "what happens when the model is down" is "the product is down", that has to be said out loud before the bet is made, not during the first outage.

## Try it

Dhruv Bhatia proposes selling Pocketwise's categoriser to three other fintech apps as a paid API, on the grounds that it will be built anyway and the marginal cost per call is about ₹0.0030.

Decide whether to pursue it, and name the two facts you would establish before anyone writes a line of it.

**Expected result:** the cost argument is sound and is not what decides this. Two facts come first. **Consent**: the corrections that make the model good are users' data, and module 1's suitability sheet scored consent at 1 of 2 for training the model for Pocketwise's own use, with Shalini Iyer still to confirm; using it to serve other companies is a different question that has not been asked, and it goes to her by name with a date. **Reversibility**: an external customer removes your freedom to retrain, because their product breaks on your improvement, and the version contract you can renegotiate internally in a planning session becomes a commercial agreement. So the answer is not "no" and it is certainly not "yes, it is just an API" - it is that this is a platform bet wearing a feature's costing, and it does not get decided by the person who would build it. If you reached "yes, the margin is excellent", notice that you priced the call and not the loss of the ability to change the thing you are selling.

### The dependency contract

Fill this in on the day a model acquires its second consumer, and not before. One page, and it is the cheapest page in this course.

```text
MODEL DEPENDENCY CONTRACT              <model>, v<n>, <date>
================================================================================
OWNER            <one named person>      CONSUMERS  <feature>, <feature>
WHAT IT RETURNS  <the exact set of possible answers, or the unit and range>
WHEN UNSURE      <the exact value returned, and what each consumer must show>
NEVER RETURNS    <the answers that are out of bounds, and why>
--------------------------------------------------------------------------------
VERSION POLICY   <what counts as a change that needs a new version number>
BEFORE A CHANGE  <who is told, how many days ahead, what they are given>
AFTER A CHANGE   <which numbers are re-measured, by whom, on which sample>
--------------------------------------------------------------------------------
ADDING A CONSUMER   <who agrees, and what the new consumer must state it needs>
CHANGING THE OUTPUT SET   <who is in the room; assume every consumer is affected>
IF IT IS UNAVAILABLE      <what each consumer shows the user. Name it per
                           consumer - "it degrades" is not an answer>
```

## Recap

- The removal test decides it: take the model out, and if the product still does its job worse, it is feature-level AI; if nothing is left to use, it is platform-level AI.
- The two differ in the size of the bet, where the moat sits, whether rollback exists and what the price has to cover. A platform bet is not a larger feature, and it is funded out of work you will have to name and stop.
- Most teams become a platform by accident, on the day a model gets its second consumer. Write the owner, the version and the unsure-case behaviour then, not on the day of the first incident.
- Pocketwise's figures are illustrative. Its categoriser is feature-level today and acquires its second consumer the moment spending insights calls it, which is in the same release.
- A model is rarely a moat on its own. At Pocketwise the candidate moat is 541,000 corrections a month, and whether they may be used is an open item with a named owner, not a settled fact.
