Once you know how your product fails, you need repeatable tests that catch those failures. In this lesson you will build a golden dataset, write code-based checks, design an LLM-as-judge with a pass/fail rubric, validate it against human labels, and run evals in CI.

## Golden datasets

A golden dataset is a fixed set of inputs, each with what a good output must contain or avoid. It is your behavioural regression suite.

- Start with 30 to 100 cases from real traces, covering each failure category.
- Add edge cases on purpose: empty or very long input, other languages, prompt-injection attempts.
- Keep it in version control as JSON Lines so changes are reviewed like code.
- If real data is scarce, generate synthetic inputs with an LLM by varying user type, topic and tone, then prune unrealistic ones by hand.

## Code-based checks first

Many failures can be detected with ordinary code, which is fast, free and deterministic. Typical checks are: the output parses with `json.loads`, a required price from the case appears, no competitor name or internal URL appears, and the summary stays under a length limit. Write each as a small function returning `True` or `False`, so a failing case tells you exactly which rule broke.

## LLM-as-judge for fuzzy criteria

Failures such as "claims not supported by the retrieved documents" need judgement, so you ask a second model to grade. Rules that make judges trustworthy:

- Judge **one failure category per prompt**, not vague "quality".
- Return **pass or fail**. 1 to 5 scales drift and nobody agrees what a 3 means.
- Ask for a short critique **before** the verdict.
- Include a few labelled pass and fail examples where you can.

```python
import json
from openai import OpenAI
client = OpenAI()  # reads OPENAI_API_KEY

JUDGE = """Check one thing: is every factual claim in ANSWER supported by CONTEXT?
PASS: all claims appear in or follow directly from CONTEXT.
FAIL: any price, date, product or policy is missing from or contradicts CONTEXT.
Reply as JSON: {"critique": "<one sentence>", "verdict": "PASS" or "FAIL"}"""

def judge(context: str, answer: str) -> str:
    r = client.chat.completions.create(model="gpt-4o", temperature=0,
        response_format={"type": "json_object"},
        messages=[{"role": "system", "content": JUDGE},
                  {"role": "user", "content": f"CONTEXT:\n{context}\n\nANSWER:\n{answer}"}])
    return json.loads(r.choices[0].message.content)["verdict"]
```

## Validating the judge

A judge is a model and can be wrong, so measure it. A domain expert labels 50 to 100 outputs as pass or fail, you run the judge on the same outputs, and compare. Because failures are usually rare, raw agreement flatters the judge, so report two numbers:

- **True positive rate:** of outputs humans passed, the share the judge passed.
- **True negative rate:** of outputs humans failed, the share the judge failed.

If either is below roughly 80 to 90%, read the disagreements, tighten the rubric or examples, and re-measure on a fresh labelled set so you do not overfit the prompt.

## Running evals in CI

Run code checks on every pull request and the slower judge suite on merge or nightly. With pytest this is one test that loads `golden.jsonl`, calls your app on each input, applies the checks or `judge`, and asserts the pass rate is at least, say, 0.95. Track the rate per failure category too, so a regression in one area is not hidden by the average.

## Practice

Given human and judge verdicts, compute the judge's true positive and true negative rates.

**Solution**

```python
human = ["PASS", "PASS", "FAIL", "PASS", "FAIL", "FAIL"]
judged = ["PASS", "FAIL", "FAIL", "PASS", "PASS", "FAIL"]
tpr = sum(h == j == "PASS" for h, j in zip(human, judged)) / human.count("PASS")
tnr = sum(h == j == "FAIL" for h, j in zip(human, judged)) / human.count("FAIL")
print(round(tpr, 2), round(tnr, 2))  # 0.67 0.67
```

## Key takeaways

- A versioned golden dataset turns failure categories into repeatable tests.
- Prefer code checks; reserve LLM judges for genuinely fuzzy criteria.
- Good judges target one failure, give a critique, and return a binary verdict.
- Validate judges with true positive and true negative rates, then gate releases in CI.
