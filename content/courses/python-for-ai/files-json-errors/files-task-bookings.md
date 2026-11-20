## Goal

Read a JSON file of class bookings, reject the bad records with a logged reason, and write the good ones to a CSV report.

## Scenario

Kavya runs a small studio that offers yoga and zumba classes. Her booking form saves every request into one JSON file, but the form is not strict. Some requests have no name, one has a time that does not exist on a clock, and one id has been used twice. Kavya wants a script that keeps the good bookings, writes them to a spreadsheet-friendly CSV file she can open in Excel, and records every rejected booking with its reason, so she can phone the customer.

## Starter code

Save this data as `bookings.json`.

File `bookings.json`:

```text
[
  {"id": 1, "name": "Asha", "class": "yoga", "time": "07:00", "seats": 1},
  {"id": 2, "name": "Ravi", "class": "zumba", "time": "18:30", "seats": 2},
  {"id": 3, "name": "", "class": "yoga", "time": "08:00", "seats": 1},
  {"id": 4, "name": "Meena", "class": "zumba", "time": "25:00", "seats": 1},
  {"id": 2, "name": "Dev", "class": "yoga", "time": "09:00", "seats": 1},
  {"id": 6, "class": "zumba", "time": "19:00", "seats": 1},
  {"id": 7, "name": "Kiran", "class": "yoga", "time": "06:30", "seats": 3}
]
```

Then save this as `clean_bookings.py`.

```python
# clean_bookings.py - starter: validate bookings, log problems, write a CSV
import csv
import json
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")


def find_problem(booking, seen_ids):
    """Return a reason string if the booking is bad, otherwise None."""
    pass


with open("bookings.json", "r", encoding="utf-8") as file:
    bookings = json.load(file)

good = []
seen_ids = set()

# your loop goes here

# write report.csv here

logging.info("%s good bookings, %s rejected", len(good), len(bookings) - len(good))
```

## Steps

1. In `find_problem`, return `"name is missing"` when the booking has no `name` key or its name is empty after `strip()`.
2. Still in `find_problem`, split `booking["time"]` at the colon, convert both parts with `int()`, and return `f"time {booking['time']!r} is not a valid time"` if the hour is above 23 or the minute above 59.
3. Return `"duplicate id"` when `booking["id"]` is already in `seen_ids`.
4. Return `None` at the end, meaning the booking has no problem.
5. Write the loop over `bookings`. Call `find_problem(booking, seen_ids)` for each one.
6. When there is a problem, call `logging.warning("booking %s: %s", booking["id"], problem)` and move to the next booking.
7. When there is no problem, append the booking to `good` and add its id to `seen_ids`.
8. After the loop, open `report.csv` with `"w"`, `encoding="utf-8"` and `newline=""`.
9. Create a `csv.DictWriter` with `fieldnames=["id", "name", "class", "time", "seats"]`, call `writeheader()`, then `writerows(good)`.
10. Run `python clean_bookings.py` (`python3` on macOS or Linux), then open `report.csv` in an editor.

## Expected output

The terminal shows:

```text
WARNING: booking 3: name is missing
WARNING: booking 4: time '25:00' is not a valid time
WARNING: booking 2: duplicate id
WARNING: booking 6: name is missing
INFO: 3 good bookings, 4 rejected
```

`report.csv` contains:

```text
id,name,class,time,seats
1,Asha,yoga,07:00,1
2,Ravi,zumba,18:30,2
7,Kiran,yoga,06:30,3
```

## Self-check

- [ ] The script reads `bookings.json` with `json.load` inside a `with` block and an explicit `encoding`.
- [ ] Booking 6, which has no `name` key at all, is rejected without a `KeyError`.
- [ ] The duplicate id is rejected, but the first booking with that id is kept.
- [ ] Each rejected booking produces one `WARNING` line with its id and a reason, and none of them stops the script.
- [ ] `report.csv` has a header row, three data rows and no blank lines between them.
- [ ] `bookings.json` is unchanged after the run, and running the script a second time gives the same result.

## Stretch goal

Write the rejected bookings to a second file, `rejected.csv`, with the columns `id`, `name` and `reason`, so Kavya has a ready-made call list. Use an empty string when the name is missing. Collect the rejected rows in a list while you loop, and write the file with `csv.DictWriter` as you did for the report.

Expected `rejected.csv`:

```text
id,name,reason
3,,name is missing
4,Meena,time '25:00' is not a valid time
2,Dev,duplicate id
6,,name is missing
```
