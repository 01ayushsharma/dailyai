> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

At the end of this kit you have one artefact: a **four-quarter AI roadmap** for an established product, on one page. Each quarter states the outcome it is meant to produce as a number with its denominator, the dependencies that must be in place first, and the decision gate at which someone named decides whether the next quarter happens as written. Under the four quarters sits a list of what is deliberately not on the roadmap, and why.

The first draft takes about two hours if you already have the module's other artefacts - the blast-radius sheet, the change-impact sheet, the shortlist ranking sheet. Without them it takes longer, because the roadmap is where their conclusions are put in order.

## Why this kit, not something heavier

A sceptical engineering lead will say a roadmap for AI work is a fiction, since nobody can promise when a model will be good enough. That is right about dates and wrong about roadmaps. This one promises outcomes and gates, not models, and it prevents two failures heavier plans tend to produce.

**The roadmap that is a release schedule.** "Q1: categoriser v1. Q2: v2 with the larger model. Q3: assistant beta." Each line names a version, none names what changes for users, and nobody can tell in June whether Q1 worked. Writing outcomes instead of versions makes every quarter checkable.

**The roadmap that promises the blocked item.** A feature with an unanswered compliance question gets a quarter anyway, because leaving it off looks like giving up. Once it is on a slide, the date becomes the commitment and the question becomes an obstacle. This kit gives blocked items a decision gate instead of a delivery quarter, and a written list of what is not on the page.

## How to use it

- **Draft it after the shortlist ranking, not before.** The roadmap orders what the ranking let through; it does not re-argue the ranking.
- **Write each gate with the person who decides it in the room.** A gate Shalini Iyer owns is drafted with Shalini, not sent to her.
- **Re-run it at every gate, not every quarter.** A gate that passes changes nothing; a gate that fails rewrites everything after it, the same week.
- **Keep the not-on-it list as long as the roadmap.** When someone asks "why isn't X on here?", the answer should already be written.
- **If nothing moves between two versions, check the gates were held.** A roadmap that never changes is usually one whose gates nobody looked at.
- **Never replace an outcome with a version number to make a quarter look done.** If the outcome was missed, the quarter was missed.

## The filled example: Pocketwise, December 2026

Drafted by you, 18 December 2026, with Arjun Velayudhan (build), Tara Mukhopadhyay (measurement), Shalini Iyer (compliance gates) and Rukmini Deshpande (sign-off). Figures are canon rows from the Pocketwise tables; every one is illustrative.

**Status of inherited positions, unchanged by this roadmap:** smart categorisation's consent is scoped and conditional, with two conditions unmet (module 4): the notice sentence saying corrections improve categorisation, and withdrawal reaching the extract. Ask Pocketwise has no road this quarter (module 5); its open item with Shalini is due 15 January 2027.

| Quarter | Outcome (number, denominator, baseline) | Work | Dependencies | Decision gate |
|---|---|---|---|---|
| Q1 2027 (Jan-Mar) | Uncategorised share on the flag cohort below November's 18.5% (4.5m of 24.3m transactions); wrong share on the 500-row sheet no worse than 9.0% (45 of 500) | Categorisation pilot behind a flag; pattern table as fallback; evaluation set up with Tara | Labelled sample (exists: 500 rows, Nov 2026); Rukmini's answer to the analysts on roles by 31 Jan | **G1, 31 Mar.** Tara reports both numbers; Arjun confirms the flag and fallback work. Owner: you. Fail = stay on pilot, Q2 rewritten |
| Q2 2027 (Apr-Jun) | Manual recategorisations per correcting user below November's 7.3 (541,000 / 74,000) | Rollout to all users if G1 passes; correction loop learning from users' fixes | **Shalini's two conditions met** before any correction is used for learning; analysts' review queue running at ₹22 per item | **G2, 30 Jun.** Shalini confirms both conditions in writing. Fail = rollout continues, correction loop stays off |
| Q3 2027 (Jul-Sep) | Duplicate-transaction tickets below November's 520 a month (of 6,610 tickets) | Duplicate detection pilot, only if Arjun's spike says it is a model problem; labelled business-card slice for R2-type users | Arjun's spike result (due 3 Feb 2027); a count of business-card users before Tara sizes the slice | **G3, 30 Sep.** Arjun and Tara decide pilot continues or stops |
| Q4 2027 (Oct-Dec) | A written go/no-go on whether Ask Pocketwise is considered for 2028 - a decision, not a launch | None built. Decision memo only | Shalini's answer on the third-party question; correction loop live since G2 | **G4, 15 Dec.** Rukmini decides on the memo. "No" is a valid result |

**Cost line.** Categorisation on all 24.3 million monthly transactions is about ₹72,900 a month on the cost sheet (24,300,000 x ₹0.0030), about ₹0.18 per monthly active (72,900 / 412,000). Real model prices change often and vary by provider; look up the current published price list before using this for a real decision.

**Evidence behind the extreme calls.** Duplicate detection is in Q3, not Q1, because Arjun will not give an estimate until he has looked at how duplicates arrive (his note on this draft, 18 December 2026); the spike date is his. Ask Pocketwise has a gate and no work because its open item is unanswered as of 18 December 2026 (Shalini, module 5 open item).

**Deliberately not on it**

| Item | Why not | What would put it on |
|---|---|---|
| Agentic bill-payment helper | Two hard stops: payment consent does not exist; payment initiation is regulated (module 1 kit; module 15 evaluates it) | Nothing this roadmap can change |
| AI spending tips | A judgement about the user's money - Shalini's advice line; 300 "asked for advice" tickets kept as demand evidence | A gate design Shalini accepts |
| Smart reminders | A wrong date can cost a fee; reaches the core job | Categorisation proven through G2, and a rule that never moves a reminder later than the user's date |
| Savings-goal maths (330 tickets) | A deterministic defect, sent to engineering | Not an AI item |
| "Upgrade to the larger model" | A version, not an outcome | A measured outcome it would move |

## The blank you copy

```text
AI ROADMAP                                         <product>, <date drafted>
Drafted by <you> with <build owner>, <measurement owner>, <gate owners>
Signed off by <the person who can say yes to all four quarters>
================================================================================
INHERITED POSITIONS (unchanged unless a gate below changes them)
  <feature>: <its current approval or blocking status, with owner and date>

QUARTER <n>  <months>
  OUTCOME       <one number, its denominator, and the baseline it moves from>
  WORK          <what is built or run - never a model version on its own>
  DEPENDS ON    <data / approval / people / spike result>, each with an owner
                and a date
  GATE          <date>  decided by <name>  on <the evidence they will see>
  IF IT FAILS   <what happens to this quarter and the ones after it>
(repeat for four quarters; a blocked item gets a gate and no work)

COST LINE       <volume> x <cost per request> = <monthly cost>, per <denominator>
                price source and date: <published price list, date checked>

EVIDENCE        <for each extreme placement: the number or named person, the
                document, the date>

NOT ON IT
  <item> | why not: <hard stop / blocked / not an AI problem / version, not
  outcome> | what would put it on: <condition, or "nothing this roadmap can change">
```

## Self-check

- [ ] Every quarter's outcome is a number with a stated denominator and a baseline taken from a table you can name.
- [ ] No row's work column consists only of a model name or version.
- [ ] Every dependency has an owner and a date.
- [ ] Every gate names one person who decides it and the evidence they will see.
- [ ] Every gate says what happens if it fails, including to later quarters.
- [ ] Any item blocked by an open approval has a gate and no build work.
- [ ] Inherited positions are stated at the top and no quarter contradicts them.
- [ ] The cost line shows its multiplication and carries a dated price source.
- [ ] The not-on-it list has at least as many reasoned entries as there are quarters.
- [ ] Each extreme placement has an evidence line with a number or a named person and a date.

## Stretch goal

Change one premise: on 15 January 2027 Shalini answers the third-party question with "no - a user's own transaction records may not go to a named third party at answer time". Redraft Q4 and the not-on-it list.

**Expected result:** Q4's gate disappears and Ask Pocketwise moves to the not-on-it list with "Shalini's answer of 15 January 2027" as the reason and a changed premise as the only thing that would put it back - for example, an approach that does not send the records to a third party, which is a new build-or-buy question (module 5), not a delay. Q4 is then free for whatever passed G3, or stays empty with that said. The failure mode to avoid is moving the assistant to "Q1 2028": that turns a refusal into a date and recreates the roadmap that promises the blocked item.
