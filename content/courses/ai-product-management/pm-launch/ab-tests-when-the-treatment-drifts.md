> **Before you start:** read "Shadow, canary, staged and flagged: four ways to let users in" first; module 10 owns experiment design in general, and this lesson covers what changes when the thing under test is a model. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Five days into the categorisation test, Dhruv Bhatia sends a screenshot: the treatment group is correcting fewer categories than the control group, and he wants to call it. It might be a win. It might also be a group that has stopped bothering - R1 fixed categories for two months and then gave up, and a user who has given up corrects nothing. A third possibility is that the model provider changed something on day three and the first half of the test measured a different model from the second. An A/B test of a deterministic button tests one fixed thing. An A/B test of a model tests something that can move under you, on a metric users can stop producing.

## The idea

An **A/B test** shows the new behaviour to a randomly chosen group (the **treatment**) and the old behaviour to another (the **control**), and compares a metric agreed in advance. The design principles belong to module 10. Four decisions change when the treatment is a model, and they are yours.

### What you randomise

Randomise **users**, not transactions or requests. If one user's list mixes model categories and pattern-table categories, their corrections tell you nothing clean about either, and their trust - the thing R6 shows can be lost over one wrong figure - is a property of the person, not the transaction. Then hold the assignment fixed for the whole test: a user who moves between groups contaminates both.

For Pocketwise, a 10 per cent treatment group is 412,000 x 10 / 100 = 41,200 active users, with the rest as control or a matched 41,200 held back. How many users you need to detect a given difference is a calculation module 10 teaches and Tara Mukhopadhyay runs; your decision is what difference would change your mind.

### How long to run

Run for whole cycles of the behaviour you are measuring. Personal finance has a monthly shape: salary credits, rent, bills, the end-of-month squeeze. The canon's correction figure is monthly - 74,000 of 412,000 active users corrected at least one category in November, 18 per cent - so a five-day test measures a different quantity from the one you will be judged on. Two effects make short tests worse for AI features. The **novelty effect** is users behaving differently because something is new: they open the category screen to see what changed and correct more. The **learning effect** is users adapting over weeks: they stop checking a feature they trust, or stop correcting one they have given up on. Both fade or grow with time, and neither shows in the first week.

### The five ways an AI A/B test misleads you

1. **The treatment moves.** A provider updates a hosted model, or someone edits a prompt mid-test, and you are comparing control against two treatments averaged together. Pin the model version for the test and log the version on every event, so a change shows up as a line in the data rather than a mystery.
2. **The proxy goes quiet for the wrong reason.** Fewer corrections can mean better categories or tired users. Pair the behavioural metric with a truth check: the analysts label a stratified sample from each group, at ₹22 per item, so a fall in corrections is checked against a fall in errors.
3. **The groups leak into each other.** If the analysts add patterns to the table because of what treatment users corrected, the control group gets better too, and the difference shrinks for a reason that has nothing to do with the model. Freeze changes that reach both groups, or log them as events.
4. **The average hides the slice.** The eval sheet's rules are right on 362 of 500 rows overall and on none of the 20 Income rows. A treatment can improve the average and make Transfers worse. Name the slices before the test and read each one.
5. **The win is on the wrong metric.** A lift in Plus conversion during a categorisation test is welcome, and if it was not the agreed metric it is a lead for the next test, not a result of this one.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Setting up the split | Each transaction randomly gets the model or the table | Each user is assigned once and stays in their group for the whole test |
| Choosing the length | "Two weeks, the usual" | "Five weeks, so every user passes one complete month-end" |
| Day five, corrections are down | "Call it, the model wins" | "Hold; check the analysts' labels from both groups before reading the drop" |
| The provider announces a model update mid-test | Carry on, it is the same product name | Note the date, compare before and after inside the treatment, extend if they differ |
| Overall result is positive | Ship to everyone | Read Income, Transfers and R2-style mixed-card users separately first |
| Plus conversion rose in treatment | Report it as the headline | Report it as a lead for its own test |

The day-five row is the one that looks fine on both sides. Calling a clear early result saves users from the worse experience and is a defensible ethical argument. On a feature with a novelty effect and a proxy that can fall from fatigue, an early result is the least trustworthy number the test will produce, and the honest column waits for the truth check.

## Example

This fictional exchange is the day Dhruv sends the screenshot, with Dhruv Bhatia, the head of growth, and Tara Mukhopadhyay.

> **Dhruv Bhatia:** Corrections per user are down in treatment. Five days, 41,200 people. That is a lot of people.
>
> **You:** It is a lot of people for five days. Our correction figure is monthly, and nobody in either group has had a month-end yet.
>
> **Dhruv:** So we wait a month while the control group gets the worse product?
>
> **Tara Mukhopadhyay:** We do not know it is worse. Fewer corrections in week one is what you would see if people were exploring less, too.
>
> **You:** The analysts are labelling 40 transactions per category from each group this week. If treatment's error count is down as well as its corrections, I will bring the end date forward.
>
> **Dhruv:** And Plus conversion is up in treatment. That has to count.
>
> **You:** It counts as the next test. If I report it from this one, I am choosing the metric after seeing the result.
>
> **Dhruv:** Then make conversion a guardrail here. If it drops in treatment, I want the test stopped, not noticed in a month.
>
> **You:** Fair. Conversion no lower than control at each weekly read, or we pause. I will add it to the plan today.

You held the length and the metric, and you gave Dhruv a route to an earlier end that depends on evidence instead of patience. His last push changed the plan: a metric that was going to be watched informally became a written stop condition, which protects the thing he owns without letting it become the headline.

## Common mistakes

- **Randomising per transaction.** One user sees both behaviours and their corrections measure neither. Assign users once and keep them there.
- **Reading a drop in corrections as a drop in errors.** Tired users stop correcting. Check every behavioural signal against a labelled sample from both groups.
- **Testing a moving model.** An unpinned hosted model can change mid-test. Pin the version and log it on every event.
- **Stopping at the first good number.** Novelty inflates early differences in both directions. Decide the length before the test, from the behaviour's cycle, and stop early only on a pre-agreed condition.
- **Promoting a secondary metric to the result.** A metric chosen after the data arrived is a lead. Write it down and test it next.
- **Shipping on the average.** Name the slices before the test starts and read each one before the decision.

## Try it

Felix Noronha wants to test two designs for the correction screen at the same time as the model test, on the same users, to save a month. Decide whether to run them together, and if so how.

**Expected result:** not on the same users with the same metric. Both changes move corrections: a better correction screen makes correcting easier, so corrections can rise in a group whose categories improved. Either run them in sequence, or split users four ways (model or table, crossed with old or new screen) so each effect can be read separately, which needs Tara's view on whether four groups are each large enough. If you reached "yes, randomise them independently and it will average out", independent randomisation is the four-way split, and it only works if you read the four cells; reading the model groups alone mixes Felix's effect into yours.

### The experiment readout sheet

```text
EXPERIMENT READOUT SHEET                                 <feature>, <date>
================================================================================
UNIT RANDOMISED    users / accounts / other: <...>   assignment fixed? yes / no
MODEL VERSION      <pinned version>   changes during test: <date, what>
LENGTH             <days>   covers a full cycle of: <month-end / week / ...>
PRIMARY METRIC     <chosen before start, with denominator>
TRUTH CHECK        <labelled sample per group, size, who labels>
                   does the truth check move the same way as the metric?  y / n
GUARDRAILS         <metric>  stop if: <condition>
SLICES READ        <slice>: <result with denominator>
                   <slice>: <result with denominator>
LEAKS              <anything that changed for both groups during the test>
SECONDARY WINS     <logged as leads, not results>
DECISION           ship / extend / stop    signed: <name>
================================================================================
```

## Recap

- Randomise users, hold their assignment for the whole test, and pin and log the model version so the treatment cannot change unseen.
- Run for whole cycles of the behaviour; for a monthly product that means at least one month-end, because novelty and learning effects distort short tests.
- Fewer corrections can mean better categories or tired users; check every behavioural metric against a labelled sample from both groups.
- Read named slices before deciding, and treat a win on an unplanned metric as the next test.
- The Pocketwise figures - 412,000 active users, 74,000 who corrected in November, 362 of 500 eval rows right - are illustrative canon.
