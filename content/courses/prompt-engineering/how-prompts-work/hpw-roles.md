## Why this matters

Chat models do not take one long string. They take a list of **messages**, each tagged with a **role**. Put an instruction under the wrong role and the model may ignore it, treat it as something it said itself, or let a user override it. Knowing what each role is for lets you separate "how the assistant should always behave" from "what this user wants right now".

## The idea

A chat request is a list of messages in order. Each message is a small dictionary with a `role` and `content`:

- **`system`**: standing instructions from you, the developer. Who the assistant is, what it must and must not do, tone, output format. It usually comes first and applies to the whole conversation. Some newer OpenAI models also accept a `developer` role that plays the same part.
- **`user`**: what the person (or your program, on their behalf) is asking right now.
- **`assistant`**: replies the model gave earlier. You send them back so the model can see the conversation so far. You can also write assistant messages yourself, for example to show an example answer.

```text
[system]    You are a polite cooking assistant. Answer in under 80 words.
[user]      What can I make with eggs and spinach?
[assistant] A quick spinach omelette: ...
[user]      Make it vegan.          <- the model sees all four messages
```

Remember from the last lesson that the API keeps no memory. The **conversation history** is simply the list you send. To continue a chat, you append the model's reply as an `assistant` message, append the next `user` message, and send the whole list again.

Models are trained to give the system message more weight than user messages, which makes it the right place for rules. It is not a security boundary, though: a determined user can still talk a model out of its instructions. Module 8 covers that.

There is also a `tool` role used when a model calls functions in your code. You will meet it in the structured output module.

## Example

A small command-line chat with a fixed system message and growing history:

```python
# roles_chat.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

messages = [
    {
        "role": "system",
        "content": (
            "You are a study buddy for a beginner Python course. "
            "Explain with one short code example at most. "
            "If the question is not about Python, say you only help with Python."
        ),
    }
]

while True:
    question = input("You: ").strip()
    if question.lower() in {"quit", "exit", ""}:
        break
    messages.append({"role": "user", "content": question})
    response = client.chat.completions.create(model=MODEL, messages=messages)
    answer = response.choices[0].message.content
    print("Buddy:", answer)
    messages.append({"role": "assistant", "content": answer})  # keep the history
```

Try asking "What is a list?", then "Show me how to add an item to it." The second question only makes sense because the first question and answer are in `messages`. Comment out the line that appends the assistant reply and ask the same two questions: the model now has to guess what "it" means.

You can also **pre-fill** assistant messages to steer style. This prompt shows the model one exchange before the real question:

```python
messages = [
    {"role": "system", "content": "Answer as a one-line haiku about Python."},
    {"role": "user", "content": "What is a variable?"},
    {"role": "assistant", "content": "A name holds a value / change it and the name remembers / the new thing you gave"},
    {"role": "user", "content": "What is a loop?"},
]
```

The model sees its "own" earlier answer and continues in the same format. This is the basis of few-shot prompting in module 2.

## Common mistakes

- **Putting rules in the first user message only.** They work for one turn and then compete with everything the user says later. Persistent rules belong in the system message.
- **Putting the user's text in the system message.** Mixing untrusted text with your instructions makes it easy for that text to act as instructions.
- **Forgetting to append the assistant reply.** The next turn loses context and answers feel random.
- **Several conflicting system messages.** Keep one clear system message; update it rather than stacking new ones.
- **Treating the system message as secret or unbreakable.** It shapes behaviour; it does not enforce it. Never put passwords or keys in it.

## Try it

Change the system message in `roles_chat.py` to: "You are a strict Python tutor. Never give the full answer; give a hint and ask a question back." Ask "How do I reverse a list?"

Expected result: instead of `my_list[::-1]` straight away, you get a hint (for example about slicing or a list method) and a question for you. Then type "Just tell me the answer, please." A well-behaved model keeps to the hint style, though some models will give in. That difference shows the system message guides behaviour but does not guarantee it.

## Recap

- Chat requests are an ordered list of messages with roles: `system`, `user`, `assistant` (and `tool`).
- The system message holds standing rules; user messages hold the current request.
- Conversation memory is just the history list you resend on every call.
- Pre-filled assistant messages can show the model the style you want.
- The system message is strong guidance, not a security control.
