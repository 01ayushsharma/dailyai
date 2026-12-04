> **PM Kit.** An artefact you can use at your own company on Monday, with a worked Pocketwise version and a blank to copy. Everything about Pocketwise is **fictional and illustrative**. No code in this one - the filled sheet is the deliverable.

## Goal

At the end you have four artefacts on one or two pages: a **stakeholder map** saying what each person needs from the AI work and what they fear from it; an **escalation path** saying who decides what when people disagree; a **team plan** for the next two quarters, hire by hire, each tied to the decision it unblocks; and a **weekly update** template short enough that people read it.

The first draft takes about two hours, most of it spent on the "fears" column, which you fill in after talking to each person rather than guessing. The weekly update then takes fifteen minutes a week.

None of it is new paperwork for its own sake. Each artefact replaces a conversation you would otherwise have repeatedly, and badly, under pressure.

## Why this kit, not something heavier

A sceptical senior PM will say a stakeholder map is a consultant's poster and a RACI chart already exists. The answer is two failure modes this kit prevents and a RACI chart does not.

**The fear nobody said out loud.** A RACI chart records who is responsible, not what they are afraid of. On AI work the fears drive the behaviour: the engineering lead who fears an estimate he cannot defend will pad it; the compliance officer who fears a wording she has not seen will block the launch late. Writing the fear down, in their words, lets you design around it early.

**The disagreement with no owner.** AI work produces disagreements ordinary software rarely does - whether a quality bar is high enough, whether a wording is advice, whether to switch models after a demo. Without a written path, each one escalates to the CEO by default, who then decides it without the evidence. The escalation path names who decides which kind of question, and what evidence they need.

## How to use it

- **Draft it in your first month**, after one conversation with each person on the map. Fill in "needs" and "fears" from what they said, not from their job titles.
- **Show each person their own row** and ask whether it is fair. A row the person disagrees with is the most useful thing on the page.
- **Agree the escalation path with the deciders named in it**, once, before the first disagreement. Agreeing it during one looks like choosing a referee who will rule your way.
- **Re-run the team plan at every decision gate.** A hire tied to a gate moves when the gate does.
- **Send the weekly update on the same day every week**, even when nothing moved. "Nothing moved, and here is why" is information.
- **If the map has not changed in a quarter, you have stopped talking to people.** Fears change after every launch and every incident.

## The filled example: Pocketwise, January 2027

**1. Stakeholder map**

| Person | Needs from the AI work | Fears | What you do about it | Evidence |
|---|---|---|---|---|
| Rukmini Deshpande, CEO | A date and a decision she can repeat to the board | Telling the board "on track" and being wrong | One-page update; every unknown has a gate date | Headcount review, wk 6 |
| Arjun Velayudhan, engineering | Questions he can estimate | Being held to a guess about a model | Build estimates only after a clear-win gate | Planning meeting, January |
| Tara Mukhopadhyay, data science | Bounded questions; time to evaluate | Her evaluation time eaten by ad hoc requests | Experiment briefs; growth questions to standing reports | Her own estimate of her week, January |
| Felix Noronha, design | Failure states designed before launch | A launch video that hides them | Failure state in every demo; sign-off on scope copy | Insights review, January |
| Shalini Iyer, compliance | Every user-facing wording before it ships | A wording that reads as advice, found after launch | Wordings to her before filming or release; her ruling recorded | Share-card review, January |
| Dhruv Bhatia, growth | Activation and Plus conversion moving | Being slower than a competitor's "AI" launch | A visible guardrail and a gate date he can plan to | Plus conversion 6.0% of 412,000 MAU, November |
| Two support analysts | Clear ownership as the model arrives | The pattern table, their job, made redundant | They own the labelling guide and the eval sample | Labelled the 500-row sheet |

**2. Escalation path**

| Kind of disagreement | First conversation | Decider | Evidence the decider needs |
|---|---|---|---|
| Is the quality bar high enough? | You and Tara | You, for sample and bar; Tara, for method | Eval sheet row counts for the affected categories |
| Is this wording advice? | You and Felix | Shalini, final | The exact screen and the user's next action |
| Can it ship on this date? | You and Arjun | Rukmini, after the gate | Gate outcome and Arjun's post-gate estimate |
| Should we switch to a new model? | You and Tara | You, against the bar; Rukmini if cost changes | Candidate's result on the same 500 rows |
| Growth wants to move faster than the gate | You and Dhruv | Rukmini | The guardrail, the gate date, the cost of waiting |
| Use user data for training | You and Tara | Shalini | The two unmet consent conditions, status of each |

The last row stays open: training on corrections is scoped and conditional, with two conditions unmet (module 4), and no escalation route bypasses Shalini on it.

**3. Team plan, Q1-Q2 2027**

| When | Hire or change | Unblocks | Condition | Default if the condition slips |
|---|---|---|---|---|
| Q1 | Data engineer | Repeatable joined data for evaluation | None - approved | - |
| Q1 | Analysts take labelling guide and eval sample | Quality bar on a maintained sample | Training time agreed with support lead | - |
| End Feb | Build-or-buy gate | Choice of second hire | Tara's spike result | Hire released as AI engineer |
| Q2 | AI engineer or ML engineer | Running the chosen model daily | Gate outcome | AI engineer |
| Q2 | Pipeline review by Arjun's team, fortnightly | Tara no longer reviews her own pipeline | None | - |
| Not planned | Ask Pocketwise team | - | "No road, this quarter" stands | Revisit at the Q3 plan |

Two rows carry the plan. The end-February gate decides which engineer Pocketwise hires, and its default exists because Rukmini would not hold a hire for a decision with no date. The "not planned" row is there so that nobody reads an empty Ask Pocketwise line as an oversight: it is a decision, and the plan says when it is next looked at.

**4. Weekly update, week 6**

```text
                                             Categorisation, wk 6 2027
DECISION    None this week.
GATES       Transfers spike - gate 14 Feb, three options agreed: yes
            Build-or-buy - gate 28 Feb, options agreed: yes
NUMBERS     Rules right on 362 of 500 eval rows (72.4%); unchanged.
            Transfers right on 15 of 42 eval rows; spike running.
RISKS       If the data engineer is not in post by 1 Mar, the Q2 pipeline
            slips one month; owner: you.
ASKED       Dhruv: "Can insights launch with categorisation?" -> after
            Shalini rules on wordings, 21 Feb.
STOPPED     Nothing this week.
```

## The blank you copy

```text
STAKEHOLDER MAP                                  <product>, <month year>
Person, role | Needs (their words) | Fears (their words) | What you do | Evidence
<name, role> | <what they need from the AI work> | <what they fear from it,
             | as they said it> | <the one change you make> | <date, source>
(one row per person who can stop or speed the work, including domain experts)

ESCALATION PATH
Kind of disagreement | First conversation | Decider | Evidence needed
<a question that recurs on AI work> | <two names> | <one name> | <a document
or a number with its denominator>
(cover at least: the bar, user-facing wording, ship date, model switch,
 use of user data)

TEAM PLAN                                        <quarter> - <quarter>
When | Hire or change | Unblocks | Condition | Default if it slips
<quarter or gate date> | <role or internal change> | <the decision it serves>
| <the gate or approval it waits on> | <what happens if that slips>
Not planned: <work you are deliberately not staffing, and why>

WEEKLY UPDATE                                    <feature>, <week>
DECISION    <what you need, from whom, by when> | none this week
GATES       <work>  gate <date>  options agreed: <yes/no>
NUMBERS     <figure> of <denominator> (<per cent>); compared with <what>
RISKS       If <trigger>, then <consequence>; owner <name>
ASKED       <question, in the asker's words> -> answer by <date>
STOPPED     <what was stopped, and what it saved>
```

## Self-check

- [ ] Every "fears" cell is in the person's own words and has a conversation date in the evidence column.
- [ ] Each person on the map has seen their own row.
- [ ] The map includes at least one domain expert who is not a manager.
- [ ] Every escalation row names exactly one decider.
- [ ] Every escalation row names the evidence the decider needs, as a document or a number with its denominator.
- [ ] The deciders agreed the escalation path before the first disagreement it covers.
- [ ] Every hire in the team plan names the decision it unblocks.
- [ ] Every conditional hire has a default if its condition slips.
- [ ] The team plan lists at least one thing deliberately not staffed.
- [ ] The weekly update's first line is a decision or "none".
- [ ] Every number in the update carries its denominator.

## Stretch goal

Rukmini announces that Pocketwise will be acquired by a bank in six months, and the bank's own compliance team will review everything shipped after that. Redo the escalation path and the stakeholder map for the next two quarters.

**Expected result:** new rows for the bank's compliance team and probably its technology lead, with their needs and fears filled in after talking to them, and an escalation path where Shalini's rulings may now need a second sign-off - which changes ship dates, so the team plan's gates move too. The failure mode to avoid is adding the bank as one row labelled "acquirer" with the fear "unknown" and leaving every decider unchanged: that map describes the company you had, not the one you are about to work in.
