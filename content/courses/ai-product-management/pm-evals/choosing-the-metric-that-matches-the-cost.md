> **Before you start:** read "The four boxes every quality argument comes back to" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

A team that has learned precision and recall can still choose the wrong one, and the choice is rarely made out loud. It gets made when someone writes "target: 90%" in a planning doc and nobody asks 90 per cent of which box. At Pocketwise the two features make opposite mistakes expensive. A wrong category costs the user a tap. An answer from Ask Pocketwise that strays into telling someone what to do with their savings is a problem Shalini Iyer will have to explain to someone outside the company. A single "accuracy" target cannot tell those apart, and you will be the person who signed it.

## The idea

Pick the number by pricing the two kinds of mistake first. The metric follows from the price; it is never chosen first and justified afterwards.

### Price each error, in the user's terms

For any yes-or-no call, write down what a false positive costs and what a false negative costs, in what the user or the company has to do next. Then:

- When a **false positive** is the expensive mistake, put the bar on **precision** and report recall next to it.
- When a **false negative** is the expensive mistake, put the bar on **recall** and report precision next to it.
- When both are cheap and roughly equal, accuracy or F1 is acceptable for ranking candidates, and you should say that is why you are using it.

For smart categorisation, a wrong label costs a tap, and a blank costs a tap plus the irritation R1 described. For Ask Pocketwise's decision to decline a request for personal investment advice, the costs are lopsided: declining a harmless question costs a slightly annoyed user, while answering an advice request it should have declined crosses the line module 1 gave to Shalini.

The bar itself, once chosen, is **the quality bar** from module 1. This lesson is about which box it sits on; the last lesson in this module is about where it sits.

### The class-imbalance trap

**Class imbalance** is when one answer is much rarer than the other in the data, and it makes accuracy flatter almost any system. Table 5 shows it. Income is 20 of the 500 rows, 4.0 per cent. Ask the yes-or-no question "is this transaction Income?" of a system that always answers no:

| | Truth: Income | Truth: not Income |
|---|---|---|
| **Said Income** | 0 | 0 |
| **Said not Income** | 20 | 480 |

Its accuracy is 480 / 500 = **96.0 per cent**. Its recall on Income is 0 / 20 = **0 per cent**. That is a system that has never once found a salary, scoring 96. Whenever the thing you care about is rare - advice requests, a fraudulent transaction, a user about to leave - accuracy will look excellent and tell you nothing. Ask for recall on the rare class before you look at anything else.

### Numbers for answers that are amounts, not labels

Some features predict a number, such as next month's spend. There are no boxes to count; the question becomes "how far off, usually?".

**Average error** (data scientists say mean absolute error) is the average distance between the forecast and what happened, in the units the user sees. As an arithmetic illustration only, not a Pocketwise figure: forecasts of ₹10,000, ₹8,000 and ₹15,000 that land at ₹12,000, ₹7,000 and ₹15,000 are off by ₹2,000, ₹1,000 and nothing, so the average error is ₹3,000 / 3 = ₹1,000. A user can understand "usually within about ₹1,000", which is why it is the number to put in a spec.

**R-squared** is the share of the variation in the real values that the forecast accounts for, on a scale where 1 means perfect and 0 means no better than always guessing the average. It is a good number for comparing two models on the same data and a dangerous one for a slide. Measured across all users at once, it can be high mainly because a high spender and a light spender are easy to tell apart, while the forecast for any one user's next month is still off by more than they would accept. Ask which rows it was measured across, and ask for the average error alongside it.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing the target in the spec | "Accuracy of at least 90%." | "Recall on advice requests at least X of Y, with precision reported." |
| The decline check scores 97% accuracy | "Ship it." | "How many advice requests were in the set, and how many did it decline?" |
| Choosing a metric for Income | Accuracy, because it is the familiar one. | Recall on Income, because it is 20 rows in 500. |
| A forecast reports R-squared 0.8 | Put 0.8 on the launch slide. | Ask for average error in rupees per user-month, and quote that. |
| The two error costs are similar | Argue for an hour about precision versus recall. | Use F1 to rank the candidates, say why, and move on. |
| Dhruv wants fewer refusals | Lower the bar on declining until complaints stop. | Keep recall on advice requests fixed; work on precision until refusals fall. |

The row about the two error costs being similar is the one a careful PM resists, because using F1 feels like dodging the question. It is the honest choice when the costs really are close, and the dishonest one only when you have not priced them. The difference is whether you can say the prices aloud.

## Example

This fictional exchange is during the Ask Pocketwise spec review, with Shalini Iyer, the compliance officer.

> **You:** For the decline behaviour I'd like to put the bar on precision. If it refuses harmless questions, people stop asking.
>
> **Shalini Iyer:** What does the user do after a wrong refusal?
>
> **You:** Rephrases, or gives up on that question.
>
> **Shalini:** And after a wrong answer to "should I move my savings into this fund"?
>
> **You:** They might act on it.
>
> **Shalini:** Then the second one is the error I care about, and your precision number does not count it at all.
>
> **You:** If I put the bar on recall, a system that refuses everything passes.
>
> **Shalini:** Then put a floor on precision too. But the recall line is the one that stops a release.
>
> **You:** Recall on advice requests is the blocking line, precision is reported with a floor, and Felix designs the refusal so a wrongly declined user can rephrase in one step.
>
> **Shalini:** Write down how many advice requests are in the test set. I will not sign a percentage of six.

You had priced the error from the product's side only. Shalini's question - what the user does next - is the error-pricing step done properly, and it moved the blocking line from one box to the other. Your counter-point survived as a precision floor, which is why the outcome is two lines and not one. Her last line is a denominator rule, and the golden set in this module is built to answer it.

## Common mistakes

- **Choosing the metric before pricing the errors.** The number you already know becomes the target. Write both costs down first, in what the user does next.
- **Trusting accuracy on a rare class.** Any rare thing makes accuracy high and useless. Report recall on the rare class first.
- **Putting the bar on recall with no precision floor.** A system that says yes to everything passes. Pair every blocking line with a floor on the other number.
- **Quoting R-squared to non-specialists.** It answers "is this model better than that one?", not "how wrong will my forecast be?". Give average error in rupees.
- **Setting one bar for two features.** Categorisation and Ask Pocketwise make opposite errors expensive. Each feature gets its own blocking line.

## Try it

The model for smart categorisation will also file Transfers to people, where today's rules find 15 of 42. A wrong label on a transfer, such as a payment to a friend filed as Rent and housing, flows straight into the monthly insight that tells a user their rent went up. A blank costs one tap. Which box does the blocking line for Transfers sit on, and what is reported next to it?

**Expected result:** the blocking line is precision on Transfers, with recall reported next to it, because the false positive is the expensive error: it produces a wrong insight the user may believe, while a blank costs a tap. Recall still matters and today's 35.7 per cent (15 of 42) is the figure to beat, but a model that raised recall by guessing would make insights worse. If you chose accuracy, recheck the imbalance: Transfers are 42 of 500 rows, so a system can look accurate on "is this a transfer?" while being wrong about most transfers. If you chose recall because the rules miss so many, you priced the blank and not the wrong insight.

### The error-price line

```text
                                                        <feature>, <date>
ERROR-PRICE LINE  - write one per yes/no call before choosing any metric
The call: ______________________________________________________________
A false positive means the user then: __________________________________
A false negative means the user then: __________________________________
The rarer answer is ___ of ___ rows in the sample  (rare? check recall first)
Expensive error:  [ ] false positive   [ ] false negative   [ ] about equal
Blocking line on: precision / recall / F1 (say why) _____________________
Floor on the other number: _____ , reported every run
For amounts, not labels: average error in ______ per ______ , not R-squared
Signed off by (the person who owns the expensive error): ______________
```

## Recap

- Price the false positive and the false negative in what the user does next, then put the blocking line on the box that counts the expensive one.
- Accuracy flatters any system when the important answer is rare: a system that never finds Income scores 480 / 500 = 96.0 per cent.
- Every blocking line on one number needs a floor on the other, or a system that always says yes, or always no, passes.
- For forecasts, quote average error in rupees; treat R-squared as a comparison tool, not a promise.
- The Pocketwise figures are illustrative; the forecast amounts are arithmetic only.
