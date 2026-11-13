## The brief

You work for a small SaaS company. Customer success needs a list of subscriptions that renew soon so they can send reminders. The renewal dates arrive as UK-style text (day/month/year), and one customer's date is missing, stored as the word "unknown". Treat "today" as 15 January 2025 so the report is the same every time.

| customer | plan | renews |
|---|---|---|
| Acme | Pro | 20/01/2025 |
| Bolt | Basic | 05/02/2025 |
| Cobalt | Pro | 14/01/2025 |
| Delta | Team | 31/12/2025 |
| Echo | Basic | 15/02/2025 |
| Fjord | Team | unknown |
| Gamma | Pro | 10/03/2025 |

## What your program must do

1. Build the DataFrame and define `TODAY = pd.Timestamp("2025-01-15")`.
2. Parse `renews` into real dates, turning unreadable values into NaT.
3. Add `days_left` (days from `TODAY` to renewal) and `month` (month name of renewal).
4. Add a `status`: `lapsed` if already past, `expiring` if 30 days or fewer, `check date` if the date is missing, otherwise `ok`.
5. Print the report sorted by renewal date, then list the customers that are expiring.

## Hints

- Use `format="%d/%m/%Y"` and `errors="coerce"` in `pd.to_datetime`.
- `(subs["renews"] - TODAY).dt.days` gives the days left; a missing date gives NaN, so the column becomes float.
- Set `status` to "ok" first, then overwrite rows with `.loc[mask, "status"] = ...`. Order matters: apply the more specific rules last.
- `sort_values` places NaT rows at the end.

## Expected output

```text
  customer     renews     month  days_left      status
2   Cobalt 2025-01-14   January       -1.0      lapsed
0     Acme 2025-01-20   January        5.0    expiring
1     Bolt 2025-02-05  February       21.0    expiring
4     Echo 2025-02-15  February       31.0          ok
6    Gamma 2025-03-10     March       54.0          ok
3    Delta 2025-12-31  December      350.0          ok
5    Fjord        NaT       NaN        NaN  check date
Expiring within 30 days: ['Acme', 'Bolt']
```

## Solution

```python
import pandas as pd

TODAY = pd.Timestamp("2025-01-15")
subs = pd.DataFrame({
    "customer": ["Acme", "Bolt", "Cobalt", "Delta", "Echo", "Fjord", "Gamma"],
    "plan": ["Pro", "Basic", "Pro", "Team", "Basic", "Team", "Pro"],
    "renews": ["20/01/2025", "05/02/2025", "14/01/2025", "31/12/2025", "15/02/2025", "unknown", "10/03/2025"],
})

subs["renews"] = pd.to_datetime(subs["renews"], format="%d/%m/%Y", errors="coerce")
subs["days_left"] = (subs["renews"] - TODAY).dt.days
subs["month"] = subs["renews"].dt.month_name()
subs["status"] = "ok"
subs.loc[subs["days_left"] <= 30, "status"] = "expiring"
subs.loc[subs["days_left"] < 0, "status"] = "lapsed"
subs.loc[subs["renews"].isna(), "status"] = "check date"

print(subs.sort_values("renews")[["customer", "renews", "month", "days_left", "status"]])
print("Expiring within 30 days:", subs.loc[subs["status"] == "expiring", "customer"].tolist())
```

Walkthrough:

1. `to_datetime` with the day-first format parses "20/01/2025" as 20 January; "unknown" becomes NaT instead of raising an error.
2. Subtracting `TODAY` gives timedeltas and `.dt.days` turns them into numbers. Cobalt is -1 because its date was yesterday. Fjord's NaT gives NaN.
3. `month_name()` produces the month label; NaT gives NaN there too.
4. Every row starts as "ok". The `<= 30` rule marks Cobalt, Acme and Bolt as expiring. The `< 0` rule then overwrites Cobalt with "lapsed". NaN compares as False, so Fjord is untouched until the `isna()` rule marks it "check date".
5. `sort_values("renews")` orders by date with NaT last, and the last line filters on `status`.

## Stretch goals

- Add a `renewal_date_text` column formatted like `"20 Jan 2025"` with `strftime`.
- Compute the renewal date one year later using `pd.DateOffset(years=1)`.
- Print how many subscriptions renew in each month using `value_counts()` on the `month` column.
