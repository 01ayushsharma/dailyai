> **Before you start:** this module assumes modules 8 and 9: you can say what the golden set measures and how a staged launch works. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Three weeks after smart categorisation reaches its first users, four people will each bring a number to the Monday review. Dhruv will have Plus conversion, Tara a precision figure, the support lead a ticket count, Felix a quote from a user who loves the new breakdown. All four numbers will be true and they will point in different directions. If nobody agreed beforehand which number decides and which numbers are only allowed to veto, the meeting is settled by whoever speaks with most confidence. That is the meeting this lesson prevents, and the agreement has to be written before the launch, not after.

## The idea

A **metric tree** is a short, written hierarchy of numbers for one feature: one number at the top that says whether users are getting the value, a handful underneath that move it and that teams can act on this week, and a few beside it that must not get worse while you chase it. Each number carries its definition, its denominator and its current value. The shape is one, four and three, and the counts are a discipline rather than a law: one so there is a single answer to "is it working?", four or so because more than that and nobody watches any of them, three because a guardrail you do not check is a sentence, not a guardrail.

### The north star: value, measured as behaviour

The **north star metric** is the one number at the top of the tree: the user behaviour that shows the feature delivered its value, counted so that it rises only when users are better off. Two tests decide it. It must describe something the user gets, not something the company gets, so revenue is never the north star of a feature; revenue is what the north star is supposed to produce. And it must be countable from the product's own logs every week, without a survey.

For smart categorisation the value is a spending breakdown the user does not have to fix. So the north star is **transactions carrying a category the user did not change, per 100 transactions seen**. Notice what it refuses to count. A model that labels everything, wrongly, raises "transactions categorised" and lowers this. A model that leaves blanks rather than guess keeps this honest, because a blank is not a category the user can rely on.

You can bound today's figure from Table 1, which is worth doing because Table 1 does not say whether a manual recategorisation corrected a wrong label or filled a blank. If none of November's 541,000 corrections touched a labelled transaction, the figure is 19,800,000 / 24,300,000 = **81.5 per cent**. If every one did, it is (19,800,000 - 541,000) / 24,300,000 = 19,259,000 / 24,300,000 = **79.3 per cent**. The truth lies between, and the first engineering ask of the tree is one event field that separates the two kinds of correction, so the baseline stops being a range.

### The four KPIs: what teams can move this week

**Key performance indicators**, KPIs, are the numbers beneath the north star that explain why it moved and that one team can act on. For categorisation, all four already exist in Table 1:

1. **Uncategorised share of transactions**: 4,500,000 of 24,300,000, 18.5 per cent. Owned by the model and the rules together.
2. **Manual recategorisations per transaction**: 541,000 of 24,300,000, 2.2 per cent. The direct cost the user pays for wrong labels.
3. **Share of monthly actives who corrected anything**: 74,000 of 412,000, 18.0 per cent. How widely the cost is spread.
4. **Wrong-category share of support tickets**: 1,180 of 6,610 in the November sample, 17.9 per cent. Slow and self-selected, which is why it sits fourth.

Read the second and third together. If corrections per transaction fall while the share of users correcting holds, a few heavy correctors improved. If the share of correctors falls first, either the labels got better or people gave up, and R1 told you the second one happens: "fixed them for two months then stopped". The next lesson deals with telling those apart.

### The three guardrails: how you could win the wrong way

A **guardrail metric** is a number that does not have to improve but must not fall past a stated floor while you chase the north star; crossing the floor pauses the work whatever the north star says. Each one names a specific way the feature could look successful and still hurt the product:

- **30-day retention of new users**, 32 per cent in November. A model that confuses new users on day one could still raise the north star across the base.
- **Plus conversion**, 24,600 of 412,000 monthly actives, 6.0 per cent. If the free breakdown becomes good enough, it could remove a reason to pay. R5 pays for work removed, and categorisation removes work.
- **Support tickets per 1,000 monthly actives**, 6,610 / 412 = 16.0. A rise here is the cheapest early sign of a confused or angry user.

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="mt-t mt-d">
<title id="mt-t">The categorisation metric tree: one north star, four KPIs beneath it, three guardrails beside it</title><desc id="mt-d">A wide box at the top holds the north star: transactions carrying a category the user did not change, per 100 seen, between 79.3 and 81.5 in November. Beneath it, four boxes side by side hold the KPIs that move it: uncategorised share, 18.5 per cent of transactions; corrections, 2.2 per cent of transactions; users correcting, 18.0 per cent of monthly actives; wrong-category tickets, 17.9 per cent of the ticket sample. Along the bottom, below a dashed line, a separate band holds three guardrails: 30-day retention of new users, 32 per cent; Plus conversion, 6.0 per cent of monthly actives; tickets per 1,000 monthly actives, 16.0. The band is labelled must not fall past their floor while the north star is chased.</desc>
<rect class="d-box good" x="24" y="12" width="712" height="48" rx="8"/>
<text class="d-txt" x="380" y="32">NORTH STAR - transactions with a category the user did not change</text>
<text class="d-sub" x="380" y="50">per 100 seen; November between 79.3 and 81.5</text>
<rect class="d-box alt" x="24" y="76" width="168" height="54" rx="8"/>
<text class="d-txt" x="108" y="98">UNCATEGORISED</text>
<text class="d-sub" x="108" y="118">18.5% of transactions</text>
<rect class="d-box alt" x="205" y="76" width="168" height="54" rx="8"/>
<text class="d-txt" x="289" y="98">CORRECTIONS</text>
<text class="d-sub" x="289" y="118">2.2% of transactions</text>
<rect class="d-box alt" x="386" y="76" width="168" height="54" rx="8"/>
<text class="d-txt" x="470" y="98">USERS CORRECTING</text>
<text class="d-sub" x="470" y="118">18.0% of MAU</text>
<rect class="d-box alt" x="568" y="76" width="168" height="54" rx="8"/>
<text class="d-txt" x="652" y="98">WRONG-CATEGORY</text>
<text class="d-sub" x="652" y="118">17.9% of ticket sample</text>
<line class="d-line dash" x1="24" y1="142" x2="736" y2="142"/>
<rect class="d-box warn" x="24" y="152" width="712" height="66" rx="8"/>
<text class="d-txt" x="380" y="174">GUARDRAILS - must not fall past their floor</text>
<text class="d-sub" x="380" y="198">new-user retention 32%  |  Plus 6.0% of MAU  |  16.0 tickets per 1,000 MAU</text>
</svg>
</figure>

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing the top number | "Plus conversion - it's what the board reads." | "Transactions with a category the user did not change. Conversion is a guardrail." |
| Writing a KPI | "Fewer corrections." | "Manual recategorisations per transaction, 541,000 of 24,300,000 today." |
| Setting a guardrail | "Retention shouldn't drop." | "Pause the rollout if 30-day new-user retention falls below 31 per cent." |
| The north star cannot be computed exactly | Pick 81.5 per cent because it flatters. | State 79.3 to 81.5 and ask for the event field that closes the gap. |
| A KPI moves and the north star does not | Celebrate the KPI in the review. | Look for the KPI that moved the other way. |
| Someone proposes an eighth number | Add it to the dashboard. | Ask which existing number it replaces. |

The third row is where good intent goes wrong. "Retention shouldn't drop" sounds stricter than a floor of 31 per cent, and a careful team might prefer it. It is not a guardrail, because monthly retention moves by a point with no change at all (31, 31 and 32 per cent in the three months of Table 1), so a rule of "no drop" fires on noise or gets ignored. The floor written at the bottom of the range the metric already visits is the honest one.

## Example

This fictional exchange is the week before the canary, with Dhruv Bhatia, the head of growth.

> **You:** I've drafted the tree for categorisation. North star is transactions carrying a category the user didn't change. Plus conversion sits in the guardrails.
>
> **Dhruv Bhatia:** That's backwards. Conversion is the number Rukmini reports. If categorisation doesn't move it, why are we building it?
>
> **You:** Because if categorisation is the north star, the only way to raise it is to make the breakdown right. If conversion is, there are a dozen faster ways to move it that have nothing to do with the model, and we'd never know whether the model worked.
>
> **Dhruv:** Fine, but then your guardrail is soft. "Must not fall" - from what?
>
> **You:** I was going to write "no decrease".
>
> **Dhruv:** It was 5.7, 5.8 and 6.0 over three months with nothing launched. A "no decrease" rule trips on an ordinary month. Write the floor at 5.7, the lowest we've seen, and I'll defend the pause if we go under it.
>
> **You:** Agreed, 5.7 per cent of monthly actives. And the link from the north star to conversion goes in the tree as a hypothesis, so we test it rather than assume it.
>
> **Dhruv:** Then I want the test in the experiment plan, not in a slide afterwards.

Dhruv lost the argument about the top of the tree and won the one about the floor, and the tree is better for both. Holding the north star on user value kept the model accountable for what it does; accepting his floor, taken from the lowest month in Table 1, turned a guardrail that would have fired on noise into one he will enforce himself.

## Common mistakes

- **Putting revenue at the top.** Revenue is produced by a dozen things; a feature's north star must be moved mainly by that feature, or the tree cannot tell you whether it worked.
- **Counting activity as value.** "Transactions categorised" rises when the model labels everything wrongly. Count what the user kept, not what the system produced.
- **Writing guardrails as directions.** "Must not drop" fires on ordinary variation. Write a floor at the bottom of the range the metric already visits, and say what pauses when it is crossed.
- **Quoting a percentage without its denominator.** 2.2 per cent of transactions and 18.0 per cent of users describe the same corrections. Say which.
- **Adding numbers instead of replacing them.** A tree of fifteen is a dashboard. If a new number earns a place, an old one leaves.

## Try it

Rukmini asks for the Ask Pocketwise metric tree "so it's ready". Decide what you put at the top, or whether you write one now at all.

**Expected result:** you write a draft and label it as a draft, with the north star stated as behaviour - for example, answers the user acted on without contacting support or re-asking the same question - and no baseline, because the feature does not exist and module 5 left it at "no road, this quarter". The guardrail you name first is the advice-request ticket theme, 300 of 6,610 in November, because the risk Shalini has named is an answer that reads as a recommendation. If you reached "questions asked per user" as the north star, that counts activity: a confusing answer produces a second question and raises it.

### The metric tree sheet

```text
                                                   <feature>, <date>
NORTH STAR  (what the user gets, counted as behaviour)
  Definition:            <numerator> / <denominator>
  Today:                 <value, or a bound, and how it was computed>
  Missing data:          <the event field that would close the gap>
KPIs  (four or so; each one team can move this week)
  1 <name>  <numerator / denominator>  today <value>  owner <team>
  2 ...
GUARDRAILS  (floors, not directions)
  1 <name>  floor <value>  why this floor <lowest recent value or reason>
            if crossed: <what pauses, who decides>
  2 ...
HYPOTHESIS LINKING NORTH STAR TO REVENUE  (to be tested, not assumed)
  <if users keep more categories, then ... , measured by ...>
```

## Recap

- A metric tree is one north star, a handful of KPIs that move it and a few guardrails with floors, each with its denominator and today's value.
- The north star counts what the user gets, as behaviour, so revenue never sits at the top of a feature's tree.
- A guardrail is a floor written at the bottom of the range the metric already visits, with the action that follows when it is crossed.
- Where the data only bounds today's value, state the bound and ask for the field that closes it.
- The Pocketwise figures are illustrative, taken from the course's analytics table.
