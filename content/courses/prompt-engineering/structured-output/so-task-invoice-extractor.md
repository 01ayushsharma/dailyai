## Goal

Build an invoice extractor that turns messy invoice text into a validated Python object. It must use a Pydantic model, a JSON response mode, business-rule validation (line totals must add up) and a capped retry loop that feeds errors back to the model. At the end, it writes all invoices to a CSV file.

## Scenario

A small accounting firm receives supplier invoices as pasted email text. A junior colleague copies the numbers into a spreadsheet by hand, which takes hours and causes typos. You will automate the first step: extract each invoice into a checked structure, and flag the ones that cannot be extracted cleanly so a person can look at them.

## Starter code

Setup: `pip install "openai==1.*" "pydantic==2.*"`. Set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL` and `MODEL` for other OpenAI-compatible providers). Save as `invoice_extractor.py`.

```python
# invoice_extractor.py
import csv
import os
from datetime import date

from openai import OpenAI
from pydantic import BaseModel, Field, ValidationError, model_validator

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

INVOICES = [
    """INVOICE #INV-2041 from Sharma Stationers, dated 03/01/2026.
    50 x A4 notebooks @ 40.00 = 2000.00; 10 x whiteboard markers @ 25.00 = 250.00.
    Total due: Rs 2250.00 by 02/02/2026""",
    """Bill no. 77 | Coastal Coffee Supplies | 12 Jan 2026
    Arabica beans 5kg ... 3,600
    Paper cups (pack of 100) x3 ... 450 each
    TOTAL 4,950""",
    """Invoice INV-9 - Bright Cleaners - 20 January 2026
    Office deep clean: 1 x 5,500
    Grand total: 6,000""",
]


class LineItem(BaseModel):
    description: str
    quantity: float = Field(gt=0)
    unit_price: float = Field(ge=0)


class Invoice(BaseModel):
    invoice_number: str
    supplier: str
    invoice_date: date
    items: list[LineItem] = Field(min_length=1)
    total: float = Field(ge=0)

    # TODO: add a model_validator(mode="after") that raises ValueError
    # if the sum of quantity * unit_price differs from total by more than 1.0


SYSTEM = """TODO: write the extraction instructions.
Include: JSON only, the schema, date format, how to read Indian-style thousands separators,
and what to do with dates written as DD/MM/YYYY."""


def extract(text: str, max_attempts: int = 3) -> Invoice | None:
    messages = [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": f"<invoice>\n{text}\n</invoice>"},
    ]
    # TODO: call the model with response_format={"type": "json_object"} and temperature=0,
    # validate with Invoice.model_validate_json, and on ValidationError append the reply
    # and the error text to messages and retry. Return None after max_attempts.
    raise NotImplementedError


def main() -> None:
    good, flagged = [], []
    for text in INVOICES:
        invoice = extract(text)
        (good if invoice else flagged).append(invoice or text.splitlines()[0].strip())

    with open("invoices.csv", "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["invoice_number", "supplier", "invoice_date", "items", "total"])
        for inv in good:
            writer.writerow([inv.invoice_number, inv.supplier, inv.invoice_date, len(inv.items), inv.total])

    print(f"Extracted {len(good)}, flagged {len(flagged)} for review")
    for line in flagged:
        print("  REVIEW:", line)


if __name__ == "__main__":
    main()
```

## Steps

1. **Write `SYSTEM`.** Ask for JSON only and include `Invoice.model_json_schema()` (use an f-string). State that dates are `YYYY-MM-DD`, that slash dates are day/month/year, that `3,600` means three thousand six hundred, and that a line like "3,600" for 5 kg of beans is one item with quantity 1 unless a unit price is given.
2. **Implement the business rule** in `Invoice` with `@model_validator(mode="after")`: compute the sum of `quantity * unit_price` and raise `ValueError(f"items add up to {s}, but total is {self.total}")` when the difference is more than 1.0.
3. **Implement `extract()`.** Loop up to `max_attempts`; on `ValidationError`, print a short note with the attempt number, append the reply as an `assistant` message and the error as a `user` message, then try again.
4. **Run it.** Watch the attempt notes. The first two invoices should extract; the third should fail every attempt, because its items (5,500) do not add up to its total (6,000).
5. **Check the flag path.** Confirm the third invoice is listed under REVIEW and is not in `invoices.csv`. The model must not "fix" it by inventing a 500-rupee line item; if it does, add "never add items that are not in the text" to `SYSTEM` and re-run.
6. **Open `invoices.csv`** and confirm the dates are ISO format and totals are plain numbers.

## Expected output

```text
  attempt 1 failed for 'Invoice INV-9 - Bright Cleaners - 20 January 2026'
  attempt 2 failed for 'Invoice INV-9 - Bright Cleaners - 20 January 2026'
  attempt 3 failed for 'Invoice INV-9 - Bright Cleaners - 20 January 2026'
Extracted 2, flagged 1 for review
  REVIEW: Invoice INV-9 - Bright Cleaners - 20 January 2026
```

`invoices.csv`:

```text
invoice_number,supplier,invoice_date,items,total
INV-2041,Sharma Stationers,2026-01-03,2,2250.0
77,Coastal Coffee Supplies,2026-01-12,2,4950.0
```

## Self-check

- [ ] The schema in the prompt comes from `Invoice.model_json_schema()`, not a hand-written copy.
- [ ] `03/01/2026` became `2026-01-03` (day first), not 1 March.
- [ ] `3,600` was read as 3600, not 3.6.
- [ ] The total check is a validator in the model, so it runs on every attempt.
- [ ] Retries include the bad reply and the specific error text.
- [ ] Attempts are capped, and failures are flagged for a person instead of saved.
- [ ] No API key appears anywhere in the file.

## Stretch goal

Switch from JSON mode to structured outputs with `response_format={"type": "json_schema", "json_schema": {"name": "invoice", "strict": True, "schema": ...}}`. Strict mode needs `additionalProperties: false` on every object and every property listed as required, so write a small function that adjusts the Pydantic schema. Expected result: the same two invoices extract on the first attempt, and the third is still flagged, because strict schemas check shape but not your total rule.
