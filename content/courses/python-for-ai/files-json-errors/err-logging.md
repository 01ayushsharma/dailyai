## Why this matters

While you write a script, `print` is a fine way to see what is happening. Then the script starts running unattended, perhaps once a night over a few thousand records, and nobody watches the terminal. You need a record of what happened: which rows were skipped, which file was missing, when the run started. You also want the chatty debugging lines to disappear in normal use without deleting them. The standard `logging` module gives you levels of importance, a consistent format and a choice of destination, and it is the tool professional Python code uses instead of scattered `print` calls.

## The idea

A **log message** is a line of text a program writes to record an event, with a **level** that says how serious it is. The `logging` module defines five levels, from least to most serious.

| Level | Number | Use it for |
|---|---|---|
| `DEBUG` | 10 | detail useful only while fixing a problem |
| `INFO` | 20 | normal progress: "read 40 records" |
| `WARNING` | 30 | something unexpected, but the program carries on |
| `ERROR` | 40 | an operation failed |
| `CRITICAL` | 50 | the program cannot continue |

Each has a function: `logging.debug(...)`, `logging.info(...)` and so on. The module shows only messages at or above its current threshold, which is `WARNING` by default.

```python
# log_default.py - the default threshold is WARNING
import logging

logging.debug("opening the file")
logging.info("read 40 records")
logging.warning("row 7 has no name")
logging.error("could not open menu.csv")
```

```text
WARNING:root:row 7 has no name
ERROR:root:could not open menu.csv
```

The `debug` and `info` lines are hidden. The word `root` is the name of the default logger, the object that does the logging. Log output goes to the terminal's error stream, which appears in the same window.

### Configuring it once

`logging.basicConfig(...)` sets the threshold, the format and the destination. Call it once, at the top of your script, before any logging. The **format** string uses placeholders such as `%(levelname)s` (the level) and `%(message)s` (your text).

```python
# log_config.py - show INFO and above with a simple format
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

logging.debug("hidden: below the threshold")
logging.info("read %s records", 40)
logging.warning("row %s has no name", 7)
```

```text
INFO: read 40 records
WARNING: row 7 has no name
```

Things to notice:

1. `level=logging.INFO` lets `INFO` and everything above it through, and hides `DEBUG`.
2. Pass values after the message with `%s` placeholders, as in `logging.info("read %s records", 40)`. The module only builds the text if the message is actually shown.
3. Add `%(asctime)s` to the format to put a date and time on every line. The example leaves it out so that the output is the same each run.

### Logging to a file

Give `basicConfig` a `filename` and messages go to that file instead of the screen. `"a"` mode is used by default, so each run adds to the end. Call `logging.shutdown()` when you are finished with the log, which flushes and closes it.

```python
# log_file.py - write the log to a file
import logging
from pathlib import Path

logging.basicConfig(
    filename="cafe.log",
    level=logging.DEBUG,
    format="%(levelname)s: %(message)s",
    encoding="utf-8",
)

logging.info("run started")
logging.warning("row %s skipped", 7)
logging.shutdown()

print(Path("cafe.log").read_text(encoding="utf-8"))
Path("cafe.log").unlink()
```

```text
INFO: run started
WARNING: row 7 skipped

```

Nothing was printed by the logging calls themselves. The script read the file back so you can see it, then removed it. In a real program you would keep the file and open it in an editor when you want to know what happened.

## Example

A record loader that logs the rows it skips and a summary at the end. This is the shape you will use for the module task.

```python
# log_loader.py - log skipped rows instead of printing them
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

rows = ["Asha,2", "Ravi,x", ",3", "Meena,4"]
loaded = 0

for number, row in enumerate(rows, start=1):
    name, _, seats_text = row.partition(",")
    try:
        seats = int(seats_text)
    except ValueError:
        logging.warning("row %s: seats %r is not a number", number, seats_text)
        continue
    if not name:
        logging.warning("row %s: name is missing", number)
        continue
    loaded += 1

logging.info("loaded %s of %s rows", loaded, len(rows))
```

```text
WARNING: row 2: seats 'x' is not a number
WARNING: row 3: name is missing
INFO: loaded 2 of 4 rows
```

`row.partition(",")` splits at the first comma into three parts: before, the comma and after. The line `name, _, seats_text = ...` keeps the first and last and ignores the middle with the conventional throwaway name `_`.

To record a caught exception along with its traceback, call `logging.exception("message")` inside an `except` block. It logs at `ERROR` level and appends the traceback, which makes it ideal for failures you want to investigate later.

## Common mistakes

- **Nothing appears for `logging.info(...)`.** The default threshold is `WARNING`. Call `basicConfig(level=logging.INFO)` first.
- **`basicConfig` seems to be ignored.** It only works the first time, and only if no logging call was made earlier. Put it at the top of the script.
- **Building the message with an f-string and a long calculation.** `logging.debug(f"{expensive()}")` runs the calculation even when the message is hidden. Use `%s` placeholders and pass the values.
- **Logging secrets such as passwords or keys.** A log file is plain text, often shared when something breaks. Log what happened, not the secret.
- **Cannot delete or move the log file on Windows.** The program still has it open. Call `logging.shutdown()` or end the program first.

## Try it

Write `log_orders.py` that configures `basicConfig` with `level=logging.INFO` and format `"%(levelname)s: %(message)s"`. Loop over `[2, 0, 5]` as cup counts: log `INFO: order of N cups` for each positive count, and `WARNING: skipped an order of 0 cups` for the zero.

Expected result:

```text
INFO: order of 2 cups
WARNING: skipped an order of 0 cups
INFO: order of 5 cups
```

## Recap

- Logging records events with a level: `DEBUG`, `INFO`, `WARNING`, `ERROR` or `CRITICAL`, and only messages at or above the threshold are shown.
- The default threshold is `WARNING`, so call `logging.basicConfig(level=..., format=...)` once at the top to change it.
- Give `basicConfig` a `filename` to write the log to a file, and call `logging.shutdown()` when you are done.
- Pass values with `%s` placeholders instead of building the string yourself.
- Use `logging.exception` in an `except` block to record the traceback.
