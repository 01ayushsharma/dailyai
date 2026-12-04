> **Before you start:** read "One north star, four KPIs, three guardrails" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

R6, in Felix's November interviews, left Pocketwise over one wrong figure and still remembers it. No dashboard in the company recorded that moment. Their corrections stopped, their sessions stopped, and in the monthly numbers they looked exactly like a user who had become satisfied and no longer needed to fix anything. An AI feature produces this ambiguity constantly, because the same silence can mean "it works now" or "I gave up on it". If your measures cannot tell those apart, you will report your worst month as your best.

## The idea

Three families of number matter for an AI feature, in this order: whether people start using it, whether they keep using it, and whether they rely on what it says. Everything else is either a component of those or a number that looks like progress without being any.

### Adoption: who started, out of who could

The **adoption rate** is the share of users who could use a feature that used it at least once in a period. The denominator is the trap. During a staged launch only some users have the feature, so adoption is measured against the users who were shown it, never against all monthly actives and never against registered users. Report it as "of the users in the 10 per cent stage, this many opened an insight", and say how "used" was defined: an insight rendered on a screen the user scrolled past is not an insight read.

### Retention: who came back to it

**Feature retention** is the share of users who used a feature in their first week with it and used it again in a later week, usually the fourth. It is not product retention, which Table 1 already tracks (32 per cent of new users still active at 30 days in November), and the two can move in opposite directions. Insights could be opened once out of curiosity and never again while the app's retention holds, or users could come back to the app every week for bill reminders while ignoring insights entirely. Measure both and keep them on separate lines.

### Trust, without a survey

**Trust**, as a measure, is users relying on an output without checking it. A survey asks people what they feel; behaviour shows what they do, and for a categorisation model it is visible in the logs. Three signals carry most of it:

- **Checking behaviour.** How often a user opens the transactions behind a category total before moving on. R3 told you the shape: "I trust the total. I do not trust the breakdown." Checking rates per surface show where trust stops.
- **Corrections followed by return.** A user who corrects a label and comes back the next week is still investing. A user whose last session ended on a correction is the R6 pattern, and you can count that directly: sessions ending in a correction that are followed by no session for 30 days.
- **Silence that agrees with an audit.** When corrections fall, a small weekly random sample of labels checked by the support analysts, at the cost sheet's ₹22 an item, tells you whether labels improved. Falling corrections plus a steady audit error rate is fatigue, R1's "fixed them for two months then stopped", not trust.

### The numbers that only look like progress

A **vanity metric** is a number that rises with time, volume or effort whatever happens to the user, so it can only ever deliver good news. Six of them will be offered to you, and each has a replacement:

1. **Registered users**, 1,014,000 in November, against 412,000 monthly actives: 412,000 / 1,014,000 = 40.6 per cent of the registered base used the app that month. Report actives.
2. **Transactions categorised**, up from 18,900,000 to 19,800,000 from September to November while the uncategorised share sat at 18.5 per cent all three months. Volume grew; the rules did not improve. Report the share.
3. **Insights generated.** A number the system controls. Report insights opened, of users who were shown one.
4. **Corrections captured, presented as engagement.** Each one is a user doing the model's job. Report corrections per transaction, as a cost.
5. **Offline accuracy quoted as an outcome.** The golden set says what the system can do on chosen cases; module 8 is explicit that live users score it lower. Report the online signals the bar named.
6. **Thumbs-up counts.** Selected, not sampled (module 7): the people who press the button are not a sample of anyone. Report a random audit.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Reporting adoption in the 10 per cent stage | "41,200 users have the feature." | "Of the users shown an insight, this share opened one, where opened means tapped." |
| Corrections fall in month two | "Users trust the model now." | "The audit sample's error rate held, so this looks like fatigue. Checking R1's pattern." |
| Board slide on growth | Registered users, 1,014,000. | Monthly actives, 412,000, and the share they are of registered. |
| A user's last session ends on a correction | Not visible to anyone. | Counted weekly as correction-ended exits. |
| Insights feature review | "Every active user in the stage got an insight." | "Insights opened per user shown one, and week-4 return." |
| Asked to measure trust | Add a five-point survey. | Checking rate per surface, plus correction-ended exits. |

The second row is the hard one, because "users trust it now" may be true. Falling corrections are what success would look like. The honest reading does not deny that; it refuses to conclude it from the falling number alone, and names the audit that would settle it.

## Example

This fictional exchange is the second week of the canary, with Tara Mukhopadhyay, the data scientist.

> **You:** Correction-ended exits are the trust number I want on the weekly review. If a session ends on a correction and the user doesn't return in 30 days, we count it.
>
> **Tara Mukhopadhyay:** On what users? Plenty of people open the app once a month, make a correction because that's why they opened it, and come back next month. You'll count every one of them.
>
> **You:** So the 30-day window is wrong.
>
> **Tara:** The window is fine. The comparison is missing. Count the same thing for users without the model. If exits after a correction are the same rate in both groups, the model isn't driving anyone away. If they're higher with the model, that's your R6.
>
> **You:** Then it's a difference between groups, not a count. Fine. And the audit sample?
>
> **Tara:** Two hundred labels a week from each group, drawn at random, marked blind. Otherwise the analysts know which ones are the model's and mark accordingly.
>
> **You:** Two hundred a week from each, blind, from the start of the next stage. I'll put both in the tree under the north star, as checks on it.

Tara did not reject the measure; she exposed that it had no baseline. The useful move was to accept that a trust signal is only readable as a difference between users who have the feature and users who do not, and to take her blind-marking condition as a requirement rather than a preference.

## Common mistakes

- **Dividing adoption by everyone.** In a staged launch most users cannot see the feature. Divide by the users who were shown it.
- **Reading falling corrections as trust.** It is equally the shape of fatigue. Pair it with an audit sample before saying either.
- **Measuring trust with a survey alone.** Stated trust and relied-on outputs differ. Count checking, correction-ended exits and audit agreement.
- **Reporting a count where a share was needed.** Transactions categorised grew by 900,000 in two months while the uncategorised share stayed at 18.5 per cent.
- **Letting the system's own output count as success.** Insights generated, answers produced and labels applied are things the model did, not things the user got.

## Try it

At the December review, Dhruv shows that manual recategorisations rose from 512,000 in September to 541,000 in November and calls it "engagement with categories growing". Decide what you say.

**Expected result:** you divide before you answer. 512,000 / 23,200,000 = 2.2 per cent of transactions in September; 541,000 / 24,300,000 = 2.2 per cent in November. The count rose because transactions rose; the rate did not move, and a correction is a cost the user pays, so the sentence for the review is "corrections are flat at 2.2 per cent of transactions; that is the number the model is meant to reduce". If you reached "corrections up is bad news", you made the same error in the other direction: the count went up, the rate did not.

### The vanity check

```text
                                             <metric>, <review date>
Before a number goes on a slide, answer all five. Two "no"s and it stays off.
1 DENOMINATOR   Is it a share of the users or items who could have done it?
2 DIRECTION     Could it fall if users were worse off?        (no = vanity)
3 SOURCE        Is it the user's behaviour, not the system's own output?
4 COMPARISON    Is there a baseline group or period beside it?
5 REPLACEMENT   If it fails, which number replaces it?  <name it here>
```

## Recap

- Adoption, retention and trust are the three families that matter, each with a denominator that excludes users who could not take part.
- Trust is measured as behaviour - checking, correction-ended exits, agreement with a blind audit - and read as a difference against users without the feature.
- Falling corrections can be trust or fatigue; an audit sample decides which.
- A vanity metric rises with volume or time whatever happens to users; refuse it and name its replacement.
- The Pocketwise figures are illustrative.
