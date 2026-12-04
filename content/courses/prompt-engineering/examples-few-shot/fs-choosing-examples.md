## Why this matters

Few-shot prompts are only as good as their examples. Three examples that all look alike teach the model a narrow pattern; three well-chosen ones teach it the edges of the task. The order matters too: models tend to lean on the examples they saw most recently. A few minutes spent choosing and ordering examples often fixes more errors than rewriting the instructions.

## The idea

Choose examples with four properties in mind:

1. **Representative.** They look like real inputs: same length, same messiness, same language. If real reviews have typos and slang, so should your examples.
2. **Diverse.** Cover the different kinds of input and every output label. For a three-label classifier, show each label at least once.
3. **Targeted at hard cases.** Include the inputs the model gets wrong without help: the sarcastic review, the ticket that mentions two problems, the borderline case between two labels.
4. **Correct and consistent.** Every example output must be exactly what you want, in exactly the same format. One sloppy example teaches sloppiness.

Then order them:

- **Mix the labels.** If all `positive` examples come first and all `negative` last, the model may favour the label it saw last. Interleave them.
- **Put the most similar example near the end.** Models give extra weight to recent context, so the closest example right before the real input helps most.
- **Avoid a pattern in the labels.** An order like positive, negative, positive, negative can lead the model to "continue the sequence".

When you have many candidate examples (say, fifty labelled tickets), you do not need to send them all. **Dynamic example selection** picks the few most similar to the current input each time. The simple version uses word overlap; production systems use embeddings (numeric vectors that capture meaning, covered in the context module). Either way, the model sees the examples most relevant to the case in front of it.

## Example

A pool of labelled examples and a function that picks the three most similar by word overlap, ordered so the closest is last:

```python
# choose_examples.py
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

POOL = [
    ("Delivery was fast and the jacket fits perfectly.", "positive"),
    ("Arrived torn. Asked for a refund, still waiting.", "negative"),
    ("Great price, but the zip broke after a week.", "mixed"),
    ("Oh fantastic, another parcel left in the rain. Love that.", "negative"),
    ("Colour is lovely though the sleeves are a bit long.", "mixed"),
    ("Exactly as pictured, would buy again.", "positive"),
    ("Customer service was kind but the shoes never arrived.", "mixed"),
]


def words(text: str) -> set[str]:
    return set(re.findall(r"[a-z']+", text.lower()))


def pick_examples(text: str, k: int = 3) -> list[tuple[str, str]]:
    scored = sorted(POOL, key=lambda ex: len(words(ex[0]) & words(text)))
    return scored[-k:]  # most similar example ends up last


def classify(text: str) -> str:
    messages = [{
        "role": "system",
        "content": "Label the product review as positive, negative or mixed. "
                   "Sarcasm counts as negative. Reply with the label only.",
    }]
    for example_text, label in pick_examples(text):
        messages.append({"role": "user", "content": example_text})
        messages.append({"role": "assistant", "content": label})
    messages.append({"role": "user", "content": text})
    return client.chat.completions.create(
        model=MODEL, messages=messages, temperature=0, max_tokens=3
    ).choices[0].message.content.strip()


for review in [
    "Oh brilliant, the parcel arrived soaked. Just great.",
    "Nice fabric, but the buttons fell off after one wash.",
]:
    print(classify(review), "<-", review)
```

Expected output:

```text
negative <- Oh brilliant, the parcel arrived soaked. Just great.
mixed <- Nice fabric, but the buttons fell off after one wash.
```

For the sarcastic review, the overlap picker pulls in the sarcastic "parcel left in the rain" example, which is exactly the hard case the model needs to see. The pool deliberately includes sarcasm and several `mixed` reviews because those are where zero-shot prompts usually slip.

Word overlap is crude: "parcel" and "package" do not match. It is still a useful first step, and you can swap the `pick_examples` function for an embedding search later without changing anything else.

## Common mistakes

- **All examples from one label.** The model then over-predicts that label. Cover every label.
- **Only clean, textbook inputs.** Real inputs are messy; examples should be too.
- **Grouping examples by label.** Interleave them so position does not hint at the answer.
- **Never checking the examples themselves.** A wrong label in an example spreads to every call. Review each one.
- **Using the test cases as examples.** If the exact input you test with is also an example, the test proves nothing. Keep separate sets.

## Try it

Add three new reviews to `POOL`: one about delivery that is purely positive, one that is sarcastic about customer service, and one that mentions only the price neutrally. Decide which label the neutral one should have and add that rule to the system message. Then classify "Wow, a whole two weeks to answer my email. Impressive."

Expected result: the picker includes your sarcastic customer-service example last, and the label is `negative`. Print `pick_examples(...)` to confirm which examples were chosen.

## Recap

- Good examples are representative, diverse, focused on hard cases, and perfectly consistent.
- Cover every label, interleave labels, and put the most similar example last.
- Dynamic selection picks the most relevant examples per input from a larger pool.
- Keep examples separate from the cases you use to test the prompt.
