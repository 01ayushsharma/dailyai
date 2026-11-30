> **Build.** You extend the `waterline/` package. Everything runs offline, with no API key and no network. Python 3.11 or newer. All Kestrel data is fictional.

## Goal

Take delivery of the week-four Kestrel export, stage it without changing a byte of it, profile it, and run a set of named quality checks that catch what the profile found - including the defect that the `source` column does not mean what its name says.

By the end you will have added two modules to the package, two delivered CSV files, the written data request that obtained them, a script a scheduler can run, and twenty-six tests, taking the suite to eighty. Nothing from module 2 or module 9 is replaced: `config`, `models`, `db`, `api`, `screen`, `intake` and `draft` are used exactly as they were left, with every public name unchanged.

## Scenario

It is Thursday 5 February 2026, the end of week four. The export landed in the morning: twenty-four months of meter readings and bills as two CSV files, five working days after the request went in, which is what Maja Thornbury said it would be.

The week-three demo drafted a reply that told a customer their bill had been calculated from a meter reading. If some of those readings are not readings, that sentence is wrong in the one place it cannot afford to be wrong, and it is wrong in writing, to a customer, about money. That is why this Build exists before any more features do.

What you are building is deliberately boring: a staging step, a profiler and a check runner. It writes nothing to Kestrel, needs no new permission, and runs on your laptop in under a second.

### Why this shape, and not a simpler one

*"Why stage the export in a throwaway database instead of loading it into `kestrel.db`?"* Because the delivered file is evidence. Staging means you can rebuild the staging database from the CSV in one command, show anybody exactly what arrived, and throw the whole thing away without touching the seeded database module 2 created. It also means the profile is of the export and not of the export mixed with three weeks of your own fixtures.

*"Why does `profile.py` have no `clean()` function?"* Because a module that can repair is a module somebody will call before profiling, which destroys the evidence the profile exists to find. Everything in `profile.py` reads. The staging step writes, and it lives in the script.

*"Why do the checks hold SQL strings rather than Python predicates?"* Because the person who inherits them is a data engineer at a water utility, not a Python developer, and a check whose body they can read, run and amend in their own query tool will still exist in September. The dataclass carries the parts a predicate cannot: an owner, a severity, a threshold and the question in English.

*"Why is `refund_needs_human` still in `db.py` after all this?"* Because that is where module 2 put it and module 11 moves it to `waterline/policy.py` with the same signature. Nothing in this Build touches it, and `policy.py` does not exist yet.

## Files this Build adds or changes

```text
waterline-project/
  waterline/
    profile.py                        <- NEW: table profiling, reads only
    quality.py                        <- NEW: named checks with thresholds and owners
    data/
      export/
        meter_readings.csv            <- NEW: the week-four export, as delivered
        bills.csv                     <- NEW: the matching bills export
  docs/
    data-request.md                   <- NEW: the request that obtained the export
  scripts/
    check_export.py                   <- NEW: stage, profile, check, exit non-zero
  tests/
    _export.py                        <- NEW: staging helper, no pytest fixtures
    test_profile.py                   <- NEW: 11 tests
    test_quality.py                   <- NEW: 15 tests
```

Nothing outside these nine files is touched. `config.py`, `models.py`, `db.py`, `api.py`, `screen/render.py`, `intake.py`, `draft.py`, the six seed files and the six test files from modules 2 and 9 are unchanged, and no function in them is renamed. The seeded `meter_readings.json` and `bills.json` keep their original six and five rows, which is why module 2's row-count tests still pass. Nothing here depends on a later module: `triage.py`, `policy.py`, `decide.py` and `review.py` do not exist and are not referred to.

## Step by step

**1. Make the two new directories and put the delivered files in one of them.**

```powershell
mkdir waterline\data\export
mkdir docs
```

The export goes in `waterline/data/export/` and is never edited. If you find yourself opening it to fix a row, stop: that row is the finding.

**2. Write `docs/data-request.md` first, before any code.** It is the artefact that got you the data and it is the one a security reviewer will ask for. Three parts earn their place. The **purpose clause against every field**, which is also the first draft of your minimisation. The **NOT REQUESTED line**, naming the fields you deliberately left off, so that nobody helpfully adds them back in a later export. And the **open questions**, which is where "what sets `source`?" was written down on 2 February and answered on 5 February. Keep the answers in the same file, dated, because by April you will not remember which of the things you know about this data came from the data and which came from a person.

**3. Write `waterline/profile.py`.** Four shapes and a reader. `ColumnProfile` counts rows, nulls, blanks, distinct values and the range of one column; `TableProfile` holds one of those per column; `ValueSpan` is one value of one column with the window of dates it covers; `duplicate_rows` counts rows sitting in a group that should have held one.

Two decisions are deliberate. `null_rate` counts nulls **and** blanks, because this export writes `''` where it means unknown and a null rate of zero would be a lie told by arithmetic. And `read_export` converts only the columns you name, leaving everything else a string, so that an empty `quality` arrives as `''` rather than being helpfully turned into `None` on the way in.

**4. Write `waterline/quality.py`.** A `Check` is a frozen dataclass with a name that is a sentence, the table, an owner by name, a severity of `block` or `warn`, a threshold expressed as a **share** of rows, the question it asks in English, and the SQL. `__post_init__` rejects an unknown severity and a threshold outside zero to one, which catches the commonest authoring mistake: writing `25` when you meant twenty-five per cent.

`KESTREL_CHECKS` holds ten. Two of them pass. The other eight are the profile's findings turned into assertions, and four of those are blocking.

**5. Write the three checks that catch the `source` defect, and understand why each one works on its own.** `every_source_value_is_still_in_use` fires because `estimate` was last written on 30 September 2025 and the export was cut on 2 February 2026. `the_device_feed_does_not_report_on_one_day` fires because thirteen of fourteen `smart` readings land on the first of the month. `the_device_feed_does_not_repeat_one_step` fires because three meters each move by exactly the same amount three times running, which household consumption does not do.

None of the three knows anything about estimation routines. Each is a statement about how a metered device behaves, and each is independently checkable by somebody who has never met you. That is what makes the finding defensible when Eleni Marchetti asks how you know.

**6. Add the cross-table check, and give it to the right person.** `a_measured_bill_has_a_verified_reading` asks whether any bill marked as measured was covered only by the automated feed. It is a question about what a bill means, so its owner is Eleni Marchetti and not Maja Thornbury, and it is a warning rather than a block because the answer may legitimately be yes once the feed is trusted. Note what it does: it finds the consequence of the defect in the table the customer actually sees.

**7. Write `scripts/check_export.py`.** It seeds a throwaway database with module 2's `db.init_db`, empties `meter_readings` and `bills`, loads the export over the top, prints the profile and the value spans, runs the checks and returns `quality.exit_code(results)`. The accounts, contacts, work orders and policy rules come from the seeds, which is what lets the bills check join through `accounts.meter_id` without the export having to carry an accounts file.

The exit code is the point of the script. A scheduler can act on it without anybody reading the output, which is the difference between a check that runs nightly and a check that runs nightly and is noticed.

**8. Write the tests.** No pytest fixtures, so each file also runs as a plain script on a machine without pytest, exactly as modules 2 and 9 do. `tests/_export.py` holds the staging helper and a small clean export, because the most valuable test in the file is the one proving that a clean batch passes all ten checks - without it, a suite where everything fails tells you nothing about the checks.

**9. Run everything, then re-run module 2's and module 9's tests on their own.** The suite is cumulative and the fifty-four tests you inherited matter more than the twenty-six you wrote.

```powershell
python -m pytest tests -q
python scripts\check_export.py
```

## Expected output

```powershell
python -m pytest tests -q
```

```text
........................................................................ [ 90%]
........                                                                 [100%]
80 passed in 4.77s
```

Your timing will differ; the count should not. Fifty-four of those are modules 2 and 9, and all of them still pass.

```powershell
python scripts\check_export.py
```

```text
------------------------------------------------------------------------------
meter_readings: 35 rows
------------------------------------------------------------------------------
column            nulls  blank  distinct  range
reading_id            0      0        35  9001 .. 9129
meter_id              0      0         3  MTR-4471902 .. MTR-4472310
read_on               0      0        23  2025-04-01 .. 2026-02-14
value_m3              0      0        33  40.0 .. 1209.0
source                0      0         4  customer .. visit
quality               0      2         3   .. suspect

------------------------------------------------------------------------------
meter_readings.source across time
------------------------------------------------------------------------------
value         rows   share  first seen   last seen
smart           14   40.0%  2025-10-01   2026-02-14
estimate        13   37.1%  2025-05-01   2025-09-30
visit            5   14.3%  2025-04-01   2026-01-06
customer         3    8.6%  2025-09-02   2026-01-05

==============================================================================
KESTREL NIGHTLY QUALITY CHECKS   export as of 2026-02-02
==============================================================================
pass   every_reading_has_a_known_source                  0/35     0.0%  Maja Thornbury
pass   every_reading_belongs_to_an_account_we_hold       0/35     0.0%  Maja Thornbury
warn   quality_is_recorded_on_every_reading              2/35     5.7%  Maja Thornbury
BLOCK  no_meter_is_read_twice_on_the_same_day            2/35     5.7%  Maja Thornbury
BLOCK  no_reading_is_dated_after_the_export              1/35     2.9%  Maja Thornbury
BLOCK  the_meter_face_never_goes_backwards               1/35     2.9%  Maja Thornbury
warn   every_source_value_is_still_in_use                1/4     25.0%  Maja Thornbury
warn   the_device_feed_does_not_report_on_one_day       13/14    92.9%  Maja Thornbury
BLOCK  the_device_feed_does_not_repeat_one_step          5/14    35.7%  Maja Thornbury
warn   a_measured_bill_has_a_verified_reading            2/6     33.3%  Eleni Marchetti
------------------------------------------------------------------------------
2 passed, 8 failed, 4 blocking

WHAT EACH FAILURE IS ASKING
  quality_is_recorded_on_every_reading
    Is quality ever blank, which the export writes where it means unknown?
    ask Maja Thornbury - meter_readings
  no_meter_is_read_twice_on_the_same_day
    Has a batch been delivered twice?
    ask Maja Thornbury - meter_readings
  no_reading_is_dated_after_the_export
    Is anything dated in the future of the file it arrived in?
    ask Maja Thornbury - meter_readings
  the_meter_face_never_goes_backwards
    value_m3 is a cumulative face, so can it ever fall?
    ask Maja Thornbury - meter_readings
  every_source_value_is_still_in_use
    Has one of the four source values quietly stopped appearing?
    ask Maja Thornbury - meter_readings
  the_device_feed_does_not_report_on_one_day
    A metered device reports continuously, so why one day of the month?
    ask Maja Thornbury - meter_readings
  the_device_feed_does_not_repeat_one_step
    Does the same meter move by exactly the same amount twice running?
    ask Maja Thornbury - meter_readings
  a_measured_bill_has_a_verified_reading
    Is any bill called measured when only the automated feed covered it?
    ask Eleni Marchetti - bills
==============================================================================
```

The exit code is 1.

Read that output the way you would read it at nine in the morning. The first block says what arrived: 35 rows, three meters, a span ending on 14 February in a file cut on 2 February, and two blank `quality` values the null count would have missed. The second block is the finding: `estimate` stops on 30 September 2025 and `smart` starts on 1 October 2025, and `smart` is now the largest share of the table. The third block turns both into ten named statements, four of which stop the load, each with a person's name against it. Nothing in the output is an opinion, and nothing in it required you to have met Maja.

## Self-check

- [ ] `python -m pytest tests -q` reports 80 passed, with no network and no key set, and modules 2 and 9's 54 are among them.
- [ ] `python tests\test_profile.py` and `python tests\test_quality.py` both run as plain scripts and print `ok` lines.
- [ ] `python scripts\check_export.py` prints `2 passed, 8 failed, 4 blocking` and exits 1.
- [ ] `grep -ri "api_key\|sk-\|secret" waterline scripts tests docs` still finds only variable names and the messages refusing them.
- [ ] `profile.py` contains no function that writes, trims, fills or drops: `grep -n "UPDATE\|DELETE\|INSERT\|strip()\|fillna" waterline\profile.py` finds nothing.
- [ ] `value_spans(conn, "meter_readings", "source", "read_on")` puts `smart` first with `first_seen` 2025-10-01, and `estimate` with `last_seen` 2025-09-30.
- [ ] `read_export` returns `''` and not `None` for the two blank `quality` values. Change it to coerce blanks and `test_a_blank_is_not_a_null_and_both_are_counted` fails.
- [ ] `Check(..., threshold=25, ...)` raises `ValueError` naming the word "share".
- [ ] Removing `the_device_feed_does_not_repeat_one_step` from `KESTREL_CHECKS` leaves two other checks still catching the `source` defect on their own.
- [ ] `quality.exit_code` returns 0 for the clean export in `tests/_export.py` and 1 for the delivered one.
- [ ] The report names the owner and the plain-English question of every failing check, and `Eleni Marchetti` appears exactly once.
- [ ] `waterline/data/meter_readings.json` and `bills.json` still hold 6 and 5 rows, and module 2's `test_the_seeds_load_offline` passes unchanged.

## Stretch goal

Add the check that would have caught the incident in this module's Case File: `the_file_holds_every_row_the_source_sent`. It compares the row count in the staged table with a count the source system states, which the export does not currently carry. Write the check, write the test, and then write the two lines you would add to `docs/data-request.md` to get the count.

**Expected result:** the check itself is four lines and the test is six, and then you will be stuck, because there is nothing to compare against. That is the finding. The only honest implementations are a sidecar file written by Maja's export job, or a count passed in by whoever runs the load, and both of them are somebody else's work. Put the question in the data request rather than inventing a substitute from the data you have - a row count derived from the file is a check that the file agrees with itself, which is the exact check the Case File shows passing while sixteen thousand records were missing.

## The full code

### `waterline/profile.py`

```python
"""Ask a table what it contains, before anything is cleaned or believed.

Nothing here writes, fixes or normalises. Profiling is the step that happens
while you still have no theory, and a function that quietly repaired a column
would remove the evidence you came for.
"""
from __future__ import annotations

import csv
import sqlite3
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Sequence


@dataclass(frozen=True)
class ColumnProfile:
    """What one column of one table actually holds."""

    name: str
    rows: int
    nulls: int
    blanks: int
    distinct: int
    smallest: Any
    largest: Any
    top: tuple[tuple[Any, int], ...]

    @property
    def null_rate(self) -> float:
        """Nulls and blanks together, because a client export confuses the two."""
        return 0.0 if self.rows == 0 else (self.nulls + self.blanks) / self.rows


@dataclass(frozen=True)
class TableProfile:
    """One table, column by column, with nothing interpreted."""

    table: str
    rows: int
    columns: tuple[ColumnProfile, ...]

    def column(self, name: str) -> ColumnProfile:
        for profile in self.columns:
            if profile.name == name:
                return profile
        raise KeyError(f"{self.table} has no column {name!r}")


@dataclass(frozen=True)
class ValueSpan:
    """One value of one column, and the window of time it covers."""

    value: Any
    rows: int
    share: float
    first_seen: str
    last_seen: str


def columns_of(conn: sqlite3.Connection, table: str) -> tuple[str, ...]:
    """Ask the database what the columns are, rather than trusting a diagram."""
    rows = conn.execute(f"PRAGMA table_info({table})").fetchall()
    if not rows:
        raise KeyError(f"no table {table!r} in this database")
    return tuple(row["name"] for row in rows)


def profile_column(
    conn: sqlite3.Connection, table: str, column: str, *, top: int = 3
) -> ColumnProfile:
    """Count, null rate, distinct values, range and the commonest values."""
    row = conn.execute(
        f"SELECT count(*) AS rows, "
        f"sum(CASE WHEN {column} IS NULL THEN 1 ELSE 0 END) AS nulls, "
        f"sum(CASE WHEN {column} IS NOT NULL AND trim(CAST({column} AS TEXT)) = '' "
        f"         THEN 1 ELSE 0 END) AS blanks, "
        f"count(DISTINCT {column}) AS distinct_values, "
        f"min({column}) AS smallest, max({column}) AS largest FROM {table}"
    ).fetchone()
    commonest = conn.execute(
        f"SELECT {column} AS value, count(*) AS n FROM {table} "
        f"GROUP BY {column} ORDER BY n DESC, value LIMIT ?",
        (top,),
    ).fetchall()
    return ColumnProfile(
        name=column,
        rows=row["rows"],
        nulls=row["nulls"] or 0,
        blanks=row["blanks"] or 0,
        distinct=row["distinct_values"],
        smallest=row["smallest"],
        largest=row["largest"],
        top=tuple((r["value"], r["n"]) for r in commonest),
    )


def profile_table(conn: sqlite3.Connection, table: str, *, top: int = 3) -> TableProfile:
    """Profile every column of one table. Six questions, no opinions."""
    columns = tuple(
        profile_column(conn, table, name, top=top) for name in columns_of(conn, table)
    )
    rows = columns[0].rows if columns else 0
    return TableProfile(table=table, rows=rows, columns=columns)


def value_spans(
    conn: sqlite3.Connection, table: str, column: str, date_column: str
) -> tuple[ValueSpan, ...]:
    """Every value of a column with the first and last date it appears on.

    This is the query that finds a regime change: a value that stops on one
    date and another that starts the next day were never two kinds of thing.
    """
    total = conn.execute(f"SELECT count(*) AS n FROM {table}").fetchone()["n"]
    rows = conn.execute(
        f"SELECT {column} AS value, count(*) AS n, "
        f"min({date_column}) AS first_seen, max({date_column}) AS last_seen "
        f"FROM {table} GROUP BY {column} ORDER BY n DESC, value"
    ).fetchall()
    return tuple(
        ValueSpan(
            value=r["value"],
            rows=r["n"],
            share=0.0 if total == 0 else r["n"] / total,
            first_seen=r["first_seen"],
            last_seen=r["last_seen"],
        )
        for r in rows
    )


def duplicate_rows(conn: sqlite3.Connection, table: str, key: Sequence[str]) -> int:
    """How many rows sit in a group that should have held exactly one."""
    keys = ", ".join(key)
    row = conn.execute(
        f"SELECT coalesce(sum(n), 0) AS bad FROM "
        f"(SELECT count(*) AS n FROM {table} GROUP BY {keys} HAVING count(*) > 1)"
    ).fetchone()
    return int(row["bad"])


def render_profile(profile: TableProfile, *, width: int = 78) -> str:
    """The block you paste into the note you send the data owner."""
    head = f"{profile.table}: {profile.rows} rows"
    lines = ["-" * width, head, "-" * width,
             f"{'column':<16}{'nulls':>7}{'blank':>7}{'distinct':>10}  range"]
    for column in profile.columns:
        span = f"{column.smallest} .. {column.largest}"
        lines.append(
            f"{column.name:<16}{column.nulls:>7}{column.blanks:>7}"
            f"{column.distinct:>10}  {span}"
        )
    return "\n".join(lines)


def render_spans(spans: Sequence[ValueSpan], *, label: str, width: int = 78) -> str:
    """The same block for one column's values across time."""
    lines = ["-" * width, label, "-" * width,
             f"{'value':<12}{'rows':>6}{'share':>8}  first seen   last seen"]
    for span in spans:
        shown = "(null)" if span.value is None else str(span.value)
        lines.append(
            f"{shown:<12}{span.rows:>6}{span.share * 100:>7.1f}%  "
            f"{span.first_seen}   {span.last_seen}"
        )
    return "\n".join(lines)


def read_export(
    path: Path | str, *, ints: Sequence[str] = (), floats: Sequence[str] = ()
) -> list[dict[str, Any]]:
    """Read one delivered CSV exactly as it arrived, converting only what is named.

    Everything else stays a string, including an empty one, because an export
    that writes '' where it means 'unknown' is a finding and not a nuisance.
    """
    with Path(path).open(newline="", encoding="utf-8") as handle:
        rows = list(csv.DictReader(handle))
    for row in rows:
        for name in ints:
            row[name] = int(row[name])
        for name in floats:
            row[name] = float(row[name])
    return rows
```

### `waterline/quality.py`

```python
"""Named quality assertions with a threshold, a severity and an owner.

A check with no owner is a log line. Every check here names the person at
Kestrel who can answer it, because the point of running this at 03:00 is that
somebody knows what to do at 09:00.
"""
from __future__ import annotations

import sqlite3
from dataclasses import dataclass
from typing import Sequence

BLOCK = "block"
WARN = "warn"
SEVERITIES = (BLOCK, WARN)


@dataclass(frozen=True)
class Check:
    """One assertion about one table, with the share of bad rows it tolerates."""

    name: str
    table: str
    owner: str
    severity: str
    threshold: float
    question: str
    sql: str

    def __post_init__(self) -> None:
        if self.severity not in SEVERITIES:
            raise ValueError(f"{self.name}: severity must be one of {SEVERITIES}")
        if not 0.0 <= self.threshold <= 1.0:
            raise ValueError(f"{self.name}: threshold must be a share between 0 and 1")


@dataclass(frozen=True)
class CheckResult:
    """What one check found in one run."""

    check: Check
    bad: int
    total: int

    @property
    def rate(self) -> float:
        return 0.0 if self.total == 0 else self.bad / self.total

    @property
    def passed(self) -> bool:
        return self.rate <= self.check.threshold

    @property
    def verdict(self) -> str:
        if self.passed:
            return "pass "
        return "BLOCK" if self.check.severity == BLOCK else "warn "

    def line(self) -> str:
        """One line a person can read at nine in the morning."""
        return (
            f"{self.verdict}  {self.check.name:<46} "
            f"{self.bad:>4}/{self.total:<4} {self.rate * 100:>5.1f}%  "
            f"{self.check.owner}"
        )


KESTREL_CHECKS: tuple[Check, ...] = (
    Check(
        name="every_reading_has_a_known_source",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=BLOCK,
        threshold=0.0,
        question="Is every source one of the four values the column allows?",
        sql="""
            SELECT sum(CASE WHEN source NOT IN ('customer','smart','visit','estimate')
                            THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM meter_readings
        """,
    ),
    Check(
        name="every_reading_belongs_to_an_account_we_hold",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=BLOCK,
        threshold=0.0,
        question="Does every meter in the export match an account in the extract?",
        sql="""
            SELECT sum(CASE WHEN a.meter_id IS NULL THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM meter_readings r
              LEFT JOIN accounts a ON a.meter_id = r.meter_id
        """,
    ),
    Check(
        name="quality_is_recorded_on_every_reading",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=WARN,
        threshold=0.0,
        question="Is quality ever blank, which the export writes where it means unknown?",
        sql="""
            SELECT sum(CASE WHEN quality IS NULL OR trim(quality) = ''
                            THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM meter_readings
        """,
    ),
    Check(
        name="no_meter_is_read_twice_on_the_same_day",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=BLOCK,
        threshold=0.0,
        question="Has a batch been delivered twice?",
        sql="""
            SELECT coalesce((SELECT sum(n) FROM
                     (SELECT count(*) AS n FROM meter_readings
                       GROUP BY meter_id, read_on HAVING count(*) > 1)), 0) AS bad,
                   (SELECT count(*) FROM meter_readings) AS total
        """,
    ),
    Check(
        name="no_reading_is_dated_after_the_export",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=BLOCK,
        threshold=0.0,
        question="Is anything dated in the future of the file it arrived in?",
        sql="""
            SELECT sum(CASE WHEN read_on > :as_of THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM meter_readings
        """,
    ),
    Check(
        name="the_meter_face_never_goes_backwards",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=BLOCK,
        threshold=0.0,
        question="value_m3 is a cumulative face, so can it ever fall?",
        sql="""
            SELECT sum(CASE WHEN previous IS NOT NULL AND value_m3 < previous - 0.05
                            THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM (SELECT value_m3,
                           lag(value_m3) OVER (PARTITION BY meter_id
                                               ORDER BY read_on, reading_id) AS previous
                      FROM meter_readings)
        """,
    ),
    Check(
        name="every_source_value_is_still_in_use",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=WARN,
        threshold=0.0,
        question="Has one of the four source values quietly stopped appearing?",
        sql="""
            SELECT sum(CASE WHEN julianday(:as_of) - julianday(last_seen) > 60
                            THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM (SELECT source, max(read_on) AS last_seen
                      FROM meter_readings GROUP BY source)
        """,
    ),
    Check(
        name="the_device_feed_does_not_report_on_one_day",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=WARN,
        threshold=0.5,
        question="A metered device reports continuously, so why one day of the month?",
        sql="""
            SELECT sum(CASE WHEN strftime('%d', read_on) = (
                       SELECT strftime('%d', read_on) FROM meter_readings
                        WHERE source = 'smart'
                        GROUP BY strftime('%d', read_on)
                        ORDER BY count(*) DESC LIMIT 1)
                     THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM meter_readings WHERE source = 'smart'
        """,
    ),
    Check(
        name="the_device_feed_does_not_repeat_one_step",
        table="meter_readings",
        owner="Maja Thornbury",
        severity=BLOCK,
        threshold=0.0,
        question="Does the same meter move by exactly the same amount twice running?",
        sql="""
            SELECT sum(CASE WHEN step IS NOT NULL AND previous_step IS NOT NULL
                             AND abs(step - previous_step) < 0.05
                            THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM (SELECT step,
                           lag(step) OVER (PARTITION BY meter_id
                                           ORDER BY read_on, reading_id) AS previous_step
                      FROM (SELECT meter_id, read_on, reading_id,
                                   value_m3 - lag(value_m3) OVER (
                                       PARTITION BY meter_id
                                       ORDER BY read_on, reading_id) AS step
                              FROM meter_readings WHERE source = 'smart'))
        """,
    ),
    Check(
        name="a_measured_bill_has_a_verified_reading",
        table="bills",
        owner="Eleni Marchetti",
        severity=WARN,
        threshold=0.0,
        question="Is any bill called measured when only the automated feed covered it?",
        sql="""
            SELECT sum(CASE WHEN reads > 0 AND human_reads = 0 AND smart_reads = reads
                            THEN 1 ELSE 0 END) AS bad,
                   count(*) AS total
              FROM (SELECT b.bill_id,
                      (SELECT count(*) FROM meter_readings r
                         JOIN accounts a ON a.meter_id = r.meter_id
                        WHERE a.account_id = b.account_id
                          AND r.read_on BETWEEN b.period_start AND b.period_end) AS reads,
                      (SELECT count(*) FROM meter_readings r
                         JOIN accounts a ON a.meter_id = r.meter_id
                        WHERE a.account_id = b.account_id
                          AND r.read_on BETWEEN b.period_start AND b.period_end
                          AND r.source IN ('customer','visit')) AS human_reads,
                      (SELECT count(*) FROM meter_readings r
                         JOIN accounts a ON a.meter_id = r.meter_id
                        WHERE a.account_id = b.account_id
                          AND r.read_on BETWEEN b.period_start AND b.period_end
                          AND r.source = 'smart') AS smart_reads
                     FROM bills b WHERE b.estimated = 0)
        """,
    ),
)


def run_checks(
    conn: sqlite3.Connection,
    checks: Sequence[Check] = KESTREL_CHECKS,
    *,
    as_of: str,
) -> tuple[CheckResult, ...]:
    """Run every check against the loaded export. Reads only; fixes nothing."""
    results = []
    for check in checks:
        row = conn.execute(check.sql, {"as_of": as_of}).fetchone()
        results.append(
            CheckResult(check=check, bad=int(row["bad"] or 0), total=int(row["total"] or 0))
        )
    return tuple(results)


def blocking_failures(results: Sequence[CheckResult]) -> tuple[CheckResult, ...]:
    """The failures that must stop the load rather than appear in a summary."""
    return tuple(r for r in results if not r.passed and r.check.severity == BLOCK)


def exit_code(results: Sequence[CheckResult]) -> int:
    """0 when nothing blocking failed, so a scheduler can decide without reading."""
    return 1 if blocking_failures(results) else 0


def report(results: Sequence[CheckResult], *, as_of: str, width: int = 78) -> str:
    """The block that goes in the 03:00 run log and into the morning note."""
    failed = [r for r in results if not r.passed]
    lines = ["=" * width, f"KESTREL NIGHTLY QUALITY CHECKS   export as of {as_of}", "=" * width]
    lines += [r.line() for r in results]
    lines += ["-" * width,
              f"{len(results) - len(failed)} passed, {len(failed)} failed, "
              f"{len(blocking_failures(results))} blocking"]
    if failed:
        lines.append("")
        lines.append("WHAT EACH FAILURE IS ASKING")
        for result in failed:
            lines.append(f"  {result.check.name}")
            lines.append(f"    {result.check.question}")
            lines.append(f"    ask {result.check.owner} - {result.check.table}")
    lines.append("=" * width)
    return "\n".join(lines)
```

### `waterline/data/export/meter_readings.csv`

```text
reading_id,meter_id,read_on,value_m3,source,quality
9101,MTR-4471902,2025-04-02,350.0,visit,ok
9102,MTR-4471902,2025-05-06,361.5,estimate,
9103,MTR-4471902,2025-06-03,373.0,estimate,ok
9104,MTR-4471902,2025-07-01,384.5,estimate,ok
9105,MTR-4471902,2025-08-05,396.0,estimate,ok
9106,MTR-4471902,2025-09-02,400.0,customer,ok
9001,MTR-4471902,2025-09-30,412.0,estimate,ok
9107,MTR-4471902,2025-10-01,415.5,smart,ok
9108,MTR-4471902,2025-11-01,430.0,smart,ok
9109,MTR-4471902,2025-12-01,444.5,smart,ok
9110,MTR-4471902,2026-01-01,459.0,smart,ok
9002,MTR-4471902,2026-01-05,498.5,customer,ok
9129,MTR-4471902,2026-02-14,505.0,smart,ok
9111,MTR-4471955,2025-04-03,1120.0,visit,ok
9112,MTR-4471955,2025-05-02,1131.0,estimate,ok
9113,MTR-4471955,2025-06-02,1142.0,estimate,ok
9114,MTR-4471955,2025-07-01,1153.0,estimate,ok
9115,MTR-4471955,2025-08-01,1164.0,estimate,ok
9116,MTR-4471955,2025-10-01,1176.0,smart,ok
9003,MTR-4471955,2025-10-02,1180.0,visit,ok
9117,MTR-4471955,2025-11-01,1187.0,smart,ok
9118,MTR-4471955,2025-12-01,1198.0,smart,ok
9119,MTR-4471955,2026-01-01,1209.0,smart,ok
9004,MTR-4471955,2026-01-04,1203.5,customer,ok
9120,MTR-4472310,2025-04-01,40.0,visit,ok
9121,MTR-4472310,2025-05-01,48.0,estimate,
9122,MTR-4472310,2025-06-02,56.0,estimate,ok
9123,MTR-4472310,2025-07-01,64.0,estimate,ok
9005,MTR-4472310,2025-09-28,77.5,estimate,suspect
9124,MTR-4472310,2025-10-01,78.0,smart,ok
9125,MTR-4472310,2025-11-01,84.0,smart,ok
9126,MTR-4472310,2025-12-01,90.0,smart,ok
9128,MTR-4472310,2025-12-01,90.0,smart,ok
9127,MTR-4472310,2026-01-01,96.0,smart,ok
9006,MTR-4472310,2026-01-06,96.0,visit,ok
```

### `waterline/data/export/bills.csv`

```text
bill_id,account_id,period_start,period_end,consumption_m3,amount_gbp,estimated,issued_on,status
BIL-2025-00790,KW-100417,2025-04-01,2025-06-30,23.0,78.40,1,2025-07-04,paid
BIL-2025-00881,KW-100417,2025-07-01,2025-09-30,18.0,61.20,1,2025-10-04,paid
BIL-2026-00214,KW-100417,2025-10-01,2025-12-31,86.5,294.10,0,2026-01-07,disputed
BIL-2025-00812,KW-100982,2025-04-01,2025-06-30,22.0,73.80,0,2025-07-04,paid
BIL-2025-00904,KW-100982,2025-07-01,2025-09-30,21.0,70.45,0,2025-10-04,paid
BIL-2026-00237,KW-100982,2025-10-01,2025-12-31,23.5,78.90,0,2026-01-07,issued
BIL-2025-00836,KW-101330,2025-04-01,2025-06-30,16.0,55.20,0,2025-07-04,paid
BIL-2025-00918,KW-101330,2025-07-01,2025-09-30,13.5,48.60,1,2025-10-04,paid
BIL-2026-00251,KW-101330,2025-10-01,2025-12-31,18.5,63.75,0,2026-01-07,issued
```

### `docs/data-request.md`

```text
DATA REQUEST                                   one page, and it is a document
------------------------------------------------------------------------------
TO            Maja Thornbury, Data Engineering, Kestrel Water
FROM          Ostrava Analytics, forward deployed engineer on site
RAISED        2026-02-02            REVISED  2026-02-03 after Maja's reply
PURPOSE       Find out what the billing and metering data actually contains,
              so that drafted replies quote figures that are true, and so that
              the Waterline Assist scope note can be costed against real volumes.
              This request supports analysis only. Nothing is written back.
PERIOD        2024-02-01 to 2026-02-02
WHY           Two full billing years, so that a seasonal pattern can be told
              apart from a change in how the data is produced.

TABLES AND FIELDS
  accounts                est. 1,100,000 rows   (Kestrel's own published figure)
    account_id            the key everything else joins on
    premise_id            a work order is raised against the place, not the payer
    meter_id              joins an account to its readings
    tariff                decides which policy rule applies to a dispute
    vulnerable_flag       priority services register; changes how a case is handled
    opened_on             tells an estimated bill from a genuinely new account
    status                closed accounts must not be drafted replies
    holder_name           shown on the agent's screen beside the draft
    address, postcode     shown on the agent's screen; postcode identifies a premise
    NOT REQUESTED         email, phone, date_of_birth - no agreed purpose needs them

  meter_readings          est. 26,000,000 rows  (1.1m accounts x ~24 reads over 2y)
    reading_id            the key
    meter_id              joins to accounts
    read_on               the date the reading applies to
    value_m3              the cumulative meter face; consumption is a difference
    source                which of the four values; the basis of every quoted figure
    quality               whether Kestrel's own systems trust the reading

  bills                   est. 4,400,000 rows   (1.1m accounts x 4 quarterly bills)
    bill_id               the key
    account_id            joins to accounts
    period_start/_end     the window the bill covers
    consumption_m3        what the customer is being charged for
    amount_gbp            the figure the customer is disputing
    estimated             whether the bill was calculated or measured
    issued_on, status     when it went out, and where it is now

SHAPE         [x] 100-row sample per table, by 2026-02-05   <- unblocks the work
              [x] one-off export, 2026-02-02 cut            <- "what is in here"
              [ ] nightly CSV to the landing folder at 02:30 <- checks run on this
              [ ] live connection                           <- not requested

DESTINATION   Ostrava laptop OST-114, whole-disk encryption on, no cloud sync.
              One folder, no copies, nothing on removable media.
WHO SEES IT   The Ostrava engineer on site. Serafina Oyelaran on request.
              Nobody else at Ostrava, and nothing leaves the laptop.
AT THE END    Deleted on 2026-04-10, one week after the engagement closes,
              confirmed in writing to Maja Thornbury and Noor Abubakar.

OPEN QUESTIONS, FOR THE DATA OWNER
  1. What sets meter_readings.source, and what sets quality? Which system
     writes each value, and has that changed inside the requested period?
  2. The warehouse keeps 36 months but was reloaded in October 2025. What
     should we expect to be inconsistent before that date?
  3. What does the export job do when a file exceeds the size the landing
     process accepts - does it fail, truncate, or split?
  4. Can the source-side row count per table be written into the file, or
     into a small sidecar file beside it?

ANSWERED (2026-02-05, Maja Thornbury)
  1. source records which feed the row arrived on. The old reader platform
     was replaced in October 2025 and the estimation routine was repointed
     at the new feed, so estimated readings now arrive tagged 'smart'.
  2. Nothing before 2025-10-01 is promised to be consistent.
  3. and 4. open; raised as a ticket.
------------------------------------------------------------------------------
```

### `scripts/check_export.py`

```python
"""Load one nightly Kestrel export into a throwaway database, profile it, check it.

    python scripts/check_export.py

Nothing here touches the client's systems and nothing is written back. The
export is staged in a temporary database, profiled, and run past the named
checks; the exit code is 1 if anything blocking failed, so a scheduler can act
on it without a person reading the output first.
"""
from __future__ import annotations

import sqlite3
import sys
from pathlib import Path
from tempfile import mkdtemp

sys.path[:0] = [str(Path(__file__).resolve().parents[1])]

from waterline import db, profile, quality
from waterline.config import DEFAULT_SEED_DIR, Settings

EXPORT_DIR = DEFAULT_SEED_DIR / "export"
AS_OF = "2026-02-02"


def stage_export(export_dir: Path) -> sqlite3.Connection:
    """Seed a throwaway database, then replace readings and bills with the export."""
    settings = Settings(db_file=Path(mkdtemp(prefix="kestrel-export-")) / "staging.db")
    conn = db.init_db(settings)
    conn.execute("DELETE FROM meter_readings")
    conn.execute("DELETE FROM bills")
    readings = profile.read_export(
        export_dir / "meter_readings.csv", ints=["reading_id"], floats=["value_m3"]
    )
    bills = profile.read_export(
        export_dir / "bills.csv",
        ints=["estimated"],
        floats=["consumption_m3", "amount_gbp"],
    )
    conn.executemany(
        "INSERT INTO meter_readings (reading_id, meter_id, read_on, value_m3, source, quality)"
        " VALUES (:reading_id, :meter_id, :read_on, :value_m3, :source, :quality)",
        readings,
    )
    conn.executemany(
        "INSERT INTO bills (bill_id, account_id, period_start, period_end, consumption_m3,"
        " amount_gbp, estimated, issued_on, status) VALUES (:bill_id, :account_id,"
        " :period_start, :period_end, :consumption_m3, :amount_gbp, :estimated,"
        " :issued_on, :status)",
        bills,
    )
    conn.commit()
    return conn


def main() -> int:
    conn = stage_export(EXPORT_DIR)
    print(profile.render_profile(profile.profile_table(conn, "meter_readings")))
    print()
    print(
        profile.render_spans(
            profile.value_spans(conn, "meter_readings", "source", "read_on"),
            label="meter_readings.source across time",
        )
    )
    print()
    results = quality.run_checks(conn, as_of=AS_OF)
    print(quality.report(results, as_of=AS_OF))
    conn.close()
    return quality.exit_code(results)


if __name__ == "__main__":
    raise SystemExit(main())
```

### `tests/_export.py`

```python
"""Stage one delivered export in a throwaway database. Shared by two test files."""
from __future__ import annotations

import sqlite3
from pathlib import Path
from typing import Any, Mapping, Sequence

from _support import temp_settings

from waterline import db, profile
from waterline.config import DEFAULT_SEED_DIR

EXPORT_DIR = DEFAULT_SEED_DIR / "export"
AS_OF = "2026-02-02"

READING_COLUMNS = ("reading_id", "meter_id", "read_on", "value_m3", "source", "quality")
BILL_COLUMNS = ("bill_id", "account_id", "period_start", "period_end", "consumption_m3",
                "amount_gbp", "estimated", "issued_on", "status")


def insert(conn: sqlite3.Connection, table: str, columns: Sequence[str],
           rows: Sequence[Mapping[str, Any]]) -> None:
    conn.executemany(
        f"INSERT INTO {table} ({', '.join(columns)}) "
        f"VALUES ({', '.join(':' + c for c in columns)})",
        rows,
    )
    conn.commit()


def staged(export_dir: Path = EXPORT_DIR) -> sqlite3.Connection:
    """The week-four export, loaded over an emptied copy of the seeded tables."""
    conn = db.init_db(temp_settings())
    conn.execute("DELETE FROM meter_readings")
    conn.execute("DELETE FROM bills")
    insert(conn, "meter_readings", READING_COLUMNS, profile.read_export(
        export_dir / "meter_readings.csv", ints=["reading_id"], floats=["value_m3"]))
    insert(conn, "bills", BILL_COLUMNS, profile.read_export(
        export_dir / "bills.csv", ints=["estimated"],
        floats=["consumption_m3", "amount_gbp"]))
    return conn


def clean_readings(conn: sqlite3.Connection) -> sqlite3.Connection:
    """A small export with nothing wrong in it, so the checks can be shown to pass."""
    conn.execute("DELETE FROM meter_readings")
    conn.execute("DELETE FROM bills")
    rows = [
        {"reading_id": 8001, "meter_id": "MTR-4471902", "read_on": "2025-12-20",
         "value_m3": 430.0, "source": "visit", "quality": "ok"},
        {"reading_id": 8002, "meter_id": "MTR-4471902", "read_on": "2026-01-03",
         "value_m3": 447.5, "source": "smart", "quality": "ok"},
        {"reading_id": 8003, "meter_id": "MTR-4471902", "read_on": "2026-01-14",
         "value_m3": 470.0, "source": "smart", "quality": "suspect"},
        {"reading_id": 8004, "meter_id": "MTR-4471902", "read_on": "2026-01-29",
         "value_m3": 489.0, "source": "customer", "quality": "ok"},
        {"reading_id": 8005, "meter_id": "MTR-4471955", "read_on": "2026-01-07",
         "value_m3": 1204.0, "source": "estimate", "quality": "ok"},
        {"reading_id": 8006, "meter_id": "MTR-4471955", "read_on": "2026-01-22",
         "value_m3": 1211.5, "source": "smart", "quality": "ok"},
    ]
    bills = [
        {"bill_id": "BIL-2026-00301", "account_id": "KW-100417",
         "period_start": "2025-11-01", "period_end": "2026-01-31",
         "consumption_m3": 59.0, "amount_gbp": 201.40, "estimated": 0,
         "issued_on": "2026-02-02", "status": "issued"},
    ]
    insert(conn, "meter_readings", READING_COLUMNS, rows)
    insert(conn, "bills", BILL_COLUMNS, bills)
    return conn
```

### `tests/test_profile.py`

```python
"""Profiling describes the export and changes nothing about it."""
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parent),
                str(Path(__file__).resolve().parents[1])]

from _export import AS_OF, EXPORT_DIR, staged
from _support import run_as_script

from waterline import profile


def test_the_columns_come_from_the_database_not_from_a_diagram():
    conn = staged()
    assert profile.columns_of(conn, "meter_readings") == (
        "reading_id", "meter_id", "read_on", "value_m3", "source", "quality")


def test_the_whole_export_is_profiled_in_one_pass():
    report = profile.profile_table(staged(), "meter_readings")
    assert report.rows == 35
    assert [c.name for c in report.columns][0] == "reading_id"
    assert report.column("meter_id").distinct == 3


def test_a_blank_is_not_a_null_and_both_are_counted():
    quality = profile.profile_table(staged(), "meter_readings").column("quality")
    assert quality.nulls == 0
    assert quality.blanks == 2
    assert round(quality.null_rate, 4) == round(2 / 35, 4)


def test_the_date_range_shows_the_reading_that_cannot_exist():
    read_on = profile.profile_table(staged(), "meter_readings").column("read_on")
    assert read_on.smallest == "2025-04-01"
    assert read_on.largest == "2026-02-14"
    assert read_on.largest > AS_OF


def test_one_source_value_stops_and_another_starts_the_next_day():
    spans = {s.value: s for s in profile.value_spans(
        staged(), "meter_readings", "source", "read_on")}
    assert spans["estimate"].last_seen == "2025-09-30"
    assert spans["smart"].first_seen == "2025-10-01"
    assert spans["smart"].rows == 14
    assert spans["estimate"].rows == 13


def test_the_feed_that_appeared_is_now_the_largest_share():
    spans = profile.value_spans(staged(), "meter_readings", "source", "read_on")
    assert spans[0].value == "smart"
    assert round(spans[0].share, 3) == round(14 / 35, 3)


def test_a_batch_delivered_twice_shows_as_duplicate_rows():
    conn = staged()
    assert profile.duplicate_rows(conn, "meter_readings", ("meter_id", "read_on")) == 2
    assert profile.duplicate_rows(conn, "meter_readings", ("reading_id",)) == 0


def test_the_export_is_read_exactly_as_it_arrived():
    rows = profile.read_export(
        EXPORT_DIR / "meter_readings.csv", ints=["reading_id"], floats=["value_m3"])
    assert len(rows) == 35
    assert rows[0]["reading_id"] == 9101
    assert rows[0]["value_m3"] == 350.0
    assert rows[1]["quality"] == ""          # blank, not None: the export's own word


def test_profiling_writes_nothing():
    conn = staged()
    before = conn.execute("SELECT count(*) AS n, sum(value_m3) AS s "
                          "FROM meter_readings").fetchone()
    profile.profile_table(conn, "meter_readings")
    profile.value_spans(conn, "meter_readings", "source", "read_on")
    after = conn.execute("SELECT count(*) AS n, sum(value_m3) AS s "
                         "FROM meter_readings").fetchone()
    assert (before["n"], before["s"]) == (after["n"], after["s"])


def test_the_rendered_profile_names_every_column():
    report = profile.profile_table(staged(), "meter_readings")
    rendered = profile.render_profile(report)
    for column in report.columns:
        assert column.name in rendered
    assert "35 rows" in rendered


def test_an_unknown_table_fails_where_it_is_asked_for():
    try:
        profile.columns_of(staged(), "meter_reads")
    except KeyError as exc:
        assert "meter_reads" in str(exc)
    else:
        raise AssertionError("a table that does not exist was profiled")


if __name__ == "__main__":
    run_as_script(dict(globals()))
```

### `tests/test_quality.py`

```python
"""Named checks, thresholds and owners, run against the week-four export."""
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parent),
                str(Path(__file__).resolve().parents[1])]

from _export import AS_OF, clean_readings, staged
from _support import run_as_script

from waterline import quality


def results_for(conn=None):
    conn = staged() if conn is None else conn
    return {r.check.name: r for r in quality.run_checks(conn, as_of=AS_OF)}


def test_every_check_names_an_owner_a_severity_and_a_question():
    for check in quality.KESTREL_CHECKS:
        assert check.owner, check.name
        assert check.severity in quality.SEVERITIES, check.name
        assert check.question.endswith("?"), check.name
        assert check.table in ("meter_readings", "bills"), check.name


def test_a_check_cannot_be_built_with_an_unknown_severity():
    try:
        quality.Check(name="x", table="bills", owner="Maja Thornbury",
                      severity="urgent", threshold=0.0, question="why?", sql="SELECT 1")
    except ValueError as exc:
        assert "severity" in str(exc)
    else:
        raise AssertionError("an unknown severity was accepted")


def test_a_threshold_is_a_share_and_not_a_row_count():
    try:
        quality.Check(name="x", table="bills", owner="Maja Thornbury",
                      severity=quality.WARN, threshold=25, question="why?", sql="SELECT 1")
    except ValueError as exc:
        assert "share" in str(exc)
    else:
        raise AssertionError("a row count was accepted as a threshold")


def test_the_constraint_the_database_enforces_passes_and_proves_nothing():
    found = results_for()["every_reading_has_a_known_source"]
    assert found.bad == 0
    assert found.passed is True


def test_a_blank_quality_is_a_warning_and_not_a_block():
    found = results_for()["quality_is_recorded_on_every_reading"]
    assert (found.bad, found.total) == (2, 35)
    assert found.passed is False
    assert found.check.severity == quality.WARN


def test_a_batch_delivered_twice_blocks_the_load():
    found = results_for()["no_meter_is_read_twice_on_the_same_day"]
    assert found.bad == 2
    assert found in quality.blocking_failures(quality.run_checks(staged(), as_of=AS_OF))


def test_a_reading_dated_after_the_export_blocks_the_load():
    found = results_for()["no_reading_is_dated_after_the_export"]
    assert (found.bad, found.check.severity) == (1, quality.BLOCK)


def test_a_cumulative_meter_face_that_falls_blocks_the_load():
    found = results_for()["the_meter_face_never_goes_backwards"]
    assert (found.bad, found.passed) == (1, False)


def test_a_source_value_that_stopped_being_written_is_reported():
    found = results_for()["every_source_value_is_still_in_use"]
    assert (found.bad, found.total) == (1, 4)
    assert found.passed is False


def test_the_device_feed_reports_on_one_day_of_the_month():
    found = results_for()["the_device_feed_does_not_report_on_one_day"]
    assert (found.bad, found.total) == (13, 14)
    assert round(found.rate, 3) == 0.929


def test_the_device_feed_repeats_the_same_step_three_times_running():
    found = results_for()["the_device_feed_does_not_repeat_one_step"]
    assert found.bad == 5
    assert found.check.severity == quality.BLOCK


def test_a_measured_bill_resting_only_on_the_feed_is_put_to_finance():
    found = results_for()["a_measured_bill_has_a_verified_reading"]
    assert (found.bad, found.total) == (2, 6)
    assert found.check.owner == "Eleni Marchetti"


def test_the_run_exits_non_zero_when_anything_blocking_failed():
    found = quality.run_checks(staged(), as_of=AS_OF)
    assert len(quality.blocking_failures(found)) == 4
    assert quality.exit_code(found) == 1


def test_the_report_names_the_owner_of_every_failure():
    found = quality.run_checks(staged(), as_of=AS_OF)
    rendered = quality.report(found, as_of=AS_OF)
    assert "2 passed, 8 failed, 4 blocking" in rendered
    for result in found:
        if not result.passed:
            assert result.check.question in rendered
            assert result.check.owner in rendered


def test_a_clean_export_passes_every_one_of_these_checks():
    found = quality.run_checks(clean_readings(staged()), as_of=AS_OF)
    failed = [r.check.name for r in found if not r.passed]
    assert failed == [], failed
    assert quality.exit_code(found) == 0


if __name__ == "__main__":
    run_as_script(dict(globals()))
```


## Run the tests

```powershell
python -m pytest tests -q
python tests\test_profile.py
python tests\test_quality.py
python scripts\check_export.py
```

Eighty tests, twenty-six of them new, still with no key, no network and no live client system. The script exits 1 on the export Kestrel actually sent, which is the correct answer, and the twelve lines it prints are the whole of what you take to Priya Dalgleish on Friday morning.
