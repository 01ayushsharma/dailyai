> **Before you start:** optional, and nothing later depends on it; read "What one answer costs, and what that does to your margin" and "Seats, usage, outcomes or bundled: four ways to charge for AI" first, since every formula here rebuilds their numbers. This module's PM Kit covers the same ground without formulas. Pocketwise and its figures are **fictional and illustrative**. No code: these are formulas you type into any spreadsheet.

## Why this matters

The two lessons before this one produced about a dozen numbers: ₹0.94 an answer, ₹5.64 an asker, ₹2.79 lakh a month, a ceiling of ₹1.31 lakh at a free cap of three. Within a week someone will change an input. The vendor moves a price, Tara measures the retry rate, Shalini sets a review rule, Dhruv wants to see a cap of five. If those numbers were worked out on a calculator, every change means re-deriving all of them and hoping the rounding matches. If they live on one sheet with the inputs in one place, every change is one cell, and everyone who reads the sheet can see where each figure came from.

## The idea

Build the sheet in two blocks: **inputs**, which are typed and each carry their source, and **outputs**, which are formulas and never typed. A number that is typed in the output block is a number nobody can audit.

### The input block

Column A holds the label, column B the value, column C the source. Every value comes from the course cost sheet or the November analytics column, or is a scenario you label as one.

| Cell | Input | Value | Source |
|---|---|---|---|
| B2 | Large model, input, ₹ per 1,000 tokens | 0.25 | Cost sheet |
| B3 | Large model, output, ₹ per 1,000 tokens | 1.00 | Cost sheet |
| B4 | Input tokens per answer | 2,400 | Cost sheet |
| B5 | Output tokens per answer | 220 | Cost sheet |
| B6 | Retry and failure allowance | 8% | Cost sheet, not yet measured |
| B7 | Retrieval and serving, ₹ per answer | 0.05 | Cost sheet |
| B8 | Human review, ₹ per item | 22 | Cost sheet |
| B9 | Share of answers reviewed | 0% | Scenario: no rule set yet |
| B10 | Monthly active users | 412,000 | Analytics, Nov 2026 |
| B11 | Plus subscribers | 24,600 | Analytics, Nov 2026 |
| B12 | Plus price, ₹ | 149 | Cost sheet |
| B13 | Share of actives who ask | 12% | Cost sheet scenario |
| B14 | Answers per asker per month | 6 | Cost sheet scenario |
| B15 | Free-tier cap, answers per month | 3 | Scenario, from the pricing lesson |

Column C is not decoration. When Tara replaces B6 with a measured figure, its source changes from "not yet measured" to her pilot and a date, and anyone reading the sheet sees which outputs now rest on evidence.

### Cost per answer

**Contribution margin** is revenue minus the costs that rise with each unit sold, here the per-answer costs, before fixed costs such as salaries; module 5's three-year bill holds those. The per-answer formulas come first, in column E:

```text
E2  model cost        =B4*B2/1000 + B5*B3/1000
E3  retries           =B6*E2
E4  review per answer =B8*B9
E5  cost per answer   =ROUND(E2+E3+B7+E4, 2)
```

E2 returns 0.82 and E3 returns 0.0656. Without the ROUND, E5 returns 0.9356; with it, 0.94, which is the figure the course cost sheet prints. Round where the source rounds, so your sheet and the cost sheet agree, and say so in a note on the cell. Every later total multiplies E5, so the choice matters: 296,640 answers at 0.9356 is about ₹2.78 lakh, and at 0.94 it is about ₹2.79 lakh.

### Per user and per month

```text
E6   askers                    =B10*B13
E7   answers per month         =E6*B14
E8   assistant cost per month  =E7*E5
E9   cost per monthly active   =E8/B10
E10  cost per asker            =B14*E5
```

With the inputs above these return 49,440 askers, 296,640 answers, ₹2,78,842, ₹0.68 and ₹5.64. E9 and E10 are both true; E10 is the one that describes the people creating the cost.

### Margin and break-even

```text
E11  contribution per Plus asker      =B12-E10
E12  contribution margin, Plus asker  =E11/B12
E13  break-even answers per seat      =B12/E5
E14  free askers                      =(B10-B11)*B13
E15  free-tier ceiling per month      =E14*B15*E5
E16  new Plus needed for the ceiling  =E15/B12
E17  Plus price uplift to carry E8    =E8/B11
```

These return ₹143.36, 96.2 per cent (denominator: the ₹149 fee), about 158 answers, 46,488 free askers, ₹1,31,096, about 880 subscribers, and ₹11.34. The last is the **break-even price** in the form Rukmini will ask for: if Plus alone had to carry the assistant at the canon's usage, each subscriber would need to pay about ₹11.34 more a month. That is a test of scale, not a proposal to raise the price.

### Three usage levels

Copy the column three times with B14 at 3, 6 and 12, and the sheet gives the table every later pricing conversation needs:

| Answers per asker per month | 3 | 6 | 12 |
|---|---|---|---|
| Cost per asker (E10) | ₹2.82 | ₹5.64 | ₹11.28 |
| Assistant cost per month (E8) | ₹1,39,421 | ₹2,78,842 | ₹5,57,683 |
| Cost per monthly active (E9) | ₹0.34 | ₹0.68 | ₹1.35 |
| Contribution margin, Plus asker (E12) | 98.1% | 96.2% | 92.4% |

Three and twelve are scenarios around the canon's six, not measurements. The pattern is the point: the per-subscriber margin barely moves, while the monthly bill quadruples from the left column to the right.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Setting up the sheet | Inputs and results mixed in one column | Inputs typed in column B with a source in C; outputs only formulas |
| Tara measures retries at 11% | Edit E5 to 0.96 by hand | Change B6, record her pilot and date in C6, read the new E5 |
| Rounding | Leave E5 unrounded "for precision" | Round where the cost sheet rounds, and note it on the cell |
| Showing the CEO | Send the whole workbook | Send the three-level table and E17, with the inputs listed underneath |
| A scenario value | Type 12 into B14 and save | Copy the column, label it a scenario, keep 6 as the base |
| Review is introduced | Add ₹22 to the monthly total once | Set B9, so review flows into every answer and every total |

The rounding row is where a careful person goes wrong. Unrounded looks more accurate, and to four decimal places it is. But two documents now carry ₹2.78 lakh and ₹2.79 lakh for the same thing, and the next meeting is about the difference rather than the decision. Matching the source's rounding, and saying so, is the honest column.

## Example

This fictional exchange is the afternoon you share the sheet with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** Your sheet says the assistant costs ₹2.78 lakh a month. The cost sheet everyone has been quoting says ₹2.79.
>
> **You:** Mine is more precise. The cost sheet rounds ₹0.9356 up to ₹0.94 before multiplying.
>
> **Arjun:** And which one does Rukmini repeat to the board?
>
> **You:** Probably whichever she saw last.
>
> **Arjun:** Then you have created a discrepancy of a thousand rupees and a week of questions about it. Nobody decides anything on the difference.
>
> **You:** Fair. I'll round the cost per answer where the cost sheet does, and put a note on the cell saying the unrounded figure is ₹0.9356.
>
> **Arjun:** And lock the formula cells. If someone types over E8, nobody will know.
>
> **You:** Agreed, with one exception: the scenario columns stay editable, labelled as scenarios.

Arjun's point changed the sheet: precision that creates a second number for the same thing costs more than it is worth. You kept the precision in a note rather than throwing it away, and his request to lock the formulas closed the gap that makes sheets untrustworthy.

## Common mistakes

- **Typing a result instead of computing it.** A hand-typed output survives every input change unaltered and silently wrong. Every output cell is a formula.
- **Inputs without sources.** A value with no source cannot be challenged or updated. Column C names the canon row, the measurement or the word "scenario".
- **Rounding differently from the source.** Two figures for one thing start an argument about arithmetic. Round where the source rounds and note the unrounded value.
- **Overwriting the base case with a scenario.** Keep six questions as the base and copy the column for three and twelve, so the base is never lost.
- **Leaving review out of the per-answer formula.** Added once to a monthly total, it never scales with use. Put the review share in an input and let it flow through E5.

## Try it

Shalini Iyer rules that every answer mentioning a savings goal goes to an analyst first, and Tara estimates from the question logs that this would be 2 per cent of answers. Change one input and read the new cost per answer and monthly cost at the base usage.

**Expected result:** set B9 to 2%. E4 becomes ₹22 x 0.02 = ₹0.44, so E5 = ROUND(0.82 + 0.0656 + 0.05 + 0.44, 2) = ₹1.38. At 296,640 answers, E8 is about ₹4,09,363, roughly ₹4.09 lakh against ₹2.79 lakh before, a rise of about 47 per cent of the old monthly cost from one compliance rule. Tara's 2 per cent is an estimate in this exercise, not a canon figure, so its source cell says so. If you added ₹0.44 to E5 by hand, the next change to retries will overwrite your review cost without anyone noticing; if you added ₹1,30,522 (296,640 x 2% x ₹22) to the monthly total once, you have the right month and the wrong sheet, because it will not scale with usage.

### The sheet audit

```text
SHEET AUDIT                                        <sheet name>, <date>
================================================================================
[ ] Every input in one block, each with a source or the word "scenario"
[ ] No output cell contains a typed number
[ ] Rounding matches the source document, noted on the cell
[ ] Review, retries and serving flow through the per-request formula
[ ] The base case is untouched; scenarios are copies, labelled
[ ] Formula cells locked; the owner of each input is named
[ ] The one number for the decision-maker is on its own line, with its inputs
```

## Recap

- Separate typed inputs, each with a source, from outputs that are only formulas; a typed output is unauditable.
- Round the cost per answer where the cost sheet rounds (₹0.94, unrounded ₹0.9356) so the sheet and the canon agree.
- On the illustrative figures the sheet returns ₹5.64 an asker, ₹2.79 lakh a month, about 158 break-even answers per Plus seat and a ₹11.34 uplift if Plus alone carried the assistant.
- Across 3, 6 and 12 answers a month, the Plus asker's margin moves from 98.1 to 92.4 per cent while the monthly bill quadruples.
- Every figure is illustrative; change the price inputs to a provider's current published prices before using the sheet for real.
