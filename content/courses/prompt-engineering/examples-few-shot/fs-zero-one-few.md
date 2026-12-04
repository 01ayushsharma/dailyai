## Why this matters

Some tasks are hard to describe but easy to show. "Write the product label in our house style" could take a paragraph of rules, or one good example. Giving the model examples inside the prompt is one of the most dependable ways to get the format, tone and labels you want, without training anything.

## The idea

The terms describe how many worked examples the prompt contains:

- **Zero-shot**: instructions only, no examples. "Classify this review as positive, negative or mixed."
- **One-shot**: instructions plus one example of an input and the correct output.
- **Few-shot**: instructions plus several examples, usually two to eight.

An **example** (also called a **shot** or **demonstration**) is a pair: an input like the real one, and the exact output you want for it. The model picks up the pattern from the pairs and continues it for the new input. This is called **in-context learning**: the model is not retrained; it simply uses the examples in the prompt as a guide for this one call.

```text
Instructions
Example 1:  input -> output
Example 2:  input -> output
Example 3:  input -> output
Real input  -> ?            <- the model continues the pattern
```

When does each fit?

| Approach | Use when | Cost |
|---|---|---|
| Zero-shot | The task is common and easy to describe (translate, summarise, fix grammar). | Smallest prompt. |
| One-shot | You mainly need a specific **format** or tone. | Small. |
| Few-shot | Labels are subtle, the format is unusual, or the model keeps misreading the task. | More tokens on every call. |

A good habit: **start zero-shot**, look at the failures, and add examples that target those failures. Examples are not free; every one is sent with every request, so they add cost and latency.

With chat models you can write examples in two ways: as text inside one user message, or as alternating `user` and `assistant` messages before the real question. Both work. The message-pair style makes the boundaries very clear to the model.

## Example

A support team wants a short "next action" line for each ticket in a fixed style. Zero-shot first, then few-shot with message pairs:

```python
# few_shot_actions.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

SYSTEM = "You write the next action for a support ticket as one line: VERB + object + owner in brackets."

ticket = "Customer says the invoice PDF shows last month's address even after updating it."

zero_shot = [
    {"role": "system", "content": SYSTEM},
    {"role": "user", "content": ticket},
]

few_shot = [
    {"role": "system", "content": SYSTEM},
    {"role": "user", "content": "App crashes when uploading a photo larger than 10 MB on Android."},
    {"role": "assistant", "content": "Reproduce large-photo upload crash on Android [mobile team]"},
    {"role": "user", "content": "Customer was charged twice for the March subscription."},
    {"role": "assistant", "content": "Refund duplicate March charge [billing]"},
    {"role": "user", "content": "User cannot find where to change their notification settings."},
    {"role": "assistant", "content": "Send settings help article link [support]"},
    {"role": "user", "content": ticket},
]

for name, messages in [("zero-shot", zero_shot), ("few-shot", few_shot)]:
    reply = client.chat.completions.create(
        model=MODEL, messages=messages, temperature=0
    ).choices[0].message.content
    print(f"{name}: {reply}")
```

A typical result:

```text
zero-shot: Investigate the invoice address issue - Owner: Billing Team. The customer reports that...
few-shot: Fix stale address on invoice PDF [billing]
```

The instruction alone was clear, yet the zero-shot answer drifted in length and layout. Three examples pinned down the exact shape: a short imperative verb, a compact object, a lowercase owner in square brackets.

The same examples written as plain text in one prompt also work:

```text
Write the next action for each ticket as one line.

Ticket: App crashes when uploading a photo larger than 10 MB on Android.
Action: Reproduce large-photo upload crash on Android [mobile team]

Ticket: Customer was charged twice for the March subscription.
Action: Refund duplicate March charge [billing]

Ticket: Customer says the invoice PDF shows last month's address even after updating it.
Action:
```

Ending with `Action:` invites the model to fill in exactly that slot.

## Common mistakes

- **Jumping straight to ten examples.** Start with zero, add one or two that fix observed failures, and stop when results are good.
- **Examples that disagree with the instructions.** If the rules say "one line" but an example has two, the model often follows the example.
- **Examples that are too easy.** If every example is obvious, the model learns nothing about the tricky cases you actually get wrong.
- **Copying real customer data into examples.** Examples are sent on every call. Write realistic but invented ones.
- **Forgetting the cost.** Ten long examples can be larger than the real input. Keep them short.

## Try it

Write a zero-shot prompt that turns a recipe name into a cheerful five-word social media caption. Run it on "lemon rice", "paneer tikka" and "banana bread". Then add two examples in the style you actually want, for example `masala dosa -> Crispy, golden, ready, dig in!`, and run the same three again.

Expected result: the zero-shot captions vary in length and often include hashtags or emojis; the few-shot captions all have five words and copy the punctuation and rhythm of your examples.

## Recap

- Zero-shot gives only instructions; one-shot and few-shot add worked input/output examples.
- Examples teach format, tone and subtle labels through **in-context learning**, without retraining.
- Start zero-shot and add examples that target real failures.
- Examples can be text in one prompt or alternating user/assistant messages.
- Every example costs tokens on every call, so keep them short and purposeful.
