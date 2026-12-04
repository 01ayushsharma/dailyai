## Why this matters

Chat assistants feel like they remember, but you learned in module 1 that every API call starts from zero. Memory is whatever your code puts back into the prompt. Send the full history every time and long conversations eventually overflow the context window and get expensive; drop old messages and the assistant forgets the user's name and preferences. **Conversation summarisation** and simple **memory stores** give you a middle path.

## The idea

There are three common memory strategies, often combined:

| Strategy | How it works | Good for | Weakness |
|---|---|---|---|
| **Sliding window** | Keep only the last N turns. | Short chats, simple bots. | Forgets anything older. |
| **Running summary** | When history grows past a limit, ask the model to summarise older turns into a short paragraph; keep that summary plus the recent turns. | Long conversations. | Summaries can drop or distort details. |
| **Fact memory** | Extract durable facts ("name: Riya", "allergic to peanuts") into a store and include them in every prompt. | Preferences and profile data across sessions. | Needs rules for what to store and when to update. |

A typical layout for each call:

```text
[system]  rules
[system]  Known facts about the user: ...          <- fact memory
[system]  Summary of earlier conversation: ...     <- running summary
[user/assistant] last 6 turns, word for word        <- sliding window
[user]    new message
```

Writing a good **summarisation prompt** matters, because the summary replaces the original. Tell it:

- **What to keep**: decisions, open questions, names, numbers, dates, user preferences, commitments the assistant made.
- **What to drop**: greetings, small talk, repeated explanations.
- **How to merge**: "Update the existing summary with the new turns; keep facts that are still true; replace facts that changed."
- **A length cap** in words, so it stays inside its budget.

Two privacy rules: store only what the feature needs, and let users see and delete what is remembered. A memory of sensitive details is a liability if it leaks.

## Example

A chat loop with a sliding window plus a running summary that updates when the history gets long:

```python
# memory_summary.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

SYSTEM = "You are a friendly travel-planning assistant. Keep replies under 80 words."
KEEP_TURNS = 4          # recent messages kept word for word
SUMMARISE_AFTER = 8     # summarise when history is longer than this

summary = ""
history: list[dict] = []


def update_summary(old_summary: str, turns: list[dict]) -> str:
    transcript = "\n".join(f"{m['role']}: {m['content']}" for m in turns)
    prompt = f"""Update the conversation summary with the new turns.
Keep: the user's name, destination, dates, budget, preferences, decisions made and open questions.
Drop: greetings and small talk. If a fact changed, keep only the new value.
Write at most 80 words as short bullet points.

<current_summary>
{old_summary or "(empty)"}
</current_summary>

<new_turns>
{transcript}
</new_turns>"""
    return client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0
    ).choices[0].message.content.strip()


def chat(user_text: str) -> str:
    global summary, history
    history.append({"role": "user", "content": user_text})

    if len(history) > SUMMARISE_AFTER:
        old, history = history[:-KEEP_TURNS], history[-KEEP_TURNS:]
        summary = update_summary(summary, old)

    messages = [{"role": "system", "content": SYSTEM}]
    if summary:
        messages.append({"role": "system", "content": f"Summary of earlier conversation:\n{summary}"})
    messages += history

    reply = client.chat.completions.create(model=MODEL, messages=messages, temperature=0.5)
    text = reply.choices[0].message.content
    history.append({"role": "assistant", "content": text})
    return text


script = [
    "Hi, I'm Riya. I want to plan a trip to Kerala.",
    "Probably 5 days in December. Budget around Rs 40,000 for two people.",
    "We love food and quiet places, not big crowds.",
    "Actually make it 6 days, we got an extra day off.",
    "What about a houseboat night?",
    "Is Munnar too crowded in December?",
    "OK, and what's my budget again, and how many days?",
]
for line in script:
    print("USER:", line)
    print("BOT: ", chat(line), "\n")

print("FINAL SUMMARY:\n", summary)
```

Expected behaviour: after the fifth user message the history passes 8 messages and older turns are folded into the summary. The last question can then only be answered from the summary, and a good run replies with **6 days** (the updated value) and **Rs 40,000 for two people**. The final summary looks something like:

```text
- User: Riya, planning a trip to Kerala for two.
- Dates: December, 6 days (changed from 5).
- Budget: about Rs 40,000 total.
- Preferences: food, quiet places, avoid crowds.
- Discussed: houseboat night; open question about Munnar crowds.
```

If the bot answers 5 days, the summary kept the old value. Tighten the "if a fact changed" instruction, or add a fact-memory field for trip length that your code overwrites.

## Common mistakes

- **Resending the full history forever.** Costs grow with every turn until the window overflows.
- **Summaries with no instructions.** Generic summaries keep the chit-chat and drop the budget.
- **Summarising the most recent turns.** Keep the latest turns word for word; summarise older ones.
- **Never updating changed facts.** Ask explicitly for new values to replace old ones.
- **Storing everything.** Keep only what the feature needs and let users delete it.

## Try it

Add fact memory: a dictionary `facts` with keys `name`, `days` and `budget`. After each user message, call the model with JSON mode to return any of those keys mentioned in the message (or `{}`), merge them into `facts`, and add them as a system message on every call.

Expected result: after the script, `facts` is `{"name": "Riya", "days": 6, "budget": "Rs 40,000"}` (the budget may be a number if you ask for one), and the last answer is correct even if you set `SUMMARISE_AFTER = 2`, because the key facts no longer depend on the summary.

## Recap

- Memory is what your code puts back into the prompt; the model itself remembers nothing.
- Combine a sliding window of recent turns with a running summary of older ones.
- Tell the summariser exactly what to keep, what to drop and how to handle changed facts.
- Use a small fact store for durable details such as names and preferences.
- Remember only what you need, and let users see and delete it.
