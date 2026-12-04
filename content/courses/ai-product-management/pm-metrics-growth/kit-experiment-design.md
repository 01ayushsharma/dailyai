> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

At the end you have one document: an **experiment plan**, written and signed before any data exists, that says what you believe, which users are randomised, what is measured, what would stop the test, how many users it needs and for how long, and what you will do with each possible result. A second artefact comes with it, the blank you copy for your own product.

The filled example is the plan for the Pocketwise spending insights test in January 2027. Expect a first draft to take a morning and the signatures a week; most of the week is the conversation about the decision rule, which is the point.

## Why this kit, not something heavier

A sceptical senior will say that a data scientist designs experiments and a PM should stay out of it. Half of that is right: the statistical method is Tara's, as the evaluation method was in module 8. But two failures happen in the PM's half, and this plan exists to prevent them.

**The result read to fit the wish.** Without a decision rule written in advance, every outcome gets a story. A small rise is "directionally positive", a fall is "within noise", a flat line is "too early". The plan fixes, before the data, which result means ship, which means stop and which means the test did not answer the question.

**The test too small to see anything.** A test sized by "two weeks feels right" usually cannot detect the effect the feature could plausibly have, so it returns a flat line that is then read as "no effect". The plan states the smallest effect worth acting on, which is a product judgement and yours, and the sample that effect needs, which is Tara's calculation, before anyone presses start.

## How to use it

- **Draft it when the feature reaches the canary**, before the staged rollout, so the experiment can run on a stage the launch plan already has.
- **Get four signatures**: the data scientist on the method and the sample, the owner of each guardrail, compliance on any user-facing copy, and the person who takes the ship decision.
- **File it, dated, where it cannot be quietly edited.** Changes after the start are allowed only in writing, with a reason, and never after looking at the primary metric.
- **Re-run it for every material change** to the treatment: a new model version is a new experiment, not a continuation.
- **If two plans in a row end "did not answer the question"**, the problem is the sizing or the metric, not the feature. Fix those before the third.

## The filled example: Pocketwise, January 2027

| Section | Pocketwise, spending insights test |
|---|---|
| Feature under test | A weekly written insight about the user's own spending, shown in the app, e.g. "your food spend is above your own three-month average". No advice, no product recommendation. |
| Hypothesis | New users who receive weekly insights stay active at 30 days more often than new users who do not, because insights show work the app removed (R5: "pays for work removed"). |
| Unit of randomisation | The **user**, assigned at sign-up and kept for the whole test. Not the session (one user would see both versions) and not the transaction. |
| Who is in it | New sign-ups from the test start date who are not in the categorisation holdout. Existing users excluded: their 30-day retention is not defined. |
| Split | 50 per cent treatment, 50 per cent control. |
| Primary metric | 30-day retention of new users. Baseline 32 per cent, November 2026 (Table 1). |
| Secondary metrics | Insights opened per user shown one; week-4 return to insights. Reported, never used for the ship decision. |
| Guardrails, checked weekly | (1) Plus conversion of test users, treatment not more than 0.5 points below control. (2) Support tickets per 1,000 test users, treatment not above control by more than a quarter. (3) Any ticket in the "asked for advice" theme (300 of 6,610 in November) quoting an insight: Shalini reviews within two working days. |
| Smallest effect worth acting on | 2 points: 32 to 34 per cent. Owner: you. Reason: smaller lifts would not change the roadmap. |
| Sample size | Rule of thumb, about 80 per cent power at 5 per cent significance, two-sided: 16 x p x (1 - p) / d squared per group. 16 x 0.32 x 0.68 / (0.02 x 0.02) = 3.4816 / 0.0004 = **8,704 per group, 17,408 in total**. Owner of the method: Tara Mukhopadhyay. |
| Duration | Registered users grew by 23,000 a month **net** in October and November (991,000 - 968,000; 1,014,000 - 991,000), a floor on gross sign-ups. 17,408 / 23,000 = 0.76 of a month of intake at most. Planned: 4 weeks of intake, so every weekday is covered evenly, then 30 days for the last cohort to mature. Decision read: about 8 weeks after start. |
| Decision rule | **Ship** to all new users if the treatment-minus-control difference is at least 2 points and its 95 per cent interval excludes zero, with no guardrail crossed. **Do not ship on this evidence** if the interval includes zero, whatever the point estimate. **Stop immediately** if any guardrail is crossed. |
| Looks at the data | Guardrails weekly, which can only stop the test. The primary metric is read once, at the decision date. No early ship. |
| What this test cannot tell us | Whether insights help existing users; any effect on Plus revenue beyond the guardrail; anything about Ask Pocketwise, which stays at "no road, this quarter". |
| Data and consent | Insights are computed from the user's own transactions for display to that user. No correction is used for training; that use stays scoped and conditional, with two conditions unmet (module 4). |
| Signatures | Tara Mukhopadhyay (method, sample), 12 Jan 2027. Dhruv Bhatia (guardrails 1 and 2), 12 Jan 2027. Shalini Iyer (insight copy, guardrail 3), 14 Jan 2027. Rukmini Deshpande (decision), 15 Jan 2027. |

Evidence behind the two figures someone will challenge. The 32 per cent baseline is Table 1's November 30-day retention of new users; it was 31 per cent in September and October, so the control group itself may land a point either side of 32, which is why the rule compares the two groups and not the treatment against 32. The intake estimate uses net growth because Table 1 has no gross sign-ups row; real gross sign-ups are higher, so intake can only be faster than planned, never slower.

## The blank you copy

```text
EXPERIMENT PLAN                              <feature>, <date filed>
Feature under test     <what the treatment shows or does, in one sentence;
                        include what it never does>
Hypothesis             <who> will <do what, more or less> because <reason
                        from research or data>
Unit of randomisation  <user / account / household / ...> and why the smaller
                        units would leak between groups
Who is in it           <eligibility; who is excluded and why>
Split                  <percentages>
Primary metric         <one metric, numerator / denominator, baseline with
                        its source and date>
Secondary metrics      <reported only; never decide the outcome>
Guardrails             <metric, floor or allowed gap vs control, who owns it,
                        how often checked>
Smallest effect        <the change worth acting on, and why smaller would not
worth acting on         change any decision>      owner: <PM>
Sample size            <method and inputs>  = <n per group, total>
                        owner of the method: <data scientist>
Duration               <intake time from your real arrival rate> + <time for
                        the metric to mature> = <decision date>
Decision rule          Ship if: <...>
                       Do not ship on this evidence if: <...>
                       Stop immediately if: <...>
Looks at the data      <what is looked at, how often, and what each look may
                        decide>
What it cannot tell us <the questions this test does not answer>
Data and consent       <what data the treatment uses, under which permission>
Signatures             <name, what they sign for, date>  x each owner
```

## Self-check

- [ ] The plan is dated before the test start date, and every signature is dated before it too.
- [ ] There is exactly one primary metric, with a numerator, a denominator, a baseline and its source.
- [ ] The unit of randomisation is named, with the reason a smaller unit would leak.
- [ ] Every guardrail has a floor or an allowed gap against control, and a named owner.
- [ ] The smallest effect worth acting on is stated as a number, with the PM as its owner.
- [ ] The sample size shows its inputs and arithmetic, and names who owns the method.
- [ ] The duration is computed from a real arrival rate, with the kind of number named (net or gross).
- [ ] The decision rule has three outcomes, including one for a result that does not answer the question.
- [ ] It says which looks at the data may stop the test and which may ship it.
- [ ] It says what the test cannot tell you.
- [ ] It names the permission under which the treatment uses user data.

## Stretch goal

Dhruv argues that a 1-point lift in 30-day retention would be worth having, and asks you to size the test for that. Redo the sample size and duration, and decide what to recommend.

**Expected result:** 16 x 0.32 x 0.68 / (0.01 x 0.01) = 3.4816 / 0.0001 = 34,816 per group, 69,632 in total. At the net floor of 23,000 sign-ups a month, intake takes up to 69,632 / 23,000 = 3.0 months, plus 30 days to mature: a decision in about four months instead of two. You recommend either accepting the 2-point threshold now and planning a longer follow-up holdout, or committing to the four-month test in writing, with Rukmini's signature on the date. The failure mode not to produce is the one this kit exists for: running the original eight weeks and reading a 1-point difference as a result, when the test was never large enough to tell it from noise.
