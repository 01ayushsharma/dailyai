## Why this matters

Examples are powerful because models copy them closely. That is also their danger. The model can copy the wrong things: the length of your examples, their topic, the most frequent label, or a quirk you never meant to teach. Knowing the common failure modes helps you notice when examples are making results worse, and when to remove them.

## The idea

Five ways examples can hurt:

1. **Label bias (majority label).** If four of your five examples are `positive`, the model leans towards `positive` for unclear inputs.
2. **Recency bias.** The label of the last example gets extra pull. If the last example is `negative`, borderline inputs drift negative.
3. **Surface copying (overfitting to examples).** The model copies length, wording, structure or even specific details. Show two-sentence summaries and every summary becomes two sentences, even for a long report. Show examples about shoes and the model may mention shoes in an answer about kettles.
4. **Narrowing creativity.** For open-ended tasks such as brainstorming, examples pull answers towards variations of the examples instead of new ideas.
5. **Conflicting signals.** When an example disagrees with the instructions, the example often wins. A wrong example quietly overrides a correct rule.

How to spot them: run the prompt on a **small test set** (inputs with known right answers, kept separate from your examples) with and without the examples, and compare. If the label counts in your outputs mirror the label counts in your examples, you have label bias. If outputs reuse example phrases word for word, you have surface copying.

How to fix them:

- **Balance and shuffle** labels across examples, and vary which label comes last.
- **Vary surface features**: different lengths, topics and phrasings, so the only thing in common is the pattern you want.
- **Describe instead of show** when examples over-steer: a clear rule ("one sentence per key point") can replace an example.
- **Use placeholders** for open-ended tasks: show the structure with `[benefit]` and `[feature]` slots instead of filled-in text.
- **Drop the examples.** Modern models handle many tasks well zero-shot. If a test shows examples do not help, remove them and save the tokens.

## Example

An experiment that measures label bias. The same five unclear reviews are classified with balanced examples and with skewed ones:

```python
# example_bias.py
import os
from collections import Counter
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

SYSTEM = "Label the review as positive or negative. Reply with one word."

SKEWED = [
    ("Loved it.", "positive"), ("Works great.", "positive"),
    ("Perfect gift.", "positive"), ("Five stars.", "positive"),
    ("Broke on day one.", "negative"),
]
BALANCED = [
    ("Loved it.", "positive"), ("Broke on day one.", "negative"),
    ("Works great.", "positive"), ("Would not buy again.", "negative"),
]

UNCLEAR = [
    "It does the job, I suppose.",
    "Fine for the price, nothing special.",
    "Took a while to get used to.",
    "Not what I expected.",
    "My son uses it sometimes.",
]


def run(examples):
    labels = []
    for review in UNCLEAR:
        messages = [{"role": "system", "content": SYSTEM}]
        for text, label in examples:
            messages += [{"role": "user", "content": text}, {"role": "assistant", "content": label}]
        messages.append({"role": "user", "content": review})
        reply = client.chat.completions.create(
            model=MODEL, messages=messages, temperature=0, max_tokens=2
        ).choices[0].message.content.strip().lower()
        labels.append(reply)
    return Counter(labels)


print("skewed:  ", run(SKEWED))
print("balanced:", run(BALANCED))
```

A typical run:

```text
skewed:   Counter({'positive': 4, 'negative': 1})
balanced: Counter({'negative': 3, 'positive': 2})
```

Your numbers will differ by model, and a strong model may resist the skew. The point is the method: change only the examples, keep the inputs fixed, and see whether the outputs move. If they move with the example distribution rather than with the reviews, the examples are steering more than they should. The real fix here is also visible in the task: these reviews are genuinely unclear, so the label set needs a `neutral` option, which no amount of example tuning provides.

Surface copying shows up just as easily. Ask for summaries of a long article with two examples that are both exactly 12 words, and count the words of the result: it will usually land close to 12 regardless of the article.

## Common mistakes

- **Assuming more examples are always better.** Past a few, extra examples add cost and can add bias.
- **Testing on the examples.** Results look perfect and tell you nothing. Always test on separate inputs.
- **Fixing bias with more of the same label.** Rebalance instead.
- **Using examples for creative tasks.** Ten brainstormed ideas will cluster around your two examples. Use a structure template or no examples.
- **Never re-checking after a model upgrade.** A newer model may no longer need the examples, or may react to them differently.

## Try it

Write a prompt that asks for five name ideas for a running club. Run it three ways: zero-shot, with two examples that both follow the pattern "The [Place] Pacers", and with a structural hint only ("mix of puns, place names and motivating words").

Expected result: the two-example version returns mostly "The ... Pacers"-style names (surface copying); the zero-shot and structural-hint versions return more varied names. Note which version you would ship.

## Recap

- Examples can introduce label bias, recency bias, surface copying and narrower creativity.
- Measure: same test inputs, different example sets, compare the outputs.
- Balance and vary examples; describe rules instead of showing when examples over-steer.
- For open-ended tasks, prefer structure hints or zero-shot.
- If examples do not improve a test result, remove them.
