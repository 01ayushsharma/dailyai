## Why this matters

Some models are trained to reason internally before they answer. They spend extra "thinking" tokens working through a problem, then give a final reply. These **reasoning models** change the rules of prompting: the tricks that help a standard chat model, such as "think step by step" or long worked examples, can be unnecessary or even make results worse. Knowing when to use them, and how to prompt them, saves money and avoids worse answers.

## The idea

A **reasoning model** generates a hidden or summarised chain of reasoning before its visible answer. Providers expose this in different ways: some return a summary of the reasoning, some only report how many reasoning tokens were used. Those reasoning tokens are usually **billed as output tokens**, even when you cannot see them, so reasoning models can be slower and more expensive per request.

Some providers offer a setting to control how much the model thinks. OpenAI's reasoning models, for example, accept a `reasoning_effort` parameter (`"low"`, `"medium"`, `"high"`). Many reasoning models ignore or reject sampling settings like `temperature`. Check the docs for the model you use.

### How prompting changes

| Habit with standard models | With reasoning models |
|---|---|
| "Think step by step." | Not needed; the model already does. It can even add redundant reasoning in the visible answer. |
| Spell out every step of the method. | Usually better to state the goal, constraints and success criteria, and let the model plan. |
| Few-shot examples with worked reasoning. | Start zero-shot. Add examples only for output format, not for reasoning method. |
| Long role-play preambles. | Keep it direct: what you want, what good looks like, what to avoid. |

What still matters just as much: clear task, relevant context, constraints, output format, and delimiters around material. Reasoning does not replace missing information.

### When to use which

Use a **reasoning model** for multi-step problems where accuracy matters more than speed: tricky maths, planning with many constraints, complex code changes, reviewing contracts against a policy, or deciding between options with trade-offs.

Use a **standard model** (with or without CoT) for high-volume, simple or latency-sensitive tasks: classification, extraction, rewriting, short chat replies, autocomplete. A reasoning model there costs more and makes users wait without improving the answer.

### When NOT to add chain-of-thought

- The model is a reasoning model.
- The task is a lookup, extraction, translation or clear-cut classification.
- You need a fast reply and the task is easy.
- You parse the output and extra text would break the parser.

## Example

The same scheduling problem sent to a standard model with a CoT prompt and to a reasoning model with a direct prompt. Set `REASONING_MODEL` to a reasoning model your provider offers.

```python
# reasoning_models.py
import os
from openai import OpenAI

client = OpenAI()
STANDARD = os.environ.get("MODEL", "gpt-4o-mini")
REASONING = os.environ.get("REASONING_MODEL", "o3-mini")

problem = """Schedule four 1-hour meetings between 9:00 and 13:00 on one day (rooms are not an issue).
- Design review needs Asha and Ben.
- Budget call needs Ben and Chen; Chen is only free from 11:00.
- Hiring sync needs Asha and Chen.
- Retro needs Asha, Ben and Chen.
Nobody can be in two meetings at once."""

goal = "\nGive the schedule as four lines 'HH:MM - meeting'. If it is impossible, say why in one sentence."

# Standard model: guide the reasoning explicitly
standard = client.chat.completions.create(
    model=STANDARD,
    messages=[{"role": "user", "content": problem + "\nThink step by step first, then give the final schedule." + goal}],
    temperature=0,
)
print("STANDARD:\n", standard.choices[0].message.content, "\n")

# Reasoning model: state the goal plainly; no CoT instruction, no temperature
reasoning = client.chat.completions.create(
    model=REASONING,
    messages=[{"role": "user", "content": problem + goal}],
    reasoning_effort="low",  # remove if your provider does not support it
)
print("REASONING:\n", reasoning.choices[0].message.content)
usage = reasoning.usage
details = getattr(usage, "completion_tokens_details", None)
if details is not None and getattr(details, "reasoning_tokens", None) is not None:
    print("Hidden reasoning tokens:", details.reasoning_tokens)
```

A valid answer: Chen is only free from 11:00, and three meetings need Chen, but only two hours (11:00 and 12:00) remain. So it is impossible. The reasoning model usually spots this immediately and says so in one sentence. A standard model often produces a schedule that quietly puts Chen in a meeting at 10:00, or overlaps two meetings, even with step-by-step reasoning visible.

Notice the reasoning model prompt is shorter, not longer. It states the facts, the goal and the output format, and leaves the method to the model. The usage line shows the reasoning tokens you paid for, which helps when comparing cost.

## Common mistakes

- **Adding "think step by step" to a reasoning model.** It is redundant and can clutter the visible answer.
- **Using a reasoning model for everything.** Simple, high-volume tasks get slower and costlier with no benefit.
- **Sending unsupported parameters.** Some reasoning models reject `temperature` or `top_p`; the request fails.
- **Ignoring hidden token costs.** Check `usage` to see reasoning tokens, and set a sensible output limit.
- **Missing context.** More thinking cannot recover facts you forgot to include.

## Try it

Change the problem so Chen is free from 10:00 instead of 11:00. Run both models again.

Expected result: a valid schedule now exists, with all three Chen meetings at 10:00, 11:00 and 12:00, and Design review (Asha and Ben, no Chen) at 9:00. Check each line yourself: no person appears twice in the same hour, and no meeting with Chen is before 10:00.

## Recap

- Reasoning models think internally before answering; that thinking costs tokens and time.
- Prompt them with clear goals, context, constraints and format, not step-by-step instructions.
- Start zero-shot; use examples only to show output format.
- Choose reasoning models for hard, accuracy-critical multi-step problems; standard models for simple, fast, high-volume work.
- Skip chain-of-thought when the model already reasons, the task is simple, or output must be parsed.
