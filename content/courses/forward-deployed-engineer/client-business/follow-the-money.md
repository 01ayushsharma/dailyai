> **Before you start:** this module assumes you have met the Kestrel Water engagement and its six tables in module 1. Every Kestrel figure below is **fictional**, invented for teaching, and describes no real water company. The arithmetic is deliberately simple; if you want to automate it, [python-for-ai](#/item/python-for-ai) covers the floor.

## Why this matters

It is week seven at Kestrel. You show Priya Dalgleish a path where Waterline Assist settles a small re-bill without an agent touching it, and the room likes it. Then Eleni Marchetti, the Finance Controller, asks the only question that matters to her: when it gets one wrong, what does that cost us, and who finds out? You do not have the number, so the path does not get approved, and you spend the following week getting a number you could have had in week two.

That is the ordinary way an engineering decision becomes a money decision. The confidence threshold on an automatic decision is not a tuning parameter; it is a position on how much of Kestrel's money you are willing to spend to save Kestrel's agent minutes. You cannot hold that position without knowing what a minute and a mistake are each worth here. Engineers who can follow a pound through the client's business get their designs approved, and they get them approved by the person who signs for the money rather than the person who likes the demo.

## The idea

Start with the dullest possible question and refuse to leave it: where does the money come in, and where does it leak out? For a water utility the answer has four parts, and your software touches exactly two of them.

Money comes in through the bill. A metered household pays a **standing charge** - a fixed amount per year for being connected - plus a **volumetric rate** for each cubic metre consumed. An unmetered household pays an amount derived from the property's rateable value and consumes as much as it likes. That difference matters more than it looks: on a metered account a leak produces a bill and an argument, and on an unmetered one it produces neither, which is why `accounts.tariff` is the first column you should look at when a contact arrives.

Money goes out through **cost to serve** - everything the utility spends to keep a customer supplied and billed, from abstraction and treatment through to the person answering the email. Inside that, three lines are yours to move. The **unit cost per contact** is what one inbound email or form costs to handle, which is mostly agent time. A **work order** is a crew in a van, and a van costs an order of magnitude more than an email. And refunds, allowances and **write-offs** - amounts billed and then given back or abandoned - come straight off revenue.

Then there is the money that never arrives. A **leak allowance** is a credit the utility gives a customer whose supply pipe leaked, which is revenue for water that was genuinely consumed and genuinely lost. **Bad debt** is billed revenue never collected. And unbilled consumption - water that went through a meter nobody read - is revenue sitting in a database as an estimate rather than a charge.

### Where your software sits in that flow

Four things move money at Kestrel, and Waterline Assist is in the loop for two of them.

The **bill** itself is not yours. Consumption times rate, computed in the billing system, which you are not touching and should say so out loud in week one. The **re-bill or refund decision** is yours: when an estimated bill is corrected by a verified reading, something is credited, and `policy_rules` says how much and who signs. The **work order** is yours: Waterline Assist can raise one, and each one it raises wrongly is a van sent to a property for nothing. And the **contact** is yours in the cheapest and most valuable way - every repeat contact you prevent is a unit cost that does not happen, and repeat contacts are where the business case for this engagement lives.

Notice what this does to the way you talk about accuracy. "The model is ninety per cent accurate" is not a sentence Eleni can use. "At this threshold, thirty-eight disputes in a hundred still reach an agent, and four of the sixty-two we settle automatically turn out wrong, which costs about this much to put right" is a sentence she can argue with - and arguing with it is the point, because she has her own figures and they will differ from yours.

### Why she always has a different number

Eleni will. Every time. This is not obstruction and it is not an error on either side: her figures are produced on the finance calendar, from the billing system, net of credits, for a period ending at a month end. Yours come from `contacts` and `bills` in a reporting replica, for a rolling ninety days, counting rows. Two honest people counting two different things.

The move is to stop defending your number and start reconciling the definitions. Ask which system hers comes from, what period it covers, and what is excluded. Then write both down side by side with their definitions attached, and let hers be the one that goes in the report. A figure Eleni cannot reproduce will not be used at Kestrel, whatever its provenance.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing a confidence threshold | Pick the value that scores best on the eval set and move on | Price both sides - review minutes saved against wrong decisions caused - and take the sum to the person who owns the money |
| Finance gives you a different volume figure | Re-run your query, send the correct one back | Ask which system, which period, what is excluded; publish both definitions and use theirs in the report |
| Asked what the engagement is worth | Quote the hours saved per contact | Quote the measure in the one-pager, with its denominator and the guardrail that must not get worse |
| The assistant could raise work orders automatically | Enable it; it is the impressive demo | Price a wrongly raised visit, show the number to the manager whose crews absorb it, and let him set the condition |
| A rule would let you settle small refunds with no human | Set a sensible-looking floor like ten pounds | Read the rule: if `requires_human` is set, there is no floor to find, and the saving you were modelling does not exist |
| Writing the weekly note | "Model accuracy improved to 0.91 this week" | "Automatic settlements would have saved 38 reviews this week and produced 4 we would have had to reverse; here is the net" |

The fourth row is the uncomfortable one. Enabling automatic work orders really does make the demo better, and the manager really will say yes eventually - but if he says yes without a price in front of him, the first bad week is yours, not his, and you will have spent his crews' time to make your demo land.

## Example

This fictional exchange is week seven at Kestrel, in Eleni Marchetti's office, two days after a demo.

> **You:** I want to ask for something before I build it. There is a class of dispute where the policy is unambiguous and the arithmetic is mechanical. I would like Waterline Assist to settle those without an agent, above a confidence threshold.
>
> **Eleni Marchetti:** How many is "those"?
>
> **You:** About sixty-two in a hundred disputes, at a threshold of 0.80. At 0.90 it is thirty-eight.
>
> **Eleni:** My number for disputes is 2,140 a quarter. What is yours?
>
> **You:** Mine is higher - I am counting rows in `contacts` with a billing triage label over ninety days, which will include people writing in twice about the same dispute. Yours is from the billing system and counts opened disputes. Can I take your definition and re-run mine against it?
>
> **Eleni:** Yes. And what does a wrong one cost?
>
> **You:** My estimate is £31.00 - the reversal plus the repeat contact it generates. I would rather use yours.
>
> **Eleni:** It is not only the £31.00. If we credit an account we should not have credited, I cannot recover it quietly; it goes through as an adjustment and it is visible. So the number you need from me is not the cost, it is how many of those a quarter I will tolerate being visible. Come back with a figure for that and I will tell you if it is survivable.
>
> **You:** Then can I propose the threshold at 0.80 for rules where `requires_human` is zero, and bring you the monthly count of reversals for the first two months before we widen it?
>
> **Eleni:** Bring me the first month before you widen anything.

Three things to notice. You arrived with a specific proposal and a specific number, which is what bought you the conversation; "can we automate some refunds" would have got a meeting in three weeks. You conceded the volume figure immediately and asked to adopt hers, which costs nothing and buys everything - she now has a reason to check your next number rather than dismiss it. And she reframed the question from cost to **visibility**, which you would not have guessed: the thing she is protecting is not £31.00 a case, it is the number of adjustments she has to explain. Write that down, because it is now a design constraint, and it is the kind of constraint that never appears in a requirements document.

## Common mistakes

- **Treating the threshold as a model-quality setting.** It is a spending decision with a named owner. Price both sides and take the sum to the person who signs.
- **Defending your figure against finance.** Reconcile the definitions instead, publish both, and report theirs. You will lose nothing and gain a check on every number you produce afterwards.
- **Costing only the obvious loss.** A wrong refund costs money and an adjustment somebody has to explain; a wrong work order costs a van and a manager's patience. Ask what the second cost is, every time.
- **Modelling a saving that the policy forbids.** If a rule carries `requires_human = 1`, no amount is small enough to skip the human, so automating under it saves nothing. Check the flag before you build the business case.
- **Using the vendor's units.** Tokens, latency and accuracy are your units. Contacts, crews, credits and complaints upheld are theirs. Translate before the meeting, not during it.
- **Asking "how do you make money?" in a workshop.** You will get the annual-report answer. Ask instead what the last unplanned cost was and what it was caused by; that is where the specifics are.

## Try it

Use these fictional Kestrel figures. At a confidence threshold of 0.80, 62 disputes in 100 are settled automatically and 4 of those 62 later turn out to be wrong. At 0.90, 38 are settled automatically and 1 turns out wrong. A human review costs Kestrel £6.40 of agent time; a wrong automatic settlement costs £31.00 to put right. Work out the total cost per 100 disputes at each threshold, decide which is cheaper, and then say what you would actually recommend to Eleni.

**Expected result:** at 0.80 the cost is 38 reviews at £6.40 (£243.20) plus 4 errors at £31.00 (£124.00), which is **£367.20**. At 0.90 it is 62 reviews (£396.80) plus 1 error (£31.00), which is **£427.80**. The cheaper threshold is **0.80, by £60.60 per 100 disputes**. If you got £427.80 for the lower threshold you have the automatic and reviewed counts the wrong way round. Now the part that is not arithmetic: this whole calculation only applies to rules where `requires_human` is zero, so before you recommend anything you check which disputes it covers - under `POL-REF-02` every decision is reviewed whatever the amount, and the saving you modelled does not exist there. And £60.60 per 100 disputes is small enough that Eleni's real objection, the visible adjustments, outweighs it. The honest recommendation is 0.80 on the unflagged rules only, with a monthly reversal count, which is roughly where the conversation above landed.

### The money map

Fill one of these in the first fortnight of any engagement, on one side of paper. It takes about an hour once you have the right three people.

```text
MONEY MAP - <client>, <date>, v<n>
================================================================================
REVENUE COMES IN FROM
  <stream 1>   <unit>   <who owns the number>   <which system it comes from>
  <stream 2>   ...

COST TO SERVE - the lines my software can move
  <line>       <cost per unit, and whose estimate it is>   <owner>
  <line>       ...

MONEY THAT NEVER ARRIVES
  <leakage / write-off / unbilled>   <roughly how much, whose figure>   <owner>

WHAT MY SOFTWARE TOUCHES
  Directly   <the decisions it makes that move money>
  Indirectly <the work it creates or prevents for other people>
  Not at all <the systems I am explicitly not changing - say this out loud>

PRICE OF BEING WRONG
  Error type          Cost to put right    Who sees it     Tolerable per month
  <false positive>    <amount, whose>      <name>          <number, whose>
  <false negative>    ...

NUMBERS I DISAGREE WITH FINANCE ABOUT
  Mine <value, source, period, what it counts>
  Theirs <value, source, period, what it counts>
  Reported figure: THEIRS. Reconciled on <date> with <name>.
```

## Recap

- Follow one pound end to end before you design anything: where it is billed, what it costs to serve, and where it leaks out. Four things move money here and your software is in the loop for two of them.
- A confidence threshold is a spending decision. Price the reviews it saves against the errors it causes, and take the total to whoever owns the money - but a saving modelled under a rule with `requires_human = 1` is not a saving at all, because the human is required at every amount.
- The finance controller will always have a different number. Reconcile the definitions, publish both, and report theirs.
- Ask what an error costs *and* who has to explain it. The second answer is usually the binding constraint and it never appears in a requirements document.
- All Kestrel organisations, people and figures in this module are fictional.
