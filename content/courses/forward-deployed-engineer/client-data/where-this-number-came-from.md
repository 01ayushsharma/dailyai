> **Before you start:** you have profiled the export and written the nightly checks. This lesson is about the first number you take out of it and put in front of somebody. All Kestrel Water data is **fictional**.

## Why this matters

On the Friday of week four you write to Priya Dalgleish and say that two thirds of the measured bills issued in January rest on readings nobody verified. It is the right thing to put in writing and it is the finding the week was for.

Eleni Marchetti reads it over the weekend and replies on Monday with a different number. Hers is lower, it comes from the billing system's own month-end pack, and she has been producing it for six years. You now have about ninety seconds to say where yours came from. If the answer involves the phrase "I would have to check", the finding is finished, and so is the next one, because the organisation has learned that your numbers need checking and hers do not.

What saves you is not being right. It is being able to produce the number again, in front of her, from the same inputs, and to say exactly which inputs they were.

## The idea

**Lineage** is the record of how a figure was produced: which tables it came from, which rows were included, over which period, with which code, against which copy of the data. A figure without it is an opinion with a decimal point.

### Five things that travel with every number

**The denominator.** More arguments about figures are arguments about the denominator than about anything else. "Two thirds of measured bills" and "two thirds of bills" are different claims and only one of them is yours. Write the denominator next to the number, always.

**The source tables and the join.** Name them. "From `bills`, joined to `meter_readings` through `accounts.meter_id`" tells a reader which of their systems you did and did not look at, which is often the whole of the disagreement.

**The filters, as clauses a person can read.** Not the SQL. One line each: `bills.estimated = 0`, issued between these two dates, reading inside the bill period. Eleni does not want your query, she wants to know whether you excluded what she excludes.

**The period and the as-of date, which are two different things.** The period is what you measured. The **as-of date** is the cut of the data you measured it from. A figure covering January can move in March because rows that belong to January arrived in February, and without an as-of date that movement is indistinguishable from a mistake.

**The row counts you read, and the version of the code.** The row counts are what make a changed figure explicable: same code, same filters, more rows. The code version is what makes it reproducible.

### Produce the number in one place

If the figure is computed in a notebook, then again in a slide, then again in an email, you have three figures. Put it in one function, in the repository, that takes its period and as-of date as arguments and returns the number together with its provenance. Then the email quotes the function's output and the function is the only thing anybody has to argue with.

This is also what makes the figure survive you. A number somebody can recompute in November, after you have gone, from a command in the runbook, is a number that is still worth something in November.

### When their number and your number disagree

They usually both reconcile, and the gap is usually a definition. Work it in this order. Put both numbers on one page with both definitions written out in full. Find the first clause that differs. Recompute yours with their clause and see whether the gap closes. If it does, you have learned their definition and you should adopt it. If it does not, you have found something, and now is the time to go carefully, because the second disagreement is the expensive one.

Two rules that cost nothing. **Report their number as the client's number** wherever their definition is the one the organisation runs on, and show yours beside it with the difference named. And never publish a figure you cannot recompute in front of the person who challenges it, which in practice means never quoting a number you produced more than a fortnight ago without re-running it first.

## Example

The week-four figure, carrying its own provenance, and then the same code a week later against a data cut that moved.

```python
"""A figure that carries its own provenance, and what happens when the input moves.
Python 3.11, standard library only, runs offline. All Kestrel data is fictional."""
import sqlite3
from dataclasses import dataclass

CODE_VERSION = "waterline 0.1.0 / figures 2026-02-04"

SQL = """
SELECT count(*) AS denominator,
       sum(CASE WHEN human_reads = 0 AND feed_reads > 0 THEN 1 ELSE 0 END) AS numerator
  FROM (SELECT b.bill_id,
          (SELECT count(*) FROM meter_readings r JOIN accounts a ON a.meter_id = r.meter_id
            WHERE a.account_id = b.account_id
              AND r.read_on BETWEEN b.period_start AND b.period_end
              AND r.source IN ('customer','visit')) AS human_reads,
          (SELECT count(*) FROM meter_readings r JOIN accounts a ON a.meter_id = r.meter_id
            WHERE a.account_id = b.account_id
              AND r.read_on BETWEEN b.period_start AND b.period_end
              AND r.source = 'smart') AS feed_reads
         FROM bills b
        WHERE b.estimated = 0 AND b.issued_on BETWEEN :from_on AND :to_on)
"""


@dataclass(frozen=True)
class Figure:
    """One number, with everything needed to produce it again next month."""

    name: str
    numerator: int
    denominator: int
    tables: tuple[str, ...]
    filters: tuple[str, ...]
    period: str
    as_of: str
    row_counts: dict[str, int]
    code_version: str

    @property
    def value(self) -> float:
        return 0.0 if self.denominator == 0 else self.numerator / self.denominator

    def headline(self) -> str:
        return (f"{self.name}: {self.numerator} of {self.denominator} "
                f"({self.value * 100:.1f}%)")

    def provenance(self, width: int = 74) -> str:
        """The block that goes under the number, every time the number is shown."""
        counts = ", ".join(f"{t}={n}" for t, n in sorted(self.row_counts.items()))
        lines = ["-" * width, self.headline(), "-" * width,
                 f"{'NUMERATOR':<14}{self.name}",
                 f"{'DENOMINATOR':<14}measured bills issued in the period",
                 f"{'TABLES':<14}{', '.join(self.tables)}",
                 f"{'PERIOD':<14}{self.period}",
                 f"{'AS OF':<14}{self.as_of} (the export was cut on this date)"]
        for i, clause in enumerate(self.filters):
            lines.append(f"{'FILTERS' if i == 0 else '':<14}{clause}")
        lines += [f"{'ROWS READ':<14}{counts}",
                  f"{'CODE':<14}{self.code_version}", "-" * width]
        return "\n".join(lines)


def bills_resting_only_on_the_feed(conn, *, from_on, to_on, as_of) -> Figure:
    """The week-four number, computed in one place so it can be argued with."""
    row = conn.execute(SQL, {"from_on": from_on, "to_on": to_on}).fetchone()
    counts = {t: conn.execute(f"SELECT count(*) AS n FROM {t}").fetchone()["n"]
              for t in ("accounts", "meter_readings", "bills")}
    return Figure(
        name="measured bills with no reading a person made",
        numerator=row["numerator"] or 0,
        denominator=row["denominator"] or 0,
        tables=("bills", "meter_readings", "accounts"),
        filters=("bills.estimated = 0",
                 f"bills.issued_on between {from_on} and {to_on}",
                 "reading inside the bill period, joined on accounts.meter_id",
                 "a reading a person made is source in (customer, visit)"),
        period=f"{from_on} to {to_on}",
        as_of=as_of,
        row_counts=counts,
        code_version=CODE_VERSION,
    )


conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.executescript("""
CREATE TABLE accounts (account_id TEXT PRIMARY KEY, meter_id TEXT);
CREATE TABLE meter_readings (reading_id INTEGER PRIMARY KEY, meter_id TEXT,
  read_on DATE, value_m3 REAL, source TEXT, quality TEXT);
CREATE TABLE bills (bill_id TEXT PRIMARY KEY, account_id TEXT, period_start DATE,
  period_end DATE, amount_gbp REAL, estimated INTEGER, issued_on DATE);
""")
conn.executemany("INSERT INTO accounts VALUES (?,?)", [
    ("KW-100417", "MTR-4471902"), ("KW-100982", "MTR-4471955"),
    ("KW-101330", "MTR-4472310")])
conn.executemany("INSERT INTO meter_readings VALUES (?,?,?,?,?,?)", [
    (9107, "MTR-4471902", "2025-10-01", 415.5, "smart", "ok"),
    (9108, "MTR-4471902", "2025-11-01", 430.0, "smart", "ok"),
    (9109, "MTR-4471902", "2025-12-01", 444.5, "smart", "ok"),
    (9116, "MTR-4471955", "2025-10-01", 1176.0, "smart", "ok"),
    (9003, "MTR-4471955", "2025-10-02", 1180.0, "visit", "ok"),
    (9117, "MTR-4471955", "2025-11-01", 1187.0, "smart", "ok"),
    (9124, "MTR-4472310", "2025-10-01", 78.0, "smart", "ok"),
    (9125, "MTR-4472310", "2025-11-01", 84.0, "smart", "ok"),
    (9126, "MTR-4472310", "2025-12-01", 90.0, "smart", "ok")])
conn.executemany("INSERT INTO bills VALUES (?,?,?,?,?,?,?)", [
    ("BIL-2026-00214", "KW-100417", "2025-10-01", "2025-12-31", 294.10, 0, "2026-01-07"),
    ("BIL-2026-00237", "KW-100982", "2025-10-01", "2025-12-31", 78.90, 0, "2026-01-07"),
    ("BIL-2026-00251", "KW-101330", "2025-10-01", "2025-12-31", 63.75, 0, "2026-01-07")])

first = bills_resting_only_on_the_feed(
    conn, from_on="2026-01-01", to_on="2026-01-31", as_of="2026-02-02")
print(first.provenance())

# A week later the client's field system catches up: one visit read for December
# that the 2 February cut did not contain. Same code, same filters, new answer.
conn.execute("INSERT INTO meter_readings VALUES (?,?,?,?,?,?)",
             (9150, "MTR-4472310", "2025-12-18", 91.0, "visit", "ok"))
second = bills_resting_only_on_the_feed(
    conn, from_on="2026-01-01", to_on="2026-01-31", as_of="2026-02-09")
print()
print(second.provenance())
print()
print(f"the number moved: {first.headline()} -> {second.headline()}")
print("nothing in the code changed; meter_readings went from "
      f"{first.row_counts['meter_readings']} rows to "
      f"{second.row_counts['meter_readings']}")
```

Output:

```text
--------------------------------------------------------------------------
measured bills with no reading a person made: 2 of 3 (66.7%)
--------------------------------------------------------------------------
NUMERATOR     measured bills with no reading a person made
DENOMINATOR   measured bills issued in the period
TABLES        bills, meter_readings, accounts
PERIOD        2026-01-01 to 2026-01-31
AS OF         2026-02-02 (the export was cut on this date)
FILTERS       bills.estimated = 0
              bills.issued_on between 2026-01-01 and 2026-01-31
              reading inside the bill period, joined on accounts.meter_id
              a reading a person made is source in (customer, visit)
ROWS READ     accounts=3, bills=3, meter_readings=9
CODE          waterline 0.1.0 / figures 2026-02-04
--------------------------------------------------------------------------

--------------------------------------------------------------------------
measured bills with no reading a person made: 1 of 3 (33.3%)
--------------------------------------------------------------------------
NUMERATOR     measured bills with no reading a person made
DENOMINATOR   measured bills issued in the period
TABLES        bills, meter_readings, accounts
PERIOD        2026-01-01 to 2026-01-31
AS OF         2026-02-09 (the export was cut on this date)
FILTERS       bills.estimated = 0
              bills.issued_on between 2026-01-01 and 2026-01-31
              reading inside the bill period, joined on accounts.meter_id
              a reading a person made is source in (customer, visit)
ROWS READ     accounts=3, bills=3, meter_readings=10
CODE          waterline 0.1.0 / figures 2026-02-04
--------------------------------------------------------------------------

the number moved: measured bills with no reading a person made: 2 of 3 (66.7%) -> measured bills with no reading a person made: 1 of 3 (33.3%)
nothing in the code changed; meter_readings went from 9 rows to 10
```

Three things to notice. **The number halved and nothing was wrong.** One visit reading for 18 December reached the warehouse after the 2 February cut. The code, the filters, the period and the denominator are identical in both blocks; the only difference is the as-of date and one row. An engineer without a provenance block would spend the morning looking for a bug.

**The denominator is written out in words.** "Measured bills issued in the period" is three of your own filter clauses restated as English, and it is the line Eleni will read first, because it is where she will find out whether you excluded the estimated ones.

**The filters are readable without the SQL.** The query is in the file for anyone who wants it, but the provenance block is what goes in the email, and a finance controller can check every clause of it against her own definition in under a minute. That is the ninety seconds you are buying.

## Common mistakes

- **A number with no denominator.** "Two thirds" invites the reader to supply their own denominator, and they will supply a bigger one than you meant.
- **Confusing the period with the as-of date.** January's figure moving in March is normal and explicable; it is only mysterious when the as-of date was never written down.
- **The figure living in three places.** A notebook, a slide and an email produce three numbers that drift apart within a fortnight. One function, in the repository, with its period and as-of date as arguments.
- **Defending your figure instead of reconciling it.** Walking the client through your derivation is an argument you can win and still lose. Put both definitions on one page and find the first clause that differs.
- **Quoting a number you have not re-run.** Figures older than a fortnight have usually moved. Re-run before you quote, and put the new as-of date on it.
- **Keeping two sets of books.** Using your figure internally and theirs externally, without naming the difference, looks exactly like concealment when it surfaces in a meeting you are not in.

## Try it

Take the last number you reported to anybody and write its provenance block from memory, on paper, without opening anything. Then open the code and check it.

**Expected result:** you will get the tables and roughly the filters. You will almost certainly not have the as-of date, because it was whatever was in the database on the day you ran it, and you will probably find one filter you had forgotten was there. That forgotten clause is the one that will come up when the number is challenged. If you could write the whole block correctly from memory, the figure is either very recent or very simple, and the test is to try the same exercise with a figure from two months ago.

## Recap

- Lineage is the record of how a figure was produced: denominator, source tables and joins, filters as readable clauses, period, as-of date, rows read and code version.
- The period is what you measured; the as-of date is the cut of the data you measured it from. Without the second, a figure that moves looks like a mistake.
- Compute each figure in one function in the repository that takes its period and as-of date as arguments, so the email quotes the code and the code is the only thing to argue with.
- When your number and the client's disagree, write both definitions out in full, find the first clause that differs, and recompute with theirs before concluding anything.
- Report the client's figure as the client's wherever their definition is the one their organisation runs on, and never quote a number you cannot recompute in front of the person challenging it.
