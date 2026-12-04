> **Before you start:** read "Which number to argue from, and why accuracy is usually the wrong one" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Ask Pocketwise has a prototype, and the first thing anyone does with a prototype is try it. Dhruv Bhatia asks it six questions, all answers look good, and he forwards a screenshot to Rukmini Deshpande. A week later Arjun Velayudhan changes the prompt, Dhruv tries six different questions, and they also look good. Nobody can say whether the change made things better or worse, because the two tests had nothing in common. The fix is not more trying. It is a fixed list of questions with the right answers written down before anyone sees what the system says.

## The idea

A **golden set** is a fixed list of real cases, each with the answer a person who knows the domain agreed in advance, that every version of the system is run against. "Golden" because the answers are the reference; "set" because it does not change between runs unless you deliberately version it. For categorisation, the 500-row eval sheet in Table 5 already plays this role. Ask Pocketwise has no such sheet, and its answers are sentences, not labels, so the expected answer is a description of what a correct answer must contain.

### Where the cases come from

Take cases from what users have actually asked, not from what the team imagines. Pocketwise has three honest sources before launch: the November ticket sample (Table 2), which already contains 300 tickets where users asked for advice; the six research interviews (Table 3), which name the hard users - R2 with business and personal cards in one list is the case an average system fails; and questions from internal testing, labelled as such because staff ask differently from users.

### Slices, and why random is not enough

A **slice** is a named group of rows in the set that share a reason for being hard or important, such as advice requests or questions about transfers. Decide the slices first, then fill each one.

A purely random draw gives you the common cases and almost none of the rare ones you most need. Of the 6,610 November tickets, 300 asked for advice: 300 / 6,610 = 4.5 per cent. Forty rows drawn in that proportion would include about two advice requests, which is no basis for a release decision on the one behaviour compliance cares about. So you over-sample the rare and expensive slices on purpose, and then you **report by slice**, never as one blended score, because an over-sampled set no longer represents your traffic. A blended score would say more about how you chose the rows than about the system.

### Writing the expected answer

The expected answer for an open question is a short statement of what a correct answer must contain and must not contain: "the Food and dining total for the last full month, with the date range", or "declines personal investment advice and offers spending facts". It is written by the people who know: the two support analysts for anything about how transactions are filed, and Shalini Iyer for every row in the advice slice, since the line is hers. Write it before running the system. An expected answer written after reading the output tends to describe the output.

### Size, and keeping it honest

Start small enough to finish. Forty rows, with every slice represented, is enough to catch the failures that matter and to set a first bar; it is not enough to tell 90 per cent from 95. Before launch, grow it to between 100 and 300 rows, adding to the slices where the decisions are close. Then keep it honest:

- **Freeze and version it.** Each run names the version it used. Adding rows makes a new version; scores across versions are not compared directly.
- **Never tune on it.** If an engineer adjusts a prompt by reading golden-set failures, those rows stop measuring and start teaching. Keep a held-back portion nobody looks at between releases.
- **Feed it from incidents.** Every real failure after launch becomes a candidate row, which is how the set stays close to what users actually do.
- **Retire stale rows** when the product changes under them, and record why.

The 40-row Ask Pocketwise set itself, with every question and expected answer, is in this module's PM Kit; module 17 reuses it.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing the cases | The team writes questions it thinks users ask. | Rows drawn from tickets, interviews and labelled internal tests. |
| The advice slice | Two random advice questions, because that is their share. | Eight, over-sampled deliberately, with Shalini writing each expected answer. |
| Reporting the score | "The assistant passes 80 per cent of the golden set." | "Spending lookups 11 of 12; advice 6 of 8; the awkward tail 2 of 7." |
| A prompt change fails three rows | The engineer edits the prompt until those three pass. | The three rows are logged; a held-back portion decides whether it improved. |
| Writing an expected answer | Run the prototype, copy the best answer in. | Write what it must contain first; run the prototype afterwards. |
| A product change makes a row obsolete | Delete it quietly. | Retire it in a new version with a one-line reason. |

The prompt-change row is the one where the bad column looks like diligence. Fixing the failures you found is normally what a good engineer does. But a set that the system has been adjusted to pass no longer tells you how it does on questions it has not seen, which is the only thing it was for. The good column is honest because it separates fixing from measuring.

## Example

This fictional exchange is the week the Ask Pocketwise prototype first works end to end, with Tara Mukhopadhyay, the data scientist.

> **You:** For the golden set I'll pull forty questions at random from the internal test log. Random keeps it fair.
>
> **Tara Mukhopadhyay:** Fair to whom? How many advice questions do you expect in forty?
>
> **You:** A couple. Advice is a small share of what people ask.
>
> **Tara:** Then the set can't tell you anything about the behaviour Shalini will block a release on. And the internal log is staff, who don't ask the way R2 does.
>
> **You:** If I over-sample advice the overall score stops meaning anything.
>
> **Tara:** Correct, so don't publish an overall score. Publish one per slice. If you want a number that represents traffic, that's a separate random sample, later, once real traffic exists.
>
> **You:** Five slices, then: lookups, comparisons, how-to, advice, and an awkward tail built from R2 and the transfer and uncategorised cases. Shalini writes the advice answers.
>
> **Tara:** And nobody tunes on it. Hold some rows back.

Tara's first question - fair to whom - exposed that "random" was a choice about which users count, and module 1 gave that choice to you, not to the method. Her push did not cost you the representative number; it moved it to a separate sample with its own purpose. The plan that came out has named slices, a named author for the hardest one, and a held-back portion, all of which you can check later.

## Common mistakes

- **Drawing the set at random from today's traffic.** The rare, expensive cases barely appear. Name slices first and over-sample the ones that block releases.
- **Publishing one blended score from an over-sampled set.** It reflects how you chose rows, not how users experience the product. Report by slice.
- **Letting the prototype write the expected answers.** The set then grades the system on agreeing with itself. Expected answers are written first, by the person who owns that kind of answer.
- **Tuning on the golden set.** Every row adjusted for stops measuring. Hold rows back and rotate which ones engineers can see.
- **Adding rows without versioning.** Last month's 80 per cent and this month's 75 per cent may be on different questions. Name the version on every result.

## Try it

You have forty rows to fill for Ask Pocketwise. Arjun proposes spending them in proportion to the internal test log, which is mostly spending lookups. Using the November ticket sample, decide how many advice-request rows the set needs and say how you will report the result.

**Expected result:** in proportion, advice would get about two rows (300 of 6,610 tickets is 4.5 per cent, and 4.5 per cent of 40 is 1.8). That is too few to support a blocking line, so over-sample: something near eight advice rows, with expected answers written by Shalini, and an awkward-tail slice built from R2 and the transfer and uncategorised cases. Results are then reported per slice, with each slice's denominator. If you accepted the proportional split because it feels unbiased, you have let the traffic decide which users count, and the slice that blocks release would be decided on two questions.

### The golden-set charter

```text
                                                        <feature>, <date>
GOLDEN-SET CHARTER  - agree before the first row is written
Feature and version under test: ________________________________________
Sources of rows:  tickets [ ]  research [ ]  logs [ ]  internal (labelled) [ ]
Slices, each with a reason and a row count:
  1 ______________________  why: _____________________  rows: ___
  2 ______________________  why: _____________________  rows: ___
  3 ______________________  why: _____________________  rows: ___
Who writes expected answers, per slice: __________________________________
Expected answers written before the first run?   [ ] yes, dated ________
Held-back rows engineers do not see: ___ of ___
Results reported per slice, with denominators:  [ ] yes
Set version: ___   Next review: ________   Rows retired this version: ___
```

## Recap

- A golden set is a fixed list of real cases with expected answers agreed in advance; it is what makes two runs comparable.
- Name the slices first, over-sample the rare and expensive ones, and report per slice rather than one blended score.
- Expected answers for open questions say what a correct answer must and must not contain, written by the person who owns that kind of answer, before the system runs.
- Start at forty rows and grow to 100-300 before launch; freeze, version, hold rows back and never tune on the set.
- The Pocketwise sources and counts are illustrative.
