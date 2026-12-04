## Why this matters

Two prompts can contain exactly the same text in a different order and give different answers. Models do not pay equal attention to every part of a long context. Researchers studying long-context models have reported a **"lost in the middle"** effect: information placed in the middle of a long prompt is often used less reliably than information near the start or the end. If your key fact or instruction lands in the middle of 30 pasted documents, the model may miss it.

## The idea

A widely cited study ("Lost in the Middle: How Language Models Use Long Contexts", Liu and colleagues, 2023) placed the one document containing an answer at different positions among many distractor documents. Accuracy was typically highest when the relevant document was at the beginning or end, and lower in the middle. Newer models handle long contexts better, but position effects have not disappeared, and they are easy to test on your own data.

Practical ordering rules:

1. **Instructions at the edges.** State the task near the top. For long prompts, repeat the key instruction and the question **after** the material, right before the model answers.
2. **Material in the middle, clearly wrapped.** Put documents inside tags (`<doc id="3">...</doc>`) so the model knows where they start and stop.
3. **Most relevant first (or last).** If you rank documents by relevance, place the best ones at the start of the material block, and consider putting the single best one last as well, near the question.
4. **Fewer, better documents.** Five relevant chunks beat thirty mixed ones. Cutting distractors helps more than clever ordering.
5. **Stable layout.** Keep the same order of sections on every call (system rules, then examples, then documents, then question). Consistency makes behaviour predictable and, with some providers, lets repeated prefixes be cached for lower cost.

A good long-prompt layout:

```text
[system] role, rules, output format
[user]
  Task: answer the question using only the documents.
  <documents>
    <doc id="1"> most relevant </doc>
    <doc id="2"> ... </doc>
    ...
  </documents>
  Question: ...          <- repeated near the end
  Remember: cite doc ids; say "not in the documents" if the answer is missing.
```

## Example

A small experiment you can run: hide one fact among many distractor documents at different positions and measure how often the model finds it.

```python
# lost_in_middle.py
import os
import random
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")
random.seed(7)

FACT = "The spare key for the community hall is kept in the blue box behind the reception desk."
QUESTION = "Where is the spare key for the community hall kept?"
DISTRACTORS = [
    f"Notice {i}: The {random.choice(['garden', 'library', 'gym', 'kitchen'])} "
    f"is {random.choice(['cleaned', 'inspected', 'repainted'])} every "
    f"{random.choice(['Monday', 'Thursday', 'month', 'quarter'])}. " + "Residents should note this. " * 15
    for i in range(40)
]


def ask(fact_position: int, question_last: bool) -> bool:
    docs = DISTRACTORS.copy()
    docs.insert(fact_position, FACT)
    body = "\n".join(f'<doc id="{i}">{d}</doc>' for i, d in enumerate(docs))
    if question_last:
        prompt = f"Answer using only the documents.\n<documents>\n{body}\n</documents>\nQuestion: {QUESTION}"
    else:
        prompt = f"Question: {QUESTION}\nAnswer using only the documents.\n<documents>\n{body}\n</documents>"
    reply = client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0, max_tokens=60
    ).choices[0].message.content.lower()
    return "blue box" in reply


for question_last in (False, True):
    results = {pos: ask(pos, question_last) for pos in (0, 10, 20, 30, 40)}
    label = "question at end  " if question_last else "question at start"
    print(label, {pos: "found" if ok else "MISSED" for pos, ok in results.items()})
```

Possible output:

```text
question at start {0: 'found', 10: 'found', 20: 'MISSED', 30: 'found', 40: 'found'}
question at end   {0: 'found', 10: 'found', 20: 'found', 30: 'found', 40: 'found'}
```

Your results depend on the model and the context length; strong models may find the fact everywhere at this size. Increase the number of distractors (for example to 200) to make the effect more likely to show. The method is the useful part: fix everything except position, then measure. Run each setting several times if results are borderline.

Notice the second setting, which puts the question after the documents. Keeping the question close to where the model starts writing is one of the cheapest improvements for long prompts.

## Common mistakes

- **Question at the top, then 20 pages of material.** Repeat the question and key rules at the end.
- **Burying a critical rule in the middle of a document dump.** Rules belong in the system message or at the edges.
- **Trusting position tricks over relevance.** Removing distractors beats reordering them.
- **Changing the layout on every call.** A consistent order is easier to test and debug.
- **Assuming a long window means every token gets equal attention.** Test with your own documents and lengths.

## Try it

Run the experiment with 150 distractors and with the question only at the start. Then add one line after the documents: "Reminder: answer the question at the top using only the documents." Run again.

Expected result: with 150 distractors and the question only at the start, at least one middle position is more likely to be missed than the edges (though strong models may still find all of them). Adding the reminder at the end should recover most or all misses. Record the results as a small table of position against found or missed.

## Recap

- Models often use information at the start and end of long contexts more reliably than the middle.
- Put instructions at the edges and repeat the question after long material.
- Wrap documents in tags, put the most relevant first, and cut distractors.
- Keep a consistent prompt layout across calls.
- Measure position effects on your own data instead of assuming.
