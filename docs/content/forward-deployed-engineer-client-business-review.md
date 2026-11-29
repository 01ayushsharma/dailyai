# Review: module 14 `client-business` (Learning the Client's Business Fast)

Independent review. The writer stalled before writing its notes file and before running any checks, so this
review also ran the checks the writer owed; the module notes it never wrote are at
`docs/content/forward-deployed-engineer-client-business-notes.md`.

**Verdict: pass**, with two minor residuals listed at the end. Nothing blocking.

## 1. Structure

All 8 units present. Ids, titles, types, levels and order match `course.json` exactly; nothing added or
renamed. Chapters `how-the-money-moves` (2), `rules-and-exceptions` (2), `business-apply` (4). Six standard
headings in order in every lesson, no `#` title, `Try it` with an `**Expected result:**` everywhere.
The Field Kit carries the fixed heading `## Why this kit, not something heavier`. The Interview lesson has
10 `**Qn.**` blocks, continuous from 1, answers first person and 3-8 sentences, ordered basic to senior.

## 2. Bands - before and after

The writer's last words flagged the Case File and the advanced lesson as over band. They were. Trimmed by
merging, not deleting; no sourced fact and no required apparatus was removed.

| Unit | Band | Before | After |
|---|---|---|---|
| `follow-the-money` | 900-1800 | 1699 | 1651 |
| `glossary-nobody-wrote-down` | 900-1800 | 1620 | 1585 |
| `policy-as-tested-code` | 900-1500 | **1628** | 1524 |
| `exceptions-only-the-floor-knows` | 900-1800 | 1798 | 1768 |
| `case-rule-encoded-wrongly` | 900-1500 | **1774** | 1608 |
| `kit-glossary-and-rules` | 800-1500 | 1260 | 1233 |
| `interview-domain` | 1400-2400 | 1867 | 1862 |

Sub-counts, all now compliant: `## Recap` was **6 bullets in all four lessons** (the style file says 3-5)
and is now 5 in each, by merging adjacent bullets. `Common mistakes` 5-7 everywhere. `###` under
`## The idea` two to four excluding the good/bad heading. Field Kit self-check 12 items, `How to use it`
6 bullets.

For calibration: the two already-reviewed Case Files in this course measure 1559 (module 1) and 1518
(module 8) on the same counter, so the Case File at 1608 is close to precedent but still over the nominal
1500. See residuals.

## 3. Code

One Python block in the module. Extracted and run with `python -I` into `.tmp/review-business/`; its
`Output:` block matches **byte for byte** (`diff -u` clean), re-verified after editing. The `Try it`
expected result reproduced by adding `POL-MTR-03`: exactly the asserted table line and `6 clause tests
passed`. Standard library only, no network, nothing installed, no `waterline/` directory created, and no
key real or fake-looking anywhere in the module. Nothing needed parse-only treatment.

`rule_for_topic`, `pence` and `refund_needs_human` are byte-identical to module 2's `waterline/db.py`,
including the docstring saying they move to `waterline/policy.py` in module 11 with the same signature.
No competing API.

## 4. The specification for module 11

The two gates are stated as independent in four places (lesson prose, the good/bad table, the code shape,
the kit's Part A banner), the misreading "refunds over £75 need approval" is named and refused explicitly,
and `POL-REF-02` at £40 and at £0 is asserted in a test. `amount_gbp` is `REAL` throughout, compared in
pence, with a test that asserts both the float drift and the pence equality so the comparison cannot be
quietly "tidied" back to floats. Fields and types match the bible's `policy_rules` exactly; no private extra
column is added, and the lesson says why. The full table is in the notes file.

## 5. Quiz

Every answer derived from the lesson text before the key was read; all seven agreed. Positions
`2,0,3,1,0,2,1`: all four indices used, no run. Each `explain` argues for the keyed option and against each
distractor; no trick questions, no two defensible answers. Coverage: one per lesson, one on the Case File
(Q5), and **the Field Kit is covered** (Q6, the rules-table handover audit), as required from module 8 on.
Submitted in the browser: graded 7/7.

Fixed: this was the only quiz in the course with markdown backticks in `q`, `options` and `explain`, which
the quiz renderer prints literally. Removed; one stem reworded to "the contacts table" for readability.

## 6. Case File - verdict claim by claim

Real, not a hypothetical. Verified against both primary sources, obtained and read during this review from
the GPO hearing print S. Hrg. 113-96 Vol. 1 (govinfo.gov), which reprints the Senate staff report in full
and carries the Task Force Report complete as Exhibit 98. **All seventeen claims confirmed; nothing
contradicted, nothing unconfirmable, nothing cut.** All seven findings of fact are stated, so the
half-quoted-conclusion failure caught in two earlier modules does not occur here. No individual is named.
The press framing is corrected in its own paragraph.

Eight precision corrections applied: the staff report is a *majority and minority* report released March
2013; the firm-wide breach is attributed to the portfolio being the primary driver, not to its size; the
fourth finding says "the CIO breached all five of the major risk limits on the portfolio" (the file's
paraphrase was reworded); the seventh finding's heading is "Mischaracterized the Portfolio", so the list is
now labelled as substance rather than as the report's terms; the third finding's $660 million figure added;
the supervisory letter dated 6 November 2012; the OCC described as the federal regulator of national banks;
the sixth-finding clause marked as one of five.

## 7. Field-lesson shape, cast and plot

Each of the three field lessons has a good/bad table (6 rows, Bad then Good, with the uncomfortable row
named in the prose underneath), a dialogue or email with genuine push-back, and a reusable template at the
end of `Try it`. Eleni pushes back with her own 2,140 and reframes cost as visibility; Tomasz refuses to
change his crews' vocabulary and refuses the register in dispatch; Dev refuses to estimate a frequency and
asks what happened to the last person who took this down. Dev is the source of the floor's exceptions.

Plot: everything sits in weeks 6-8, with weeks 4 and 6 referenced as already-revealed beats. Gaurav is not
mentioned, there is no resignation, Priya acts as the senior decision-maker, and there is no change board,
no freeze, no scope dispute; `decisions` and `audit_log` do not appear and no blocklisted name is used. All
engagement dates are 23-26 Feb 2026 (week 7, on site Monday to Thursday), with forward deadlines of
Thursday 5 March and Thursday 12 March - all correct weekdays, all inside 12 Jan to 3 Apr 2026, and 12
March is before the 23 March freeze. Pronouns correct throughout.

Device caps: no em or en dashes, no curly quotes, no banned word or consulting mush, no rhetorical-question
section openers, no one-line dramatic closers. The not-X-but-Y reframe was over its one-per-unit cap in
three units and is now at one each. One of three coined maxims was softened to stay inside the
two-per-module cap.

## 8. Renders

Server on port 3977 with `DB_FILE` on a throwaway database under `.tmp/review-business/`; `data/dailyai.db`
untouched. All eight units render with content (no locked or empty bodies), tables and `pre` blocks present
where expected, no console or page errors. The quiz renders 28 options and grades 7/7 on submit. The
practice deck loads. The Field Kit at 360 px has `scrollWidth == clientWidth`, so no horizontal overflow.
Server stopped.

`npm test`: **157 passing** after all edits.

## 9. Fixed directly

- Four `## Recap` sections trimmed from 6 bullets to 5 by merging.
- Case File trimmed from 1774 to 1608 prose words; the advanced lesson from 1628 to 1524.
- Eight Case File precision corrections (section 6).
- Kit: `POL-REF-02`'s worked example said "the January reading says 86.5", which treats a consumption figure
  as a cumulative meter face - the exact error the kit's own `reading` entry warns about - and implied a
  re-bill of `BIL-2025-00881`, which is `paid`. Rewritten around `BIL-2026-00214`, the disputed bill, which
  also makes it consistent with the lesson's `294.10 - 44.10` example.
- Kit: the rules-table sign-off line named only Eleni and Tomasz although `POL-PSR-01` is Priya's; Priya
  added.
- Quiz: markdown backticks stripped from stems, options and explanations.
- Three not-X-but-Y reframes and one coined maxim reworded to stay inside the device caps.

## 10. Remaining problems

**Minor.** `case-rule-encoded-wrongly` sits at 1608 prose words against a 1500 band. Further cutting would
mean dropping sourced facts, which the accuracy rules forbid softening; this Case File carries two primary
sources and seven findings, more apparatus than module 1's single regulator report. Flagged for the
orchestrator rather than cut further. `policy-as-tested-code` at 1524 is 24 over the engineering band.

**Minor.** The kit's `POL-LEAK-01` annex borrows the `294.10 - 44.10` arithmetic (a billing re-bill) to
demonstrate the *leak* rule's £250.00 ceiling, because that is where the pence boundary lands. The lesson
code does the same, so the two agree, but a reader may wonder why a billing figure is tested against the
leak ceiling. One clarifying clause in the annex would close it.

**Note, not a defect.** While stopping the review server, four `node server/index.js` processes matched and
were stopped. Only one was started by this review. If another agent had a server running in this repo, it
was stopped too.

## 11. Proposed roadmap links (not applied - `content/roadmap-topics.json` was not edited)

No existing topic covers learning a client's domain, so the module needs a home. Suggested, for the
orchestrator to apply:

| Topic | Proposed link |
|---|---|
| **new** `fde-domain`, "Learning the client's business", intermediate | `{"type": "module", "ref": "forward-deployed-engineer/client-business"}` plus `follow-the-money` and `glossary-nobody-wrote-down` |
| `work-reqs` "Understanding requirements" (currently 0 links) | `forward-deployed-engineer/glossary-nobody-wrote-down` |
| `fde-feasible` "Assessing technical feasibility" (currently 0 links) | `forward-deployed-engineer/exceptions-only-the-floor-knows` |
| `fde-usecase` "Choosing a first use case" | `forward-deployed-engineer/follow-the-money` |
| `rel-guard` "Guardrails and output checks" (currently 0 links) | `forward-deployed-engineer/policy-as-tested-code` |
| `as-confirm` "Confirm before write" | `forward-deployed-engineer/policy-as-tested-code` |
