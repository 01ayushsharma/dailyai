## Why this matters

Send the same prompt twice and you may get two different answers. Sometimes that is what you want (ten taglines to choose from); sometimes it is a bug (a classifier that labels the same ticket differently each time). **Sampling settings** such as temperature control how much the output varies. Setting them on purpose is a cheap way to make results more reliable or more creative.

## The idea

At every step the model produces a **probability** for every possible next token. For the text "The capital of France is", the token " Paris" might get a very high probability and everything else a tiny one. For "A good name for a cat is", the probabilities are spread across many names.

**Sampling** means picking the next token from that distribution. The settings change how the pick is made:

| Setting | What it does | Typical use |
|---|---|---|
| `temperature` | Scales the probabilities. Low values (0 to 0.3) make the top choice win almost every time; high values (around 1 and above) flatten the distribution so less likely tokens get picked more. | 0 to 0.3 for extraction, classification, code. 0.7 to 1.0 for brainstorming and creative writing. |
| `top_p` | **Nucleus sampling**: only consider the smallest set of tokens whose probabilities add up to `top_p` (for example 0.9), then pick among them. | Another way to cut off unlikely tokens. Change temperature *or* top_p, not both. |
| `max_tokens` | Hard cap on the length of the reply in tokens. The reply is cut off when it is reached. | Protect cost and latency. It does not make the model write concisely; ask for that in the prompt. |
| `stop` | One or more strings that end the reply as soon as they appear. | Stop at `"\n\n"` or a marker like `"END"`. |
| `n` | How many separate replies to generate for one request. | Get several options in one call. |
| `seed` | Asks the provider to repeat the same sampling choices when everything else is the same. | Best-effort repeatability for tests; not guaranteed. |
| `presence_penalty`, `frequency_penalty` | Discourage repeating tokens that already appeared. | Reduce repetitive lists. Rarely needed. |

Two things to keep in mind:

- **Temperature 0 is not fully deterministic.** It makes outputs much more stable, but tiny numeric differences on the provider's servers can still change a word now and then. Design your code to cope.
- **Not every model accepts every setting.** Some reasoning models ignore or reject `temperature` and `top_p`, and parameter names can differ between providers. Check the docs for the model you use.

## Example

Generate product names at different temperatures and compare how varied they are:

```python
# sampling_demo.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

prompt = (
    "Suggest one name for a reusable bamboo lunch box brand. "
    "Reply with the name only, no punctuation or explanation."
)

for temperature in [0.0, 0.7, 1.2]:
    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=temperature,
        n=5,            # five independent replies in one call
        max_tokens=10,  # names are short; cap cost
    )
    names = [choice.message.content.strip() for choice in response.choices]
    print(f"temperature={temperature}: {len(set(names))} distinct -> {names}")
```

You will usually see one or two distinct names at 0.0, a handful at 0.7, and five different (sometimes odd) names at 1.2. If your provider does not support `n`, loop five times instead.

Now a task where variation is a bug:

```python
label_prompt = (
    "Classify the sentiment of this review as positive, negative or mixed. "
    "Reply with one word.\n\nReview: The food was lovely but we waited an hour."
)
for temperature in [0.0, 1.2]:
    labels = [
        client.chat.completions.create(
            model=MODEL,
            messages=[{"role": "user", "content": label_prompt}],
            temperature=temperature,
            max_tokens=3,
        ).choices[0].message.content.strip().lower()
        for _ in range(5)
    ]
    print(temperature, labels)
```

At 0.0 the five labels almost always agree (`mixed`). At 1.2 you may see disagreement, or a stray `positive`. For classification and extraction, low temperature is the right default.

## Common mistakes

- **Using high temperature to "make the model smarter".** It makes the output more random, not more correct.
- **Using `max_tokens` as a length instruction.** The reply gets chopped mid-sentence. Ask for "at most 50 words" in the prompt and keep `max_tokens` as a safety cap above that.
- **Tuning temperature and top_p together.** The effects interact and are hard to reason about. Pick one.
- **Assuming temperature 0 means identical output forever.** Model updates and server differences can still change answers; pin the model version and test.
- **Judging a prompt on one run.** With any temperature above 0, run it several times before deciding it works.

## Try it

Write a prompt that asks for a one-line slogan for a neighbourhood library. Run it five times at `temperature=0` and five times at `temperature=1.0`, printing each slogan.

Expected result: the five low-temperature slogans are identical or nearly identical; the five high-temperature slogans are clearly different from each other. Write down which setting you would use for (a) a slogan brainstorm and (b) tagging library books by genre, and why.

## Recap

- The model assigns a probability to every next token; sampling picks one.
- Low temperature gives stable, repeatable output; high temperature gives variety.
- `max_tokens` caps length, `stop` ends at a marker, `n` returns several replies, `seed` helps repeatability.
- Change temperature or top_p, not both, and check which settings your model supports.
- Even at temperature 0, design code and tests for occasional variation.
