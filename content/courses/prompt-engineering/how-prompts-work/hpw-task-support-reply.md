## Goal

Turn a vague one-line prompt into a well-structured chat request with a system message, a four-part user prompt and sensible sampling settings. Then prove it is better by running both versions several times and checking each reply against a short list of rules.

## Scenario

You help run **GreenLeaf**, a small online plant shop. A teammate set up an assistant that drafts replies to customer messages, but the drafts are unpredictable: some invent delivery dates, some are 300 words long, some forget the order number. Their whole prompt is:

```text
Write a reply to this customer message.
```

Shop facts your teammate knew but never wrote down:

- Plants that arrive damaged are replaced free; customers send one photo first.
- Delivery dates are set by the courier, so staff never promise one.
- Replies should be 60 to 120 words, friendly, and signed "Team GreenLeaf".
- If there is no order number in the message, the reply must ask for it.

## Starter code

Save as `support_reply.py`. Setup: `pip install "openai==1.*"`, and set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL` and `MODEL` if you use another OpenAI-compatible provider).

```python
# support_reply.py
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

MESSAGES = [
    "Order 7781: my monstera arrived with two snapped leaves. Not happy.",
    "Where is my parcel?? It has been a week.",
    "hi, the snake plant i got (order 7790) is lovely, but the pot is cracked",
]


def draft_v1(customer_message: str) -> str:
    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": f"Write a reply to this customer message.\n\n{customer_message}"}],
    )
    return response.choices[0].message.content


def draft_v2(customer_message: str) -> str:
    # TODO: build a system message and a four-part user prompt, and choose sampling settings
    raise NotImplementedError


def check(reply: str, customer_message: str) -> list[str]:
    problems = []
    words = len(reply.split())
    if not 60 <= words <= 120:
        problems.append(f"length {words} words")
    if "Team GreenLeaf" not in reply:
        problems.append("missing sign-off")
    # TODO: add a check for the order number (quoted if present, asked for if missing)
    return problems


for version in (draft_v1, draft_v2):
    failures = 0
    for message in MESSAGES:
        for _ in range(3):
            problems = check(version(message), message)
            failures += bool(problems)
            if problems:
                print(f"{version.__name__}: {message[:30]}... -> {problems}")
    print(f"{version.__name__}: {failures} of {len(MESSAGES) * 3} replies broke a rule\n")
```

## Steps

1. **Run the starter as is** after temporarily making `draft_v2` return `draft_v1(customer_message)`. Note how many of the nine `draft_v1` replies break a rule.
2. **Write the system message** for `draft_v2`: who the assistant is (GreenLeaf support writer), tone, and the standing rules that apply to every reply (never promise delivery dates, sign as "Team GreenLeaf").
3. **Write the user prompt** with the four parts: Task, Context (the shop facts), Constraints (word range, one apology at most, order-number rule) and Format (only the email body). Wrap the customer message in `<message> ... </message>`.
4. **Choose sampling settings.** Use a low temperature (for example 0.3) so replies are consistent, and set `max_tokens` to about 300 as a safety cap, not as the length control.
5. **Finish `check()`.** Use `re.search(r"\b\d{4}\b", customer_message)` to find an order number. If one exists, the reply must contain it. If not, the reply must contain the word "order" and a question mark.
6. **Run the comparison.** If `draft_v2` still breaks rules, read the failing replies, tighten the matching instruction, and run again. Change one thing at a time.

## Expected output

Exact wording varies. The summary lines should look like this, with `draft_v1` failing often and `draft_v2` failing rarely or never:

```text
draft_v1: Order 7781: my monstera arri... -> ['length 143 words', 'missing sign-off']
draft_v1: Where is my parcel?? It has ... -> ['missing sign-off']
...
draft_v1: 8 of 9 replies broke a rule

draft_v2: 0 of 9 replies broke a rule
```

A good `draft_v2` reply to the second message asks for the order number, explains that the courier sets delivery dates without promising one, and ends with "Team GreenLeaf".

## Self-check

- [ ] Standing rules are in the system message; the specific message and its handling are in the user message.
- [ ] Your user prompt has clearly labelled Task, Context, Constraints and Format parts.
- [ ] The customer message is wrapped in delimiters, separate from your instructions.
- [ ] Length is controlled by a word range in the prompt, with `max_tokens` well above it.
- [ ] Temperature is low and you can explain why.
- [ ] You ran each version several times before comparing, not once.
- [ ] Your API key is read from the environment, never typed into the file.

## Stretch goal

Add a fourth message in another language you know (for example Hindi or Spanish). Add a constraint telling the model to reply in the customer's language, and extend `check()` so the sign-off rule still applies. Expected result: the reply is in the customer's language and still ends with "Team GreenLeaf".
