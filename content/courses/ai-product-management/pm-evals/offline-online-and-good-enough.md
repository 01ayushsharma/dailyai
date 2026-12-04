> **Before you start:** read "Rubrics, human review and letting a model mark the homework" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Every feature that ships with a good offline score gets a second score from users, and it is almost always lower. If you have not said in advance what score you would ship at, two things go wrong together. Before launch, the bar drifts towards whatever the model achieved, so it always passes. After launch, nobody knows which live numbers were supposed to confirm the offline result, so a slide can show whichever one rose. The PM is the person who writes the bar down first and names the live numbers that will check it.

## The idea

**Offline evaluation** is scoring the system against a fixed set such as the golden set, before real users see it. **Online evaluation** is measuring how the system behaves with real users and real data after it is released, to some or all of them. You need both, and they answer different questions: offline asks "is this version better than the last on cases we chose?", online asks "is it working for the people using it?".

### Why the offline score flatters you

An offline score is measured on cases somebody picked, with answers somebody agreed, on clean test accounts. Four things push it above what users will see:

- **The set is what you thought of.** Users ask questions nobody wrote down, in languages and phrasings the set under-represents.
- **The team has looked at it.** Even without deliberate tuning, every prompt change made while watching golden-set failures nudges the system towards those rows.
- **Live data is messier.** Real accounts have duplicate transactions, merchants renamed mid-month and mixed cards like R2's.
- **The world moves.** New merchants, new payment apps and new questions arrive after the set was frozen, which is the drift module 2 described.

So an offline pass is a necessary condition for release, never a sufficient one. You decide in advance which live numbers have to agree with it.

### Online signals worth watching

For smart categorisation, Pocketwise already has signals in Table 1. In November users made **541,000 manual recategorisations** across **24,300,000 transactions**, which is 541,000 / 24,300,000 = **2.2 per cent** of transactions corrected. **74,000** of **412,000** monthly active users corrected at least one category, 18.0 per cent. The wrong-category theme in the ticket sample counts 1,180 of 6,610 tickets.

These are not equally good. Tickets are slow and self-selected: the users who write in are not a sample of anyone. The correction rate per transaction is better, with one trap. A model that fills blanks creates more labels a user can correct, so corrections can rise while the product improves. Read corrections per labelled transaction, next to the share of transactions left blank, and compare users who have the model with users who do not.

For Ask Pocketwise the signals are thinner. Thumbs-down buttons are selected rather than sampled (module 7). What works is a small random sample of live answers scored with the same rubric each week, which at the cost sheet's ₹22 a review is a budget line you can name, plus a count of advice-request tickets against November's 300.

### Setting the bar, and defending it

**The quality bar** from module 1 is the line a version must clear to ship. Write it down, dated, before the result exists. A bar that holds up has five parts:

1. **The comparator.** Beat today on the same rows: for categorisation, the rules' 362 right of 500 and 88.9 per cent precision (362 of 407).
2. **Blocking lines per slice**, each with a denominator, so the slice that matters cannot be averaged away.
3. **A floor** on the number you are not blocking on.
4. **A reviewer agreement condition**, so a result from unstable marking does not count.
5. **What happens on a miss**: not yet, a narrower release, or stop, agreed in advance.

Once written, the bar changes only before a run, in writing, with a reason. Changing it after seeing the result is the move this whole module exists to prevent.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Before the first full run | "Let's see what it gets, then decide." | A dated, signed bar with five parts, filed before the run. |
| The model misses one line by a row | "Close enough; the set is small anyway." | "The bar says not yet. The small set is a reason to grow it, not to pass it." |
| Writing the comparator | "At least 85 per cent accurate." | "Beats 362 of 500 right and 88.9 per cent precision on the same 500 rows." |
| Corrections rise after launch | "The model made things worse." | "Per labelled transaction, against the blank rate, versus users without it." |
| Choosing the live signal for Ask | Thumbs-down rate. | A weekly random sample, rubric-scored, plus advice-ticket count. |
| The bar is plainly unreachable | Lower it quietly in the next review. | Write the narrower release that was agreed as the miss outcome. |

The second row is where reasonable people split. Forty rows really are a thin basis, and a one-row miss is within noise. But the noise cuts both ways: a one-row pass would be equally uncertain, and nobody proposes failing a version for that. The honest reading treats the small sample as a reason to measure more before deciding, not as a licence to round towards yes.

## Example

This fictional exchange is the planning meeting where the categorisation bar is first proposed, with Rukmini Deshpande, the CEO.

> **You:** I'd like the bar for the categorisation model signed before Tara runs it. Beat 362 of 500 on the same rows, precision no lower than 88.9 per cent, and no category worse than the rules.
>
> **Rukmini Deshpande:** Why fix it before we know what's achievable? If it misses by a little we've lost a quarter.
>
> **You:** Because after we know, the bar always ends up wherever the model landed.
>
> **Rukmini:** I accept that. I don't accept a single yes-or-no on all ten categories. What do we do if it beats the rules on most and loses on one?
>
> **You:** Then it's not yet.
>
> **Rukmini:** For all of them? Food is most of what people see. Give me something I can ship.
>
> **You:** Fair. Then the miss outcome is written now as well: if it clears the bar on some categories and not others, we ship it for the categories that clear and keep the rules on the rest. Decided before the run, not after.
>
> **Rukmini:** And a date for the re-run on the ones that miss.
>
> **You:** Four weeks after the first run, on a fresh version of the set.

Rukmini's objection was about cost, and it was partly right: a bar with only one failure outcome makes a near miss a lost quarter. You held the part that mattered, fixing the bar before the run, and changed the part she had found weak, by writing a narrower release into the bar as a pre-agreed outcome. She got a date; the decision rule never moved after the result.

## Common mistakes

- **Setting the bar after the run.** It drifts to the result every time. Date it, sign it, file it before anyone sees a score.
- **Treating an offline pass as the release.** It is the entry ticket. Name the live signals that must agree before the wider rollout.
- **Reading corrections without the blank rate.** A model that fills blanks creates more labels to correct. Divide by labelled transactions and compare with the blank share.
- **Using self-selected feedback as the online score.** Thumbs and tickets come from users who press things. Score a random sample of live answers.
- **Having only one outcome for a miss.** It turns every near miss into an argument for lowering the bar. Agree the narrower release in advance.

## Try it

The categorisation model reaches 10 per cent of users. A month later, Dhruv reports that manual recategorisations among those users are up compared with the month before, and argues the model has made things worse. Decide which comparison you would ask for before agreeing, and why.

**Expected result:** ask for recategorisations per labelled transaction, alongside the share of transactions left blank, for users with the model compared with users without it over the same month. The rules leave 18.5 per cent of transactions blank (4.5 million of 24.3 million in November) and blanks cannot be recategorised, so a model that fills them gives users more labels to correct; a raw count can rise while the product improves. Comparing with the previous month also mixes in seasonal spending. If you accepted the raw rise as proof of harm, you read a count without its denominator; if you dismissed it because the offline score was good, you treated offline as the release.

### The ship-bar sheet

```text
                                                        <feature>, <date>
SHIP-BAR SHEET  - signed and dated before the run it governs
Feature and version: ____________________   Golden set / sample version: ___
Comparator (today, same rows): ________________________________________
Blocking lines, per slice:
  slice ______________  needs ___ of ___   (owner: ____________)
  slice ______________  needs ___ of ___   (owner: ____________)
Floor on the other number: _____________________________________________
Reviewer agreement at least: ___ of ___ rows
On a miss:  [ ] not yet, re-run on ______   [ ] narrower release: ________
Live signals that must agree after release, with denominators:
  1 ___________________________   2 ___________________________
Signed: ____________  ____________   Date filed (before run): __________
```

## Recap

- Offline scores are measured on cases you chose and always flatter you; they are the condition for release, not the release.
- Name the live signals in advance and read them with denominators: corrections per labelled transaction, next to the blank rate, against users without the model.
- A bar has five parts - comparator, per-slice blocking lines, a floor, an agreement condition and the outcome on a miss - and is filed before the run.
- The bar changes only before a run, in writing; the Pocketwise figures used here are illustrative.
