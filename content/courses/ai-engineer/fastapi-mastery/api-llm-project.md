In this project you will build a small production-style API in front of a large language model. It exposes `POST /chat`, which returns a complete answer, and `POST /chat/stream`, which sends tokens as they are generated. Along the way you will handle timeouts, upstream errors and secrets properly.

## Design decisions

- **Async client.** `AsyncOpenAI` lets one worker serve many slow LLM calls concurrently instead of blocking a thread per request.
- **Key from the environment.** The SDK reads `OPENAI_API_KEY` automatically. Never put the key in code or commit it; use a `.env` file excluded by `.gitignore` locally and a secret store in production.
- **Explicit timeouts and retries.** LLM calls can hang. A client timeout of 30 seconds and two retries keeps requests bounded.
- **Translate upstream errors.** Clients of your API should see clear HTTP codes (429, 502, 504), not stack traces.

## Setup

```bash
uv init llm-api && cd llm-api
uv add "fastapi[standard]" openai
uv run fastapi dev main.py
```

Set `OPENAI_API_KEY` in your shell (or a `.env` loaded by your process manager) before starting the server.

## The service

```python
import os
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from openai import APIError, APITimeoutError, AsyncOpenAI, RateLimitError
from pydantic import BaseModel, Field

MODEL = "gpt-4o-mini"
SYSTEM_PROMPT = "You are a concise, accurate assistant."

if not os.environ.get("OPENAI_API_KEY"):
    raise RuntimeError("Set the OPENAI_API_KEY environment variable")

client = AsyncOpenAI(timeout=30.0, max_retries=2)
app = FastAPI(title="LLM API")

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    temperature: float = Field(default=0.3, ge=0, le=2)

def to_messages(req: ChatRequest) -> list[dict]:
    return [{"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": req.message}]

@app.post("/chat")
async def chat(req: ChatRequest) -> dict:
    try:
        resp = await client.chat.completions.create(
            model=MODEL, messages=to_messages(req), temperature=req.temperature)
    except APITimeoutError:
        raise HTTPException(504, "The model took too long to respond")
    except RateLimitError:
        raise HTTPException(429, "Upstream rate limit reached; retry shortly")
    except APIError as exc:
        raise HTTPException(502, f"Upstream error: {type(exc).__name__}")
    return {"reply": resp.choices[0].message.content, "tokens": resp.usage.total_tokens}

@app.post("/chat/stream")
async def chat_stream(req: ChatRequest) -> StreamingResponse:
    async def token_stream():
        try:
            stream = await client.chat.completions.create(
                model=MODEL, messages=to_messages(req), temperature=req.temperature, stream=True)
            async for chunk in stream:
                if chunk.choices and chunk.choices[0].delta.content:
                    yield chunk.choices[0].delta.content
        except APIError:
            yield "\n[stream interrupted]"
    return StreamingResponse(token_stream(), media_type="text/plain")
```

### How the pieces work

- Pydantic rejects empty or huge messages with a 422 before you spend any tokens.
- The `except` order matters: `APITimeoutError` and `RateLimitError` are both subclasses of `APIError`, so the specific handlers come first.
- `StreamingResponse` iterates the async generator and flushes each piece to the client as it arrives.

## Errors while streaming

Streaming changes error handling. By the time the first token is sent, the 200 status and headers have already gone, so you cannot switch to a 502. The generator therefore catches `APIError` and appends a readable marker. Clients should treat that marker, or a dropped connection, as a failed answer.

## Try it

```bash
curl -X POST localhost:8000/chat -H "Content-Type: application/json" -d '{"message": "Name three HTTP verbs"}'
curl -N -X POST localhost:8000/chat/stream -H "Content-Type: application/json" -d '{"message": "Explain DNS in four lines"}'
```

The `-N` flag disables curl's buffering so you see the text appear word by word.

## Extend it

- Accept a `history` list of previous messages in `ChatRequest` and cap it to the last ten turns to control cost.
- Switch the stream to Server-Sent Events (`text/event-stream`, `data:` lines) so a browser `EventSource` can consume it and receive an explicit error event.
- Add an API-key header dependency with `Depends` and a simple per-key rate limit before calling the model.

## Key takeaways

- Use the async OpenAI client with an explicit timeout and retry count.
- Read the API key from the environment and fail fast at start-up if it is missing.
- Map timeouts, rate limits and other SDK errors to meaningful HTTP status codes.
- With `StreamingResponse`, errors after the first byte must be signalled inside the stream.
