> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

At the end of this kit you have one document: a **launch and rollout plan** for a model-backed feature. It names the fallback and the kill switch, the shadow phase and what it must show, each rollout step with the condition to enter it and the condition to leave it, the numbers that stop the rollout, who is on call, and what support, leadership and users are told at each stage.

The worked version is Pocketwise's plan for smart categorisation, written in January 2027 after the offline evaluation and before any user sees a model category. The blank is the same plan with every line turned into an instruction. A first draft takes an afternoon if the release shapes, the Monday six and the model-change gate from this module already exist; most of that afternoon is getting engineering, data science and support to agree to numbers they will be held to.

## Why this kit, not something heavier

A sceptical engineering lead will say a rollout plan is what the feature-flag tool already does: set a percentage, watch the graphs, roll back if something breaks. The tool does the mechanics. It does not prevent the two failures this plan exists for.

The first is **the step that moved because the calendar did**. Without written exit conditions, the rollout widens on the date in the project plan, and the evidence that should have stopped it is read afterwards, at a larger percentage. The second is **the incident with no owner in its first hour**: the numbers cross a line, three people see it, each assumes another is acting, and the kill switch that exists is not flipped because nobody was named as the person who flips it.

## How to use it

- **Draft it before the offline evaluation finishes**, so the stop numbers are argued about while nobody yet knows whether the model passes them.
- **Agree it in one meeting** with engineering, data science, support and, for anything users read about their money, compliance. Each person signs the line they own.
- **Read it at every gate.** Moving to the next step is a ten-minute meeting that reads the exit conditions aloud against the numbers. If a number is missing, the step waits.
- **Re-use it for every model change**, not only the first launch. A retrained model, a new prompt or a forced provider version goes through a shorter version of the same plan.
- **If a gate passes with every number unchanged from the step before**, check the dashboard is reading the right users before you celebrate; a flat line at a new step is often a filter that did not update.

## The filled example: Pocketwise, January 2027

```text
LAUNCH AND ROLLOUT PLAN                     Smart categorisation, January 2027
================================================================================
OWNER         You (AI PM)          SIGNED  Arjun Velayudhan, Tara Mukhopadhyay,
                                           Felix Noronha, support lead, 12 Jan
SCOPE         Model category shown on transactions. NOT in scope: spending
              insights (own plan, own shadow), Ask Pocketwise (no road this
              quarter, module 5), any training on user corrections (consent
              scoped and conditional, two conditions unmet, module 4).
FALLBACK      Pattern table, as today. Confirmed by Arjun in staging, 10 Jan.
KILL SWITCH   Flag "cat_model". Flip: you, Arjun, on-call engineer.
              Measured time to pattern table for all users: <Arjun, 10 Jan>.
              Per-segment flip (one bank, one category) tested: yes.
```

**Shadow phase, 13-19 January**

| Line | Plan | Evidence behind it |
|---|---|---|
| Traffic | All transactions, model output stored, never shown | Overrides of correct table answers are the main risk; blanks-only shadow would miss them (Arjun and you, 9 Jan) |
| Cost | ₹72,900 x 7 / 30 = about ₹17,000 for the week | 24,300,000 x ₹0.0030 = ₹72,900 a month (cost sheet, illustrative; check the current price list) |
| Truth | Analysts label 40 disagreements per category, 400 in all, stratified | 400 x ₹22 = ₹8,800 (cost sheet) |
| Exit | On the 400 labelled disagreements, the model is right more often than the table in every category with 40 rows read; Income and Transfers reported separately whatever the result | Eval sheet: rules right on 0 of 20 Income and 15 of 42 Transfers rows |
| Exit | Model call is off the request path, confirmed by Arjun | Technical note in 'Shadow, canary, staged and flagged' |

**Rollout steps**

| Step | Users (of 412,000 Nov MAU) | Enter when | Leave for next step when | Stop and flip back if |
|---|---|---|---|---|
| 1 per cent | 4,120, random, rest as comparison | Shadow exits passed; kill switch tested | 7 days and one month-end passed; treatment corrections per user no higher than comparison; weekly labelled sample (400 rows) no worse than the table in any category | Wrong-category tickets from treatment users exceed their share of users; consistency check fails |
| 10 per cent | 41,200 | Step 1 exit read aloud at the gate | 14 days; same conditions; Plus conversion no lower than comparison at each weekly read (Dhruv's guardrail) | As step 1, or conversion below comparison two weeks running |
| 50 per cent | 206,000 | Step 2 exit read | 14 days; same conditions; slices for Income, Transfers and mixed business-personal accounts each read | As step 2 |
| 100 per cent | 412,000 | Step 3 exit read; support script updated | Not applicable: becomes the Monday six | Kill switch kept for the life of the model |

The baseline for "wrong-category tickets" is November's 1,180 of 6,610 tickets, 17.9 per cent; for corrections, 541,000 recategorisations on 24,300,000 transactions, 2.2 per cent. Both are the pattern table's figures and the comparison group carries them forward week by week.

Two lines in this plan were argued over before anyone signed. Dhruv Bhatia wanted step 2 to start after seven days; it waits fourteen so that each step's read covers a salary credit or a month-end, not only an ordinary week. And Tara Mukhopadhyay refused a single overall accuracy exit for shadow week, because an overall figure would let a strong Food and dining result carry a weak Transfers one; the per-category condition is hers.

**People and messages**

| Who | What | When |
|---|---|---|
| On call | Arjun's engineering rota; you as incident lead for behaviour problems | Every day of every step, named in the rota by 12 Jan |
| Support | Script: what a model category looks like, how corrections work, what to say if a category is wrong, nothing promised about accuracy | Before step 1; updated before step 4 |
| Leadership | One paragraph per gate: step, numbers read, decision | At each gate, to Rukmini Deshpande |
| Users | No announcement before 100 per cent. Any in-app line about categories goes to Shalini Iyer first | Step 4 |
| Abuse case | Merchant text is outside our control; a merchant renaming itself to land in a category is a segment to watch, sliced by merchant in the weekly sample | Every weekly read |

## The blank you copy

```text
LAUNCH AND ROLLOUT PLAN                                  <feature>, <date>
================================================================================
OWNER        <one name>     SIGNED  <every person who owns a line, and date>
SCOPE        <what is shipping>   NOT in scope: <adjacent features, and why>
FALLBACK     <what users see with the model off>   confirmed by <name, date>
KILL SWITCH  <flag name>   flip: <names>   time to fallback: <measured, date>
             per-segment flip tested?  <yes / no>
--------------------------------------------------------------------------------
SHADOW       dates: <...>   traffic: <all / subset, and why>
             cost: <volume x unit price, with the price's date and source>
             truth: <who labels, how many, stratified by what>
             exit: <condition on labelled results, per segment, denominators>
             exit: <the model call cannot slow or break the user's request>
--------------------------------------------------------------------------------
STEP   USERS (of base)   ENTER WHEN        LEAVE WHEN            STOP IF
<1%>   <count, how chosen> <condition>     <days, cycle, numbers> <trigger>
<...>  <...>             <...>             <...>                 <...>
100%   <base>            <...>             becomes monitoring    kill switch kept
BASELINES    <each stop number's baseline, with count and denominator>
--------------------------------------------------------------------------------
ON CALL      <rota owner>   incident lead for behaviour: <name>
SUPPORT      <script contents>   ready by: <step>
LEADERSHIP   <what each gate note contains>   to: <name>
USERS        <when told, what, who approves wording>
ABUSE CASE   <who could deliberately push the feature, and how it is watched>
================================================================================
```

## Self-check

- [ ] Every rollout step has an entry condition and a leave condition, and neither is only a date.
- [ ] Every stop number has a baseline written with its count and denominator.
- [ ] The fallback is named and someone has confirmed what users see with the flag off.
- [ ] The kill switch has named people who may flip it and a measured time to fallback.
- [ ] The shadow phase says how disagreements are labelled, and the sample is stratified by segment.
- [ ] At least one slice that the overall average could hide is read separately at every step.
- [ ] The canary is chosen at random, with a comparison group.
- [ ] Any cost line shows volume times unit price and says the price must be checked.
- [ ] A named person is on call for every day of every step.
- [ ] The support script exists before the first user sees the feature.
- [ ] The plan names a deliberate-misuse case and how it is watched.
- [ ] Out-of-scope items carry their reason, including any open decision inherited from earlier work.

## Stretch goal

Rewrite the plan for a feature whose fallback is not a working older system - for example, a new feature with nothing before it, so the kill switch turns it off and leaves nothing in its place. Change what the stop conditions and the user messages must say.

**Expected result:** the stop conditions become stricter and earlier, because flipping back now removes value users have started to rely on rather than restoring a known baseline, and the user message has to say what happened to the feature, not only that something changed. A plan that keeps the same steps and notes "fallback: none" has not taken the premise seriously: with no fallback, containment is a visible outage, and the plan needs a decision, made in advance, about which harm justifies one.
