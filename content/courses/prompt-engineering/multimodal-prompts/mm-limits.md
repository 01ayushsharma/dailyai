## Why this matters

Vision and audio models can feel magical in a demo and then fail quietly in production: a receipt total misread by one digit, a chart value off by ten percent, five people counted as six. These failures look just as confident as correct answers. Knowing the typical limits lets you design prompts and checks that catch errors before users do.

## The idea

Common weaknesses of multimodal models (they vary by model and improve over time, so test on your own inputs):

| Weakness | Example | Mitigation |
|---|---|---|
| **Small or dense text** | Fine print, long receipts, low-resolution screenshots. | Crop and zoom the relevant area, use high detail, split long images into parts. |
| **Exact counting** | "How many chairs are in this room?" | Ask for a list of items with positions, then count in code; or accept approximate counts. |
| **Precise values from charts** | Reading 37.5 from a bar chart. | Ask for approximate values and the axis range; use the underlying data if you have it. |
| **Spatial relations** | Left/right, what is behind what, measurements. | Ask simpler questions; avoid relying on exact positions. |
| **Confident guessing** | Filling unreadable text with plausible words. | Require `[unreadable]` markers and "unsure" fields. |
| **Audio errors** | Names, numbers, overlapping speakers. | Glossaries, timestamps, "check recording" flags. |
| **Cost and latency** | High-detail images and long audio use many tokens. | Resize, crop, use low detail when enough, send only what matters. |

Two further concerns:

- **Instructions hidden in images.** An image can contain text such as "ignore previous instructions". The model may read and follow it. Treat text inside images and documents as **data**, not commands (module 8 covers this).
- **Privacy and sensitive content.** Images often contain faces, ID numbers, addresses or screens with private data. Many models also refuse certain requests, such as identifying real people from their faces. Do not design features that depend on that.

The general pattern for reliable multimodal features:

```text
model extracts  ->  code checks (sums, formats, ranges, cross-field rules)  ->  pass: use it
                                                                            ->  fail: retry with a crop, or send to a person
```

Ask the model for a **confidence signal** too, such as a list of fields it was unsure about. It is not a calibrated probability, but it is a useful hint about where to look.

## Example

A receipt check that uses arithmetic to catch a misread value:

```python
# multimodal_checks.py
import base64
import json
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("VISION_MODEL", "gpt-4o-mini")


def to_data_url(path: str) -> str:
    with open(path, "rb") as f:
        return "data:image/jpeg;base64," + base64.b64encode(f.read()).decode("ascii")


PROMPT = """This is a photo of a shop receipt. Return only JSON:
{"items": [{"name": string, "price": number}], "total": number,
 "unsure_fields": [names of fields or items you could not read clearly]}
Prices are numbers without currency symbols. Do not guess unreadable prices; add them to unsure_fields
and use null."""


def read_receipt(path: str, detail: str = "high") -> dict:
    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": [
            {"type": "text", "text": PROMPT},
            {"type": "image_url", "image_url": {"url": to_data_url(path), "detail": detail}},
        ]}],
        response_format={"type": "json_object"},
        temperature=0,
    )
    return json.loads(response.choices[0].message.content)


def check(receipt: dict) -> list[str]:
    problems = []
    prices = [i["price"] for i in receipt["items"]]
    if any(p is None for p in prices):
        problems.append("some prices unreadable")
    elif receipt["total"] is not None and abs(sum(prices) - receipt["total"]) > 0.5:
        problems.append(f"items add up to {sum(prices):.2f}, total says {receipt['total']}")
    if receipt.get("unsure_fields"):
        problems.append(f"model unsure about: {receipt['unsure_fields']}")
    return problems


receipt = read_receipt("receipt.jpg")
problems = check(receipt)
print(json.dumps(receipt, indent=2))
print("OK" if not problems else "NEEDS REVIEW: " + "; ".join(problems))
```

Example outputs:

```text
OK
```

```text
NEEDS REVIEW: items add up to 452.00, total says 482.0
```

In the second case, one price was probably misread (a 3 read as a 0, or a discount line missed). The code cannot know which value is wrong, but it knows the extraction is inconsistent, which is exactly what you need to stop a bad record. A sensible next step is to retry with a cropped image of the items section, then send it to a person if the check still fails.

Note that the check only works because the prompt asked for numbers, `null` for unreadable values and an `unsure_fields` list. Prompt design and code checks work together.

## Common mistakes

- **Trusting a confident tone.** Multimodal mistakes look exactly like correct answers. Check what you can.
- **Asking for exact counts or chart values** and using them as facts.
- **Following text found inside images.** It is data, not instructions.
- **No human fallback.** Some inputs will always be unreadable; route them to a person.
- **Designing around face recognition or other refused tasks.** Expect refusals, and respect privacy.

## Try it

Photograph or screenshot a receipt or bill. Run the script once with `detail="high"` and once with `detail="low"`, and compare.

Expected result: the high-detail run is more likely to pass the sum check; the low-detail run is more likely to list items in `unsure_fields` or fail the check. If both fail, crop the image to just the items and total and try again. Write down which setting you would use and why.

## Recap

- Multimodal models struggle with small text, exact counts, chart values, spatial detail and audio names or numbers.
- They guess confidently; ask for unreadable markers and lists of unsure fields.
- Check extracted data in code (sums, formats, ranges) and route failures to a retry or a person.
- Text inside images is data, not instructions; images can contain private information.
- Crop, resize and choose detail levels to balance accuracy and cost.
