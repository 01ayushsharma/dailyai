> **Before you start:** read "The six rounds, and what each interviewer is actually testing" first; modules 1 and 8 are assumed. The worked answer uses Pocketwise's eval sheet, and Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

The AI judgement round is where an interviewer finds out whether you can be trusted with a model in production. The question is usually short - "how would you know this is good enough to ship?" - and the weak answers are of two kinds. One is a list of metric names recited without a decision attached. The other is a confident number pulled from nowhere: "I'd want 95 per cent accuracy." Both tell the interviewer that, faced with a real eval table and an engineering lead who wants a date, you would either stall or pick a bar that means nothing. This lesson works the question through with a real table so you can hear the depth that scores.

## The idea

**Good enough to ship** is a claim with four parts, and an interviewer wants to hear all four in about four minutes: the problem is feasible for a model at all, the data to judge it exists, the evaluation measures the errors that matter, and the risk of the remaining errors is one the business has agreed to carry. Miss one and the interviewer will ask about it; miss two and the round is lost.

### Feasibility: what the baseline already does

Start from what happens today, not from the model. If there is a baseline - a rule set, a human process, the current version - its numbers are the floor the model has to beat, and they often show which part of the problem needs a model at all. Saying "first I'd want the baseline" is the single most reliable opener in this round.

### Data: which cases, labelled by whom

Next, the sample. Who chose it, how many rows, how recent, labelled by someone who knows the domain, and whether it includes the users the average fails. This is the PM's part of evaluation (module 1): the sample is a statement about which users count.

### Evaluation: which error costs more

Then the measurement. Name the two kinds of wrong your feature can make - a wrong answer, and no answer - and say which costs the user more. That choice decides whether you care more about precision or recall (module 8), and you should say it in plain words before using either term.

### Risk: the bar and what sits below it

Finally, the **ship bar**: the threshold, agreed before the evaluation run, above which the feature goes to users and below which something else happens - a human review, a fallback, or no launch. A ship bar without a "below it" is half a decision. Say who agreed it, and that it was agreed before the result.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The first sentence | "I'd aim for 95 per cent accuracy" | "First I'd want the baseline and what it gets wrong" |
| Reading 72.4 per cent | "Not good enough, we need 90" | "72.4 per cent of 500 right overall, but 88.9 per cent of the 407 where a rule fires" |
| The sample | "We'd test on lots of data" | "500 hand-labelled transactions from one month, labelled by the two analysts who maintain the rules" |
| Precision or recall | Defines both correctly and stops | "A wrong category is worse than none here, because R6 left over one wrong figure" |
| Setting the bar | "Whatever the data scientist recommends" | "Tara chooses the method; I propose the bar and the sample, and we fix it before the run" |
| The interviewer asks "and if it's below?" | "We'd keep improving the model" | "Below the bar it says nothing and the old rule stands; per category, not overall" |

The precision row is the uncomfortable one. A candidate who defines precision and recall exactly is showing real knowledge, and many interviewers will nod. It is still the bad column because the definition is not a decision: the interviewer wants to hear which error you would trade for the other and why, in this product. One research quote with a reason beats a textbook definition.

## Example

This fictional exchange is a practice run of the AI judgement round. Tara Mukhopadhyay, Pocketwise's data scientist, is playing interviewer; you are answering about categorisation, as a course project.

> **Tara Mukhopadhyay:** How would you know the categoriser is good enough to ship?
>
> **You:** I'd start from the baseline. The rules get 362 of 500 right, 45 wrong and leave 93 with nothing. So 72.4 per cent right overall, but when a rule fires, 362 of 407, 88.9 per cent.
>
> **Tara:** You've said accuracy. Accuracy on what?
>
> **You:** On a November sample. And the overall number hides where it fails: Transfers to people is 15 right of 42, Income is none of 20. Most of the 93 blanks are there - 24 and 19.
>
> **Tara:** So you'd ship when the model beats 72.4?
>
> **You:** No. I'd set a bar per category, because a model that improves Food and dining and invents Income would beat 72.4 and be worse for the users who matter.
>
> **Tara:** Then you'll never ship. Ten bars, ten arguments.
>
> **You:** Fair. Three bars, then: one for the categories the rules nearly solve, one for Transfers, and Income stays with the rules, as the team agreed in the first month.
>
> **Tara:** And below the bar?
>
> **You:** The model says nothing and the rule's answer stands, so the floor is today's product.

Tara's pushback changed the answer twice. "Accuracy on what?" forced the sample and the breakdown into the open, which is where the marks are. "Ten bars, ten arguments" was a real objection, and the answer improved by grouping rather than defending: three bars match three kinds of category, and Income going back to rules shows you will take work away from the model when the evidence says so. Notice too that every figure was out of something and sat on its own row of the table.

## Common mistakes

- **Naming a bar with no source.** "95 per cent" from nowhere is worse than no number. Say what the bar is relative to - the baseline, a human, the cost of an error - and who agreed it.
- **Quoting one overall figure.** An average over ten categories hides the two where the product fails. Ask for the breakdown before judging.
- **Confusing the two denominators.** 72.4 per cent of all 500 and 88.9 per cent of the 407 where a rule fires are both true and mean different things. Say which one you are quoting.
- **Leaving out "no answer".** For many features, saying nothing is the safe failure. Count blanks separately from wrong answers.
- **Treating the bar as the data scientist's call.** The method is theirs; the bar and the sample are yours. Saying so is the clearest signal of seniority in this round.
- **Forgetting cost.** If below the bar means human review, say what that costs - at Pocketwise, ₹22 per flagged item from the cost sheet - and whether the business will pay it.

## Try it

In a mock interview you are shown a vendor's claim: "our categoriser is 94 per cent accurate on retail transactions". The interviewer asks whether you would ship it at Pocketwise. Decide what you say in your first two sentences.

**Expected result:** you neither accept nor reject the 94 per cent; you ask what it is out of and then propose the test that would settle it. Something like: "Ninety-four per cent of which transactions, labelled by whom? Before deciding, I'd run it on our own 500-row November sample and look at Transfers and Income separately, because those are where our users are failed today." If you said "yes, it beats our 72.4", you compared two numbers on different denominators from different samples. If you said "no, vendors always inflate numbers", you refused without evidence, which is the same mistake facing the other way.

### The ship-bar checklist

```text
                                         Any "is it good enough" question
- Baseline: what does today's system get right and wrong, on which sample?
- Sample: how many rows, from when, labelled by whom, including which users?
- Errors: wrong answer versus no answer - which costs this user more?
- Breakdown: which segments or categories does the average hide?
- Bar: what number, relative to what, agreed by whom, before which run?
- Below: what the user sees under the bar, and what that costs per item.
```

## Recap

- "Good enough to ship" has four parts - feasibility, data, evaluation and risk - and an interviewer listens for all four.
- Start from the baseline; its breakdown usually shows where a model is needed and where it is not.
- Every figure needs its denominator: at Pocketwise, 72.4 per cent of 500 and 88.9 per cent of 407 are both true.
- A bar is half a decision until you say what happens below it and who agreed it before the run.
- Pocketwise figures are illustrative.
