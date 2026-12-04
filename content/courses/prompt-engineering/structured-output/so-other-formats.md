## Why this matters

JSON is not always the right output. A person reading a comparison wants a table. A spreadsheet import wants CSV. A help page wants Markdown with headings. Each format has its own traps: CSV breaks on commas inside values, Markdown tables break on stray pipes, and models like to add a friendly sentence before the data. Picking the right format and prompting for it precisely saves a lot of clean-up code.

## The idea

Choose the format by **who reads the output next**:

| Reader | Format | Why |
|---|---|---|
| Your code, nested data | JSON | Nested objects and lists, strict types, schemas. |
| Spreadsheet or pandas, flat rows | CSV | One row per record, opens anywhere. |
| A person in a chat or doc | Markdown (headings, bullets, tables) | Renders nicely, still readable as plain text. |
| Another prompt or a simple parser | Tagged text (`<summary>...</summary>`) | Easy to split, tolerant of free text inside. |

Prompting tips for each:

- **CSV**: give the exact header row, say "no text before or after the CSV", and ask for values containing commas to be wrapped in double quotes. Parse with Python's `csv` module, never with `split(",")`.
- **Markdown tables**: name the columns and their order, say what goes in empty cells (`-`), and ask that cells contain no `|` characters.
- **Markdown documents**: state which heading levels to use (for example only `##`), the sections in order, and the maximum length per section.
- **Mixed output**: when you need both a human explanation and machine data, ask for each in its own tag: `<explanation>` for people and `<data>` for code.

Whatever the format, put a sample of the exact output in the prompt. A sample header row or a two-row table removes most ambiguity.

## Example

One product list, three outputs: CSV for pandas, a Markdown table for a chat window, and a tagged response that mixes both.

```python
# other_formats.py
import csv
import io
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

notes = """Phones we tested: the Nova 5 costs 18,999, has 8 GB RAM and a 5000 mAh battery.
Orbit X is 24,499 with 12 GB RAM, 4600 mAh. Pebble Lite: 11,999, 6 GB, 5000 mAh, no charger in box."""


def ask(prompt: str) -> str:
    return client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0
    ).choices[0].message.content.strip()


csv_text = ask(f"""Convert the notes into CSV.
Use exactly this header row: name,price_inr,ram_gb,battery_mah,notes
- price_inr, ram_gb and battery_mah are plain integers with no commas or units.
- notes is empty if there is nothing extra; wrap it in double quotes if it contains a comma.
- Output only the CSV. No explanation, no code fences.

<notes>
{notes}
</notes>""")

rows = list(csv.DictReader(io.StringIO(csv_text)))
cheapest = min(rows, key=lambda r: int(r["price_inr"]))
print("CSV rows:", len(rows), "| cheapest:", cheapest["name"])

table = ask(f"""Make a Markdown table comparing the phones in the notes.
Columns in this order: Phone | Price (Rs) | RAM | Battery
Sort by price, lowest first. Use - for unknown values. Output only the table.

<notes>
{notes}
</notes>""")
print(table)

mixed = ask(f"""Recommend one phone for a student on a tight budget.
Write a two-sentence reason inside <explanation> tags,
then the chosen phone's name only inside <choice> tags.

<notes>
{notes}
</notes>""")
choice = re.search(r"<choice>(.*?)</choice>", mixed, re.S).group(1).strip()
print("Choice:", choice)
```

Expected output:

```text
CSV rows: 3 | cheapest: Pebble Lite
| Phone | Price (Rs) | RAM | Battery |
|---|---|---|---|
| Pebble Lite | 11,999 | 6 GB | 5000 mAh |
| Nova 5 | 18,999 | 8 GB | 5000 mAh |
| Orbit X | 24,499 | 12 GB | 4600 mAh |
Choice: Pebble Lite
```

The CSV prompt removed commas from prices on purpose: `18,999` inside an unquoted CSV value would split into two columns. The table, meant for people, keeps the familiar formatting. The mixed answer gives a person a reason and gives your code a single clean value.

## Common mistakes

- **Parsing CSV with `split(",")`.** One quoted comma breaks every column after it. Use the `csv` module.
- **No exact header.** Column names drift between runs (`price`, `Price (INR)`), and your code's `row["price_inr"]` fails.
- **Units and thousands separators in numeric columns.** Ask for plain numbers in data formats and add units only in human formats.
- **Asking for a Markdown table of long text.** Paragraphs in cells become unreadable. Use headings and bullets instead.
- **Trusting the model to sort or count.** It usually does, but for anything that matters, sort and total in code after parsing.

## Try it

Ask for the same phone notes as a Markdown document for a blog post: one `##` heading per phone, then exactly three bullets (price, RAM, battery), and a final `## Verdict` section of at most 40 words.

Expected result: four `##` headings (three phones plus Verdict), exactly three bullets under each phone, and no `#` or `###` headings. Check it in code by counting lines that start with `## ` and lines that start with `- `.

## Recap

- Pick the format for the next reader: JSON for nested data, CSV for rows, Markdown for people, tags for mixed output.
- Give the exact header, columns or sections, plus a sample of the output.
- Keep numbers plain in data formats; add units only in human formats.
- Parse with proper tools (`csv`, `re`, `json`) and do important sorting and maths in code.
