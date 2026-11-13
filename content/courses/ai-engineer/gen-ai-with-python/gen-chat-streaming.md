A chatbot needs two things a single API call does not give you: memory of the conversation and a reply that appears as it is written. In this lesson you will keep chat history in a list, stop it growing past your token budget, and stream responses token by token with `stream=True`.

## Memory is just a list of messages

As you saw earlier, the model is stateless. To hold a conversation, your code keeps every message and sends the full list on each call. The assistant's reply must be appended too, otherwise the model will not know what it said a moment ago.

```python
from openai import OpenAI
MODEL = "gpt-4o-mini"   # check your provider's current model list
client = OpenAI()
history = [{"role": "system", "content": "You are a friendly Python tutor. Be brief."}]
def chat(user_text: str) -> str:
    history.append({"role": "user", "content": user_text})
    reply = client.chat.completions.create(model=MODEL, messages=history)
    answer = reply.choices[0].message.content
    history.append({"role": "assistant", "content": answer})
    return answer

chat("My name is Priya."); print(chat("What is my name?"))   # -> e.g. Your name is Priya.
```

In a real app, wrap this in a class with `history` as an attribute, so each user gets an independent conversation.

## Keeping history within budget

Because the whole history is resent every turn, cost and latency grow with each message, and eventually you hit the context window. Common strategies:

| Strategy | How it works | Trade-off |
| --- | --- | --- |
| Sliding window | keep the system message plus the last N messages | simple, but forgets early facts |
| Token budget | drop the oldest turns until the total fits a limit | precise, needs token counting |
| Summarisation | ask the model to summarise old turns into one message | keeps key facts, costs an extra call |
| Retrieval | store old turns and fetch only relevant ones | scales well, more moving parts |

A token budget is a good default. Always keep the system message, and drop whole user/assistant pairs rather than single messages so the conversation still makes sense:

```python
import tiktoken
enc = tiktoken.get_encoding("o200k_base")

def trim(messages: list[dict], budget: int = 3000) -> list[dict]:
    system, rest = messages[:1], messages[1:]
    while rest and sum(len(enc.encode(m["content"])) for m in system + rest) > budget:
        rest = rest[2:]   # drop the oldest user/assistant pair
    return system + rest
```

## Streaming responses

Without streaming, the user stares at a blank screen until the whole answer is ready. With `stream=True`, the API sends small chunks as they are generated, and each chunk carries a fragment of text in `delta.content`:

```python
stream = client.chat.completions.create(model=MODEL, messages=history, stream=True)
parts = []
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
        parts.append(chunk.choices[0].delta.content)
history.append({"role": "assistant", "content": "".join(parts)})
```

Streaming does not make the full answer arrive sooner, but the first words appear almost immediately, which makes an app feel far more responsive. The same code works with Gemini, Grok and DeepSeek through their OpenAI-compatible endpoints.

## Common mistakes

- **Not saving the streamed reply.** Collect the chunks and append the joined text to history, or the next turn loses context.
- **Assuming every chunk has content.** Some chunks carry only role or finish information; the `if` check prevents crashes and stray `None` values.
- **Trimming the system message.** If it is dropped, the bot's rules and persona vanish mid-conversation.

## Practice

Write a sliding-window function that keeps the system message plus the last `n` messages.

**Solution**

```python
def window(messages: list[dict], n: int = 6) -> list[dict]:
    return messages[:1] + messages[1:][-n:]
```

## Key takeaways

- Conversation memory is a list of messages that your code resends on every call.
- Append the assistant's replies, including streamed ones, to history.
- Control growth with a sliding window, token budget, summary or retrieval.
- `stream=True` yields chunks; print `delta.content` as it arrives for a responsive UI.
