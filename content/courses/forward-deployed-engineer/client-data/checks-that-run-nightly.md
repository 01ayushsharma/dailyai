> **Before you start:** the previous lesson's profile is the input to this one. Everything here is plain SQL and a dataclass; [Python for AI](#/item/python-for-ai) covers both. All Kestrel Water data is **fictional**.

## Why this matters

Profiling found eight things wrong with Thursday's export. By Monday the next file has landed, and the question is no longer "what is wrong with this data" but "is tonight's file as good as Thursday's was". Nobody is going to answer that by hand every morning for eight weeks, and after you leave nobody is going to answer it at all.

The failure this prevents is specific and it is slow. A nightly job stops running on a Tuesday in March. Nothing breaks, because the previous file is still there and the service keeps serving it. Three weeks later a contact-centre agent notices that the account summaries all stop on 10 March, and by then four hundred drafted replies have quoted a meter reading that was already three weeks stale when they were written. A missing file is not an outage. It is an outage you find out about from a customer.

## The idea

A **quality assertion** is one named, testable statement about a table, with a threshold, a severity and an owner. You get them from the profile: every surprise you found becomes an assertion that would have caught it, and every assertion you cannot write down is a surprise you did not actually understand.

### The four fields that make an assertion useful

**A name that is a sentence.** `no_meter_is_read_twice_on_the_same_day`, not `check_17`. The name is what appears in the 09:00 note, in the runbook you hand over, and in the message somebody sends you in August. If it needs a comment to be understood, rename it.

**A threshold expressed as a share, not a row count.** A client's data grows. "Fewer than fifty bad rows" is a different check in March from the one it was in January, and it is the kind of silent drift that makes a suite stop meaning anything. Say "at most 1 per cent of rows" and the check holds its meaning as the table grows. Zero is a perfectly good threshold and should be the default for anything that is impossible rather than merely undesirable.

**A severity: block or warn.** A **blocking** check stops the load, which means the previous day's data stays live and today's file goes to one side. A **warning** lets the load proceed and appears in the morning note. The distinction is not about how serious the problem feels. It is about whether serving the new data would be worse than serving yesterday's.

**An owner, by name.** Not "the data team". The name of the person who can answer the question the check is asking. `quality_is_recorded_on_every_reading` is Maja Thornbury's; `a_measured_bill_has_a_verified_reading` is Eleni Marchetti's, because it is a question about what a bill means and not about what a pipe did. A check with no owner produces a line in a log that everybody reads and nobody acts on.

Carry one more field, which costs nothing and is worth more than the rest: **the question the check is asking, in plain English**. When a check fails at three in the morning, somebody who has never seen your code needs to know what was being asked before they can tell you whether it matters.

### What a failing check does at three in the morning

Four things it must do, and three it must not.

It must **keep the file**, exactly as delivered, so the evidence survives. It must **leave yesterday's data in place** rather than loading a batch it has just called bad. It must **exit with a status a scheduler can read**, so the decision does not depend on whether anybody opened the log. And it must **write one line per check, in the client's working vocabulary**, into somewhere that will still exist after you have gone.

It must not page anybody. On a client site you are a guest in somebody else's on-call rotation, and waking Maja for an export you asked for is a way to lose the arrangement entirely. It must not retry silently; a job that quietly re-pulls the file three times turns one clear failure into a confusing one. And it must not repair anything. A check that trims the whitespace it just objected to has destroyed the evidence and will pass tomorrow for the wrong reason.

### Thresholds you will have to argue about

Some checks fail on day one and keep failing, because the data genuinely is like that and will not be fixed inside your twelve weeks. Three honest options: raise the threshold to just above today's rate, with the date and the reason written down, so a drift upwards still fires; downgrade it from blocking to a warning with the same note; or agree a fix with the owner and a date. What you may not do is delete it, because a suite containing only checks that pass tells you nothing.

## Example

Four named checks against one night's batch, offline, with the 03:00 decision made by the checks rather than by whoever is awake.

```python
"""Four named quality assertions, each with a threshold, a severity and an owner.
Python 3.11, standard library only, runs offline. All Kestrel data is fictional."""
import sqlite3
from dataclasses import dataclass

AS_OF = "2026-02-03"          # the night this batch was delivered

BATCH = [
    (9130, "MTR-4471902", "2026-02-02", 509.0, "smart", "ok"),
    (9131, "MTR-4471955", "2026-02-02", 1215.0, "smart", "ok"),
    (9132, "MTR-4472310", "2026-02-02", 102.0, "smart", ""),
    (9133, "MTR-4472310", "2026-02-02", 102.0, "smart", "ok"),
    (9134, "MTR-4473015", "2026-02-02", 318.0, "smart", "ok"),
    (9135, "MTR-4471902", "2026-02-19", 512.0, "smart", "ok"),
]
HELD_METERS = ("MTR-4471902", "MTR-4471955", "MTR-4472310")


@dataclass(frozen=True)
class Check:
    """One assertion. The threshold is a share of rows, never a row count."""

    name: str
    owner: str
    severity: str             # "block" stops the load; "warn" is read at 09:00
    threshold: float
    question: str
    sql: str


CHECKS = (
    Check("quality_is_recorded_on_every_reading", "Maja Thornbury", "warn", 0.01,
          "Is quality ever blank, which this export writes where it means unknown?",
          "SELECT sum(quality IS NULL OR trim(quality) = '') AS bad,"
          " count(*) AS total FROM batch"),
    Check("no_meter_is_read_twice_on_the_same_day", "Maja Thornbury", "block", 0.0,
          "Has one batch been delivered twice?",
          "SELECT coalesce((SELECT sum(n) FROM (SELECT count(*) AS n FROM batch"
          " GROUP BY meter_id, read_on HAVING count(*) > 1)), 0) AS bad,"
          " (SELECT count(*) FROM batch) AS total"),
    Check("no_reading_is_dated_after_the_batch", "Maja Thornbury", "block", 0.0,
          "Is anything dated in the future of the file it arrived in?",
          "SELECT sum(read_on > :as_of) AS bad, count(*) AS total FROM batch"),
    Check("every_meter_matches_an_account_we_hold", "Maja Thornbury", "warn", 0.05,
          "Does every meter in the batch belong to an account in the extract?",
          "SELECT sum(meter_id NOT IN (SELECT meter_id FROM held)) AS bad,"
          " count(*) AS total FROM batch"),
)


def run(conn: sqlite3.Connection, checks, *, as_of: str) -> list[tuple]:
    """Run every check. Reads only: a check that repairs a row destroys its evidence."""
    out = []
    for check in checks:
        row = conn.execute(check.sql, {"as_of": as_of}).fetchone()
        bad, total = int(row["bad"] or 0), int(row["total"] or 0)
        rate = 0.0 if total == 0 else bad / total
        out.append((check, bad, total, rate, rate <= check.threshold))
    return out


def decide(results) -> str:
    """What happens at 03:00, decided by the checks and not by whoever is awake."""
    blocking = [r for r in results if not r[4] and r[0].severity == "block"]
    if blocking:
        return ("QUARANTINE: the batch is kept, yesterday's data stays live, and "
                f"{len(blocking)} blocking check(s) go in the 09:00 note.")
    return "LOAD: nothing blocking failed; warnings go in the 09:00 note."


conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute("CREATE TABLE batch (reading_id INTEGER PRIMARY KEY, meter_id TEXT,"
             " read_on DATE, value_m3 REAL, source TEXT, quality TEXT)")
conn.execute("CREATE TABLE held (meter_id TEXT)")
conn.executemany("INSERT INTO batch VALUES (?,?,?,?,?,?)", BATCH)
conn.executemany("INSERT INTO held VALUES (?)", [(m,) for m in HELD_METERS])

results = run(conn, CHECKS, as_of=AS_OF)
print(f"KESTREL NIGHTLY CHECKS   batch of {AS_OF}")
for check, bad, total, rate, passed in results:
    verdict = "pass " if passed else ("BLOCK" if check.severity == "block" else "warn ")
    print(f"{verdict}  {check.name:<40} {bad:>3}/{total:<3} {rate * 100:>5.1f}%  "
          f"limit {check.threshold * 100:>4.1f}%  {check.owner}")
print()
print(decide(results))
print()
for check, bad, _, _, passed in results:
    if not passed:
        print(f"{check.name}: {check.question}")
        print(f"  {bad} row(s). Ask {check.owner}.")
```

Output:

```text
KESTREL NIGHTLY CHECKS   batch of 2026-02-03
warn   quality_is_recorded_on_every_reading       1/6    16.7%  limit  1.0%  Maja Thornbury
BLOCK  no_meter_is_read_twice_on_the_same_day     2/6    33.3%  limit  0.0%  Maja Thornbury
BLOCK  no_reading_is_dated_after_the_batch        1/6    16.7%  limit  0.0%  Maja Thornbury
warn   every_meter_matches_an_account_we_hold     1/6    16.7%  limit  5.0%  Maja Thornbury

QUARANTINE: the batch is kept, yesterday's data stays live, and 2 blocking check(s) go in the 09:00 note.

quality_is_recorded_on_every_reading: Is quality ever blank, which this export writes where it means unknown?
  1 row(s). Ask Maja Thornbury.
no_meter_is_read_twice_on_the_same_day: Has one batch been delivered twice?
  2 row(s). Ask Maja Thornbury.
no_reading_is_dated_after_the_batch: Is anything dated in the future of the file it arrived in?
  1 row(s). Ask Maja Thornbury.
every_meter_matches_an_account_we_hold: Does every meter in the batch belong to an account in the extract?
  1 row(s). Ask Maja Thornbury.
```

Three things to notice. **The decision is in `decide`, not in a person.** Two blocking checks failed, so the batch is quarantined and yesterday's data stays live, whether or not anyone reads the output before nine o'clock.

**The warnings did not stop anything, and one of them is nearly fine.** `every_meter_matches_an_account_we_hold` is at 16.7 per cent against a 5 per cent limit, which sounds alarming until you see it is one row out of six: `MTR-4473015` belongs to an account that is not in your extract, which may mean nothing at all. That is exactly why it warns rather than blocks, and why a six-row batch is a bad place to judge a percentage.

**Every failing line names a person and a question.** Nobody reading the output at nine in the morning has to open the code to find out what was being asked or who can answer it. That property is worth more than the SQL, because the SQL is yours for eight more weeks and the output is Kestrel's forever.

## Common mistakes

- **Thresholds as row counts.** "Fewer than fifty bad rows" becomes a weaker check every month the table grows. Express every threshold as a share and let it hold its meaning.
- **Everything blocking.** A suite where every check stops the load gets switched off the first weekend it fires on something cosmetic. Block only what is worse than serving yesterday's data.
- **No owner, or "the data team" as the owner.** The check will fail at 03:00 and nobody will be able to say whether it matters by lunchtime.
- **A check that fixes what it finds.** Repairing inside a check destroys the evidence and guarantees it passes tomorrow for a reason nobody can reconstruct.
- **Deleting the check that always fails.** Raise the threshold with a dated note, or downgrade it to a warning with a dated note, so a drift upwards still fires. Deleting it is the only option that loses information.
- **Checking only the rows that arrived.** The most important check is that a file arrived at all, with roughly the row count last night's had. A job that silently stops produces no bad rows whatsoever.
- **Paging the client.** You are a guest in their on-call rotation. Write the note, send it in the morning, and earn the alerting arrangement later if you need it.

## Try it

Add a fifth check to the Example: the batch must contain between 0.5 and 2 times as many rows as the previous night's. Give it a name that is a sentence, a severity, an owner and a plain-English question, and decide what it should do on the first night, when there is no previous batch to compare against.

**Expected result:** the honest answer for the first night is to pass with a line saying there was nothing to compare against, not to fail and not to be silent. If you made it fail, every new deployment starts with a false alarm and people learn to ignore the first morning's note. If you made it silent, you cannot tell the first night apart from a night when the comparison was skipped by a bug. The check that most often catches a real outage is this one, because a job that stops running produces a perfect score on every other check in the file.

## Recap

- A quality assertion is a named, testable statement with a threshold expressed as a share, a severity of block or warn, an owner by name, and the question it is asking in plain English.
- Blocking means serving the new data would be worse than serving yesterday's; everything else warns.
- At three in the morning a failing check keeps the file, leaves yesterday's data live, exits with a status a scheduler can read, and writes one readable line per check. It does not page anyone, retry silently or repair anything.
- A check that always fails gets a raised threshold or a downgraded severity with a dated reason, never a deletion; and check that the file arrived at roughly the size it should be, because a job that stops running passes every other check perfectly.
- All Kestrel Water data in this lesson is fictional.
