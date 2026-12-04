> **Before you start:** read "The AI judgement round, answered out loud" first; modules 9 and 10 are assumed. The worked answers use Pocketwise's analytics table, and Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

The metrics round and the execution round are often run back to back, by different people, and candidates treat them as unrelated. They are the same skill seen from two sides. A metric you choose before launch is the alarm you will hear after it; if you choose badly in the first round, the second round's "quality dropped" question has no good answer because you would not have noticed. Interviewers know this, and the strongest candidates use the same small set of numbers in both rounds. This lesson works one question of each kind, aloud, with the trade-offs named.

## The idea

Both rounds reward the same habit: say the decision a number would change before you name the number.

### The metric-definition question

Asked: "How would you measure whether smart categorisation is working?" A strong answer has three layers. The **success metric** is the one number that moves if the feature does its job for the user. The **guardrail metric** is the number that would catch the feature doing harm while the success metric looks fine (module 10). The **diagnostic metrics** are the few you would look at when either of those moves and you need to know why. Name one success metric, one or two guardrails, and say that diagnostics exist without listing twenty.

The worked answer, in prose:

"The user's job is to see where their money went without fixing it by hand. So the success metric is manual recategorisations per transaction seen. In November that was 541,000 of 24,300,000, about 2.2 per cent of transactions. If categorisation works, that falls. I'd prefer it to the uncategorised share, 4.5 million of 24.3 million or 18.5 per cent, because a model can drive blanks to zero by guessing, and a wrong guess is worse than a blank. That is also why the guardrail is the 'wrong category' ticket theme - 1,180 of November's 6,610 tickets - and the share of monthly actives who correct anything at all, 74,000 of 412,000, 18 per cent. If blanks fall and corrections rise, the model is filling gaps with errors. I would not use Plus conversion as the success metric: it is too far downstream and too many other things move it. It is something I'd watch, not something I'd claim."

### The execution question

Asked: "Two weeks after launch, quality dropped. What do you do?" The interviewer is scoring order of operations. A strong answer runs four steps.

**Confirm.** Which metric says quality dropped, by how much against what baseline, and since when. A drop reported in a chat message is a hypothesis.

**Locate.** Split it: by category, by bank, by app version, by date. A drop concentrated in one place has one cause; a drop spread evenly usually means the measurement changed.

**Find the change.** Something changed on the date the drop started: the model version, the prompt, the input data, the user mix, or the way the metric is counted. List them and check each against the date (module 9).

**Decide, then explain.** If the cause is in the model, use the fallback the spec already has: below the bar, the rules answer. If the cause is upstream - a bank changed how merchant names appear on statements - rolling back the model fixes nothing, and the fix is in the pipeline. Then tell the people affected, with the number and the next check date.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing a success metric | "Engagement with the categories screen" | "Manual recategorisations per transaction seen, 541,000 of 24.3 million in November" |
| Choosing a guardrail | None, because the success metric "covers it" | "Wrong-category tickets, 1,180 of 6,610, and the share of actives who correct anything" |
| Asked about revenue | "Plus conversion is the North Star" | "Plus conversion is downstream; I'd watch it, not claim it" |
| Hearing "quality dropped" | "I'd retrain the model" | "Which number, against what, since when?" |
| Finding the cause | Assume the model | Check every change on that date, including the input data and the metric itself |
| A senior asks for a fix today | Roll back to look decisive | Switch the affected category to rules, keep the rest, and name the next check date |

The last row is the hard one. Rolling everything back is safe, quick and easy to explain, and a senior under pressure may prefer it. It sits on the bad side here because the location step has already shown the drop is in one place: rolling back every category throws away the categories that are working and teaches the organisation that any wobble means retreat. If you have not located the drop, the full rollback is the honest call.

## Example

This fictional exchange is a mock metrics round. Dhruv Bhatia, head of growth, is playing interviewer, and he plays it the way he argues.

> **Dhruv Bhatia:** Your success metric is corrections going down. Nobody on the board cares about corrections. Why not Plus conversion?
>
> **You:** Because conversion moves for pricing, for campaigns, for the season. If it rises, I can't say categorisation did it.
>
> **Dhruv:** Then you're measuring something nobody pays for.
>
> **You:** R5 told us people pay for work removed. Corrections are the work.
>
> **Dhruv:** That's one interview. Give me a number I can take upstairs.
>
> **You:** Then I'd run the launch with a holdout and report conversion for both groups as a secondary result, with the caveat that it may not move in a quarter.
>
> **Dhruv:** And if it doesn't move?
>
> **You:** The feature can still be working. I'd say so, and show the correction rate for the two groups next to it.

Dhruv's pushback was legitimate: a success metric nobody upstairs recognises is a hard sell. The answer moved without giving up the point. Corrections stayed the success metric; conversion came in as a secondary result measured properly against a holdout, which is the only way it could be attributed at all (module 10). And you said in advance what a flat conversion number would mean, so it cannot be used against the feature later.

## Common mistakes

- **Listing every metric you can think of.** The interviewer hears no judgement. One success metric, one or two guardrails, and the decision each would change.
- **Choosing a metric the model can game.** Fewer blanks can mean more wrong guesses. Pair any metric a model could improve by guessing with a guardrail that catches the guesses.
- **Claiming revenue for a feature.** Downstream metrics are moved by too many things. Measure them against a holdout or call them context.
- **Fixing before locating.** "I'd retrain" before you know where the drop is shows the habit the execution round exists to catch.
- **Forgetting the metric can be the cause.** A changed tracking event or a new definition produces a "drop" with no change in quality. Check it first; it is the cheapest check.
- **Ending without a communication step.** An execution answer finishes with who you tell, what number you give them, and when you will look again.

## Try it

In a mock execution round you are told: "A week after the categoriser launched, the 'wrong category' ticket theme doubled, but manual recategorisations per transaction are flat." Decide what you check first.

**Expected result:** check whether something other than quality changed, starting with the support side, because the two numbers disagree. If the model were worse, corrections would rise with tickets. Flat corrections with doubled tickets points to something about how tickets are raised or tagged: a new in-app "report a problem" link at launch, a change in how support classifies tickets, or users writing in to ask what the new labels mean. If you reached "roll back the model", you acted on one number while the other contradicted it. If you reached "ignore the tickets, corrections are the success metric", you dismissed a guardrail, which is what guardrails are there to prevent.

### The two-number rule

```text
                                           Metrics and execution, any feature
Before launch:
  - Success: the one number that moves if the user's job gets easier.
  - Guardrail: the number that moves if the feature does harm while
    success looks fine. Pair any number a model can game with one.
  - For each: what I will do if it moves, written down now.
After launch, when something moves:
  - Confirm: which number, against what baseline, since when.
  - Locate: split by segment, version and date before naming a cause.
  - If success and guardrail disagree, suspect measurement first.
  - Decide the smallest reversal that covers the located drop.
  - Tell the affected owners the number and the next check date.
```

## Recap

- The metric you choose before launch is the alarm you hear after it; the two rounds test the same judgement from two sides.
- Name one success metric and one or two guardrails, and pair any number a model can game with one that catches the gaming.
- In execution, confirm, locate and find the change before choosing a fix; the cause is not always the model.
- Downstream revenue metrics are reported against a holdout or as context, never claimed.
- Pocketwise figures are illustrative.
