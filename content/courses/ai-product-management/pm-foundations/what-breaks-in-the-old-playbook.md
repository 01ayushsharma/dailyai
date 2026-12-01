> **Before you start:** this lesson assumes you have shipped software before, as a PM, founder, designer or engineer. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Nothing about your old job becomes useless. Six specific habits become actively misleading, and the trouble is that each keeps working for a while. The estimate holds for the first sprint. The QA sign-off passes. The roadmap commitment looks fine in January. They break where the feature meets real users, which is the most expensive place to discover anything. This lesson names the six and gives you the replacement for each, so you install it in week one rather than in the incident review.

## The idea

### 1. The estimate becomes a budget for finding out

Old habit: break the work down, size it, add a buffer, commit to a date. It works because the uncertainty is in how long known work takes.

What breaks: for a first model feature, nobody knows whether the thing is possible at a quality worth shipping. Arjun cannot tell you how long it takes to reach 90 per cent on Pocketwise categorisation, because the honest answer is that it might be two weeks or it might not be reachable with the data you have. An estimate forces him to invent a number, which you put in a roadmap, which the board then hears.

The replacement: **time-box the question, not the build.** "Tara has two weeks and the 500-row sample; at the end she tells us the best score she reached and what blocked it. Then we estimate the build." You have committed money and a date to *a decision*, which is forecastable, instead of to a result, which is not.

### 2. Sign-off becomes a threshold

Old habit: QA tests it, QA signs it off, it ships. The gate is binary and someone else holds it.

What breaks: there is no state in which a model passes. There is a score, and it moves. Hand a model feature to a pass/fail process and you get one of two outcomes - a green tick that means nothing because twenty test cases passed, or a stream of individually valid bug reports that are not bugs, they are the error rate.

The replacement: **a number, a sample and a rule agreed before anyone sees the result.** "At least 90 per cent on the 500-row sample, no category below 70, and a drop of more than two points against the previous version blocks the release." Notice who holds that gate now. Not QA. You, with Tara, because the trade between categories is a product decision.

### 3. "Done" becomes "monitored"

Old habit: the feature ships, the ticket closes, the team moves on. The code does not change by itself.

What breaks: a model's quality decays without anybody touching it, because the world it learned from moves. New merchants appear; a bank changes its transaction description format and overnight a chunk of Pocketwise's input looks unlike anything the model learned on. This is **drift**, and it is the commonest way an AI feature quietly stops working - quietly, because nothing errors.

The replacement: **every AI feature ships with a named owner and a number they look at weekly, for as long as it is live.** If you cannot name the person and the number, it is not ready to ship, however good the evaluation was.

### 4. Gross margin becomes variable

Old habit: build it once, serve it to a million people, and the millionth user costs close to nothing. This assumption sits underneath almost every software business plan.

What breaks: an AI feature costs money every time somebody uses it. At our illustrative prices one Ask Pocketwise answer costs about ₹0.94, so a Plus subscriber paying ₹149 who asks 60 questions costs ₹56 in model calls alone. Your most engaged users are now your least profitable, which inverts an instinct that has served you for your whole career.

The replacement: **know the cost per use before you design the interaction.** The design decision and the economics are one decision - whether the answer streams, whether it re-reads the whole history each time, whether the free tier has a limit. Module 11 does the arithmetic; the habit to install now is asking "what does one of these cost?" in the first design review rather than the first board review.

### 5. The roadmap commitment becomes a conditional

Old habit: the quarterly roadmap lists features and dates, and the organisation plans around it.

What breaks: you cannot commit to shipping something whose feasibility is not established, and doing it anyway loses a product team its credibility in two moves - first the slip, then the shipped-anyway version that is not good enough.

The replacement: **put the decision on the roadmap, not the feature.** "By 15 February we will know whether smart categorisation can beat 90 per cent, and we will have told you." Rukmini can plan around that. She cannot plan around a date you privately know is a coin flip, and she will be far angrier about the March slip than the February uncertainty, because in February she can still change what she tells people.

### 6. User trust becomes a budget you spend

Old habit: trust grows with reliability, and a bug costs a little of it until you fix it.

What breaks: trust in a probabilistic feature is not proportional to its error rate. R3 in our research notes says "I trust the total, I do not trust the breakdown" - the totals are arithmetic, the breakdown is guessed, and one visible wrong guess coloured the whole feature. R6 left after a single wrong figure and still remembered it a year later.

The replacement: **treat trust as a finite budget per user and spend it where the error is cheap.** This is the real reason categorisation ships before Ask Pocketwise. A wrong category costs a tap and spends almost nothing. A confidently wrong number about someone's savings spends the lot, and being right nine times afterwards does not refund it.

### The six, as a table

| The old habit | What it becomes | The question that replaces it |
|---|---|---|
| Estimate the build | Budget the finding-out | "What do we get to know by what date, for what cost?" |
| QA signs it off | A threshold you hold | "What score, on which sample, and what blocks the release?" |
| Done means shipped | Done means monitored | "Who looks at which number, how often, for how long?" |
| Fixed cost of goods | Cost per use | "What does one of these cost, and who are our most expensive users?" |
| Commit to the feature | Commit to the decision | "What will we know by then, even if the answer is no?" |
| Trust grows with uptime | Trust is spent per error | "What does one wrong answer cost this user, and can they undo it?" |

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini asks for a date in the board deck | Give the engineering estimate with a buffer | Give the date you will *know*, and say what happens in both outcomes |
| A model version is ready | QA runs the regression suite and signs off | You re-run the evaluation and compare against the agreed threshold |
| Three months after launch | The team is on the next thing | One named person reviews the weekly quality and cost numbers |
| Designing the assistant's answer | Decide the interaction, then cost it | Price one answer in the same meeting that decides what it contains |
| Writing the quarterly plan | "Ship Ask Pocketwise in Q2" | "Decide by 10 April whether Ask Pocketwise is shippable, with the eval result" |
| A user reports a wrong category | Log it as a bug | Check whether it is inside the measured error rate or outside it, and say which |

The uncomfortable row is the last one. Logging it as a bug feels responsive and is how a team ends up with fifty tickets that are all just the error rate. Checking first is slower per ticket and is the only way to tell a real regression from the thing you already agreed to ship.

## Example

This fictional exchange is the Pocketwise quarterly planning meeting, in December.

> **Rukmini Deshpande:** I need the Q1 roadmap today. Put smart categorisation in February.
>
> **You:** I can put a February date in, and I want to be honest that it would be invented. We have not yet established that a model beats the pattern table on our own data.
>
> **Dhruv Bhatia:** Everyone's categoriser works. It is a solved problem.
>
> **You:** Everyone's categoriser works on their data. Ours has 42 Transfers rows in a 500-row sample and the rules get 15 of them. If a model cannot do better than that either, then part of this feature is not a model feature and we should find that out in January rather than in March.
>
> **Rukmini:** So what goes in the deck?
>
> **You:** Two lines. "By 7 February: the measured answer on whether a model beats 72.4 per cent, with the per-category breakdown." And "subject to that: ship to a first slice of users by 14 March." If the February answer is no, you still have six weeks of Q1 and you hear it from me rather than from a slip.
>
> **Dhruv:** That is a roadmap with a maybe in it.
>
> **You:** It is a roadmap with the maybe written down. The alternative is a roadmap with the maybe hidden, and we both know which one of those gets discovered in week nine.

Three things to notice. The number you brought - 15 of 42 - did the work, and it came from the eval sheet rather than from an argument. You offered a dated deliverable in both branches, so "no" is still a result the business can use. And you did not win Dhruv over; you made the disagreement explicit and dated, which is usually the best available outcome in a planning meeting.

## Common mistakes

- **Keeping the old sprint ritual and hoping.** Estimating a model's quality in story points produces a meaningless number that becomes a commitment. Separate the research spike from the build.
- **Letting QA own the quality gate.** They will apply the tool they have, which is pass/fail, and it does not fit. Move the gate to an evaluation you and the data scientist own, and give QA the parts that *are* deterministic - the gate logic, the fallbacks, the interface.
- **Shipping without a named monitor.** "The team will keep an eye on it" means nobody. Drift is slow and silent, and the first signal is usually a ticket volume you notice two months late.
- **Designing first and costing later.** Once the interaction is designed and demoed, changing it to fit the economics looks like a downgrade. Price it in the first design review, when it is just a constraint.
- **Hiding uncertainty to look confident.** Uncertainty stated in December is leadership. The same uncertainty discovered in March costs you the benefit of the doubt on the next thing.
- **Spending the trust budget on the demo feature.** The most impressive feature usually has the highest error cost. Ship the boring one first and bank the goodwill.

## Try it

Pocketwise has shipped smart categorisation. It is at 91 per cent on the evaluation sample. Six weeks later, support tickets about wrong categories have risen from 1,180 a month to 1,520, and nobody has changed the model.

Decide which of the six habits failed, and write the single sentence you would send to Arjun and Tara.

**Expected result:** habit three - done means monitored - failed, and the evidence is that the support queue found it rather than a dashboard. The sentence should ask for a measurement, not a cause: "please re-run the 500-row evaluation against transactions from the last two weeks, and tell me whether the score has dropped and in which categories." Notice what it refuses to do. It does not ask why, because a cause offered before a measurement is a guess, and it does not assume the model got worse - rising tickets with an unchanged score means the *input* changed, which is drift and a different fix. If your answer was to roll back, count the cost: you return to 72.4 per cent, generate a second wave of complaints from users whose categories were right, and still do not know what happened.

### The six-habit audit

Run this over any AI feature before it reaches a planning meeting. Any blank line is a decision nobody has made.

```text
SIX-HABIT AUDIT                                  <feature>, <date>
================================================================================
1 FINDING OUT      question: <the one thing we do not know>
                   time-box: <n weeks>   who: <name>   answer due: <date>
2 THE GATE         <metric> >= <value> on <sample>; floor <slice> >= <value>;
                   blocks release if <the drop>.  Held by: <name, not QA>
3 AFTER LAUNCH     owner: <name>   number: <metric>   cadence: <weekly?>
                   reviewed until: <date, or "while it is live">
4 COST PER USE     ₹<x> per <unit>; our heaviest 5% of users cost ₹<y>/month
5 THE COMMITMENT   "By <date> we will know <what>."  Plan if the answer is no:
                   <what the business does instead>
6 TRUST            worst wrong answer: <the specific output>
                   user can undo it in: <n taps / cannot>
                   if "cannot": the model is not the last word. Gate it.
```

## Recap

- Six habits stop working: estimating the build, QA sign-off, "done", fixed gross margin, feature commitments, and trust as a function of uptime. Each works long enough to be dangerous.
- Time-box the question rather than estimating the build, and put the **decision date** on the roadmap rather than the feature date.
- The quality gate moves from QA to you and the data scientist: a score, a named sample, a per-slice floor and an agreed rule for what blocks a release.
- An AI feature is never done. It ships with a named owner and a weekly number, or it does not ship.
- Cost moves with usage, so your heaviest users are your least profitable; trust is a finite budget per user, so spend it where a wrong answer costs a tap.
