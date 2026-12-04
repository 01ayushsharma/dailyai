> **Before you start:** read "Proving the feature caused it" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Picture a key result written in January: "categorisation model reaches a stated precision on the eval sheet by March". In February the vendor retires the model version, the team moves to a replacement, the scores change overnight and the key result now describes a system that no longer exists. Nobody can say whether the quarter went well, because the goal was written about the machine instead of the user. AI features break goal-setting this way more often than other software, because the component most likely to be swapped is the one the goals were written about.

## The idea

An **OKR**, objectives and key results, is a goal-setting format with one qualitative objective and two to four measurable key results that say whether it was met, usually set for a quarter. The format is familiar; the AI-specific discipline is about what the key results are allowed to measure.

### Key results that survive a model change

A key result survives a model swap when it measures something the user does, so that any model, rule or mix of both that produces the behaviour counts. Three rules follow.

- **Key results come from the metric tree, not the eval sheet.** The north star and the KPIs are behaviour; precision on the 500-row sheet is a property of one model version. Model scores belong in **the quality bar**, which every version must clear before it ships, not in a quarterly goal.
- **Outputs are milestones, not key results.** "Insights live for all users by March" is a delivery date. It can be in the plan; it cannot be how you judge the quarter, because shipping a feature nobody uses meets it.
- **Every key result has a start value and a denominator.** "Reduce corrections" is a direction. "Manual recategorisations from 2.2 per cent of transactions to a stated lower share, with Plus conversion not below 5.7 per cent of monthly actives" is a key result with a guardrail attached.

### Product-led growth, and where AI fits in it

**Product-led growth** is a strategy in which the product itself does most of the acquiring, converting and retaining, rather than sales or paid marketing. Pocketwise already runs on it: the free app is the acquisition channel and Plus at ₹149 a month is the conversion. AI changes it in one specific way. A model's output can be the thing that persuades - a breakdown the user did not have to fix, an insight they did not know - so the growth question becomes which outputs feed the next cycle.

### Three loops an AI feature can power

A **growth loop** is a cycle in which the output of one round becomes the input of the next, so growth compounds instead of being bought one user at a time. Three are available to an AI feature, and each has a condition at Pocketwise.

1. **The data loop.** Use produces corrections, corrections train a better model, a better model earns more use. This is the correction loop module 1 named, run as growth. Two problems here. Using corrections for training is scoped and conditional, with two conditions unmet (module 4), so the loop cannot legally turn yet. And it slows down by design: as the model improves, there are fewer corrections to learn from.
2. **The sharing loop.** An insight is good enough that users share it, the people who see it sign up, and they produce more insights to share. It is how many consumer apps grow. For a finance app it means a user's spending leaving the product, and 260 of November's 6,610 sampled tickets were already privacy questions.
3. **The paid-value loop.** Free insights show the user what Pocketwise noticed and the work it removed; some of those users convert to Plus; Plus revenue pays for the analysts' labelling that makes the next model better; better free insights convert more users. It turns on money rather than on user data, which is why it is available now.

The one to try first at Pocketwise is the third. R5 told you why it can work: they pay for work removed, not for intelligence. It does not need the consent conditions met, because the training data comes from labelling the company pays for. And its key result is already in the tree: Plus conversion among users shown insights against the holdout, with the guardrails unchanged.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing the quarter's key result | "Model precision above the rules' 88.9 per cent." | "Corrections per transaction down from 2.2 per cent." Precision stays in the bar. |
| The vendor swaps the model | Rewrite the OKRs mid-quarter. | Nothing changes; the new version has to clear the bar. |
| A delivery date is the goal | "KR: insights to 100 per cent by March." | Milestone in the plan; the KR is insights opened per user shown one. |
| Choosing a loop | "Corrections make the model better, so growth compounds." | "That loop waits on two consent conditions. The paid-value loop runs now." |
| Dhruv proposes share cards | Ship them; virality is free. | Ask Shalini what the recipient learns about the sender first. |
| A key result is hit early | Raise the target. | Check the guardrails before calling it. |

The fourth row is the uncomfortable one, because the Bad column describes the loop module 1 itself taught you to want. The data loop is the best long-run asset Pocketwise could build. It is still the dishonest answer for this quarter, because a growth plan that depends on a permission the company does not have is a plan to do something it may not do.

## Example

This fictional exchange is the growth planning session in January, with Shalini Iyer, the compliance officer.

> **You:** For the insights launch I'd like to test a share card: a monthly summary a user can send to a friend, with Pocketwise branding. It's the cheapest acquisition we could run.
>
> **Shalini Iyer:** What does the friend learn about the sender when they open it?
>
> **You:** Their top three categories and how this month compared with the last.
>
> **Shalini:** So the sender's spending pattern, sent by our button, to someone we have no relationship with. And when the sender regrets it, what do they do?
>
> **You:** Delete it from their phone, I suppose. The copy on the friend's side would stay.
>
> **Shalini:** Then the sharing loop is a disclosure design, not a growth design, and I'd want to review it as one. Not this quarter.
>
> **You:** Understood. I'll run the paid-value loop first, which uses only data the user sees in their own app, and bring the share card back with a design that shows no figures.
>
> **Shalini:** Bring it with the screen the sender sees before they press send.

You proposed the cheapest loop and Shalini asked about the person on the other side of it, which nobody on the growth side had considered. Taking her question as the design requirement, rather than arguing for the card, kept the quarter's growth plan intact by switching to the loop that needs no new permission.

## Common mistakes

- **Writing a key result about a model version.** It dies with the version. Put model scores in the bar and behaviour in the OKR.
- **Counting delivery as an outcome.** A shipped feature nobody uses meets "launched by March". Keep dates as milestones.
- **Planning growth on a loop you may not run.** The data loop needs the consent conditions met first. Check the permission before the projection.
- **Treating sharing as free acquisition in a sensitive product.** What the recipient learns about the sender is a compliance question before it is a growth one.
- **Leaving guardrails out of the OKR.** A key result chased without a floor beside it is how you win the wrong way.

## Try it

Rukmini's draft Q1 OKR for insights reads: "Objective: users understand their money. KR1: the new model beats the rules' 88.9 per cent precision. KR2: insights launched to 100 per cent by March. KR3: insights viewed doubles month on month." Decide which key results stay, and rewrite the ones that go.

**Expected result:** none stays as written. KR1 moves into the quality bar, where it already belongs, because it measures a model version and dies at the next swap. KR2 becomes a milestone. KR3 is a vanity count that rises with users and volume; it becomes insights opened per user shown one, with week-4 return beside it. The new key results come from the tree: the north star from its November bound of 79.3 to 81.5 per cent, corrections per transaction from 2.2 per cent, and the Plus guardrail not below 5.7 per cent of monthly actives. If you kept KR1 because "precision is a user outcome too", run the swap test: change the vendor and see whether the key result still means anything.

### The OKR swap test

```text
                                                 <objective>, <quarter>
For each key result, answer all four.
1 SWAP      If the model or vendor changed tomorrow, does this KR still mean
            the same thing?                       no = move it to the bar
2 OUTPUT    Could it be met by shipping something nobody uses?
                                                  yes = make it a milestone
3 BASELINE  Does it state a start value and a denominator?
4 FLOOR     Which guardrail sits beside it, and at what floor?
LOOP CHECK  Which loop does this objective feed, and is it allowed to run
            today?  <permission, owner, date>
```

## Recap

- Key results measure user behaviour from the metric tree; model scores live in the quality bar, so a model swap changes nothing in the OKR.
- Delivery dates are milestones, not key results.
- A growth loop turns one cycle's output into the next cycle's input; AI features can power a data loop, a sharing loop or a paid-value loop.
- At Pocketwise the data loop waits on two unmet consent conditions and the sharing loop is a disclosure question, so the paid-value loop goes first.
- The Pocketwise figures are illustrative.
