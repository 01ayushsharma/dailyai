> **Before you start:** module 1's eval sheet (Table 5) and module 2's reading of its error pattern. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

The first time smart categorisation is discussed with the whole team, three people will quote three numbers about the same 500 transactions and all three will be true. Dhruv Bhatia will say the rules are right 88.9 per cent of the time. Tara Mukhopadhyay will say 72.4 per cent. A support analyst will say nearly one transaction in five is left blank. Unless you can show in one minute where each number comes from, the meeting will pick whichever sounds best, and the model you later ship will be judged against a number nobody can reproduce.

## The idea

Every quality number for a feature that sorts things into labels is built from the same four counts. Learn to draw them and you can rebuild any accuracy claim someone puts on a slide, or show that it cannot be rebuilt.

### The four boxes

Take one yes-or-no question the system answers, for example "is this transaction Food and dining?". For each row in a labelled sample there are only four things that can have happened:

| | The truth is yes | The truth is no |
|---|---|---|
| **The system said yes** | **True positive** | **False positive** |
| **The system said no** | **False negative** | **True negative** |

A **true positive** is a yes the system got right. A **false positive** is a yes it should not have given: a Shopping transaction filed as Food. A **false negative** is a yes it missed: a Food transaction filed elsewhere or left blank. A **true negative** is a correct no. Laid out as a grid like this, the four counts are called a **confusion matrix**, because it shows exactly which answers the system confuses with which.

Everything else is counting from those boxes.

- **Accuracy** is the share of all rows the system got right: true positives plus true negatives, over everything.
- **Precision** is the share of the system's yeses that were right: true positives over (true positives plus false positives). It answers "when it speaks, can I believe it?".
- **Recall** is the share of the real yeses the system found: true positives over (true positives plus false negatives). It answers "of the cases that mattered, how many did it catch?".
- **F1** is a single number that is high only when both precision and recall are high. You get it by doubling the true positives and dividing by (twice the true positives plus the false positives plus the false negatives). You will rarely argue from it; it is useful for ranking two candidates when nobody has yet said which error costs more.

### The eval sheet, read through the boxes

Table 5 records 500 hand-labelled November transactions: **362 right, 45 wrong, 93 left uncategorised**. Treat "the rules gave a category" as the system's yes.

The rules gave a category 407 times (362 + 45). Of those, 362 were right, so **precision is 362 / 407 = 88.9 per cent**. Of all 500 transactions, each of which has a true category, the rules got 362 right, so **recall is 362 / 500 = 72.4 per cent**. F1 is 2 x 362 divided by (407 + 500), which is 724 / 907 = **79.8 per cent**.

That is the whole of the argument between Dhruv and Tara. Dhruv's 88.9 per cent is precision: a believable label when one appears. Tara's 72.4 per cent is recall, and here it is also plain accuracy, because a blank is never right. The analyst's "one in five" is the 93 blanks: 93 / 500 = 18.6 per cent. Three true numbers, three different denominators.

### What the sheet cannot tell you

Now try it per category. For Food and dining, 81 of 96 Food rows were right, so recall for Food is 81 / 96 = **84.4 per cent**: 81 true positives and 15 false negatives (7 called something else, 8 left blank). Precision for Food needs the false positives: how many non-Food rows the rules called Food. The sheet's "Wrong" column records which category a row **came from**, not which category it was **wrongly given**, so the 45 wrong answers cannot be traced to where they landed. Per-category precision is not computable from this sheet.

What you can compute is narrower and still useful: how often the rules are right when they fire on rows of a given true category. Food: 81 of 88 (92.0 per cent). Transfers to people: 15 of 18 (83.3 per cent). Income: 0 of 1. Read next to recall, the pattern module 2 described becomes two numbers per category. For Transfers, recall is 15 of 42 (35.7 per cent): the rules are mostly silent, and fairly right when they do speak.

To get true per-category precision you need one more column when the sample is labelled: what the system actually said. That column costs nothing if you ask for it before labelling starts and a second labelling pass if you ask after.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A slide says "89% accurate" | "Great, that clears 85." | "88.9 per cent of what? 362 of 407 is precision on the rows where a rule fired." |
| Tara asks for recall on Income | "The sheet has an Income row, so it's in there." | "0 of 20 right, so recall is 0 per cent; precision on Income we cannot say." |
| Labelling a new sample | Two columns: transaction, true category. | Three: transaction, true category, what the system said. |
| Comparing two candidates | Pick the one with higher accuracy. | Put both four-box tables side by side, then decide which error costs more. |
| Engineering reports F1 = 0.80 | Quote 0.80 upward as the quality. | Ask for the precision and recall it came from and quote those. |
| The blanks come up | "Blanks are not errors, the rules just did not fire." | "A blank is a false negative for the user who has to file it by hand." |

The last row is the one people disagree on in good faith. Leaving a transaction blank is honest, and the system did not mislead anyone. But the user still does the work, R1 stopped doing that work after two months, and recall is the number that counts it. The good column is the honest one because it keeps the cost in view; it does not say a blank is as bad as a wrong label, which is a separate question for the next lesson.

## Example

This fictional exchange is your second week at Pocketwise, in the planning review with Dhruv Bhatia, head of growth.

> **Dhruv Bhatia:** The rules are right 89 per cent of the time. If the model gets to 92, that's the headline for the launch post.
>
> **You:** The 88.9 is precision: right on the 407 rows where a rule fired. Over all 500 it's 72.4.
>
> **Dhruv:** Users don't see the blanks as wrong. They see a blank and fill it in. Precision is the honest number for what we show.
>
> **You:** For what we show, yes. But a model that fires on everything will show more, and its precision can drop while it fixes far more rows. If we compare the model's precision to the rules' precision we could reject a better product.
>
> **Dhruv:** Then I'll quote recall and it looks worse. Nobody launches with 72.
>
> **You:** We don't launch with either alone. The post says how many of a hundred transactions arrive correctly filed, and how often a label we show is wrong. Both from the same sample.
>
> **Dhruv:** Fine, but I want the comparison against today in one line.
>
> **You:** Then the line is "correctly filed: 72 in 100 today", with the model's figure next to it from the same 500 rows. The precision goes in the line underneath.

Dhruv's pushback was fair: blanks and wrong labels feel different to a user. Conceding that point is what moved him, because it let you separate "what we show" from "what gets done". You also refused to let one number travel alone, and you tied both to the same sample, which is what makes a before-and-after comparison mean anything.

## Common mistakes

- **Quoting precision as "accuracy".** The two coincide only when the system answers every row. The moment it can abstain, say which one you mean and give its denominator.
- **Comparing a cautious system's precision to a bold one's.** A system that answers less often usually has higher precision. Compare both numbers, or you will reward silence.
- **Assuming the eval sheet gives per-category precision.** It records where wrong rows came from, not where they went. Ask for a "system said" column before labelling, not after.
- **Reporting F1 upward.** It hides which error the system makes. Use it to rank candidates, then argue from precision and recall.
- **Rounding 88.94 to 89.0.** It is 88.9 per cent. Small rounding differences become arguments about whether a bar was met.

## Try it

Shopping has 61 rows in the sample: 44 right, 8 wrong, 9 blank. Fill in what you can of Shopping's four boxes, compute what the sheet supports, and say which single additional fact you would need to finish.

**Expected result:** true positives 44; false negatives 17 (8 wrong plus 9 blank); recall 44 / 61 = 72.1 per cent; right when the rules fire on Shopping rows, 44 / 52 = 84.6 per cent. The missing fact is the false positives: how many non-Shopping rows the rules called Shopping, which needs a "system said" column. If you computed precision as 44 / 52, you have computed something real but it is not precision; it would only become precision if no other category's rows were ever called Shopping, and the sheet cannot show that.

### The four-box sheet

```text
                                                        <feature>, <date>
FOUR-BOX SHEET  - one per question the system answers yes or no
Question the system answers: ____________________________________________
Sample: ___ rows, drawn from ___________, labelled by ___________________
Columns recorded:  truth [ ]   system said [ ]   (both, or precision is lost)

                 truth yes      truth no
system yes       TP ____        FP ____
system no        FN ____        TN ____

Precision  TP / (TP + FP)          = ____ / ____ = ____ %
Recall     TP / (TP + FN)          = ____ / ____ = ____ %
Accuracy   (TP + TN) / all rows    = ____ / ____ = ____ %
Blanks     rows with no answer     = ____ / ____ = ____ %
Number we quote upward, with its denominator: ___________________________
```

## Recap

- Every quality number for a labelling feature comes from four counts: true and false positives, true and false negatives.
- On the eval sheet, precision is 362 / 407 = 88.9 per cent, recall is 362 / 500 = 72.4 per cent and F1 is 79.8 per cent; all three are true and they answer different questions.
- Per-category precision needs a record of what the system said; ask for that column before anyone labels.
- Never quote one number alone or without its denominator, and remember the Pocketwise figures are illustrative.
