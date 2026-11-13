Now you will make a real request to a language model from Python. In this lesson you will install the OpenAI SDK, keep API keys safe, send a chat completion, read the reply and token usage, and point the same code at Gemini, Grok and DeepSeek by changing only two settings.

## Setup and API keys

Install the official SDK (version 1 or later) in your virtual environment with `pip install openai`. Create an API key in each provider's console and store it as an environment variable, never in your code or in Git. On Windows PowerShell use `$env:OPENAI_API_KEY = "..."` for the current session, or add the variables to a `.env` file that is listed in `.gitignore` and load it with `python-dotenv`. The OpenAI client reads `OPENAI_API_KEY` automatically.

## Your first chat completion

The pattern is always the same: create a client, send a list of messages, read the first choice.

```python
from openai import OpenAI

MODEL = "gpt-4o-mini"   # check the provider's model list for current names
client = OpenAI()       # reads OPENAI_API_KEY from the environment

response = client.chat.completions.create(model=MODEL, messages=[
    {"role": "system", "content": "You are a concise tutor."},
    {"role": "user", "content": "Explain a context window in one sentence."},
])
print(response.choices[0].message.content)
print(response.usage.prompt_tokens, response.usage.completion_tokens)  # -> e.g. 27 24
```

The response object is worth knowing well:

- `choices[0].message.content` - the generated text.
- `choices[0].finish_reason` - `"stop"` for a natural end, `"length"` if it hit `max_tokens`.
- `usage` - prompt, completion and total tokens, which is what you are billed for.

Useful optional parameters include `temperature` (0 for focused, repeatable answers; higher for variety), `max_tokens` (a cap on output length) and `timeout` on the client. The SDK raises typed exceptions such as `openai.AuthenticationError` and `openai.RateLimitError`, and retries some failures automatically.

## Other providers via OpenAI-compatible endpoints

Gemini, Grok (from xAI) and DeepSeek all offer endpoints that accept the same request format. You reuse the same SDK and change only `base_url` and the API key:

| Provider | `base_url` | Key variable | Example model |
| --- | --- | --- | --- |
| OpenAI | default | `OPENAI_API_KEY` | `gpt-4o-mini` |
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai/` | `GEMINI_API_KEY` | `gemini-2.5-flash` |
| Grok | `https://api.x.ai/v1` | `XAI_API_KEY` | `grok-3-mini` |
| DeepSeek | `https://api.deepseek.com` | `DEEPSEEK_API_KEY` | `deepseek-chat` |

Model names change frequently, so treat the examples as placeholders and check each provider's current model list. A small factory keeps provider details in one place:

```python
import os

PROVIDERS = {
    "gemini": ("https://generativelanguage.googleapis.com/v1beta/openai/", "GEMINI_API_KEY", "gemini-2.5-flash"),
    "grok": ("https://api.x.ai/v1", "XAI_API_KEY", "grok-3-mini"),
    "deepseek": ("https://api.deepseek.com", "DEEPSEEK_API_KEY", "deepseek-chat"),
}

def ask(provider: str, question: str) -> str:
    base_url, key_var, model = PROVIDERS[provider]
    client = OpenAI(base_url=base_url, api_key=os.environ[key_var])
    reply = client.chat.completions.create(model=model, messages=[{"role": "user", "content": question}])
    return reply.choices[0].message.content
```

Compatibility is good for core chat features but not perfect: some parameters and newer features may be ignored or rejected by a given provider, so test each one you rely on.

## Common mistakes

- **Hard-coding keys.** Leaked keys are found by bots within minutes. Use environment variables and rotate any key that was ever committed.
- **Ignoring `finish_reason`.** A `"length"` result means the answer was cut off.
- **Creating a client per request in a loop.** Create it once and reuse it; it manages connections efficiently.

## Practice

Call `ask` with the same question for every provider you have a key for, and print each provider name with the first 60 characters of its reply.

**Solution**

```python
for name, (_, key_var, _) in PROVIDERS.items():
    if key_var in os.environ:
        print(name, ask(name, "What is a token?")[:60])
```

## Key takeaways

- A chat completion is a list of role-tagged messages in and a choice with a message out.
- Read `usage` and `finish_reason`, not just the text.
- One SDK covers OpenAI, Gemini, Grok and DeepSeek by changing `base_url` and the key.
- Keep model names in constants and keys in environment variables.
