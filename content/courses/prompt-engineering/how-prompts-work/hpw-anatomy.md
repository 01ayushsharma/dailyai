## Why this matters

"Summarise this" and "Summarise this support ticket in three bullet points for a manager who has thirty seconds, keeping any order numbers" ask for the same thing, but only the second tells the model what a good answer looks like. Most weak results come from prompts that leave out something the writer knew but never said. A simple checklist catches those gaps before you blame the model.

## The idea

A good prompt usually has four parts. Think of briefing a smart colleague who has just joined and knows nothing about your project.

| Part | Question it answers | Example |
|---|---|---|
| **Task** | What should be done? | "Write a reply to this customer email." |
| **Context** | What background does the model need? | Who the customer is, the refund policy, the email itself. |
| **Constraints** | What are the rules and limits? | "Under 120 words. Do not promise a refund date. Friendly but not chatty." |
| **Format** | What should the output look like? | "Return only the email body, no subject line, no sign-off." |

Two optional extras often help:

- **Audience or role**: "You are writing for first-time investors" sets vocabulary and depth.
- **Examples**: one sample of a good answer (module 2 covers this properly).

Some habits make each part work better:

- **Be specific with numbers.** "Short" means different things to different people; "at most 3 sentences" does not.
- **Say what to do, not only what to avoid.** "Use plain words a teenager knows" works better than "don't be too technical".
- **Separate instructions from material.** Put pasted text inside clear markers such as `<email> ... </email>` or triple quotes, so the model knows where your instructions end and the data begins.
- **Give it a way out.** "If the email does not mention an order number, write `MISSING` instead of guessing." This reduces made-up details.
- **Put the main instruction where it cannot be missed.** For long prompts, state the task at the top and repeat the key requirement after the material.

## Example

The vague version:

```text
Reply to this customer.

hi my order 55120 came with a cracked mug, second time this happened!! what are you going to do
```

The four-part version, run side by side with the vague one:

```python
# anatomy_compare.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

email = "hi my order 55120 came with a cracked mug, second time this happened!! what are you going to do"

vague = f"Reply to this customer.\n\n{email}"

structured = f"""Task: Write a reply to the customer email below on behalf of Clayworks, a small pottery shop.

Context:
- Our policy: broken items are replaced free or refunded in full; the customer chooses.
- We ask for one photo of the damage to pass on to the courier.
- This customer says it is the second time, so acknowledge that specifically.

Constraints:
- 80 to 120 words.
- Warm and direct; one apology, not several.
- Do not promise a delivery date.
- Quote the order number exactly as written. If there is none, write [ORDER NUMBER].

Format: Only the email body. No subject line. End with "The Clayworks team".

<email>
{email}
</email>"""

for name, prompt in [("VAGUE", vague), ("STRUCTURED", structured)]:
    reply = client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}]
    ).choices[0].message.content
    print(f"--- {name} ({len(reply.split())} words) ---\n{reply}\n")
```

Typically the vague reply invents a policy ("we'll send a replacement within 3 days"), adds a subject line and a placeholder signature, and varies in length. The structured reply offers both options, asks for a photo, mentions order 55120 and the repeat problem, and stays in range. Nothing about the model changed; only the brief did.

Notice how each part earns its place. Without the policy in the context, the model has to invent one. Without the word range, length is left to chance. Without the format line, you get a subject line you must delete by hand. Without the fallback for a missing order number, the model may make one up.

## Common mistakes

- **Leaving context in your head.** The model cannot know your refund policy, your audience or your house style unless you write it down.
- **Conflicting constraints.** "Be detailed" plus "one sentence" forces the model to choose for you.
- **Vague size words.** Replace "brief", "short" and "a few" with numbers.
- **Instructions buried in the data.** If the rule sits in the middle of a pasted document, it may be treated as part of the document.
- **Asking for several unrelated tasks at once.** Split them, or number them and ask for numbered answers.

## Try it

Take this weak prompt: "Write a product description for our water bottle." Rewrite it with all four parts. Invent the details: material, size, price band, target buyer, word limit and format (for example a heading plus three bullets).

Expected result: running your version three times gives three descriptions that all mention your details, all fit the word limit and all use the same layout. If any run breaks a rule, make that constraint more specific and run again.

## Recap

- A strong prompt states the **task**, gives **context**, sets **constraints** and specifies the **format**.
- Use numbers instead of vague size words, and say what to do rather than only what to avoid.
- Wrap pasted material in clear markers so it is not confused with instructions.
- Give the model an explicit fallback for missing information to reduce invented details.
