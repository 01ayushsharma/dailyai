## Why this matters

You rewrote a prompt and the new answer to your favourite test question looks better. Is the new prompt better? Maybe. It might also be worse on half the other cases, or better only because of random variation. Comparing prompt versions fairly, on the same cases with the same settings, is how you make changes you can defend.

## The idea

A fair comparison holds everything constant except the thing you changed:

- **Same eval set**: every version runs on every case.
- **Same model and settings**: model name (ideally a pinned version), temperature, max tokens.
- **One change at a time**: if you change the instructions *and* the examples *and* the model, you cannot tell which helped.
- **Repeat runs** when temperature is above 0, and average the results.

Then look at more than the headline score:

1. **Pass rate** per version, overall and per tag.
2. **Case-by-case differences**: which cases went from pass to fail (**regressions**) and fail to pass (**fixes**). Two versions can both score 80% while failing completely different cases.
3. **Cost and latency**: input and output tokens and time per call. A version that gains one point but doubles the cost may not be worth it.
4. **The actual outputs** for changed cases. Scores hide *why* something changed; reading the outputs shows it.

**Small eval sets are noisy.** With 20 cases, one case is 5 percentage points. A version that scores 85% against another's 80% may simply have got lucky on one case. Treat small differences as "no clear winner", look at which cases changed, and add more cases where the versions disagree.

Decision rules help you avoid endless tinkering. For example: ship the new version only if it fixes at least one case, introduces no regressions on cases tagged `critical`, and costs no more than 20% extra.

## Example

Compare two versions of a summary prompt with code checks, case by case:

```python
# compare_versions.py
import os
import time
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

PROMPTS = {
    "v1": "Summarise this message for a busy manager.\n\n{text}",
    "v2": (
        "Summarise the message for a busy manager in at most 2 sentences and under 40 words.\n"
        "Keep every number, date and name exactly as written. Do not add advice.\n\n"
        "<message>\n{text}\n</message>"
    ),
}

CASES = [
    {"id": "c1", "text": "The vendor confirmed delivery of 40 laptops on 12 May. Invoice INV-332 for Rs 18,40,000 is attached.",
     "must": ["40", "12 May", "INV-332"]},
    {"id": "c2", "text": "Hi all, quick one: Anita is out next week, so Rahul covers support. No other changes.",
     "must": ["Anita", "Rahul"]},
    {"id": "c3", "text": "Server costs rose 18% in March because of the new analytics jobs. Proposal: move them to nightly runs.",
     "must": ["18%", "March", "nightly"]},
]


def check(output: str, case: dict) -> list[str]:
    problems = [f"missing {m!r}" for m in case["must"] if m not in output]
    if len(output.split()) > 40:
        problems.append(f"{len(output.split())} words")
    return problems


results = {}
for version, template in PROMPTS.items():
    results[version] = {}
    tokens, seconds = 0, 0.0
    for case in CASES:
        start = time.perf_counter()
        response = client.chat.completions.create(
            model=MODEL,
            messages=[{"role": "user", "content": template.replace("{text}", case["text"])}],
            temperature=0,
        )
        seconds += time.perf_counter() - start
        tokens += response.usage.total_tokens
        output = response.choices[0].message.content.strip()
        results[version][case["id"]] = (check(output, case), output)
    passed = sum(not p for p, _ in results[version].values())
    print(f"{version}: {passed}/{len(CASES)} passed, {tokens} tokens, {seconds:.1f}s")

print("\nCase-by-case:")
for case in CASES:
    a, b = results["v1"][case["id"]][0], results["v2"][case["id"]][0]
    change = ("fixed" if a and not b else "REGRESSED" if b and not a else "same")
    print(f"  {case['id']}: v1={'pass' if not a else a}  v2={'pass' if not b else b}  -> {change}")
```

Example output:

```text
v1: 1/3 passed, 412 tokens, 3.9s
v2: 3/3 passed, 389 tokens, 2.7s

Case-by-case:
  c1: v1=['missing 'INV-332'', '46 words']  v2=pass  -> fixed
  c2: v1=pass  v2=pass  -> same
  c3: v1=['missing 'nightly'']  v2=pass  -> fixed
```

Here v2 wins clearly: two fixes, no regressions, and lower cost because its summaries are shorter. With only three cases, though, you would add more before shipping, especially cases where a two-sentence limit might force the model to drop something important.

## Common mistakes

- **Comparing on one example.** One good output proves nothing; run the whole set.
- **Changing several things at once.** You cannot tell what helped. Change one thing per comparison.
- **Ignoring regressions behind a higher score.** Always list pass-to-fail cases.
- **Different settings per version.** A lower temperature can make one version look better by itself.
- **Reading too much into small differences.** One or two cases on a small set is usually noise.

## Try it

Add a `v3` that is v2 plus one example summary (a one-shot prompt). Add two new cases: a long message with five numbers, and a message with no numbers or names at all (`"must": []`).

Expected result: the script prints three versions and a case-by-case table. Check whether v3 fixes anything v2 missed, whether it regresses anything, and how many extra tokens the example costs per call. Write a one-line decision: keep v2 or switch to v3, with the reason.

## Recap

- Compare versions on the same eval set, model and settings, changing one thing at a time.
- Look at pass rates, per-case fixes and regressions, cost, latency and the outputs themselves.
- Small eval sets are noisy; small score differences are not proof.
- Decide with rules agreed in advance, such as "no regressions on critical cases".
