## Goal

Build a few-shot classifier that routes support tickets to one of four teams, measure it on a small test set, and improve it by choosing better examples. You will compare zero-shot, a naive few-shot version and a balanced few-shot version using the same test inputs.

## Scenario

**PixelPrint** is a photo-printing service. Tickets arrive in one inbox and must be routed to one of four teams:

| Label | Covers |
|---|---|
| `billing` | Charges, refunds, coupons, invoices |
| `delivery` | Shipping times, lost or damaged parcels, addresses |
| `print-quality` | Colours, blur, cropping, paper problems |
| `account` | Login, passwords, email changes, deleting the account |

Many tickets are messy, and some mention two topics. The rule for those: route to the team that must act **first**.

## Starter code

Save as `ticket_router.py`. Setup: `pip install "openai==1.*"`, set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL` and `MODEL` for other OpenAI-compatible providers).

```python
# ticket_router.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")
LABELS = ["billing", "delivery", "print-quality", "account"]

SYSTEM = (
    "Route the support ticket to one team: billing, delivery, print-quality or account. "
    "If it mentions two topics, choose the team that must act first. Reply with the label only."
)

NAIVE_EXAMPLES = [
    ("I was charged twice", "billing"),
    ("Refund please", "billing"),
    ("Coupon did not work", "billing"),
    ("Where is my order", "delivery"),
]

BALANCED_EXAMPLES = [
    # TODO: write 4 to 6 examples covering every label, including at least one two-topic ticket
]

TEST_SET = [
    ("my prints came out really dark compared to my screen", "print-quality"),
    ("cant log in, reset email never arrives", "account"),
    ("parcel says delivered but nothing here", "delivery"),
    ("the photos are blurry so I want my money back", "print-quality"),
    ("used code SPRING20 but paid full price", "billing"),
    ("please change my email to the new one, the old one is closed", "account"),
    ("the box was crushed and two prints are bent", "delivery"),
    ("can I get an invoice with my company name on it", "billing"),
    ("edges of my canvas are cut off, faces cropped", "print-quality"),
    ("delete my account and all my photos", "account"),
]


def classify(ticket: str, examples: list[tuple[str, str]]) -> str:
    messages = [{"role": "system", "content": SYSTEM}]
    for text, label in examples:
        messages.append({"role": "user", "content": text})
        messages.append({"role": "assistant", "content": label})
    messages.append({"role": "user", "content": ticket})
    reply = client.chat.completions.create(
        model=MODEL, messages=messages, temperature=0, max_tokens=5
    ).choices[0].message.content
    return reply.strip().lower()


def evaluate(name: str, examples: list[tuple[str, str]]) -> None:
    correct = 0
    for ticket, expected in TEST_SET:
        got = classify(ticket, examples)
        if got == expected:
            correct += 1
        else:
            print(f"  [{name}] expected {expected}, got {got!r}: {ticket}")
    print(f"{name}: {correct}/{len(TEST_SET)} correct\n")


evaluate("zero-shot", [])
evaluate("naive", NAIVE_EXAMPLES)
evaluate("balanced", BALANCED_EXAMPLES)
```

## Steps

1. **Run zero-shot and naive** (leave `BALANCED_EXAMPLES` empty for now). Read every miss. Do the naive misses lean towards `billing`? That is label bias from three billing examples out of four.
2. **Write `BALANCED_EXAMPLES`.** At least one example per label, in mixed order, written in the same messy style as real tickets. None may repeat a test ticket.
3. **Add a two-topic example.** For instance `"wrong colours on my mug, also want to update my card details"` with the label you decide is first to act, matching the rule in `SYSTEM`.
4. **Run all three again** and compare scores. Change one example at a time if `balanced` still misses something, and re-run.
5. **Add a guard.** If the reply is not in `LABELS`, count it as wrong and print it. Models sometimes reply `Print quality` or add a full stop.
6. **Write one sentence** in a comment at the top of the file: which version you would ship and why, based on your scores.

## Expected output

Exact scores depend on the model. The pattern should look like this:

```text
  [naive] expected print-quality, got 'billing': the photos are blurry so I want my money back
  [naive] expected account, got 'billing': delete my account and all my photos
naive: 7/10 correct

balanced: 10/10 correct
```

Zero-shot often scores well already on clear tickets and slips on the two-topic one ("blurry ... money back"). The balanced set should match or beat both.

## Self-check

- [ ] Every label appears at least once in `BALANCED_EXAMPLES`, and labels are interleaved.
- [ ] No example is a copy of a test ticket.
- [ ] Examples are as messy as real tickets (lowercase, missing punctuation).
- [ ] The two-topic example agrees with the "act first" rule in the system message.
- [ ] Replies outside the four labels are counted as wrong, not silently accepted.
- [ ] You compared versions on the same test set with temperature 0.

## Stretch goal

Replace the fixed `BALANCED_EXAMPLES` with dynamic selection: keep a pool of 12 examples (three per label) and pick the three with the most word overlap with each ticket, most similar last. Expected result: the score stays the same or improves while each call sends fewer example tokens.
