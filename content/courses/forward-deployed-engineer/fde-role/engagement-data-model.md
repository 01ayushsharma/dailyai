> **Before you start:** you should be comfortable reading SQL table definitions. This lesson fixes the field names used by **every later module of this course**, so read it once properly rather than skimming it. All data, names, addresses, postcodes, tariffs and policies here are **fictional**.

## Why this matters

On day one at a client you are handed a data model, and it is never the one in the architecture diagram. It is a set of tables that grew over fifteen years, in which one column means two things, one table is the system of record for something nobody mentioned, and one flag was added for a project that was cancelled.

You cannot design anything until you can hold that model in your head. More importantly, **the names are now shared vocabulary**. The moment you say "the contact" in a meeting, you need it to mean exactly what `contacts` means, or you and the client will agree on sentences and disagree on systems.

This lesson is the schema **Maja Thornbury** gives you in week one at Kestrel Water, and it is the contract for the rest of the course. Later modules add code against these tables and will not re-explain them.

## The idea

Six tables, SQLite, loaded by `waterline/db.py` from fictional seed files. Money is in GBP. Volumes are in cubic metres (`m3`), which is how water is billed.

```sql
accounts(account_id TEXT PK, premise_id TEXT, holder_name TEXT, address TEXT, postcode TEXT,
         tariff TEXT, meter_id TEXT, vulnerable_flag INTEGER, opened_on DATE, status TEXT)

meter_readings(reading_id INTEGER PK, meter_id TEXT, read_on DATE, value_m3 REAL,
               source TEXT CHECK (source IN ('customer','smart','visit','estimate')),
               quality TEXT)            -- 'ok' | 'suspect' | 'rejected'

bills(bill_id TEXT PK, account_id TEXT, period_start DATE, period_end DATE,
      consumption_m3 REAL, amount_gbp REAL, estimated INTEGER, issued_on DATE, status TEXT)

contacts(contact_id TEXT PK, account_id TEXT, received_at TIMESTAMP,
         channel TEXT CHECK (channel IN ('email','webform','phone_note')),
         subject TEXT, body TEXT, language TEXT, triage_label TEXT, priority INTEGER)

work_orders(order_id TEXT PK, account_id TEXT, premise_id TEXT,
            kind TEXT CHECK (kind IN ('leak','meter_read','meter_swap','pressure','safety')),
            priority INTEGER, raised_at TIMESTAMP, due_by DATE, crew TEXT, status TEXT, notes TEXT)

policy_rules(rule_id TEXT PK, topic TEXT, text TEXT, effective_from DATE,
             max_refund_gbp REAL, requires_human INTEGER, source_doc TEXT)
```

### What each table is actually for

**`accounts`** - one billing relationship. Note that the customer and the *place* are separate: `premise_id` is the property, `account_id` is whoever is being billed for it right now. People move; premises do not. Work orders carry both, because a crew is sent to a premise while the bill belongs to an account. `vulnerable_flag` marks an account on Kestrel's priority services register - a real category in utilities - and it changes how a contact must be handled. Treat it as the most sensitive field in the schema.

**`meter_readings`** - one reading of one meter on one day. `value_m3` is a **cumulative** meter face value, not consumption: consumption is the difference between two readings, which is why a single bad reading corrupts two bills. `source` says where the number came from, and `quality` is Kestrel's own validation verdict. When a value is questioned, these two columns are the whole argument, so learn to ask what sets them rather than assuming.

**`bills`** - one billing period for one account. `estimated = 1` means the consumption was inferred rather than measured. This is the single most important flag in the engagement: an estimated bill followed by a real reading produces the large correction that makes a customer write in angrily.

**`contacts`** - one inbound message. `body` is **text written by a member of the public**, which makes it untrusted input in the security sense as well as the data-quality sense. `triage_label` and `priority` start empty; filling them in correctly is a large part of what you build. `language` exists because Kestrel serves customers who do not write in English.

**`work_orders`** - one job for a field crew. `kind = 'safety'` is special and always reviewed by a person. `priority` is an integer where 1 is most urgent; **Tomasz Brennan** will tell you that an inflated priority is worse than a missing work order, because it trains crews to ignore the field.

**`policy_rules`** - Kestrel's written policy, one row per rule, with the document it came from. `max_refund_gbp` and `requires_human` are what turn a prose policy into something code can enforce. The limit that matters: a refund above **£75** needs a human approver. That number is **Eleni Marchetti's**, it lives in this table, and it is checked in code - never in a prompt.

<figure class="diagram">
<svg viewBox="0 0 760 212" role="img" aria-labelledby="dm-t dm-d">
<title id="dm-t">How the six tables join</title><desc id="dm-d">Accounts sit in the middle. An account has a meter id, which joins to meter readings. An account has many bills. An account has many contacts, which are inbound customer messages. An account and its premise id join to work orders sent to field crews. Policy rules stand apart and are applied to a contact to produce a decision, rather than being joined to any key.</desc>
<defs><marker id="ah-dm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box good" x="300" y="80" width="160" height="52" rx="8"/><text class="d-txt" x="380" y="102">accounts</text><text class="d-sub" x="380" y="119">account_id, premise_id</text>
<rect class="d-box" x="40" y="14" width="170" height="48" rx="8"/><text class="d-txt" x="125" y="36">meter_readings</text><text class="d-sub" x="125" y="53">by meter_id</text>
<rect class="d-box" x="40" y="150" width="170" height="48" rx="8"/><text class="d-txt" x="125" y="172">bills</text><text class="d-sub" x="125" y="189">by account_id</text>
<rect class="d-box warn" x="550" y="14" width="170" height="48" rx="8"/><text class="d-txt" x="635" y="36">contacts</text><text class="d-sub" x="635" y="53">untrusted text</text>
<rect class="d-box" x="550" y="150" width="170" height="48" rx="8"/><text class="d-txt" x="635" y="172">work_orders</text><text class="d-sub" x="635" y="189">account_id + premise_id</text>
<rect class="d-box alt" x="300" y="8" width="160" height="48" rx="8"/><text class="d-txt" x="380" y="30">policy_rules</text><text class="d-sub" x="380" y="47">no key; applied, not joined</text>
<path class="d-line" d="M300 100L212 52" marker-end="url(#ah-dm)"/><path class="d-line" d="M300 116L212 166" marker-end="url(#ah-dm)"/><path class="d-line" d="M460 100L548 52" marker-end="url(#ah-dm)"/><path class="d-line" d="M460 116L548 166" marker-end="url(#ah-dm)"/><path class="d-line dash" d="M380 80V58" marker-end="url(#ah-dm)"/>
</svg>
</figure>

### Sample rows (fictional)

One account, told as a story. Account `KW-100417` is on a metered standard tariff at premise `PRM-88213`, meter `MTR-4471902`.

| table | row |
|---|---|
| `accounts` | `KW-100417`, `PRM-88213`, "H. Ferreira", "14 Tallow Row", `WX7 2QD`, `metered_standard`, `MTR-4471902`, `0`, `2019-04-02`, `active` |
| `meter_readings` | `9001`, `MTR-4471902`, `2025-09-30`, `412.0`, `estimate`, `ok` |
| `meter_readings` | `9002`, `MTR-4471902`, `2026-01-05`, `498.5`, `customer`, `ok` |
| `bills` | `BIL-2025-00881`, `KW-100417`, `2025-07-01`, `2025-09-30`, `18.0`, `61.20`, `1`, `2025-10-04`, `paid` |
| `bills` | `BIL-2026-00214`, `KW-100417`, `2025-10-01`, `2025-12-31`, `86.5`, `294.10`, `0`, `2026-01-07`, `disputed` |
| `contacts` | `CNT-20260112-0831`, `KW-100417`, `2026-01-12 08:31`, `email`, "This bill cannot be right", "...", `en`, *(empty)*, *(empty)* |
| `work_orders` | `WO-10233`, `KW-100417`, `PRM-88213`, `meter_read`, `3`, `2026-01-12 09:05`, `2026-01-19`, *(unassigned)*, `open`, "verify read 498.5" |
| `policy_rules` | `POL-REF-02`, `billing_dispute`, "Where an estimated bill is corrected by a verified reading, re-bill at the corrected consumption.", `2024-04-01`, `75.00`, `1`, `kw-billing-policy-v4.pdf` |

Read those rows in order and the engagement explains itself. An estimate in September, a real reading in January, a quarter billed at 86.5 m³ when the previous quarter was billed at 18.0, a bill of £294.10 instead of £61.20, and an email at 08:31 the following Monday. Nothing about this is the customer's fault, nothing about it is a system fault, and the contact centre still has to answer it within policy.

### Four conventions, set now

1. **`value_m3` is cumulative.** Consumption is a difference. A reading that is too high inflates one bill and deflates the next.
2. **Money is `REAL` GBP** because that is what Kestrel's export gives you. You did not choose it and you cannot change it, so never compare two amounts with `==`; round to pence at the boundary and compare with a tolerance.
3. **Dates are `DATE`, moments are `TIMESTAMP`**, both as ISO-8601 text, which is what SQLite stores and sorts correctly.
4. **Flags are `INTEGER` 0/1**, because SQLite has no boolean. `vulnerable_flag`, `estimated` and `requires_human` are all flags.

## Example

The schema, three fictional rows, and the query that finds the bill a customer is about to complain about. Standard library only; it runs offline in memory.

```python
"""The six Kestrel tables, with fictional seed rows. Python 3.11, stdlib only."""
import sqlite3

SCHEMA = """
CREATE TABLE accounts (account_id TEXT PRIMARY KEY, premise_id TEXT, holder_name TEXT,
  address TEXT, postcode TEXT, tariff TEXT, meter_id TEXT, vulnerable_flag INTEGER,
  opened_on DATE, status TEXT);
CREATE TABLE meter_readings (reading_id INTEGER PRIMARY KEY, meter_id TEXT, read_on DATE,
  value_m3 REAL, source TEXT CHECK (source IN ('customer','smart','visit','estimate')),
  quality TEXT);
CREATE TABLE bills (bill_id TEXT PRIMARY KEY, account_id TEXT, period_start DATE,
  period_end DATE, consumption_m3 REAL, amount_gbp REAL, estimated INTEGER,
  issued_on DATE, status TEXT);
CREATE TABLE contacts (contact_id TEXT PRIMARY KEY, account_id TEXT, received_at TIMESTAMP,
  channel TEXT CHECK (channel IN ('email','webform','phone_note')), subject TEXT, body TEXT,
  language TEXT, triage_label TEXT, priority INTEGER);
CREATE TABLE work_orders (order_id TEXT PRIMARY KEY, account_id TEXT, premise_id TEXT,
  kind TEXT CHECK (kind IN ('leak','meter_read','meter_swap','pressure','safety')),
  priority INTEGER, raised_at TIMESTAMP, due_by DATE, crew TEXT, status TEXT, notes TEXT);
CREATE TABLE policy_rules (rule_id TEXT PRIMARY KEY, topic TEXT, text TEXT,
  effective_from DATE, max_refund_gbp REAL, requires_human INTEGER, source_doc TEXT);
"""


def open_kestrel() -> sqlite3.Connection:
    """An in-memory copy of the fictional Kestrel database, seeded."""
    conn = sqlite3.connect(":memory:")
    conn.row_factory = sqlite3.Row
    conn.executescript(SCHEMA)
    conn.execute(
        "INSERT INTO accounts VALUES (?,?,?,?,?,?,?,?,?,?)",
        ("KW-100417", "PRM-88213", "H. Ferreira", "14 Tallow Row", "WX7 2QD",
         "metered_standard", "MTR-4471902", 0, "2019-04-02", "active"),
    )
    conn.executemany(
        "INSERT INTO meter_readings VALUES (?,?,?,?,?,?)",
        [(9001, "MTR-4471902", "2025-09-30", 412.0, "estimate", "ok"),
         (9002, "MTR-4471902", "2026-01-05", 498.5, "customer", "ok")],
    )
    conn.executemany(
        "INSERT INTO bills VALUES (?,?,?,?,?,?,?,?,?)",
        [("BIL-2025-00881", "KW-100417", "2025-07-01", "2025-09-30",
          18.0, 61.20, 1, "2025-10-04", "paid"),
         ("BIL-2026-00214", "KW-100417", "2025-10-01", "2025-12-31",
          86.5, 294.10, 0, "2026-01-07", "disputed")],
    )
    conn.execute(
        "INSERT INTO policy_rules VALUES (?,?,?,?,?,?,?)",
        ("POL-REF-02", "billing_dispute",
         "Where an estimated bill is corrected by a verified reading, "
         "re-bill at the corrected consumption.",
         "2024-04-01", 75.00, 1, "kw-billing-policy-v4.pdf"),
    )
    conn.commit()
    return conn


def consumption_between(conn: sqlite3.Connection, meter_id: str) -> float:
    """Consumption is the difference between cumulative meter faces."""
    rows = conn.execute(
        "SELECT value_m3 FROM meter_readings WHERE meter_id = ? ORDER BY read_on",
        (meter_id,),
    ).fetchall()
    return round(rows[-1]["value_m3"] - rows[0]["value_m3"], 1)


def refund_needs_human(conn: sqlite3.Connection, topic: str, amount_gbp: float) -> bool:
    """The limit lives in policy_rules, and is checked here - never in a prompt."""
    rule = conn.execute(
        "SELECT max_refund_gbp, requires_human FROM policy_rules WHERE topic = ?",
        (topic,),
    ).fetchone()
    return bool(rule["requires_human"]) or amount_gbp > rule["max_refund_gbp"]


conn = open_kestrel()

# The bill that follows an estimate is the one that generates a contact.
for bill in conn.execute(
    "SELECT bill_id, consumption_m3, amount_gbp, estimated, status FROM bills "
    "WHERE account_id = 'KW-100417' ORDER BY period_start"
):
    marker = "estimated" if bill["estimated"] else "measured "
    print(f"{bill['bill_id']}  {marker}  {bill['consumption_m3']:6.1f} m3  "
          f"£{bill['amount_gbp']:7.2f}  {bill['status']}")

print("meter moved:", consumption_between(conn, "MTR-4471902"), "m3 between the two reads")
print("refund of £40 needs a human:", refund_needs_human(conn, "billing_dispute", 40.0))
print("refund of £90 needs a human:", refund_needs_human(conn, "billing_dispute", 90.0))
```

Output:

```text
BIL-2025-00881  estimated    18.0 m3  £  61.20  paid
BIL-2026-00214  measured     86.5 m3  £ 294.10  disputed
meter moved: 86.5 m3 between the two reads
refund of £40 needs a human: True
refund of £90 needs a human: True
```

The last two lines are the point. This rule carries `requires_human = 1`, so *every* refund under it is reviewed regardless of size - the £75 limit is the second gate, not the first. A policy read quickly ("refunds over £75 need approval") would have produced code that auto-approved the £40. Read the row, not the summary.

## Common mistakes

- **Treating `value_m3` as consumption.** It is a cumulative meter face. Two readings, one subtraction.
- **Joining work orders by account only.** A crew is sent to a premise. Carry `premise_id` as well, or you will dispatch to the customer's new address.
- **Comparing GBP amounts with `==`.** They are floats in the client's export. Round to pence at the boundary, compare with a tolerance, and never sum a column twice in two different places.
- **Assuming `source` and `quality` mean what their names suggest.** Ask who sets them and when. This is the question that earns its keep around week four.
- **Reading the policy summary instead of the row.** `requires_human` and `max_refund_gbp` are two independent gates.
- **Putting the £75 limit in a prompt.** It belongs in `policy_rules` and is enforced in code before anything moves.
- **Inventing extra fields in your own code.** Later modules add tables of their own; these six field lists are fixed, and a private extra column is how two modules quietly disagree.

## Try it

Using the sample rows above, answer three questions without writing code. (1) What consumption *should* the July-September bill have shown, if the September reading had been real rather than estimated and you knew only the two readings given? (2) Which column tells you that the January bill is the one that will generate a contact? (3) Which two columns would you check first if a customer claims the January reading is wrong?

**Expected result:** (1) You cannot say. The two readings you have span September 2025 to January 2026; the only honest answer is that the 86.5 m³ covers both periods and the split between them is unknown - which is exactly why the correction lands as one large bill and why "just re-bill it correctly" is harder than it sounds. (2) `estimated` on the *previous* bill, not anything on the January bill itself; the complaint is caused by the earlier estimate. (3) `source` and `quality` on reading `9002` - it came from the customer, so it is the least independently verified kind of reading there is, which is also why work order `WO-10233` asks a crew to go and check it.

## Recap

- Six tables: `accounts`, `meter_readings`, `bills`, `contacts`, `work_orders`, `policy_rules`. These names and fields are fixed for the whole course and all the data is fictional.
- `premise_id` is the place and `account_id` is the payer; work orders need both.
- `value_m3` is cumulative, so consumption is a difference, and `estimated = 1` on a bill is the flag that predicts a complaint.
- `contacts.body` is untrusted public text - a security boundary as well as a data-quality one.
- The refund limit and the human-review flag live in `policy_rules` and are enforced in code; `requires_human` and `max_refund_gbp` are two separate gates.
