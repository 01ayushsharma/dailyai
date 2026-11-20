## Goal

Write a script that asks a public-holiday web API for a year of holidays, saves the answer in a JSON file so it never asks twice, and prints how many days are left until the next holiday and the next five holidays. It must give a clear message, not a traceback, when the service is slow or the network is missing.

## Scenario

Meera wants to plan her leave for the rest of the year. She keeps forgetting when the next public holiday falls, and she would like to know the countdown from a single command. The free Nager.Date service lists public holidays by country and year, and it needs no key. A request for 2025 in the United States goes to this address:

```text
https://date.nager.at/api/v3/PublicHolidays/2025/US
```

The reply is a JSON list in which each item has a `date` such as `"2025-07-04"` and an English `name`. If the address has changed, check the service's own documentation page.

Meera does not want to call the service on every run, and her train Wi-Fi is unreliable, so the script keeps a **cache**: a saved copy of the answer that is read first. To keep your output identical to the example, the script uses a fixed "today" of 1 June 2025.

## Starter code

Save this as `holiday_countdown.py` in your project folder, inside your activated environment (install requests first with `python -m pip install "requests==2.32.*"`).

```python
# holiday_countdown.py - days until the next public holidays, with a file cache
import json
from datetime import date
from pathlib import Path

import requests

API_URL = "https://date.nager.at/api/v3/PublicHolidays"
COUNTRY = "US"
YEAR = 2025
TODAY = date(2025, 6, 1)
CACHE_FILE = Path(f"holidays_{COUNTRY}_{YEAR}.json")

# TODO steps 1 to 4 go below this line
```

To try the script without a network, save this small sample as `holidays_US_2025.json` in the same folder. It holds only the two fields the script needs and is sample data, not an official calendar.

```json
[
  {"date": "2025-01-01", "name": "New Year's Day"},
  {"date": "2025-01-20", "name": "Martin Luther King, Jr. Day"},
  {"date": "2025-02-17", "name": "Presidents Day"},
  {"date": "2025-05-26", "name": "Memorial Day"},
  {"date": "2025-06-19", "name": "Juneteenth"},
  {"date": "2025-07-04", "name": "Independence Day"},
  {"date": "2025-09-01", "name": "Labor Day"},
  {"date": "2025-10-13", "name": "Columbus Day"},
  {"date": "2025-11-11", "name": "Veterans Day"},
  {"date": "2025-11-27", "name": "Thanksgiving Day"},
  {"date": "2025-12-25", "name": "Christmas Day"}
]
```

## Steps

1. Write a function `load_holidays()` that returns the cached list when `CACHE_FILE` exists, after printing `Using cached file <name>`. Read it with `read_text` and `json.loads`, as in module 6.
2. When there is no cache, call `requests.get` with the address `API_URL`, `YEAR` and `COUNTRY` joined by slashes, and a timeout of 10. Then call `raise_for_status()` and `.json()`. Save the list with `write_text` and `json.dumps(holidays, indent=2)`, and print `Downloaded <count> holidays and saved <name>`.
3. In the same function, catch `requests.exceptions.Timeout`, `requests.exceptions.ConnectionError` and then `requests.exceptions.RequestException`. Print a one-line message for each and return `None`. After the call, stop with `raise SystemExit("Nothing to show.")` when the result is `None`.
4. Build a list of `(date, name)` pairs for the holidays on or after `TODAY`. Turn each text date into a date object with `date.fromisoformat(item["date"])`, which reads text such as `2025-07-04`. Sort the list.
5. Print `Today: <TODAY>`, then the next holiday as `Next holiday: <name> in <n> days (<date>)`. Subtracting two dates gives a time difference, and its `.days` attribute is the number of days.
6. Print `Next five:` and then one line for each of the first five holidays: two spaces, the date, the days left right-aligned in 3 characters, the word `days` and the name.

## Expected output

With the sample cache file in place:

```text
Using cached file holidays_US_2025.json
Today: 2025-06-01
Next holiday: Juneteenth in 18 days (2025-06-19)
Next five:
  2025-06-19   18 days  Juneteenth
  2025-07-04   33 days  Independence Day
  2025-09-01   92 days  Labor Day
  2025-10-13  134 days  Columbus Day
  2025-11-11  163 days  Veterans Day
```

With no cache file and a working network, the first line reads `Downloaded <count> holidays and saved holidays_US_2025.json` (the count and some holiday names depend on the service), and the cache file appears in your folder. Run the script again and the first line becomes `Using cached file ...`.

With no cache file and no network (delete the cache and turn off Wi-Fi, or change `API_URL` to `http://127.0.0.1:1`), you see:

```text
Could not reach the service, and there is no cached file.
Nothing to show.
```

## Self-check

- [ ] The script never crashes with a traceback when the network is off.
- [ ] A second run does not call the service: the first line says `Using cached file`.
- [ ] Every request has a `timeout`, and `raise_for_status()` is called.
- [ ] Holidays before `TODAY` are not listed, and the order is by date.
- [ ] No secret is needed or stored, and the code uses only features from this course.

## Stretch goal

Add the weekday name to each of the five lines, for example `Thursday`. A date object has a `strftime("%A")` method that returns it. Put it after the number of days and before the holiday name, left-aligned in 9 characters with `{weekday:<9}` inside the f-string and two spaces after it.

Expected result:

```text
  2025-06-19   18 days  Thursday   Juneteenth
  2025-07-04   33 days  Friday     Independence Day
  2025-09-01   92 days  Monday     Labor Day
  2025-10-13  134 days  Monday     Columbus Day
  2025-11-11  163 days  Tuesday    Veterans Day
```
