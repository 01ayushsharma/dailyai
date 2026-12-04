## Goal

Build an expense helper that reads photos of receipts with a vision model, extracts structured data, checks it in code, retries once with higher detail when a check fails, and writes a CSV with a status column that tells a person which receipts need review.

## Scenario

Your team submits expense claims by photographing receipts. Someone in finance types every receipt into a spreadsheet. You will automate the first pass. Accuracy matters more than speed: a wrong amount is worse than a receipt flagged for a person to check.

## Starter code

Setup: `pip install "openai==1.*" "pydantic==2.*"`. Set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL` for other OpenAI-compatible providers) and `VISION_MODEL` to a model that accepts images. Put three to five receipt photos (`.jpg` or `.png`) in a folder called `receipts/`. Use your own receipts, or photograph printed ones; avoid receipts with card numbers or other private data you would not want to send to an API. Save as `receipt_reader.py`.

```python
# receipt_reader.py
import base64
import csv
import json
import mimetypes
import os
from datetime import date
from pathlib import Path

from openai import OpenAI
from pydantic import BaseModel, ValidationError

client = OpenAI()
MODEL = os.environ.get("VISION_MODEL", "gpt-4o-mini")


class Item(BaseModel):
    name: str
    price: float | None


class Receipt(BaseModel):
    merchant: str | None
    receipt_date: date | None
    items: list[Item]
    total: float | None
    currency: str | None
    unsure_fields: list[str]


PROMPT = """TODO: describe the image, the JSON shape (use Receipt.model_json_schema()),
date format, number format, the unreadable/null rule and the unsure_fields list."""


def data_url(path: Path) -> str:
    mime = mimetypes.guess_type(path.name)[0] or "image/jpeg"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def extract(path: Path, detail: str) -> Receipt:
    # TODO: send PROMPT plus the image with the given detail, JSON mode, temperature 0,
    # and return Receipt.model_validate_json(...)
    raise NotImplementedError


def problems(r: Receipt) -> list[str]:
    found = []
    # TODO: add checks:
    # - total is missing
    # - any item price is missing
    # - sum of item prices differs from total by more than 1.0
    # - receipt_date is in the future
    # - unsure_fields is not empty
    return found


def process(path: Path) -> dict:
    for detail in ("low", "high"):
        try:
            receipt = extract(path, detail)
        except ValidationError as err:
            issues = [f"invalid JSON shape: {err.error_count()} errors"]
            continue
        issues = problems(receipt)
        if not issues:
            return {"file": path.name, "merchant": receipt.merchant, "date": receipt.receipt_date,
                    "total": receipt.total, "detail": detail, "status": "ok", "notes": ""}
    return {"file": path.name, "merchant": None, "date": None, "total": None,
            "detail": "high", "status": "review", "notes": "; ".join(issues)}


if __name__ == "__main__":
    rows = [process(p) for p in sorted(Path("receipts").iterdir()) if p.suffix.lower() in {".jpg", ".jpeg", ".png"}]
    with open("expenses.csv", "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)
    for row in rows:
        print(f"{row['file']:<20} {row['status']:<7} {row['total'] or '':>10}  {row['detail']}  {row['notes']}")
```

## Steps

1. **Write `PROMPT`.** Say it is a photo of a shop receipt. Include the schema from `Receipt.model_json_schema()`. Specify ISO dates (`YYYY-MM-DD`), prices as plain numbers without currency symbols or thousands separators, a three-letter currency code if visible, `null` for anything unreadable, and that every field or item read with doubt must be named in `unsure_fields`.
2. **Implement `extract()`** with a text part and an image part. Use JSON mode and temperature 0, then validate with Pydantic.
3. **Implement `problems()`** with the five checks listed. Use `date.today()` for the future-date check.
4. **Run it.** Notice that `process()` tries low detail first (cheap) and only retries with high detail when a check fails.
5. **Verify by hand.** Open each receipt and compare it with its row in `expenses.csv`. For every `ok` row, the total must be right. A wrong `ok` total means your checks are too weak; think about which check would have caught it.
6. **Test a failure on purpose.** Add a blurry or partly covered receipt photo and confirm it ends up as `review` with a clear note, not as `ok` with invented numbers.

## Expected output

Your files and numbers will differ. The shape should be:

```text
cafe.jpg             ok          245.0  low
grocery.jpg          ok         1312.5  high
pharmacy.png         ok           89.0  low
blurry.jpg           review             high  some item prices missing; model unsure about: ['total', 'items[2].price']
```

A receipt that passes at low detail stops there; one that fails at low detail is retried at high detail; one that still fails is marked for review with the reasons.

## Self-check

- [ ] The prompt defines date and number formats, the `null` rule and `unsure_fields`.
- [ ] Output is validated with Pydantic before any check runs.
- [ ] The sum check compares item prices with the total in code.
- [ ] Low detail is tried first and high detail only on failure.
- [ ] Unreadable receipts end as `review` with readable notes, never as `ok` with guessed values.
- [ ] Every `ok` total matched the real receipt when you checked by hand.
- [ ] No private data you would not share was sent, and no API key is in the file.

## Stretch goal

Many receipts include tax lines and discounts that are not items. Add optional `tax` and `discount` fields to `Receipt`, update the prompt, and change the sum check to `sum(items) + tax - discount == total` (within 1.0). Expected result: receipts with tax lines that were previously flagged now pass, while genuinely misread receipts are still flagged.
