## Why this matters

One giant prompt that says "read this report, find the problems, prioritise them, write an email to the team and a summary for the board" asks the model to do five jobs at once. Some get done well, some get skipped, and when the result is wrong you cannot tell which part failed. Splitting the work into smaller prompts, each with one job, makes results better, easier to test and easier to fix.

## The idea

**Decomposition** means breaking a big task into smaller subtasks. **Prompt chaining** means running those subtasks as separate model calls, where the output of one becomes part of the input of the next.

```text
input -> [prompt 1: extract] -> facts -> [prompt 2: analyse] -> findings -> [prompt 3: write] -> output
                                  |                               |
                               check in code                   check in code
```

Why chains beat one big prompt:

- **Focus.** Each prompt has one clear goal, so instructions do not compete.
- **Checkpoints.** You can validate the output of each step in code before moving on, and stop early if something is wrong.
- **Debugging.** When the final result is bad, you look at each step and find the one that failed.
- **Right tool per step.** Use a cheap fast model for extraction and a stronger one for the hard step; use low temperature for facts and higher for writing.
- **Reuse.** The extraction step can feed several different outputs.

Common chain shapes:

| Shape | Example |
|---|---|
| Sequential | Extract facts -> analyse -> write. |
| Map then combine | Summarise each chapter separately, then summarise the summaries. |
| Route | Classify the request first, then send it to a specialised prompt. |
| Draft, critique, revise | Write, review against criteria, rewrite (next lesson). |

You can also ask the model itself to decompose: "List the sub-questions you need to answer to solve this, one per line." Then answer each sub-question with its own call, and combine. This is useful for open-ended research questions where you do not know the steps in advance.

The cost: more calls mean more latency and some repeated tokens. Keep chains as short as the task allows, and pass only what the next step needs, not the whole history.

## Example

A three-step chain that turns raw customer feedback into a prioritised action email:

```python
# prompt_chain.py
import json
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

FEEDBACK = """
- App logs me out every time I switch to another app. Very annoying. (12 similar reports)
- Would love a dark mode!! (30 similar reports)
- Payment failed twice and I was charged once anyway. (4 similar reports)
- Search doesn't find products if I make a typo. (9 similar reports)
"""


def call(prompt: str, temperature: float = 0, json_mode: bool = False) -> str:
    kwargs = {"response_format": {"type": "json_object"}} if json_mode else {}
    return client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=temperature,
        **kwargs,
    ).choices[0].message.content


# Step 1: extract structured issues
step1 = call(
    "Turn this feedback into JSON: {\"issues\": [{\"issue\": str, \"reports\": int, "
    "\"type\": \"bug\" or \"feature\"}]}. Use only what is written.\n\n" + FEEDBACK,
    json_mode=True,
)
issues = json.loads(step1)["issues"]
assert len(issues) == 4, f"expected 4 issues, got {len(issues)}"  # checkpoint in code

# Step 2: prioritise with explicit criteria
step2 = call(
    "Prioritise these issues. Rules: bugs that involve money come first, then other bugs "
    "by number of reports, then features by number of reports. "
    "Return JSON: {\"ranked\": [{\"issue\": str, \"reason\": str}]} in priority order.\n\n"
    + json.dumps(issues),
    json_mode=True,
)
ranked = json.loads(step2)["ranked"]

# Step 3: write the email (more freedom, so a little higher temperature)
email = call(
    "Write a short email (under 120 words) to the product team listing these priorities "
    "in order, one line each with the reason. Friendly, direct, no subject line.\n\n"
    + json.dumps(ranked),
    temperature=0.5,
)
print(email)
```

Expected order in the email: the payment bug (money), the logout bug (12 reports), the search typo bug (9 reports), then dark mode (a feature, even though it has the most reports).

Each step is small enough to check. Step 1 has an `assert` on the issue count. You could also check in step 2 that the first ranked issue mentions payment, and stop before writing an email built on a wrong ranking. If step 2 is the weak link, you fix that one prompt without touching the others.

Notice that the priority rules sit in step 2 only. In a single big prompt, those rules would compete with formatting and tone instructions for the email; here they have the model's full attention.

## Common mistakes

- **Passing everything to every step.** Send each step only what it needs; extra context distracts and costs tokens.
- **No checks between steps.** An error in step 1 silently flows to the end. Validate as you go.
- **Too many tiny steps.** Ten calls for a simple job adds latency without adding quality. Split where there is a real change of job.
- **Unstructured hand-offs.** Free text between steps is hard to check. Use JSON or tags for intermediate results.
- **Forgetting failures mid-chain.** Decide what happens when step 2 fails: retry, fall back, or stop with a clear error.

## Try it

Add a **route** step at the start: a call that labels the feedback batch as `mostly-bugs` or `mostly-features` (by number of reports). If it is `mostly-features`, use a different step 3 prompt that writes to the design team instead of the product team.

Expected result: with the current feedback (25 bug reports, 30 feature reports), the route step returns `mostly-features`, and the email is addressed to the design team while keeping the same priority order from step 2.

## Recap

- Decompose big tasks into single-purpose prompts and chain them.
- Pass structured, minimal hand-offs between steps and validate each one in code.
- Chains make failures visible and let you tune or swap one step at a time.
- Use shapes like sequential, map-then-combine, route, and draft-critique-revise.
- Keep chains as short as the task allows to limit latency and cost.
