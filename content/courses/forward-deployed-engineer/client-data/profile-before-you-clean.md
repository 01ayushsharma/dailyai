> **Before you start:** you can write the SQL in this lesson already - [Python for AI](#/item/python-for-ai) covers it. What is being taught is the order you run it in and what you do with the answers. All Kestrel Water data is **fictional**.

## Why this matters

The export arrived on Thursday of week four: twenty-four months of meter readings and bills, as a CSV, in the landing folder. The first instinct of every engineer who has ever received one is to clean it. Trim the whitespace, turn the empty strings into nulls, drop the rows that look wrong, and get on with the work.

Do that and you have destroyed the evidence. The empty strings were telling you which system wrote the row. The rows that looked wrong were the only visible symptom of something that is also wrong in the rows that look fine. And once you have a cleaned copy, every question anybody asks you for the next eight weeks is answered from a table whose relationship to the client's reality you can no longer describe.

Profiling is the hour you spend before any of that, with no theory and no fix. It is also, on this engagement, the hour in which you find the thing that changes the rest of the twelve weeks.

## The idea

**Profiling** is describing a table as it was delivered: how much of it there is, what is missing, what repeats, what range each column covers, and how each column behaves over time. Nothing is repaired and nothing is dropped. The output is a block of text you can paste into an email to the person who owns the data.

### Six questions, in this order

1. **Shape.** How many rows, how many distinct keys, over what span of dates, from how many of whatever the grain is. One query, and it tells you whether you have understood what one row means.
2. **Missing.** Nulls and blanks, counted separately. A client export that writes an empty string where it means unknown is extremely common, and a null rate that says zero when forty per cent of the column is `''` is worse than no profile at all.
3. **Repeated.** Not duplicate primary keys, which the database already guards, but duplicates on the thing that should be unique in the world: one meter, one day. That is how a batch delivered twice shows up.
4. **Range.** The minimum and the maximum of every column, including the text ones. A date after the day the export was cut, a cumulative meter face that falls, a negative amount: each of these is one `min`/`max` away.
5. **Distribution.** Every distinct value of the columns your design rests on, with a count and a share. Three values where you expected four, or one value holding ninety per cent, is a finding.
6. **Over time.** The same distribution, but with the first and last date each value appears on.

### The sixth question is the one that finds things

Questions one to five describe a table as a still photograph. The sixth asks when each value was in use, and that is where a system's history shows through. A value that stops on one date and another that starts the next day were never two kinds of thing: they are one pipe, relabelled, on the day somebody replaced the system behind it.

<figure class="diagram">
<svg viewBox="0 0 760 214" role="img" aria-labelledby="pf-t pf-d">
<title id="pf-t">One column, two feeds, and the date they became one value</title><desc id="pf-d">Before October 2025, Kestrel's meter readings reached the warehouse on three separate feeds: an estimation routine tagged estimate, field visits tagged visit, and customer self-reads tagged customer. From October 2025 the meter-reading system was replaced, and the estimation routine and the small number of genuine device reads both arrive on one new feed, which is tagged smart. The source column therefore records which feed a row arrived on, not how the reading was produced. Profiling finds this because the value estimate stops on 30 September 2025 and the value smart starts on 1 October 2025.</desc>
<text class="d-label" x="20" y="18">meter_readings.source, BEFORE AND AFTER THE REPLACEMENT IN OCTOBER 2025</text>
<rect class="d-box" x="20" y="34" width="150" height="40" rx="8"/><text class="d-txt" x="95" y="51">estimation routine</text><text class="d-sub" x="95" y="66">a calculation</text>
<rect class="d-box good" x="20" y="82" width="150" height="40" rx="8"/><text class="d-txt" x="95" y="99">field visits</text><text class="d-sub" x="95" y="114">a person reads it</text>
<rect class="d-box good" x="20" y="130" width="150" height="40" rx="8"/><text class="d-txt" x="95" y="147">customer self-read</text><text class="d-sub" x="95" y="162">a person reads it</text>
<path class="d-line" d="M170 54H250"/><path class="d-line" d="M170 102H250"/><path class="d-line" d="M170 150H250"/>
<rect class="d-box alt" x="252" y="34" width="170" height="136" rx="8"/><text class="d-txt" x="337" y="86">until 30 Sep 2025</text><text class="d-sub" x="337" y="106">three feeds,</text><text class="d-sub" x="337" y="124">three source values</text>
<path class="d-line dash" d="M424 102H500"/>
<rect class="d-box warn" x="502" y="34" width="238" height="64" rx="8"/><text class="d-txt" x="621" y="56">from 1 Oct 2025: one feed</text><text class="d-sub" x="621" y="74">estimation + device reads together</text><text class="d-sub" x="621" y="90">every row tagged source = smart</text>
<rect class="d-box" x="502" y="106" width="238" height="64" rx="8"/><text class="d-txt" x="621" y="128">source says which feed</text><text class="d-sub" x="621" y="146">it does not say how the reading</text><text class="d-sub" x="621" y="162">was produced</text>
<rect class="d-box alt" x="20" y="180" width="720" height="26" rx="8"/><text class="d-txt" x="380" y="197">the tell: one value's last day and another value's first day are consecutive</text>
</svg>
</figure>

### Profiling writes nothing

Every function in this lesson reads. None of them trims, fills, rounds or drops. That is a design rule and not a stylistic preference: the first thing anybody asks when you report a finding is "show me", and the only answer that survives is the delivered file plus a query. Keep the export exactly as it arrived, in a staging database you can rebuild from the file in one command, and do your cleaning downstream of it where it can be seen.

## Example

Thirty-five rows of the Kestrel export, profiled. The data is fictional and the whole file runs offline against an in-memory database.

```python
"""Profile one delivered table before believing anything in it.
Python 3.11, standard library only, runs offline. All Kestrel data is fictional."""
import sqlite3

# The week-four nightly export, as delivered: reading_id, meter, date, cumulative
# meter face, source, quality. Nothing has been cleaned, sorted or dropped.
EXPORT = [
    (9101, "MTR-4471902", "2025-04-02", 350.0, "visit", "ok"),
    (9102, "MTR-4471902", "2025-05-06", 361.5, "estimate", ""),
    (9103, "MTR-4471902", "2025-06-03", 373.0, "estimate", "ok"),
    (9104, "MTR-4471902", "2025-07-01", 384.5, "estimate", "ok"),
    (9105, "MTR-4471902", "2025-08-05", 396.0, "estimate", "ok"),
    (9106, "MTR-4471902", "2025-09-02", 400.0, "customer", "ok"),
    (9001, "MTR-4471902", "2025-09-30", 412.0, "estimate", "ok"),
    (9107, "MTR-4471902", "2025-10-01", 415.5, "smart", "ok"),
    (9108, "MTR-4471902", "2025-11-01", 430.0, "smart", "ok"),
    (9109, "MTR-4471902", "2025-12-01", 444.5, "smart", "ok"),
    (9110, "MTR-4471902", "2026-01-01", 459.0, "smart", "ok"),
    (9002, "MTR-4471902", "2026-01-05", 498.5, "customer", "ok"),
    (9129, "MTR-4471902", "2026-02-14", 505.0, "smart", "ok"),
    (9111, "MTR-4471955", "2025-04-03", 1120.0, "visit", "ok"),
    (9112, "MTR-4471955", "2025-05-02", 1131.0, "estimate", "ok"),
    (9113, "MTR-4471955", "2025-06-02", 1142.0, "estimate", "ok"),
    (9114, "MTR-4471955", "2025-07-01", 1153.0, "estimate", "ok"),
    (9115, "MTR-4471955", "2025-08-01", 1164.0, "estimate", "ok"),
    (9116, "MTR-4471955", "2025-10-01", 1176.0, "smart", "ok"),
    (9003, "MTR-4471955", "2025-10-02", 1180.0, "visit", "ok"),
    (9117, "MTR-4471955", "2025-11-01", 1187.0, "smart", "ok"),
    (9118, "MTR-4471955", "2025-12-01", 1198.0, "smart", "ok"),
    (9119, "MTR-4471955", "2026-01-01", 1209.0, "smart", "ok"),
    (9004, "MTR-4471955", "2026-01-04", 1203.5, "customer", "ok"),
    (9120, "MTR-4472310", "2025-04-01", 40.0, "visit", "ok"),
    (9121, "MTR-4472310", "2025-05-01", 48.0, "estimate", ""),
    (9122, "MTR-4472310", "2025-06-02", 56.0, "estimate", "ok"),
    (9123, "MTR-4472310", "2025-07-01", 64.0, "estimate", "ok"),
    (9005, "MTR-4472310", "2025-09-28", 77.5, "estimate", "suspect"),
    (9124, "MTR-4472310", "2025-10-01", 78.0, "smart", "ok"),
    (9125, "MTR-4472310", "2025-11-01", 84.0, "smart", "ok"),
    (9126, "MTR-4472310", "2025-12-01", 90.0, "smart", "ok"),
    (9128, "MTR-4472310", "2025-12-01", 90.0, "smart", "ok"),
    (9127, "MTR-4472310", "2026-01-01", 96.0, "smart", "ok"),
    (9006, "MTR-4472310", "2026-01-06", 96.0, "visit", "ok"),
]
AS_OF = "2026-02-02"          # the date the export was cut

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute(
    "CREATE TABLE meter_readings (reading_id INTEGER PRIMARY KEY, meter_id TEXT,"
    " read_on DATE, value_m3 REAL,"
    " source TEXT CHECK (source IN ('customer','smart','visit','estimate')),"
    " quality TEXT)"
)
conn.executemany("INSERT INTO meter_readings VALUES (?,?,?,?,?,?)", EXPORT)

# 1. Shape. How many rows, over what span, from how many meters.
shape = conn.execute(
    "SELECT count(*) AS rows, count(DISTINCT meter_id) AS meters,"
    " min(read_on) AS first, max(read_on) AS last FROM meter_readings"
).fetchone()
print(f"rows={shape['rows']} meters={shape['meters']} "
      f"span={shape['first']}..{shape['last']} as_of={AS_OF}")

# 2. Missing. A client export writes '' where it means unknown, so count both.
for column in ("source", "quality"):
    row = conn.execute(
        f"SELECT sum({column} IS NULL) AS nulls,"
        f" sum({column} IS NOT NULL AND trim({column}) = '') AS blanks"
        f" FROM meter_readings"
    ).fetchone()
    print(f"{column}: nulls={row['nulls']} blanks={row['blanks']}")

# 3. Duplicates. Not on the key, which the database guards, but on the thing
#    that should be unique in the world: one meter, one day.
dupes = conn.execute(
    "SELECT meter_id, read_on, count(*) AS n FROM meter_readings"
    " GROUP BY meter_id, read_on HAVING count(*) > 1"
).fetchall()
print("same meter read twice on one day:", [tuple(r) for r in dupes])

# 4. The impossible. A cumulative face cannot fall; a reading cannot be dated
#    after the file it arrived in.
print("dated after the export:", [r["reading_id"] for r in conn.execute(
    "SELECT reading_id FROM meter_readings WHERE read_on > ?", (AS_OF,))])
print("face went backwards:", [tuple(r) for r in conn.execute(
    "SELECT reading_id, value_m3, previous FROM (SELECT reading_id, meter_id, value_m3,"
    " lag(value_m3) OVER (PARTITION BY meter_id ORDER BY read_on, reading_id) AS previous"
    " FROM meter_readings) WHERE previous IS NOT NULL AND value_m3 < previous - 0.05")])

# 5. Every value of the column the design rests on, with the window it covers.
print("\nsource                rows   share  first seen   last seen")
for row in conn.execute(
    "SELECT source, count(*) AS n, min(read_on) AS first, max(read_on) AS last"
    " FROM meter_readings GROUP BY source ORDER BY n DESC"
):
    share = row["n"] * 100 / shape["rows"]
    print(f"{row['source']:<18}{row['n']:>6}{share:>7.1f}%  "
          f"{row['first']}   {row['last']}")

# 6. The shape of the feed that appeared. A metered device reports continuously.
print("\nsmart readings by day of the month:", [tuple(r) for r in conn.execute(
    "SELECT strftime('%d', read_on) AS day, count(*) AS n FROM meter_readings"
    " WHERE source = 'smart' GROUP BY day ORDER BY n DESC")])
print("smart steps per meter:", [tuple(r) for r in conn.execute(
    "SELECT meter_id, round(value_m3 - lag(value_m3) OVER (PARTITION BY meter_id"
    " ORDER BY read_on, reading_id), 1) AS step FROM meter_readings"
    " WHERE source = 'smart'") if r["step"] is not None])
```

Output:

```text
rows=35 meters=3 span=2025-04-01..2026-02-14 as_of=2026-02-02
source: nulls=0 blanks=0
quality: nulls=0 blanks=2
same meter read twice on one day: [('MTR-4472310', '2025-12-01', 2)]
dated after the export: [9129]
face went backwards: [(9004, 1203.5, 1209.0)]

source                rows   share  first seen   last seen
smart                 14   40.0%  2025-10-01   2026-02-14
estimate              13   37.1%  2025-05-01   2025-09-30
visit                  5   14.3%  2025-04-01   2026-01-06
customer               3    8.6%  2025-09-02   2026-01-05

smart readings by day of the month: [('01', 13), ('14', 1)]
smart steps per meter: [('MTR-4471902', 14.5), ('MTR-4471902', 14.5), ('MTR-4471902', 14.5), ('MTR-4471902', 46.0), ('MTR-4471955', 11.0), ('MTR-4471955', 11.0), ('MTR-4471955', 11.0), ('MTR-4472310', 6.0), ('MTR-4472310', 6.0), ('MTR-4472310', 0.0), ('MTR-4472310', 6.0)]
```

Four things to notice. **The cheap findings come first.** A reading dated 14 February in a file cut on 2 February, a cumulative meter face that falls from 1209.0 to 1203.5, one meter read twice on 1 December, and two blank `quality` values that would have been invisible to a null count. None of those required a theory.

**`estimate` stops and `smart` starts on consecutive days.** Last `estimate` is 30 September 2025; first `smart` is 1 October 2025. Two values of one column, each with a clean edge against the other, is a change of system and not a change of behaviour. Nobody replaced thirteen months of estimates with real devices overnight.

**The new value does not behave like a device.** Thirteen of fourteen `smart` readings land on the first of the month. A meter that reports by radio does not read only on the first; a batch job that runs on the first does.

**And the numbers it produces are too regular.** `MTR-4471902` moves by exactly 14.5 three months running, `MTR-4471955` by exactly 11.0, `MTR-4472310` by exactly 6.0. Real household consumption is not identical to one decimal place three months in a row. These are not readings. They are a calculation.

When you take that to Maja Thornbury on the Thursday afternoon, she is not surprised, and that is the part worth remembering:

> **Maja:** The old reader platform went out in October and the estimation routine was repointed at the new feed, because that was the quickest way to keep bills going out. `source` tells you which feed the row came in on. It has never told you how the reading was made. I have said so to three people.

The column is not lying by accident, and it is not lying to you in particular. It records a fact about the plumbing, and somewhere between the warehouse and the first dashboard the name of the column was read as a fact about the world. That is the most common defect in client data, and the sixth question is how you find it.

## Common mistakes

- **Cleaning first.** Trimming, filling and dropping before profiling removes the evidence of which system wrote each row, and leaves you with a table you can no longer describe to the person who owns it.
- **Counting nulls without counting blanks.** An export that writes `''` for unknown gives a null rate of zero. Count both, separately, in the same query.
- **Trusting a column because its name is obvious.** `source`, `status`, `type` and `category` are the four most dangerous column names in any client schema, because each one looks self-explanatory and each one usually records a fact about the system rather than the world.
- **Profiling without the time dimension.** A still photograph of a column cannot show you a value that stopped being written. Always ask when each value was first and last seen.
- **Taking the finding to the sponsor before the data owner.** Maja could answer this in one sentence. Had you taken "the readings are fake" to Gaurav Lindqvist first, you would have been wrong in public about something a five-minute conversation would have corrected.
- **Believing a passing constraint is a passing check.** Every row in this export satisfies the `CHECK` on `source`. The database was asked whether the value is one of four strings, and it is. It was never asked whether the string is true.

## Try it

Run the Example, then add the seventh question: for each meter, the number of days between consecutive readings. Print the minimum, the median and the maximum gap per `source` value.

**Expected result:** the `smart` rows come out at a gap of around 30 or 31 days with almost no variation, while `visit` and `customer` are irregular. If you reached a median of 1 for `smart` you have divided by the wrong thing; if you reached a median of 30 and concluded that the meters report monthly, you have found the fact and drawn the wrong conclusion from it. A device that reports monthly is unusual. A device that reports monthly, always on the first, always by the same amount, is not a device.

## Recap

- Profiling is describing a delivered table without repairing it: shape, missing, repeated, range, distribution, and each value's first and last date.
- Count nulls and blanks separately, look for duplicates on what should be unique in the world rather than on the primary key the database already guards, and ask when each value was first and last seen: a value that stops on one day and another that starts the next day is one pipe with a new label.
- In the Kestrel export, `source` records which feed a row arrived on, and since the meter-reading system was replaced in October 2025 the estimation routine arrives on the same feed as the genuine device reads, tagged `smart`. Every row passes the database constraint.
- Take a finding to the person who owns the data before you take it to the sponsor; the explanation is usually one sentence long and already known to somebody.
- All Kestrel Water data in this lesson is fictional, including the export and the exchange with Maja.
