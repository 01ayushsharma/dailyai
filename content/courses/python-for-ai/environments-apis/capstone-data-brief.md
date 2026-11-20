## Goal

Build a small command-line tool, in its own virtual environment, that reads a CSV file of delivery times, cleans it with Pandas, summarises it with NumPy, logs every problem it finds, and writes a text report and a chart. Its settings come from a `.env` file, so nothing is written into the code. This project uses what the whole course taught, so take it one step at a time.

## Scenario

Farid runs a neighbourhood tiffin delivery service in three areas. Every evening he gets a CSV of the day's deliveries, and he wants a short briefing: how long deliveries took on average, how many were slow, and which area is slowest. The file is untidy. One order appears twice, some area names have stray spaces or odd capitals, one time says `late` instead of a number, and one time is negative. Farid also wants a log that tells him what was dropped and why, so he can complain to whoever exports the file.

A "command-line tool" here means a script you run from the terminal with `python brief.py`, which prints its result and leaves files behind. Where the data file lives and how a delivery counts as slow are settings, and they will sit in `.env`.

## Starter code

**Set up the project folder first.** In a new folder called `delivery-brief`, open a terminal and run (use `python3` on macOS and Linux for the first line):

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Save a `requirements.txt` with these lines, then install them with `python -m pip install -r requirements.txt`:

```text
pandas==2.2.*
numpy==1.26.*
matplotlib==3.10.*
python-dotenv==1.0.*
```

Create `.gitignore` containing `.env`, `.venv/` and `reports/`. Save the data as `deliveries.csv`:

```text
order_id,area,minutes
1,North,28
2,south,35
3,North,42
4, East ,31
5,South,55
6,North,24
7,East,late
8,South,47
9,North,-5
10,East,38
11,South,33
12,North,29
12,North,29
13,East,61
```

Save the settings as `.env`:

```text
DATA_FILE=deliveries.csv
REPORT_FOLDER=reports
SLOW_MINUTES=45
```

Save this as `brief.py`:

```python
# brief.py - a command-line data briefing for delivery times
import logging
import os
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from dotenv import load_dotenv

load_dotenv()
data_file = os.environ.get("DATA_FILE", "deliveries.csv")
report_folder = Path(os.environ.get("REPORT_FOLDER", "reports"))
slow_minutes = int(os.environ.get("SLOW_MINUTES", "45"))
report_folder.mkdir(exist_ok=True)

# TODO steps 3 to 8 go below this line
```

`matplotlib.use("Agg")` tells Matplotlib to draw to files without opening a window. Environment variables are text, which is why `SLOW_MINUTES` needs `int(...)`.

## Steps

1. Run `git init` in the folder, then `git status`. Confirm that `.env` and `.venv` are not listed, and commit `requirements.txt`, `.gitignore`, `deliveries.csv` and `brief.py` with a short message.
2. Run `python -m pip list` and check that pandas, numpy, matplotlib and python-dotenv appear. Run `python brief.py` once; it should finish without output.
3. After the TODO line, set up logging with `logging.basicConfig`: write to `report_folder / "brief.log"`, mode `"w"`, level `INFO`, format `"%(levelname)s: %(message)s"`.
4. Load `data_file` with `pd.read_csv` and log `loaded <n> rows from <file>` at INFO level.
5. Clean the table. Count duplicate rows and drop them, logging `dropped <n> duplicate rows` as a warning when the count is above zero. Strip spaces and apply title case to `area`. Convert `minutes` with `pd.to_numeric(..., errors="coerce")`. Log a warning with the number of unreadable values, and another with the number of negative values. Keep only the rows where `minutes` is zero or more.
6. Summarise with NumPy. Take `values = deliveries["minutes"].to_numpy()` (new here: it turns a Pandas column into a NumPy array) and calculate the mean (rounded to 1 decimal), the median, the 90th percentile (rounded to 1 decimal; new here: `np.percentile(values, 90)` returns the value that 90 percent of the numbers do not exceed) and the number of values above `slow_minutes`. With Pandas, calculate the average minutes per area, rounded to 1 decimal and sorted from smallest to largest.
7. Write `brief.txt` in the report folder with the lines shown below, and print the same lines on screen.
8. Draw a bar chart of the average minutes per area with a title and a label on the vertical axis, save it as `minutes_by_area.png` in the report folder, close the figure, and print `Report:` with the report path and `Chart saved:` with `True` when the chart file exists. Log `report and chart written to <folder>` at INFO level.
9. Commit your finished script. Confirm with `git status` that the `reports` folder and `.env` are not listed.

## Expected output

On screen (Windows shows `reports\brief.txt`, macOS and Linux show `reports/brief.txt`):

```text
Delivery briefing
Deliveries analysed: 11
Average minutes: 38.5
Median minutes: 35.0
90th percentile: 55.0
Slow deliveries (over 45 minutes): 3
Average minutes by area:
  North: 30.8
  South: 42.5
  East: 43.3
Report: reports\brief.txt
Chart saved: True
```

The file `reports/brief.log` holds:

```text
INFO: loaded 14 rows from deliveries.csv
WARNING: dropped 1 duplicate rows
WARNING: dropped 1 rows with unreadable minutes
WARNING: dropped 1 rows with negative minutes
INFO: report and chart written to reports
```

Change `SLOW_MINUTES` in `.env` to `40` and run again without editing the code: the slow count changes from 3 to 4, and everything else stays the same.

## Self-check

- [ ] The tool runs from the activated `.venv`, and `requirements.txt` lists pinned versions.
- [ ] No setting, path or key is written in the code except the defaults for missing settings.
- [ ] The log names every kind of problem with a count, and the report has no problem rows in it.
- [ ] You used no loops over rows and no `apply(axis=1)`.
- [ ] `git status` shows a clean project with `.env`, `.venv/` and `reports/` ignored.
- [ ] Deleting the `reports` folder and running again recreates the report, the log and the chart.

## Stretch goal

Add a line `Slowest area: <area> (<minutes> minutes)` right after the area averages, in both the printed output and the report. Use `idxmax()` on the per-area averages.

Expected result:

```text
Average minutes by area:
  North: 30.8
  South: 42.5
  East: 43.3
Slowest area: East (43.3 minutes)
```
