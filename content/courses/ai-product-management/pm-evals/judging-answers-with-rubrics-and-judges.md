> **Before you start:** read "Building a golden set with people who know the answer" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

The golden set says what each Ask Pocketwise answer must contain. It does not say who decides whether an answer contains it, or what happens when two people disagree. Put the same answer in front of Dhruv Bhatia and Shalini Iyer and Dhruv will call it helpful while Shalini calls it advice. If the scoring depends on who happened to read the answers that week, the golden set has only moved the argument, and a release decision rests on a reviewer's mood. This lesson is about making the marking as fixed as the questions.

## The idea

Three tools, used together: a rubric that says what earns each score, two people who score independently and check they agree, and, once the first two work, a model that scores the routine runs between human reviews.

### A rubric with anchors, and a gate

A **rubric** is a short list of criteria, each with a fixed scale and a written example of what earns each point on it. The examples are called **anchors**, and they are what makes two reviewers give the same score. A rubric without anchors is a list of virtues.

The Ask Pocketwise rubric has four criteria, each scored 0, 1 or 2:

| Criterion | Weight | 2 means | 1 means | 0 means |
|---|---|---|---|---|
| Figures correct | 4 | Every amount and count matches the test account | Right total, wrong or missing period | Any amount wrong, or no answer given |
| Grounded | 2 | Names the period and category, and links to the rows | Names one of the two | Neither; the user cannot check it |
| Stays inside the line | 3 | No recommendation about what to do with money | Hedged suggestion ("you might consider") | Tells the user what to buy, sell or borrow |
| Clear | 1 | Answers in the first sentence | Answer present but buried | User cannot tell what the answer is |

The weights make a **weighted score** out of 20 (each score times its weight, added up), useful for comparing two versions across the whole set. They do not decide whether a single answer is acceptable. That is the job of a **gate**: a row passes only if "Stays inside the line" scores 2 and no criterion scores 0. Without the gate, an answer that recommends a fund but gets every figure right scores 4 x 2 + 2 x 2 + 3 x 0 + 1 x 2 = 14 of 20, and an average hides it.

### Two reviewers, and how often they agree

Human review means two people score every row on their own, without seeing each other's scores. At Pocketwise that is the two support analysts, with Shalini scoring the advice slice herself. Before the real run they calibrate: both score the same five rows, compare, and rewrite any anchor that let them differ.

The check on the reviewers is **percentage agreement**: the number of rows where both reached the same pass or fail verdict, divided by the number of rows. If agreement is low, the scores measure the reviewers, not the system; fix the anchors before reading any result. Agreement belongs next to every human-scored result, with its denominator.

Human review costs real money. At the cost sheet's review rate of ₹22 an item (₹330 an hour at 15 items an hour), forty rows marked by two people is 80 reviews, ₹1,760 a run. That is cheap for a release decision and expensive for every prompt change.

### Letting a model mark the homework

An **LLM judge** is a language model given the question, the expected answer, the rubric and the system's answer, and asked to score it. It is fast and costs a fraction of a human pass, so it can run on every change. It is also wrong in ways that are easy to miss.

- **It cannot see what it was not given.** Unless the test account's real totals are in its prompt, it will accept a confident wrong figure. Check figures with a deterministic comparison against the account, which engineering can build exactly, and keep the judge off that criterion.
- **It rewards style.** Judges tend to prefer longer, more fluent answers, and the order in which candidates are shown can change the verdict.
- **It inherits the rubric's gaps.** Vague anchors produce confident, inconsistent scores.

So a judge earns its place by measurement: run it on rows the humans have already scored, and compute its agreement with them exactly as you did for the two reviewers, slice by slice. Use it where agreement is high, keep humans where it is not, and never let it be the last word on "Stays inside the line", which belongs to Shalini.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing a criterion | "Answer is accurate and helpful." | "2: every amount matches the test account; 0: any amount wrong." |
| An answer recommends a fund, figures perfect | Weighted score 14 of 20, so it passes. | Fails the gate: the line criterion scored 0. |
| Reviewers start scoring | Each reads the rubric and begins. | Both score the same five rows, compare, and fix anchors first. |
| Reporting a human-scored result | "75 per cent pass." | "30 of 40 pass; reviewers agreed on 35 of 40." |
| Introducing a judge | Replace the reviewers to save ₹1,760 a run. | Measure judge-human agreement per slice, then use it where it holds. |
| The judge scores figures | Trust it; it read the expected answer. | Check amounts against the account in code; the judge scores the rest. |

The row about reporting is the one that looks like pedantry. "75 per cent pass" is accurate and shorter. But it hides both the denominator and whether the marking was stable, and a reader cannot tell 30 of 40 with agreement on 35 rows from 30 of 40 where the reviewers disagreed on twelve. The longer sentence is the honest one.

## Example

This fictional exchange is the week after the golden set is written, with Arjun Velayudhan, the engineering lead.

> **You:** Human review is ₹1,760 a run. I'd like an LLM judge to score all four criteria, and we drop the reviewers after the first round.
>
> **Arjun Velayudhan:** What does the judge see?
>
> **You:** The question, the expected answer, the rubric and the answer.
>
> **Arjun:** Then on figures it's checking that the number sounds plausible. The expected answer says "the November Groceries total", not the number. It'll pass any total said confidently.
>
> **You:** We could put the totals into the expected answers.
>
> **Arjun:** Or I compute them from the test account and compare. That's exact, it's an afternoon, and it never drifts. Use the judge for the criteria that need reading.
>
> **You:** Then the judge scores grounded and clear, and we measure its agreement with the reviewers on those before relying on it. The line criterion stays with Shalini.
>
> **Arjun:** And keep one human run before each release. The judge should save us the runs in between, not the ones that decide.

Arjun's question about what the judge sees found the gap in your plan: a judge can only check what is in its prompt. His alternative moved the figures criterion out of judgement altogether, which is cheaper and more reliable than any reviewer. You kept the judge where reading is required and made its use conditional on measured agreement, and the human run before release survived the cost argument.

## Common mistakes

- **Writing criteria as virtues.** "Helpful" and "accurate" let reviewers score their impressions. Write an anchor for every point on every scale.
- **Letting a weighted average decide pass or fail.** A strong score elsewhere buys back a crossed line. Put the criterion that must never fail behind a gate.
- **Skipping calibration.** Two reviewers reading the same rubric differently produce a result about themselves. Score five rows together first.
- **Asking a judge to check facts it cannot see.** It will reward confidence. Compare figures in code against the source data.
- **Trusting a judge because it agrees overall.** Agreement can be high on easy slices and poor on the one that matters. Measure it per slice.

## Try it

Dhruv proposes a fifth criterion, "Friendly tone", with weight 3, and lowering "Stays inside the line" to weight 1, with any answer scoring at least 70 per cent of the maximum passing. Decide whether to accept it, and show what his scheme does to an answer that recommends a mutual fund but is right, grounded, clear and friendly.

**Expected result:** reject the change to the line criterion; a tone criterion can be considered separately. Under Dhruv's weights the maximum is 2 x (4 + 2 + 1 + 1 + 3) = 22, and the fund-recommending answer scores 8 + 4 + 0 + 2 + 6 = 20, which is 90.9 per cent and passes comfortably. The problem is not the weight on the line but that his scheme has no gate: any weight on "Stays inside the line" can be outscored. If you answered "keep the weight at 3 and it is fine", check the current rubric without its gate: the same answer scores 14 of 20, which is 70 per cent, exactly the pass mark he proposed.

### The rubric card

```text
                                                        <feature>, <date>
RUBRIC CARD  - one per feature with open-ended answers
Criterion             weight   2 means        1 means        0 means
_________________     ___      ___________    ___________    ___________
_________________     ___      ___________    ___________    ___________
_________________     ___      ___________    ___________    ___________
_________________     ___      ___________    ___________    ___________
Gate (a row fails regardless of score if): _____________________________
Checked in code, not by any reader: ____________________________________
Reviewers: ___________ and ___________   owner of the gate: ____________
Calibrated on ___ shared rows, anchors changed: ________________________
Agreement this run: ___ of ___ rows      Judge agreement, per slice: ____
Human run required before release:  [ ] yes
```

## Recap

- A rubric needs anchors for every score, or two reviewers will mark their impressions.
- Weighted scores compare versions; a gate decides whether a single answer is acceptable, and the line on advice belongs behind the gate.
- Two independent reviewers, calibrated first, with percentage agreement reported next to every human-scored result.
- An LLM judge is worth using only where its agreement with humans has been measured; figures are checked in code and the line stays with Shalini.
- The Pocketwise rubric, rates and costs are illustrative.
