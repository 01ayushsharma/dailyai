## Why this matters

"I tried it a few times and it looked fine" is how most prompts ship, and how most prompt bugs reach users. Without a fixed set of test cases, you cannot tell whether a change made things better or just different, and you will not notice when a fix for one case breaks three others. A small **eval set** turns prompt work from guessing into measuring.

## The idea

An **eval set** (evaluation set) is a list of test cases for a prompt. Each case has:

- an **input**: what the prompt receives (a ticket, a question, a document);
- an **expectation**: how to tell whether the output is good;
- optionally **tags**: `edge-case`, `long-input`, `hindi`, `sarcasm`, so you can see where failures cluster.

Expectations come in several kinds. Prefer the simplest one that works:

| Check type | Example | Good for |
|---|---|---|
| Exact match | label == `"billing"` | Classification, short answers. |
| Contains / not contains | mentions `"30 days"`; does not mention `"guarantee"` | Required facts, banned phrases. |
| Pattern | matches `^\d{4}-\d{2}-\d{2}$` | Dates, ids, formats. |
| Structural | parses as JSON; has keys `name`, `total` | Structured output. |
| Numeric tolerance | total within 1.0 of 2250 | Extraction of amounts. |
| Rubric (judged) | "polite, under 100 words, offers a refund" | Open-ended writing (see the LLM-as-judge lesson). |

Where cases come from:

1. **Typical inputs**: real examples from logs or users, anonymised (remove names, emails and other personal data).
2. **Known failures**: every bug report becomes a test case, so it can never quietly come back.
3. **Edge cases**: empty input, very long input, another language, missing fields, sarcasm, two topics at once.
4. **Adversarial cases**: inputs that try to break rules (module 8).

Start small. **20 to 50 cases** that cover the important situations are far more useful than 1,000 you never run. Grow the set every time you find a new failure.

Keep the eval set **separate from your few-shot examples**. If a test input is also an example in the prompt, the test only proves the model can copy.

Store cases in a simple file, such as **JSONL** (one JSON object per line), so they live in version control next to the prompt.

## Example

An eval file and a runner for a ticket-routing prompt. Save the cases as `evals/router.jsonl`:

```text
{"id": "t1", "input": "I was charged twice for March", "expect": {"equals": "billing"}, "tags": ["typical"]}
{"id": "t2", "input": "parcel says delivered but its not here", "expect": {"equals": "delivery"}, "tags": ["typical"]}
{"id": "t3", "input": "", "expect": {"equals": "unknown"}, "tags": ["edge-empty"]}
{"id": "t4", "input": "mera password reset nahi ho raha", "expect": {"equals": "account"}, "tags": ["hinglish"]}
{"id": "t5", "input": "photos blurry, want money back", "expect": {"equals": "print-quality"}, "tags": ["two-topics"]}
{"id": "t6", "input": "Oh great, ANOTHER late parcel. Wonderful.", "expect": {"equals": "delivery"}, "tags": ["sarcasm"]}
```

```python
# run_evals.py
import json
import os
from collections import defaultdict
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

SYSTEM = (
    "Route the support ticket to one team: billing, delivery, print-quality or account. "
    "If it mentions two topics, choose the team that must act first. "
    "If the ticket is empty or unclear, reply unknown. Reply with the label only."
)


def route(ticket: str) -> str:
    return client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "system", "content": SYSTEM}, {"role": "user", "content": ticket or "(empty)"}],
        temperature=0,
        max_tokens=5,
    ).choices[0].message.content.strip().lower()


def passes(output: str, expect: dict) -> bool:
    if "equals" in expect:
        return output == expect["equals"]
    if "contains" in expect:
        return expect["contains"].lower() in output.lower()
    raise ValueError(f"unknown expectation {expect}")


cases = [json.loads(line) for line in open("evals/router.jsonl", encoding="utf-8") if line.strip()]
by_tag = defaultdict(lambda: [0, 0])
failures = []
for case in cases:
    output = route(case["input"])
    ok = passes(output, case["expect"])
    for tag in case["tags"]:
        by_tag[tag][0] += ok
        by_tag[tag][1] += 1
    if not ok:
        failures.append((case["id"], case["input"], case["expect"], output))

print(f"Passed {len(cases) - len(failures)}/{len(cases)}")
for tag, (ok, n) in sorted(by_tag.items()):
    print(f"  {tag:<12} {ok}/{n}")
for f in failures:
    print("FAIL", f)
```

Example output:

```text
Passed 5/6
  edge-empty   1/1
  hinglish     1/1
  sarcasm      1/1
  two-topics   0/1
  typical      2/2
FAIL ('t5', 'photos blurry, want money back', {'equals': 'print-quality'}, 'billing')
```

The per-tag breakdown shows *where* the prompt is weak (two-topic tickets), which is far more useful than the overall score alone. The failing case tells you what to work on next, and it stays in the file to protect the fix.

## Common mistakes

- **Testing only easy, typical inputs.** The eval passes and users still hit edge cases. Tag and cover them.
- **Using an LLM judge when a simple check works.** Exact matches and patterns are cheaper, faster and more reliable.
- **Eval cases copied from the prompt's examples.** Keep them separate.
- **Real personal data in eval files.** Anonymise before committing.
- **Never adding to the set.** Every new bug should become a case.

## Try it

Add four cases to `router.jsonl`: one very long ticket (paste a 300-word complaint that is clearly about delivery), one in another language you know, one that mentions a refund for a damaged parcel, and one about deleting an account. Tag each one.

Expected result: the runner reports 10 cases with your new tags in the breakdown. If the damaged-parcel refund case fails, decide which team should act first, write that rule into `SYSTEM`, and re-run until it passes without breaking the others.

## Recap

- An eval set is a fixed list of inputs with checkable expectations, stored next to the prompt.
- Prefer simple checks (equals, contains, pattern, JSON structure) and use judged rubrics only when needed.
- Cover typical inputs, known failures, edge cases and adversarial inputs; tag them.
- Start with 20 to 50 cases and add every new bug as a case.
- Keep eval cases separate from few-shot examples and free of personal data.
