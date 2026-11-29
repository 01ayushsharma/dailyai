> **Before you start:** you need the `policy_rules` table from module 1 and the `db.pence` and `db.refund_needs_human` helpers from module 2. Python 3.11 or newer, standard library only, nothing to install. All Kestrel policy text below is **fictional**. If the SQLite is rusty, [python-for-ai](#/item/python-for-ai) covers it.

## Why this matters

Kestrel's billing policy is a PDF of forty-one pages called `kw-billing-policy-v4.pdf`. Three people have read it: the person who wrote it, Eleni Marchetti, and now you. Everyone else works from what they were told in training, which was the version before last.

Your software is about to become the fourth reader, and the only one that applies the policy identically every time. That is worth a great deal and it is also the risk, because a misreading applied identically is a misreading applied to every customer. So the question is how to encode the policy so that the encoding can be checked by someone who cannot read Python - at Kestrel, Eleni, who owns the refund limit, and Dev Okonjo, who has applied these clauses on the phones for fourteen years.

## The idea

The instinct is to write the policy as functions: one per clause, the numbers in the function body, reviewed in a pull request. Resist it, for one reason. **The numbers are the client's data and they change on the client's calendar, not yours.** Eleni can change the refund ceiling in a meeting you are not in; a new leakage policy can take effect on the first of a month. If £75 lives in a function body, every policy change is a vendor release, and after you leave there is no policy change at all.

So: **the clause is a row, the mechanism is code.** `policy_rules` already has the shape - `rule_id`, `topic`, `text`, `effective_from`, `max_refund_gbp`, `requires_human`, `source_doc`. The row carries everything the business can change. The code carries the three things the business never changes: how the two gates combine, how money is compared, and what happens when there is no rule.

Note what is *not* in the row. There is no clause-number column and you are not adding one; a private extra column is how two modules quietly disagree. The clause reference lives in the rules table of your Field Kit and in the docstring of the test: the paper artefact is the thing Eleni signs, and the database row is its machine-readable half.

### The two gates, again, because this is where it goes wrong

`requires_human` and `max_refund_gbp` are **two independent gates**, not one rule with a threshold. If `requires_human` is 1, every decision under that rule is reviewed by a person, whatever the amount - a £40 re-bill under `POL-REF-02` still needs a human, and so does a £0 one. Only when the flag is 0 does the ceiling decide anything.

Module 1 fixed this, and it is worth saying why it keeps being got wrong. "Refunds over £75 need approval" is a natural English summary of a policy document containing a £75 figure and a sentence about review. It is also the summary that silently disables the review Eleni asked for on the rule she cares about most. Write the gates as two separate checks, flag first, and the shape of the code stops the misreading.

### Money that arrives as a float

`bills.amount_gbp` is `REAL`, because that is what Kestrel's export gives you. You did not choose it and you cannot change it, so no two amounts are compared with `==` or a bare `>`: round to pence at the boundary and compare integers. The example below makes this concrete - a refund of exactly £250.00, derived by subtraction from the canonical disputed bill, which a naive `>` puts *above* a £250.00 ceiling.

### One test per clause, named after the client's own example

When you take a clause to Eleni or Dev, they do not explain it, they give you a case. "If the reading comes in on day fifty-nine we re-bill, day sixty-one they get a visit." That case is your test, and the test's name is the sentence they said. A test called `an_unflagged_rule_is_decided_by_the_ceiling` is readable by someone who has never seen Python, so the list of test names becomes a document you put in front of the policy owner with one question: is this your policy?

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The policy says refunds above £75 need approval | Write `if amount > 75: review()` | Put 75.00 in the row, read the row, and check the flag before the ceiling |
| A clause is ambiguous | Pick the reading that is easier to implement and note it | Write both readings as two failing tests and take them to the owner the same week |
| The policy document is updated | Change the code and ship a release | Change the row and date it; the code and its tests do not move |
| Comparing a refund to a ceiling | `amount >= rule["max_refund_gbp"]` | `pence(amount) > pence(rule["max_refund_gbp"])` |
| No rule exists for the topic | Fall back to a sensible default | Return `None` and make the caller escalate; a default is an unwritten policy you invented |
| Naming the tests | `test_policy_1`, `test_policy_2` | The sentence the policy owner said, so the test list is reviewable by them |

The third row is the uncomfortable one. Shipping a release for a policy change is defensible while you are on site - it takes an afternoon and you are there. It stops being defensible on the day you leave, because the client now needs a vendor to change their own refund limit, and the quiet result is that the limit never changes and the code drifts away from the policy it claims to implement.

## Example

One file, standard library only. It builds the policy table in memory, prints what each rule does with a £40 refund, then runs five clause tests whose names are sentences. `rule_for_topic`, `pence` and `refund_needs_human` are the module 2 functions, unchanged; in module 11 they move into `waterline/policy.py` with the same signatures.

```python
"""Kestrel's dispute policy as code: one row per clause, one test per worked example."""

import sqlite3
from collections.abc import Mapping
from typing import Any

SCHEMA = """
CREATE TABLE policy_rules (
    rule_id TEXT PRIMARY KEY, topic TEXT, text TEXT, effective_from DATE,
    max_refund_gbp REAL, requires_human INTEGER, source_doc TEXT
)
"""

# Every row is a clause of a document Kestrel already has. Nothing is invented here.
RULES: list[tuple[str, str, str, str, float, int, str]] = [
    ("POL-REF-02", "billing_dispute",
     "Where an estimated bill is corrected by a verified reading, re-bill at the "
     "corrected consumption.",
     "2024-04-01", 75.00, 1, "kw-billing-policy-v4.pdf"),
    ("POL-LEAK-01", "leak_allowance",
     "A customer may claim one leak allowance in any two-year period where the leak "
     "was on their supply pipe and was repaired within 30 days.",
     "2023-10-01", 250.00, 0, "kw-leakage-policy-v2.pdf"),
    ("POL-SAFE-01", "safety",
     "Any contact reporting a risk to a person or to property is raised as a safety "
     "work order and reviewed by a person.",
     "2022-06-01", 0.00, 1, "kw-field-safety-v7.pdf"),
    ("POL-LATE-01", "late_reading",
     "A customer reading received within 60 days of an estimated bill is accepted for "
     "re-billing without a visit; after 60 days a meter_read work order is raised.",
     "2024-04-01", 40.00, 0, "kw-billing-policy-v4.pdf"),
]


def load_policy(conn: sqlite3.Connection) -> None:
    """Create policy_rules and seed it from Kestrel's written policy documents."""
    conn.executescript(SCHEMA)
    conn.executemany("INSERT INTO policy_rules VALUES (?,?,?,?,?,?,?)", RULES)
    conn.commit()


def rule_for_topic(conn: sqlite3.Connection, topic: str) -> sqlite3.Row | None:
    """The rule in force for a topic, newest effective_from first."""
    return conn.execute(
        "SELECT * FROM policy_rules WHERE topic = ? ORDER BY effective_from DESC LIMIT 1",
        (topic,),
    ).fetchone()


def pence(amount_gbp: float) -> int:
    """GBP arrives as REAL from the client's export. Compare in pence, never with ==."""
    return round(float(amount_gbp) * 100)


def refund_needs_human(rule: Mapping[str, Any], amount_gbp: float) -> bool:
    """Two independent gates: the flag, and then the ceiling. Either one is enough.

    Moves to waterline/policy.py in module 11, with the same signature.
    """
    if int(rule["requires_human"]):
        return True
    return pence(amount_gbp) > pence(rule["max_refund_gbp"])


def a_flagged_rule_needs_a_human_at_any_amount(conn: sqlite3.Connection) -> None:
    """POL-REF-02, clause 4.2. Eleni's own example is a 40.00 re-bill. Still reviewed."""
    rule = rule_for_topic(conn, "billing_dispute")
    assert refund_needs_human(rule, 0.0) is True
    assert refund_needs_human(rule, 40.0) is True
    assert refund_needs_human(rule, 900.0) is True


def an_unflagged_rule_is_decided_by_the_ceiling(conn: sqlite3.Connection) -> None:
    """POL-LEAK-01, clause 7.1. Dev's example sits exactly on the cap."""
    rule = rule_for_topic(conn, "leak_allowance")
    assert refund_needs_human(rule, 249.99) is False
    assert refund_needs_human(rule, 250.00) is False
    assert refund_needs_human(rule, 250.01) is True


def the_ceiling_is_compared_in_pence_not_in_floats(conn: sqlite3.Connection) -> None:
    """BIL-2026-00214 is 294.10. Re-billed at 44.10 the refund is exactly 250.00."""
    rule = rule_for_topic(conn, "leak_allowance")
    refund = 294.10 - 44.10
    assert refund != 250.00
    assert refund > rule["max_refund_gbp"]
    assert pence(refund) == pence(250.00)
    assert refund_needs_human(rule, refund) is False


def a_safety_rule_carries_a_zero_ceiling_and_still_needs_a_human(
    conn: sqlite3.Connection,
) -> None:
    """POL-SAFE-01, clause 2. No money moves, and a person reads it anyway."""
    rule = rule_for_topic(conn, "safety")
    assert pence(rule["max_refund_gbp"]) == 0
    assert refund_needs_human(rule, 0.0) is True


def an_unknown_topic_returns_no_rule(conn: sqlite3.Connection) -> None:
    """Kestrel has no written rule about payment plans. The caller handles None."""
    assert rule_for_topic(conn, "payment_plan") is None


TESTS = [
    a_flagged_rule_needs_a_human_at_any_amount,
    an_unflagged_rule_is_decided_by_the_ceiling,
    the_ceiling_is_compared_in_pence_not_in_floats,
    a_safety_rule_carries_a_zero_ceiling_and_still_needs_a_human,
    an_unknown_topic_returns_no_rule,
]


def main() -> None:
    conn = sqlite3.connect(":memory:")
    conn.row_factory = sqlite3.Row
    load_policy(conn)

    print(f"{'rule':12} {'topic':16} {'ceiling':>8}  flag  40.00 needs a human")
    for topic in ("billing_dispute", "leak_allowance", "safety", "late_reading"):
        rule = rule_for_topic(conn, topic)
        print(
            f"{rule['rule_id']:12} {rule['topic']:16} "
            f"{rule['max_refund_gbp']:8.2f}  {rule['requires_human']:^4}  "
            f"{refund_needs_human(rule, 40.0)}"
        )

    refund = 294.10 - 44.10
    print(f"\n294.10 - 44.10 as REAL = {refund!r}, as pence = {pence(refund)}")

    for test in TESTS:
        test(conn)
    print(f"{len(TESTS)} clause tests passed")


if __name__ == "__main__":
    main()
```

Output:

```text
rule         topic             ceiling  flag  40.00 needs a human
POL-REF-02   billing_dispute     75.00   1    True
POL-LEAK-01  leak_allowance     250.00   0    False
POL-SAFE-01  safety               0.00   1    True
POL-LATE-01  late_reading        40.00   0    False

294.10 - 44.10 as REAL = 250.00000000000003, as pence = 25000
5 clause tests passed
```

Three things to notice.

The printed table is what you show Eleni. `POL-REF-02` says `True` for a £40 refund and `POL-LATE-01` says `False` for the same £40, and the only difference between them is the flag. Those two lines are a better conversation about the two gates than any explanation.

The float line is not a curiosity. `294.10 - 44.10` is the refund on the canonical disputed bill `BIL-2026-00214` re-billed at the corrected consumption, and in `REAL` arithmetic it comes out as `250.00000000000003`, strictly greater than the £250.00 ceiling. A naive comparison sends it to a human; in pence both are `25000` and it does not. The test asserts both facts on purpose, so the next person to tidy the comparison back to floats gets a failure that tells them why.

And `an_unknown_topic_returns_no_rule` is the clause nobody wrote. Kestrel has no policy about payment plans, so there is no row and the function returns `None`. A caller that substitutes a default has invented policy for a water company. The test exists to stop the convenient default being added in six months.

## Common mistakes

- **Putting the limit in the prompt.** The £75 is Kestrel's data and is enforced in code before anything moves (module 1). A model asked to respect a limit is being asked to be the control, and it is not one.
- **Collapsing the two gates into one condition.** `amount > ceiling or requires_human` gives the right answer and hides the structure. Two statements, flag first.
- **Hard-coding a value the client owns, or comparing it with `==`.** Any number Eleni can change in a meeting belongs in a row with an `effective_from`, and `amount_gbp` is `REAL` from the client's export, so round to pence at the boundary every time.
- **Defaulting when no rule matches.** A missing rule is an escalation and sometimes a finding. A "reasonable" default is an unwritten policy nobody at the client approved.
- **Writing tests the policy owner cannot read.** If Eleni cannot tell from the test names whether they describe her policy, the suite proves only that the code matches itself.
- **Encoding a clause you half-understand.** Write both readings as two tests, make one fail, and take the pair to the owner. A visible ambiguity is resolved in a week; a guessed one is resolved in production.

## Try it

Kestrel's metering policy has a clause you have not encoded yet: where a meter is found to register outside the permitted tolerance, bills for the affected period are recalculated from the last verified reading. Eleni has told you this always goes to a human, and the written ceiling is £120.00. Add it as `POL-MTR-03`, topic `meter_fault`, effective `2024-04-01`, source `kw-metering-policy-v3.pdf`, add the topic to the loop in `main`, and write one test named after what Eleni said.

**Expected result:** the table gains the line `POL-MTR-03   meter_fault        120.00   1    True`, and the run finishes with `6 clause tests passed`. The `True` is the thing to check: a £40 refund needs a human here even though £40 is nowhere near £120.00, because the flag alone decides it. If your test asserted `False`, you checked the ceiling first and the flag second, which is the misreading the two-gate structure exists to prevent. And if you were tempted to leave `max_refund_gbp` empty because the flag makes it irrelevant, do not: it is Kestrel's written figure, and the day somebody clears the flag it is the only thing between the assistant and an unreviewed £900 credit.

### The clause-to-code card

Work through this once per clause. It takes about ten minutes and it is the artefact you take to the policy owner.

```text
CLAUSE -> CODE          <client>, <policy document and version>, <date>
--------------------------------------------------------------------------------
SOURCE          <document>, clause <n.n>, effective <date>
PLAIN WORDING   <one sentence, no jargon, as you would say it to a new starter>
APPLIES WHEN    <the condition, stated as something the data can answer>
WHAT CHANGES    <money? a queue? a visit? nothing?>
VALUES THE CLIENT OWNS   <each number or flag, and who can change it>
VALUES I OWN             <nothing, ideally. List anything here and justify it>
WORKED EXAMPLE  <the case the owner gave you, in their words>
TEST NAME       <that case as a sentence, which becomes the function name>
EDGE CASE       <the boundary: exactly at the limit, zero, missing data>
IF NO RULE      <escalate to whom - never a default>
AMBIGUITY       <both readings, if there are two> OWNER <name> BY <date>
SIGNED OFF      <name>, <date>, against <document version>
```

## Recap

- The clause is a row and the mechanism is code. Everything the client can change lives in `policy_rules` with an `effective_from`; everything they never change lives in the function.
- `requires_human` and `max_refund_gbp` are two independent gates, checked in that order. A £40 refund under a flagged rule still needs a human.
- `amount_gbp` is `REAL` because the client's export made it so. Compare in pence, never with `==` or a bare `>`.
- Name every test after the example the policy owner gave you, so the list of test names is a document they can review. No matching rule means escalate, not default, because a default is a policy you invented on the client's behalf.
- Kestrel's policy documents, rules and people are fictional; the same structure is what you would build against a real one.
