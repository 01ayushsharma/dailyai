> **Before you start:** read "Adoption, retention and trust - and the numbers that only look like progress" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Look at Plus conversion in Table 1: 5.7 per cent of monthly actives in September, 5.8 in October, 6.0 in November. Nothing shipped in those three months that touched it. Now imagine smart categorisation had launched to everyone on 1 November. The November slide would read "Plus conversion up to 6.0 per cent after launch", every word of it true, and it would credit the feature with a rise the product was already making on its own. When you cannot say what would have happened without the feature, any number that rose after launch can be claimed and any number that fell can be blamed on something else.

## The idea

The question underneath every attribution argument is the **counterfactual**: what the number would have been, over the same period, without the feature. You can never observe it for the same users, so every method in this lesson is a way of building a credible stand-in for it. The stronger the stand-in, the more you are allowed to say.

### The holdout: the stand-in you build on purpose

A **holdout** is a randomly chosen group of users kept without the feature after it has launched to everyone else, for a stated period, so that the difference between them and everyone else measures what the feature did. It is the same randomisation as the A/B test in module 9, with a different job. The A/B test decides whether to launch; the holdout keeps measuring after the decision, which is when the slow effects arrive - whether insights still change behaviour in month three, whether the novelty wore off, whether Plus conversion moved at all.

Size it in users and weeks, with a reason. Five per cent of 412,000 monthly actives is 20,600 users. Whether that is enough depends on the metric, which the experiment design kit in this module works through; what this lesson asks is that the holdout exists, is random, and has an end date written down before it starts, because a holdout with no end date becomes a group of users who quietly get a worse product forever.

### Difference-in-differences, in plain words

Sometimes there is no random group: the feature went to everyone, or to one platform first, or to one city. **Difference-in-differences** is comparing the change in the group that got the feature with the change, over the same period, in a comparable group that did not; whatever moved both groups - the season, a salary week, a competitor's campaign - cancels out, and the gap between the two changes is the estimate.

The Pocketwise base gives you the shape without any invented numbers. Across the whole base, Plus conversion rose 0.3 points from September to November with nothing launched. If the feature had gone to Android users only and their conversion rose over the next two months, the first question is how much iPhone users' conversion rose over the same two months. Only the Android rise above that is a candidate for the feature's effect.

The method rests on one assumption you must check, not assert: that the two groups were moving in parallel before the launch. Plot both for the three months before. If they were already diverging, the method credits the feature with a gap that was opening anyway.

### Your own baseline, and when you cannot attribute

**Benchmarking against your own baseline** means comparing a post-launch number with the same number's own recent range, not with a target or an industry figure. It is the weakest stand-in, because it assumes the world held still, and it is still far better than nothing: it is what stops you claiming a 0.3-point rise the product was making anyway. It fails completely when the world moves - a new competitor, a change in what users expect - and the Case File in this module is about exactly that.

When none of these is available, say so in words that survive scrutiny: "associated with, not shown to have caused", the size of the rise, the pre-launch trend beside it, and the test that would settle it next time. That sentence costs you a little credit now and protects every number you report afterwards.

> **For technical readers.** Checking an experiment's result every day and stopping the first day it looks significant inflates the false-positive rate well above the 5 per cent the test was designed for, because each look is another chance for noise to cross the line. The PM's decision this changes: the duration and the decision rule are written before the data arrives, and nobody stops early on a good-looking day unless the plan named that stopping rule in advance.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Launch plan reaches full rollout | Ship to 100 per cent; the A/B test is over. | Keep 5 per cent as a holdout until a written end date. |
| A guardrail improves after launch | "The feature lifted conversion too." | "Conversion rose; the holdout rose by this much; the gap is the claim." |
| Feature went to one platform first | Compare that platform before and after. | Compare its change with the other platform's change over the same weeks. |
| Pre-launch trends were not parallel | Run difference-in-differences anyway. | Say the comparison is unusable and why. |
| No comparison group exists | Credit the feature with the rise. | "Associated with, not shown to cause", with the prior trend beside it. |
| A board member asks for one number | Give the raw post-launch rise. | Give the rise above the holdout, with its range. |

The third row looks like the careful choice in both columns: a before-and-after comparison on the platform that got the feature is real data, measured properly. It is the dishonest one, because it answers "did the number move?" when the question was "did the feature move it?". Only the second column carries a stand-in for the counterfactual.

## Example

This fictional exchange is the rollout review before the 50 per cent stage, with Rukmini Deshpande, the CEO.

> **You:** When we go to 100 per cent I want 5 per cent held back. About 20,600 users stay on the pattern table.
>
> **Rukmini Deshpande:** For how long? I'm not telling twenty thousand people they get the worse product indefinitely so we can make a chart.
>
> **You:** Twelve weeks. That covers the retention window and two billing cycles for Plus.
>
> **Rukmini:** Twelve weeks is a quarter. What do I lose if it's six?
>
> **You:** The thirty-day retention read for anyone who joins after week two, and the second Plus renewal.
>
> **Rukmini:** Then hold back new sign-ups only, after the first six weeks. Existing users get it at six weeks, new ones are held for the rest.
>
> **You:** That works for retention, which is a new-user number anyway. Conversion I'll report as associated, not proven, for existing users. I'll write that down now, before we see it.
>
> **Rukmini:** Give me the date the holdout ends and I'll sign it.

Rukmini's objection was about fairness to users and it was right; a holdout is a cost borne by real people. The move that worked was naming what each week of holdout bought, so she could trade weeks for evidence knowingly, and then writing the weaker claim for conversion in advance rather than discovering it later.

## Common mistakes

- **Comparing after with before.** The base was already moving; a before-and-after number includes the world's change. Compare against a group over the same period.
- **Ending the experiment at the launch decision.** The slow effects arrive after it. Keep a holdout with a written end date.
- **Running difference-in-differences on groups that were already diverging.** Check the pre-launch trend first and say so if it fails.
- **Stopping the test on a good day.** Write the duration and the decision rule before the data, and keep to them.
- **Hiding a non-attribution.** "Associated with" said plainly is credible; a quiet claim that is later undone costs every future number.

## Try it

Categorisation went to all users in February with no holdout because of a deadline. In April, Dhruv's slide says 30-day retention of new users is now above every month in Table 1 "because of the model". Decide what you say about that claim, and what you do next.

**Expected result:** you say the rise is associated with the launch and not shown to be caused by it, and you put the pre-launch range beside it: 31, 31 and 32 per cent from September to November, which already moved a point with nothing shipped. Then you create a comparison going forward, the cheapest being a holdout of new sign-ups for one retention window, with an end date. If you reached "the rise is bigger than the old range, so it must be the model", you have benchmarked against your own baseline and assumed the world held still; nothing in the data rules out anything else that changed between November and April.

### The attribution statement

```text
                                                 <metric>, <period>
WHAT MOVED       <metric>  from <value>  to <value>  (<denominator>)
STAND-IN USED    holdout | difference-in-differences | own baseline | none
STAND-IN MOVED   <value over the same period, or "not available">
CLAIM            <the gap, with its range>   or   "associated, not shown"
CHECKS           parallel pre-trend: <yes / no / n/a>   stopped as planned: <yes / no>
NEXT TEST        <group, size, end date> that would settle it
```

## Recap

- Every attribution claim needs a stand-in for the counterfactual: what would have happened without the feature over the same period.
- A holdout is the strongest stand-in after launch; it needs a reason for its size and a written end date.
- Difference-in-differences compares changes between groups, and only works if they were moving in parallel before.
- When you cannot attribute, say "associated with, not shown to cause", with the prior trend beside the number.
- The Pocketwise figures are illustrative.
