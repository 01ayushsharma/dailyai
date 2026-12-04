## Why this matters

Even with JSON mode, output can be valid JSON with the wrong content: a date in the wrong format, a negative quantity, a missing field on a provider without strict schemas. If you pass that straight into your app, the error surfaces somewhere far away and hard to debug. **Validation** checks the output at the door, and a **retry** that tells the model what was wrong fixes most failures automatically.

## The idea

**Pydantic** is a popular Python library for describing data as classes with type hints and checking real data against them. You write a model class once and get three things:

1. **Validation**: `Order.model_validate_json(text)` parses the JSON and checks every field. Bad data raises a `ValidationError` that lists each problem.
2. **A JSON Schema**: `Order.model_json_schema()` produces the schema you can put in the prompt or pass to a schema-based API.
3. **Typed Python objects**: after validation you use `order.total` instead of `data["total"]`.

You can add rules beyond types with `Field` (for example `gt=0` for "greater than zero") and with custom validators.

The **validate-and-retry loop**:

```text
ask model -> parse + validate -> ok? return it
                     |
                  errors -> add the bad reply and the error list to the messages -> ask again (max N times)
```

Three details make retries work well:

- **Send the specific errors back.** "Field `quantity`: must be greater than 0" is far more useful to the model than "invalid, try again".
- **Keep the history.** Append the model's bad reply as an `assistant` message and the errors as a `user` message, so the model can see what it wrote.
- **Cap the attempts.** Two or three retries are enough. If it still fails, log the input and fail clearly instead of looping forever.

## Example

Setup: `pip install "openai==1.*" "pydantic==2.*"`.

```python
# validate_retry.py
import os
from datetime import date
from typing import Literal

from openai import OpenAI
from pydantic import BaseModel, Field, ValidationError

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")


class LineItem(BaseModel):
    product: str
    quantity: int = Field(gt=0)
    unit_price: float = Field(ge=0, description="Price of one item in rupees")


class Order(BaseModel):
    customer: str
    order_date: date  # Pydantic accepts "YYYY-MM-DD" strings
    items: list[LineItem] = Field(min_length=1)
    delivery: Literal["standard", "express", "pickup"]


SYSTEM = (
    "Extract the order from the message. Return only JSON matching this schema:\n"
    f"{Order.model_json_schema()}"
)


def extract_order(message: str, max_attempts: int = 3) -> Order:
    messages = [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": message},
    ]
    for attempt in range(1, max_attempts + 1):
        reply = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            temperature=0,
            response_format={"type": "json_object"},
        ).choices[0].message.content
        try:
            return Order.model_validate_json(reply)
        except ValidationError as err:
            print(f"Attempt {attempt} failed:\n{err}")
            messages.append({"role": "assistant", "content": reply})
            messages.append({
                "role": "user",
                "content": f"That JSON failed validation:\n{err}\nReturn corrected JSON only.",
            })
    raise RuntimeError(f"No valid order after {max_attempts} attempts")


order = extract_order(
    "Hi, this is Kavya. On 14 Feb 2026 I want 2 cotton kurtas at 899 each and "
    "1 dupatta for 450. Express delivery please."
)
print(order)
print("Total:", sum(i.quantity * i.unit_price for i in order.items))
```

Expected output (usually it validates on the first attempt):

```text
customer='Kavya' order_date=datetime.date(2026, 2, 14) items=[LineItem(product='cotton kurta', quantity=2, unit_price=899.0), LineItem(product='dupatta', quantity=1, unit_price=450.0)] delivery='express'
Total: 2248.0
```

To see the retry in action, try a message that tempts a bad value, such as "deliver it by bike courier". `delivery` must be one of three words, so the first reply may fail with an error like `Input should be 'standard', 'express' or 'pickup'`, and the second attempt picks one of the allowed values.

The retry fixes **shape** problems. If the message truly has no date, no amount of retrying creates one; the model may invent a date to satisfy you. Decide what you want in that case: make the field optional (`date | None = None`) and handle `None` in code.

## Common mistakes

- **Retrying with "try again" only.** Without the error details the model repeats the same mistake.
- **Unlimited retries.** One bad input can burn through your budget. Cap attempts and log failures.
- **Making every field required.** Required fields push the model to invent values. Make genuinely optional data optional.
- **Validating types but not business rules.** A quantity of `0` or a date in 1970 passes a plain `int` or `date` check. Use `Field` limits and validators.
- **Skipping validation when using strict schemas.** Strict mode covers types, but not rules like "total must equal the sum of items". Validate anyway.

## Try it

Add a field `phone: str | None = None` to `Order` and a validator that rejects phone numbers that do not have exactly 10 digits once spaces and dashes are removed. Hint: use `@field_validator("phone")` from Pydantic, return `None` unchanged, and raise `ValueError` for bad numbers. Run it with a message that contains "call me on 98450-1234".

Expected result: attempt 1 fails with your validator's message (only 9 digits), and on attempt 2 the model returns `phone: null` or asks nothing further, because it cannot invent a valid number from the text. If it invents a tenth digit instead, add "never invent digits; use null" to the system message and run again.

## Recap

- Pydantic models give you validation, a JSON Schema and typed objects from one class.
- Validate every model output before using it; use `Field` limits for business rules.
- On failure, send the bad reply and the exact errors back, and retry a capped number of times.
- Optional fields stop the model from inventing data to fill required ones.
