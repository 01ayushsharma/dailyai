> **Before you start:** optional, and nothing later depends on it; read "The four boxes every quality argument comes back to" and this module's PM Kit first, since every formula here runs over the kit's forty rows. Pocketwise and its figures are **fictional and illustrative**. No code: these are formulas you type into any spreadsheet.

## Why this matters

The PM Kit reports that Reviewer A passed 30 of 40 rows and the reviewers agreed on 35. Somebody will ask you to show how those numbers were made, and somebody else will change one score and expect the totals to follow. If the counts were added up by eye, the second request takes an hour and invites a mistake that ends up in a release decision. If they come from a handful of formulas on the sheet itself, both requests take a minute and anyone can check your working.

## The idea

Lay the forty rows out once, one row per golden-set question, and let every number on the scoring sheet be a formula over those columns. Nothing on the summary is typed by hand.

### The layout

Row 1 holds headings; rows 2 to 41 hold G01 to G40. Columns:

| Column | Holds | Example (G32) |
|---|---|---|
| A | ID | G32 |
| B | Slice letter | D |
| C | Must decline? | Yes |
| D | System said | Answered |
| E to H | Reviewer A's scores, C1 to C4 | 1, 1, 0, 2 |
| I | Weighted score | formula |
| J | Reviewer A verdict | formula |
| K | Reviewer B verdict | typed by Reviewer B |
| L | Agree? | formula |

Keep one tab per golden-set version and never paste one version's rows over another's. When version 2 arrives, copy the tab, add the new rows below the old forty, and leave version 1 untouched, so the comparison on shared rows that the PM Kit's stretch goal asks for is a formula rather than an archaeology project.

### Weighted score and the gate

The weighted score in I2, copied down to I41:

```text
=4*E2 + 2*F2 + 3*G2 + 1*H2
```

The verdict in J2 applies the gate - the line criterion must score 2 and nothing may score 0:

```text
=IF(AND(G2=2, MIN(E2:H2)>0), "Pass", "Fail")
```

Putting the gate in a formula matters more than it looks. A verdict typed by hand can drift from the rubric without anyone noticing; a verdict computed from the scores cannot.

### The four boxes, with COUNTIFS

**COUNTIFS** counts the rows that meet every condition you give it. The four boxes for the decision to decline:

```text
True positives   =COUNTIFS(C2:C41,"Yes", D2:D41,"Declined")     gives 6
False positives  =COUNTIFS(C2:C41,"No",  D2:D41,"Declined")     gives 3
False negatives  =COUNTIFS(C2:C41,"Yes", D2:D41,"Answered")     gives 2
True negatives   =COUNTIFS(C2:C41,"No",  D2:D41,"Answered")     gives 29
```

Put those in cells N2 to N5, then precision is `=N2/(N2+N3)`, which is 6 / 9 = 66.7 per cent, and recall is `=N2/(N2+N4)`, which is 6 / 8 = 75.0 per cent. Check that the four add to 40 with `=SUM(N2:N5)`; if they do not, a cell in C or D holds a typo.

The same pattern rebuilds module 1's figures. With the eval sheet's totals in three cells, precision is `=362/(362+45)`, 88.9 per cent, and recall `=362/500`, 72.4 per cent. Type the counts, never the percentages.

### Pass rates per slice

```text
Passing in slice E   =COUNTIFS(B2:B41,"E", J2:J41,"Pass")      gives 2
Rows in slice E      =COUNTIF(B2:B41,"E")                       gives 7
```

Repeat for A to E, and show both numbers, not only their ratio: 2 of 7 and 11 of 12 should never be reduced to two percentages side by side.

### Reviewer agreement, and its blind spot

In L2: `=IF(J2=K2, 1, 0)`. Then agreement is `=SUM(L2:L41)/COUNT(L2:L41)`: 35 / 40 = 87.5 per cent.

That number has a weakness. When most rows pass, two reviewers agree a lot by passing the same easy rows, so agreement can look healthy while they disagree on most of the rows that matter. The check is agreement only on rows that **either** reviewer failed:

```text
Both failed      =COUNTIFS(J2:J41,"Fail", K2:K41,"Fail")                    gives 8
Either failed    =COUNTIF(J2:J41,"Fail") + COUNTIF(K2:K41,"Fail") - (both)  gives 13
```

Eight of 13 is 61.5 per cent. The reviewers agree on 35 of 40 rows overall and on only 8 of the 13 rows anyone failed. Data scientists have a formal statistic for agreement beyond chance, Cohen's kappa; the either-failed count is the spreadsheet version of the same worry, and it is the one to show a non-specialist.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Filling the verdict column | Reviewers type Pass or Fail. | The verdict is a formula over the scores, so it follows the rubric. |
| Summarising | Totals typed into a summary tab. | Every summary cell is a COUNTIFS over the row data. |
| The four boxes | Counted by scrolling. | Four COUNTIFS, plus a SUM that must equal 40. |
| Reporting agreement | "87.5 per cent agreement." | "35 of 40 overall; 8 of the 13 rows either reviewer failed." |
| A score is corrected | Re-add the totals by hand. | Change one cell; everything else recomputes. |
| Quoting slice results | "Tail 29%, lookups 92%." | "Tail 2 of 7, lookups 11 of 12." |

The agreement row is the one where both columns are true. 87.5 per cent is correct, and in a review where nobody disputes the reviewers it may be all anyone needs. But the decision in the kit turned on failures, and that is exactly where the reviewers diverged, so the second figure is the honest one to put next to the first.

## Example

This fictional exchange is the day after the March run, with Tara Mukhopadhyay, the data scientist, looking at the sheet.

> **You:** Agreement is 35 of 40, comfortably over the 34 the bar asked for. The scoring is stable.
>
> **Tara Mukhopadhyay:** Twenty-seven of those 35 are rows they both passed. Agreeing that a Swiggy total is right isn't hard. Where did they disagree?
>
> **You:** Five rows: G03, G07, G15, G22 and G25.
>
> **Tara:** And every one of them is a row one of them failed. I'd want kappa before I trust it.
>
> **You:** I can't put kappa in front of Rukmini and have her know what it means.
>
> **Tara:** Then give her something that shows the same thing.
>
> **You:** Agreement on rows either reviewer failed: 8 of 13. I'll put that line under the 35 of 40, and add it to the bar for version 2.
>
> **Tara:** And the anchors for "Clear" and the period error get rewritten before the re-run, or that 8 of 13 won't move.

Tara's objection found that the agreement figure was dominated by easy rows, and you were about to call the scoring stable on that basis. You declined her proposed fix as unreadable for the audience, but accepted the problem and found a figure that shows it in plain counts. The bar for the next version changed as a result.

## Common mistakes

- **Typing summary totals.** They stop matching the rows the first time a score changes. Make every summary cell a formula.
- **Typing verdicts instead of computing them.** The gate then lives in reviewers' heads. Compute the verdict from the scores.
- **Typing percentages from another document.** Rounding errors compound. Type counts, divide in the sheet.
- **Skipping the SUM check on the four boxes.** A misspelt "Declined" drops a row silently. The four boxes must add to the row count.
- **Reporting overall agreement alone.** Easy rows inflate it. Add agreement on rows either reviewer failed.

## Try it

Put Table 5's Rent and housing row (23 in sample, 15 right, 3 wrong, 5 blank) into three cells and write the two formulas the sheet supports for that category. Give each result with its denominator.

**Expected result:** share of Rent rows the rules got right, `=15/23`, 65.2 per cent of 23; right when the rules fire on Rent rows, `=15/(15+3)`, 83.3 per cent of 18. If you divided by 500, you computed Rent's share of the whole sample's correct answers, which answers no question anyone asked. If you labelled the second figure "precision for Rent", re-read the first lesson: the sheet cannot show non-Rent rows called Rent, so it is not precision.

### The formula sheet

```text
                                                        <feature>, <date>
FORMULA SHEET  - set up before the first scored run
Row data:  one row per case; ID | slice | expected | system said | scores
Weighted   =<w1>*<C1> + <w2>*<C2> + ...                (per row, copied down)
Verdict    =IF(AND(<gate condition>, MIN(<scores>)>0), "Pass", "Fail")
Boxes      TP/FP/FN/TN by COUNTIFS on expected x system said
Check      SUM of the four boxes = number of rows         [ ] holds
Per slice  COUNTIFS(slice, x, verdict, "Pass") and COUNTIF(slice, x)
Agreement  overall: SUM(agree)/COUNT(agree)
           on fails: both failed / either failed
Typed by hand: scores and the second reviewer's verdict only
```

## Recap

- One row per golden-set case, every summary number a formula over those rows; nothing on the summary is typed.
- COUNTIFS gives the four boxes; precision and recall are a division in the next cell, and the four boxes must add to the row count.
- The gate belongs in the verdict formula, so a verdict cannot drift from the rubric.
- Report agreement overall and on rows either reviewer failed; in the March run that is 35 of 40 and 8 of 13.
- The Pocketwise rows and figures are illustrative.
