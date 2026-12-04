> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

At the end you have one sheet with four tables and a decision: the **cost per request** of each AI feature, built line by line; the cost per user, divided by the people who create it; the contribution after AI costs at three usage levels; and the free-tier ceiling with the new paying users it must buy. Under them sits a priced recommendation with a free-tier limit, its status, and the numbers that would reopen it.

The first version takes an afternoon if your cost sheet and your monthly analytics exist. It takes a week if they do not, and that week is the real finding.

This is also the sheet later work reuses. Anyone who needs Pocketwise's economics - a roadmap, an investor update, the capstone pack - cites a row from the filled example below rather than re-deriving it.

## Why this kit, not something heavier

A sceptical finance lead will say a proper model has cohorts, payment fees, support costs and three-year projections, and that a one-page sheet is naive. They are right that it is incomplete, and it is incomplete on purpose. It prevents two failures a heavier model does not.

**The margin nobody divided correctly.** A total AI bill spread over every active user produces a comforting small number, and the feature ships with no one watching the people who create the cost. This sheet forces the division by askers and by free askers, where the risk sits.

**The free tier priced by feel.** "Unlimited for now" becomes a promise that is expensive to withdraw. This sheet will not let a free-tier limit appear without its monthly ceiling and the conversion that ceiling must buy written beside it.

The heavier model belongs to finance and to module 5's three-year bill; this sheet sits in front of it and decides whether the heavier one is worth building.

## How to use it

- **Draft it before the design review**, not after launch. Context size, sources shown and review rules all change the cost per request, and they are decided in design.
- **In the room:** engineering for the token counts and serving line, data science for the retry and review rates, compliance for what triggers review, growth for conversion. You own the sheet and the recommendation.
- **Every input carries a source**: a cost-sheet row, an analytics month, a measurement with an owner, or the word "scenario". A figure with none of these is not allowed on the sheet.
- **Re-run it** when a provider changes prices, when a pilot measures the retry or review rate, and when monthly actives or paying users move by more than a few per cent.
- **If nothing moves between versions** while usage grows, check that someone is updating the inputs; a static sheet under growing traffic is stale, not stable.

## The filled example: Pocketwise, December 2026

Sources: the course cost sheet and the November 2026 column of the analytics table (module 1). All figures illustrative. Real model prices change often and vary by provider; look up the current published price list before using any of this for a real decision. Usage levels of 3 and 12 answers a month are scenarios around the cost sheet's 6.

**Status: plan only.** Ask Pocketwise has no road this quarter (module 5); its open item with Shalini Iyer - whether a user's own transaction records may go to a named third party at answer time - is due 15 January 2027. Smart categorisation's consent is scoped and conditional, with two conditions unmet (module 4). Nothing on this sheet changes either position.

**Table 1. Cost per request**

| Line | Categorisation (small model) | Ask Pocketwise (large model) |
|---|---|---|
| Input tokens | 120 x ₹0.02 / 1,000 = ₹0.0024 | 2,400 x ₹0.25 / 1,000 = ₹0.60 |
| Output tokens | 10 x ₹0.06 / 1,000 = ₹0.0006 | 220 x ₹1.00 / 1,000 = ₹0.22 |
| Retry allowance | none on the cost sheet | 8% of ₹0.82 = ₹0.07 (not yet measured) |
| Retrieval and serving | none on the cost sheet | ₹0.05 |
| Human review | not set | not set; each 1% of answers reviewed adds ₹22 / 100 = ₹0.22 |
| **Cost per request** | **₹0.0030** | **₹0.94** (unrounded ₹0.9356) |

**Table 2. Cost per user, per month (base usage)**

| Measure | Working | Figure |
|---|---|---|
| Categorisation, all transactions | 24,300,000 x ₹0.0030 | ₹72,900 |
| Categorisation per monthly active | ₹72,900 / 412,000 | ₹0.18 |
| Askers (12% of monthly actives) | 412,000 x 0.12 | 49,440 |
| Answers | 49,440 x 6 | 296,640 (cost sheet: about 296,600) |
| Assistant cost | 296,640 x ₹0.94 | ₹2,78,842 (about ₹2.79 lakh) |
| Assistant per monthly active | ₹2,78,842 / 412,000 | ₹0.68 |
| **Assistant per asker** | 6 x ₹0.94 | **₹5.64** |
| Free askers / Plus askers | 387,400 x 0.12 / 24,600 x 0.12 | 46,488 / 2,952 |
| Cost of free / Plus askers | x 6 x ₹0.94 | ₹2,62,192 / ₹16,649 |

**Table 3. Contribution after AI costs, at three usage levels** (against one month of Plus revenue, 24,600 x ₹149 = ₹36,65,400)

| Answers per asker per month | 3 | 6 | 12 |
|---|---|---|---|
| Assistant cost per month | ₹1,39,421 | ₹2,78,842 | ₹5,57,683 |
| Assistant as % of Plus revenue | 3.8% | 7.6% | 15.2% |
| Categorisation (all transactions) | ₹72,900 | ₹72,900 | ₹72,900 |
| AI lines in total | ₹2,12,321 | ₹3,51,742 | ₹6,30,583 |
| **Plus revenue left after AI lines** | **₹34,53,079 (94.2%)** | **₹33,13,658 (90.4%)** | **₹30,34,817 (82.8%)** |
| AI cost per monthly active | ₹0.52 | ₹0.85 | ₹1.53 |
| Margin on one Plus asker's ₹149 | 98.1% | 96.2% | 92.4% |

Read the "left after AI lines" row carefully: it is before payment fees, support, people and every fixed cost, none of which the course cost sheet prices, and the denominator is Plus revenue only. Module 5's bill holds the fixed costs.

**Table 4. The free tier**

| Free cap (answers per month) | Ceiling cost per month | New Plus subscribers to pay for it | As % of 24,600 |
|---|---|---|---|
| 3 | 46,488 x 3 x ₹0.94 = ₹1,31,096 | 880 | 3.6% |
| 5 | 46,488 x 5 x ₹0.94 = ₹2,18,494 | 1,466 | 6.0% |
| Uncapped at 6 | 46,488 x 6 x ₹0.94 = ₹2,62,192 | 1,760 | 7.2% |

Ceilings, not forecasts: they assume every free asker uses the whole cap. Plus net additions were 800 from October to November.

**Recommendation**

| Item | Decision | Evidence |
|---|---|---|
| Pricing model | Bundled: Ask Pocketwise inside Plus at an unchanged ₹149 | A Plus asker breaks even at 149 / 0.94, about 158 answers a month; at 12 a month the margin on ₹149 is 92.4% (Table 3) |
| Plus limit | None | The 12-answer scenario leaves 82.8% of Plus revenue after all AI lines (Table 3) |
| Free-tier limit | 3 answers a month, piloted against 5 | Ceiling ₹1,31,096, needing 880 new subscribers; 5 needs 1,466 (Table 4). Dhruv Bhatia's pilot request, Dec 2026 |
| Review | Not priced in; decided with Shalini before any pilot | Each 1% reviewed adds ₹0.22 an answer; 5% would add ₹1.10, more than the answer (Table 1) |
| Categorisation | Free for everyone, no limit | ₹0.18 per monthly active; cost does not decide this feature (Table 2) |
| Watch | Share of Plus askers above 50 answers a month; measured review rate; measured retry rate | Owners: you, Shalini, Tara |
| Reopens if | Retry or review rate is measured; a provider price changes; free askers exceed 12% of free actives | Re-run all four tables |

## The blank you copy

```text
UNIT ECONOMICS AND PRICING SHEET                   <product>, <month year>
================================================================================
SOURCES        <cost sheet name and date> | <analytics month> | <price list date>
STATUS         <approved / plan only - and every open position it inherits>

1. COST PER REQUEST                  <feature A>            <feature B>
   input        <tokens> x <price per 1,000> = <cost>
   output       <tokens> x <price per 1,000> = <cost>
   retries      <allowance %> of model cost, measured? <by whom, when>
   serving      <retrieval, storage, network per request>
   review       <cost per item> x <% reviewed>; each 1% adds <cost / 100>
   TOTAL        <cost per request, rounded as the source rounds>

2. COST PER USER, PER MONTH
   requests            <units per month> x <cost per request> = <monthly cost>
   per active user     <monthly cost> / <active users>
   people who trigger  <share of actives> x <active users> = <askers>
   per asker           <requests per asker> x <cost per request>
   free / paying split <free askers> / <paying askers>, cost of each

3. CONTRIBUTION AFTER AI COSTS       <low>        <base>        <high>
   usage scenario      <requests per user per month; label scenarios>
   AI cost per month   <amount>
   as % of             <the revenue that pays for it - name it>
   left after AI lines <amount and %>, before <costs this sheet does not price>
   margin per payer    (<price> - <cost per paying user>) / <price>

4. FREE TIER
   free users who use it <number>
   cap                 <requests per month>
   ceiling cost        <free users> x <cap> x <cost per request>
   payers needed       <ceiling> / <price>, as % of <current payers>

RECOMMENDATION
   model               <seat / usage / outcome / bundled>, because <risk it removes>
   price and limits    <price> | paying limit <n or none> | free limit <n>
   evidence            <the table and row behind each decision>
   watch               <number, threshold, owner>
   reopens if          <the events that force a re-run>
```

## Self-check

- [ ] Every input on the sheet names its source: a cost-sheet row, an analytics month, a measurement with an owner, or "scenario".
- [ ] The cost per request has separate lines for model, retries, serving and review, and any unset line says "not set".
- [ ] The cost per request is rounded where the source rounds, with the unrounded figure noted.
- [ ] Cost per user appears divided by all actives and by the people who trigger the cost, both shown.
- [ ] The free and paying split of that cost is written out.
- [ ] Three usage levels appear, each labelled as measured or scenario.
- [ ] Every percentage names its denominator, and "revenue left" names the costs it is before.
- [ ] The free-tier limit has a ceiling cost and the number of new payers it requires.
- [ ] Each recommendation row points to the table that supports it.
- [ ] The status line carries every open position the feature inherits, unchanged.
- [ ] At least one "watch" number has a threshold and an owner.

## Stretch goal

Change the premise: a provider cuts the large model's input price by half, so 2,400 input tokens cost ₹0.30 instead of ₹0.60. Re-run Table 1 and Table 4 and decide whether the free cap should rise from three to five.

**Expected result:** the model line falls to ₹0.30 + ₹0.22 = ₹0.52, retries to 8% of that, about ₹0.04, so an answer costs about ₹0.61 with serving. At a cap of five the ceiling becomes 46,488 x 5 x ₹0.61, about ₹1,41,788, needing about 952 new subscribers, close to today's three-answer figures. So the cut makes five affordable on paper. The failure mode to avoid is raising the cap on the price cut alone: prices that fall can rise, the review rate is still unmeasured and can add more per answer than the cut saved, and the pilot comparing three with five is the evidence the cap should move on. Record the cut, re-run the sheet, and let the pilot decide.
