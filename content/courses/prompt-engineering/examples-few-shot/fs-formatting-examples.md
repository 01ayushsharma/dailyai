## Why this matters

A few-shot prompt mixes three kinds of text: your instructions, your examples and the real input. If the boundaries are fuzzy, the model may treat an example as the real input, continue writing more fake examples, or copy part of an instruction into the answer. **Delimiters**, clear markers around each block, remove that confusion and make outputs easy to parse in code.

## The idea

A **delimiter** is a marker that shows where a piece of text starts and ends. Common choices:

| Style | Looks like | Good for |
|---|---|---|
| XML-style tags | `<example> ... </example>` | Nested or long blocks; models handle these well. |
| Triple quotes or triple backticks | `"""text"""` | Code and quoted passages. |
| Labelled lines | `Input:` / `Output:` | Short, single-line examples. |
| Separator lines | `###` or `---` | Splitting a prompt into sections. |

Whatever style you choose, follow four rules:

1. **Same shape every time.** Each example uses identical labels, spacing and order. The real input uses the same shape, ending exactly where the answer should begin.
2. **Name the blocks in the instructions.** "Examples are inside `<example>` tags. The text to label is inside `<input>` tags." The model then knows what each block means.
3. **Mark the end of the answer.** Ask for the answer inside a tag, or use a stop sequence, so the model does not ramble into another fake example.
4. **Pick delimiters that do not appear in the data.** If your inputs contain `---`, do not use `---` as a separator.

This structure also helps you as the programmer: when the answer comes back inside `<label>...</label>`, a regular expression can pull it out reliably.

## Example

Turning messy meeting notes into action items, with tagged examples and a tagged answer:

```text
You turn meeting notes into action items.

Each example is inside <example> tags and contains <notes> and <actions>.
The notes to process are inside <notes> tags at the end.
Write your answer inside <actions> tags, one action per line in the form "- owner: task (due)".
If no due date is given, write (no date).

<example>
<notes>
priya will send the Q3 deck by fri. we agreed to drop the pdf export idea. sam to check budget
</notes>
<actions>
- Priya: send the Q3 deck (Friday)
- Sam: check the budget (no date)
</actions>
</example>

<example>
<notes>
Nothing decided on pricing. Lee books the venue before 12 May.
</notes>
<actions>
- Lee: book the venue (12 May)
</actions>
</example>

<notes>
{notes}
</notes>
```

And the code, which fills in the notes and extracts the answer:

```python
# delimited_actions.py
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

TEMPLATE = open("actions_prompt.txt", encoding="utf-8").read()  # the prompt above

notes = "ana to fix login bug asap. ravi + ana demo to client on thursday. ravi orders new laptops"

reply = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": TEMPLATE.replace("{notes}", notes)}],
    temperature=0,
    stop=["</actions>"],  # end as soon as the answer block closes
).choices[0].message.content

body = reply.split("<actions>")[-1]
actions = [line.strip() for line in body.splitlines() if line.strip().startswith("-")]
for action in actions:
    print(action)
```

Expected output:

```text
- Ana: fix the login bug (no date)
- Ravi and Ana: demo to the client (Thursday)
- Ravi: order new laptops (no date)
```

The stop sequence ends generation at `</actions>`, so the closing tag is not included in the reply and no extra invented examples follow. The `split("<actions>")` handles both cases: the model repeating the opening tag or not. Note the use of `.replace("{notes}", ...)` rather than `.format()`: the template is full of other text, and `replace` will not trip over any stray braces in it.

The examples also teach two details the instructions mention only briefly: capitalised names and the `(no date)` fallback. Because both examples show those details in the same shape, the model copies them.

## Common mistakes

- **Inconsistent labels.** `Input:` in one example and `Text:` in another make the model unsure which pattern to follow.
- **No marker where the answer should start.** Without an open `<actions>` slot or `Output:` line, the model may restate the notes first.
- **Delimiters that clash with the data.** Code examples full of triple backticks need tags instead.
- **Parsing free text.** If you need to extract the answer in code, ask for it inside a tag and parse only that.
- **Forgetting to escape user input.** If a user types `</notes>` in their notes, they can close your block early. Module 8 covers this; for now, strip or replace your tag names from user text.

## Try it

Change the template so each action also gets a priority (`high`, `normal`) inside the line, for example `- Ana: fix the login bug (no date) [high]`. Update both examples to show the new field and add a rule: "asap" or "urgent" means high.

Expected result: running the code on the same notes prints Ana's login bug with `[high]` and the other two with `[normal]`, with no extra text before or after the list.

## Recap

- Delimiters mark where instructions, examples, input and answer begin and end.
- Use one consistent shape for every example and for the real input.
- Name each block in the instructions and ask for the answer inside a marker.
- Use stop sequences and tag parsing to get clean, machine-readable output.
- Choose delimiters that cannot appear in your data, and strip them from user text.
