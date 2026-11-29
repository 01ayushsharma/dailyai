# Module 14 `client-business` - module notes

Written by the **reviewer**, not the writer: the writer stalled before producing its notes file and before
running any checks. This records what the module contains, the decisions it fixes for later modules, and
everything that was actually run.

## Units

| # | id | type | level | prose words (final) | band |
|---|---|---|---|---|---|
| 1 | `follow-the-money` | lesson (field) | intermediate | 1651 | 900-1800 |
| 2 | `glossary-nobody-wrote-down` | lesson (field) | intermediate | 1585 | 900-1800 |
| 3 | `policy-as-tested-code` | lesson (engineering) | advanced | 1524 | 900-1500 |
| 4 | `exceptions-only-the-floor-knows` | lesson (field) | intermediate | 1768 | 900-1800 |
| 5 | `case-rule-encoded-wrongly` | Case File | advanced | 1608 | 900-1500 |
| 6 | `kit-glossary-and-rules` | Field Kit (task) | intermediate | 1233 | 800-1500 |
| 7 | `check-client-business` | quiz, 7 questions | intermediate | - | 6-8 |
| 8 | `interview-domain` | Interview Questions, 10 blocks | intermediate | 1862 | 1400-2400 |

Prose counts exclude fenced blocks, markdown tables, blockquoted dialogue and email, and the
`Before you start` line, per the style file.

## What this module fixes for later modules

**The rules table in `kit-glossary-and-rules` is the specification for `waterline/policy.py` (module 11.)**
Six rows. The first three are module 2's seed data **unchanged** (text, `effective_from`, ceiling, flag and
`source_doc` all match `build-waterline-skeleton.md` byte for byte). The last three are new and are this
module's to own.

| `rule_id` | `topic` | `effective_from` | `max_refund_gbp` | `requires_human` | `source_doc` | owner | origin |
|---|---|---|---|---|---|---|---|
| `POL-REF-02` | `billing_dispute` | 2024-04-01 | 75.00 | 1 | `kw-billing-policy-v4.pdf` | Eleni Marchetti | module 2 |
| `POL-LEAK-01` | `leak_allowance` | 2023-10-01 | 250.00 | 0 | `kw-leakage-policy-v2.pdf` | Eleni Marchetti | module 2 |
| `POL-SAFE-01` | `safety` | 2022-06-01 | 0.00 | 1 | `kw-field-safety-v7.pdf` | Tomasz Brennan | module 2 |
| `POL-LATE-01` | `late_reading` | 2024-04-01 | 40.00 | 0 | `kw-billing-policy-v4.pdf` | Eleni Marchetti | **new, module 14** |
| `POL-MTR-03` | `meter_fault` | 2024-04-01 | 120.00 | 1 | `kw-metering-policy-v3.pdf` | Eleni Marchetti | **new, module 14** |
| `POL-PSR-01` | `priority_services` | 2023-01-01 | 0.00 | 1 | `kw-customer-care-v6.pdf` | Priya Dalgleish | **new, module 14** |

Rules **considered and not written**, recorded in the kit so module 11 does not invent them: change of
occupancy mid-period (escalate), shared supply with one meter and two premises (escalate, 41 cases counted),
deceased account holder (refused, agreed with Priya 25 Feb 2026), payment plans (no row at all -
`rule_for_topic` returns `None` and the caller escalates).

**New fictional policy documents introduced here** and available for reuse: `kw-leakage-policy-v2.pdf`,
`kw-field-safety-v7.pdf` (both already in module 2), `kw-metering-policy-v3.pdf`, `kw-customer-care-v6.pdf`.
Clause numbers used: 4.2 and 4.5 (`kw-billing-policy-v4.pdf`), 7.1 (leakage), 2 (field safety), 5.4
(metering), 3.1 (customer care). Clause numbers live only in the kit's Part B annex and in test docstrings:
**no clause-number column is added to `policy_rules`.**

**Test names this module fixes**, because the kit presents them as the document the policy owner reviews:
`a_flagged_rule_needs_a_human_at_any_amount`, `an_unflagged_rule_is_decided_by_the_ceiling`,
`the_ceiling_is_compared_in_pence_not_in_floats`,
`a_safety_rule_carries_a_zero_ceiling_and_still_needs_a_human`, `an_unknown_topic_returns_no_rule`,
`a_late_reading_inside_sixty_days_is_rebilled_without_a_visit`,
`a_meter_fault_rebill_is_reviewed_whatever_it_is_worth`,
`a_register_account_is_never_answered_automatically`.

**API position.** The lesson shows `rule_for_topic`, `pence` and `refund_needs_human` exactly as module 2
defines them in `waterline/db.py`, and states that module 11 **moves** them into `waterline/policy.py` with
the same signatures. No competing API is introduced.

**Other facts introduced and now reusable:** Eleni's quarterly dispute figure of **2,140** (billing system,
net of withdrawn, to a month end) and the fact that a `contacts`-derived count is always higher; the
fictional unit costs **£6.40** per human review and **£31.00** per wrong automatic settlement; the
**41** shared-supply cases in the last twelve months; Eleni's real constraint being the number of *visible*
adjustments rather than their cost.

## Case File

**`case-rule-encoded-wrongly` - real, not a hypothetical.** The 2012 JPMorgan Chase Chief Investment Office
losses and the Value at Risk model that ran on manually maintained Excel spreadsheets.

Sources, both obtained and read during review:

- US Senate **Permanent Subcommittee on Investigations** (Committee on Homeland Security and Governmental
  Affairs), *JPMorgan Chase Whale Trades: A Case History of Derivatives Risks and Abuses*, majority and
  minority staff report, released 15 March 2013.
- *Report of JPMorgan Chase & Co. Management Task Force Regarding 2012 CIO Losses*, 16 January 2013,
  Appendix A ("VaR Modeling").

Both were read from the official GPO hearing print **S. Hrg. 113-96, Volume 1 of 2** (govinfo.gov,
`CHRG-113shrg80222`), which reprints the staff report in full and carries the Task Force Report complete as
Exhibit 98. The direct hsgac.senate.gov download is blocked by its CDN and the JPMorgan investor-relations
PDF is a dead link, so the GPO print is the practical route for anyone re-checking this.

All seventeen factual claims checked out. No individual is named. The press framing ("an Excel error cost a
bank six billion dollars") is corrected in its own paragraph, and all **seven** findings of fact are stated
rather than only the spreadsheet one.

## What was run (review, not the writer)

- One Python block, extracted and run with `python -I` in `.tmp/review-business/`. The `Output:` block
  matches byte for byte (`diff -u` clean). Standard library only; no network, no key, nothing installed.
- The `Try it` task reproduced by patching the block to add `POL-MTR-03`: output is exactly the asserted
  table line and `6 clause tests passed`.
- No `waterline/` directory created anywhere in the repo.
- Quiz answered independently before the key was read; all seven agreed. Submitted in the browser and
  graded **7/7** against `[2,0,3,1,0,2,1]`.
- Server on port **3977** with `DB_FILE` pointed at a throwaway database under `.tmp/review-business/`
  (never `data/dailyai.db`). All eight units render, quiz submits and grades, the practice deck loads, and
  one lesson at 360 px has no horizontal overflow. No console or page errors. Server stopped.
- `npm test`: **157 passing**.

## Nothing to verify later

No block in this module needs an uninstalled package, a network call or an API key, so there is no
"verify on a machine with the package installed" list.
