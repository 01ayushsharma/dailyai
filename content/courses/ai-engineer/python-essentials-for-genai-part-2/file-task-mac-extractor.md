## The brief

You help look after a small office network that feeds a local AI server. The router writes a log file, and your manager wants a list of every device that connected. Each log line holds a MAC address (a hardware ID such as `aa:bb:cc:dd:ee:ff`) mixed with other text, and the same device appears many times. Your job is to pull out each unique address and save the list.

## What your program must do

1. Create a sample file `network.log` from code, so the program runs from a clean folder.
2. Read the log line by line and split each line into words.
3. Clean each word of surrounding punctuation, make it lower case, and keep it only if it is 17 characters long with exactly five colons.
4. Collect the addresses in a set so duplicates disappear.
5. Write them, sorted, one per line, to `macs.txt` and print how many were found.

## Hints

- A **set** is a collection that holds each value once; `my_set.add(x)` quietly ignores repeats.
- `word.strip("[](),.;")` removes those characters from both ends only.
- A time like `10:02:00` has colons too, so the length check matters.
- Use `.lower()` so `AA:BB...` and `aa:bb...` count as the same device.

## Expected output

```text
Found 3 unique MAC addresses
11:22:33:44:55:66
aa:bb:cc:dd:ee:ff
de:ad:be:ef:00:01
```

## Solution

```python
log_lines = [
    "2025-03-01 10:00:01 DHCP lease for aa:bb:cc:dd:ee:ff granted",
    "2025-03-01 10:00:05 device [11:22:33:44:55:66], signal weak",
    "2025-03-01 10:01:10 renewed lease for AA:BB:CC:DD:EE:FF.",
    "2025-03-01 10:02:00 time 10:02:00 is not an address",
    "2025-03-01 10:03:30 (de:ad:be:ef:00:01) connected",
    "2025-03-01 10:04:00 no address on this line",
    "2025-03-01 10:05:12 device [11:22:33:44:55:66], signal ok",
]
with open("network.log", "w", encoding="utf-8") as f:
    for line in log_lines:
        f.write(line + "\n")

unique_macs = set()
with open("network.log", encoding="utf-8") as f:
    for line in f:
        for word in line.split():
            word = word.strip("[](),.;").lower()
            if len(word) == 17 and word.count(":") == 5:
                unique_macs.add(word)

with open("macs.txt", "w", encoding="utf-8") as out:
    for mac in sorted(unique_macs):
        out.write(mac + "\n")

print(f"Found {len(unique_macs)} unique MAC addresses")
with open("macs.txt", encoding="utf-8") as f:
    print(f.read(), end="")
```

Walkthrough:

1. The first block writes the sample log, adding `\n` to each line.
2. `unique_macs = set()` starts an empty set.
3. For each line, `split()` breaks it into words at spaces. Each word is stripped of brackets and punctuation and lower-cased.
4. A real MAC is 17 characters (six pairs plus five colons). The time `10:02:00` is only 8 characters, so it is rejected.
5. `add` stores the match; the repeated `11:22...` and the upper-case twin collapse into single entries.
6. The output file is opened with `"w"`, and `sorted` gives a stable order, as sets have none.

## Stretch goals

- Also reject words with non-hex characters (only `0-9` and `a-f` allowed).
- Count how many times each address appears using a dictionary.
- Read the filename from `input()` instead of hard-coding it.
