LLM calls take seconds. A synchronous server handles one request at a time per worker; an async one can interleave hundreds while waiting on the network.

This chapter is the heart of the handbook. We build the mental model of the event loop first, then the concurrency tools (gather, TaskGroup, semaphores, timeouts, cancellation), then robust HTTP with retries, then streaming, and finally a FastAPI service that puts it all together and is fully testable without an API key. We finish with performance: the GIL, processes and NumPy.

## asyncio mental model
`async def` creates a coroutine. `await` hands control back to the event loop **while waiting for I/O**. It does *not* make CPU-heavy code faster.

```python
import asyncio

sem = asyncio.Semaphore(8)           # respect provider rate limits

async def summarise(doc):
    async with sem:
        return await llm.acomplete(f"Summarise: {doc}")

summaries = await asyncio.gather(*(summarise(d) for d in docs))
```

That snippet is the pattern in miniature (it assumes an async `llm` client and runs inside an async function). Let us unpack what is really going on, because interviewers will push past the slogan.

### The event loop in one paragraph
The event loop is a scheduler running on **one thread**. It keeps a queue of tasks that are ready to run. It picks one, runs it until that task hits an `await` on something that is not ready yet (a socket waiting for bytes, a timer), then parks it and runs the next ready task. Under the hood it asks the operating system "tell me when any of these sockets has data" (epoll on Linux, kqueue on macOS, IOCP on Windows). When data arrives, the parked task becomes ready again. No task is ever interrupted mid-computation: switches happen **only at `await`**. That is called cooperative multitasking.

Two consequences follow directly, and they explain most async bugs:
1. **While a task waits on I/O, others run.** One process can have hundreds of LLM requests in flight, because each spends almost all its time waiting.
2. **While a task computes, nothing else runs.** A `time.sleep(2)`, a blocking `requests.get`, a big JSON parse or a local embedding call inside `async def` freezes **every** request on that loop until it finishes.

### Coroutines, tasks and futures
- Calling an `async def` function returns a **coroutine object**. Nothing runs yet.
- `await coro` runs it to completion, *sequentially*, inside the current task.
- `asyncio.create_task(coro)` wraps it in a **Task** and schedules it to run concurrently. You `await` the task later to get its result.
- A **Future** is the low-level "result that will exist later" that tasks are built on. You rarely create them yourself.

```python
import asyncio, time

async def fake_llm(prompt: str) -> str:
    await asyncio.sleep(1)                         # stands in for waiting on the network
    return f"answer to {prompt!r}"

async def main() -> None:
    start = time.perf_counter()
    await fake_llm("a"); await fake_llm("b")       # sequential: ~2s
    ta, tb = asyncio.create_task(fake_llm("c")), asyncio.create_task(fake_llm("d"))
    await ta; await tb                             # concurrent: ~1s more, the waits overlap
    print(round(time.perf_counter() - start, 1))   # ~3.0

asyncio.run(main())
```

The classic beginner bug is writing `await` inside a `for` loop and wondering why async is not faster: each iteration waits for the previous one. Concurrency comes from creating several tasks (or using `gather`) **before** awaiting them.

<figure class="diagram">
<svg viewBox="0 0 760 260" role="img" aria-labelledby="pyasync-t pyasync-d">
<title id="pyasync-t">Sequential versus concurrent waiting</title><desc id="pyasync-d">Sequential code waits for call A, then B, then C, taking about three times as long. With asyncio the three waits overlap on a single thread, so the total time is close to the longest single call.</desc>
<defs><marker id="ah-pyasync" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="28">SEQUENTIAL: EACH CALL WAITS FOR THE LAST</text>
<rect class="d-box" x="30" y="40" width="220" height="40" rx="8"/><text class="d-txt" x="140" y="65">Call A: waiting 2s</text>
<rect class="d-box" x="260" y="40" width="220" height="40" rx="8"/><text class="d-txt" x="370" y="65">Call B: waiting 2s</text>
<rect class="d-box" x="490" y="40" width="220" height="40" rx="8"/><text class="d-txt" x="600" y="65">Call C: waiting 2s</text>
<text class="d-label" x="30" y="118">ASYNCIO: THE WAITS OVERLAP ON ONE THREAD</text>
<rect class="d-box alt" x="30" y="130" width="220" height="30" rx="8"/><text class="d-txt" x="140" y="150">Call A</text>
<rect class="d-box alt" x="40" y="166" width="220" height="30" rx="8"/><text class="d-txt" x="150" y="186">Call B</text>
<rect class="d-box alt" x="50" y="202" width="220" height="30" rx="8"/><text class="d-txt" x="160" y="222">Call C</text>
<rect class="d-box good" x="330" y="160" width="300" height="46" rx="10"/><text class="d-txt" x="480" y="181">Total close to 2s, not 6s</text><text class="d-sub" x="480" y="197">the loop runs whichever task is ready</text>
<path class="d-line" d="M30 248H720" marker-end="url(#ah-pyasync)"/><text class="d-sub" x="742" y="252">time</text>
</svg>
<figcaption>Async does not make any single call faster. It stops your process from sitting idle while calls wait on the network.</figcaption>
</figure>

## Running many calls: gather, TaskGroup and as_completed
### asyncio.gather
`gather` runs awaitables concurrently and returns results **in the order you passed them**, whatever order they finished in.

```python
results = await asyncio.gather(*(fake_llm(p) for p in prompts))
```

By default, if one raises, `gather` raises that exception immediately - but the other tasks keep running in the background and their results are lost. With `return_exceptions=True`, exceptions come back as values in the result list so you can handle partial failure:

```python
results = await asyncio.gather(*(fake_llm(p) for p in prompts), return_exceptions=True)
ok = [r for r in results if not isinstance(r, BaseException)]
failed = [r for r in results if isinstance(r, BaseException)]
```

This is the usual choice for batch jobs such as "summarise 500 documents": you want every success and a list of failures to retry, not an all-or-nothing outcome.

### asyncio.TaskGroup (3.11+)
`TaskGroup` is structured concurrency: tasks live inside an `async with` block, and if **any** task fails, the others are **cancelled** and the errors are raised together as an `ExceptionGroup`.

```python
async def answer(question: str, user_id: str) -> str:
    async with asyncio.TaskGroup() as tg:
        docs_task = tg.create_task(retrieve(question))         # vector search
        profile_task = tg.create_task(load_profile(user_id))   # database
    # both finished successfully if we get here
    return await generate(question, docs_task.result(), profile_task.result())
```

Use `TaskGroup` when the tasks are parts of **one** unit of work and a failure in one makes the others pointless (retrieving context and loading the user profile for the same answer). Handle the group with `except* TimeoutError as eg:`, where `eg.exceptions` lists what failed.

### asyncio.as_completed
When you want results **as they arrive** (a progress bar, partial results, stop after the first good answer), use `for fut in asyncio.as_completed(coros): result = await fut`.

### Fire-and-forget needs a reference
`asyncio.create_task(log_analytics(event))` without keeping the returned task is risky: the event loop only keeps a weak reference to tasks, so an unreferenced task can be garbage-collected before it finishes (the asyncio docs warn about this). Keep tasks in a set (`background.add(task)` plus `task.add_done_callback(background.discard)`), or use FastAPI's background tasks or a real queue.

## Limiting concurrency with a semaphore
Unbounded concurrency is how you get rate-limited (HTTP 429) by your own code. If you `gather` 2,000 calls, you open 2,000 connections at once. A semaphore caps how many run at a time:

```python
import asyncio
import random
import time

async def fake_llm(prompt: str) -> str:
    await asyncio.sleep(random.uniform(0.5, 1.5))     # simulated latency
    return f"summary of {prompt}"

async def main() -> None:
    docs = [f"doc-{i}" for i in range(20)]
    sem = asyncio.Semaphore(5)                         # at most 5 in flight

    async def summarise(doc: str) -> str:
        async with sem:
            return await fake_llm(doc)

    start = time.perf_counter()
    results = await asyncio.gather(*(summarise(d) for d in docs))
    print(len(results), f"{time.perf_counter() - start:.1f}s")
    # 20 results in roughly 4-5s (20 calls / 5 at a time x ~1s each), versus ~20s sequentially

asyncio.run(main())
```

How to pick the number: providers limit **requests and tokens per minute**. If your account allows 600 requests per minute and calls take about 2 seconds, about 20 concurrent calls already produce 600 per minute; more just produces 429s. A semaphore limits *concurrency*; to limit *rate* precisely, add a token bucket (shown later for incoming traffic).

Note that a semaphore is per process: four Uvicorn workers with `Semaphore(20)` each allow 80 concurrent calls.

## Timeouts
Every outbound call needs a timeout. Without one, a provider hiccup leaves requests hanging until a load balancer kills them, and your users stare at a spinner.

Two layers, and you want both: **transport timeouts** on the HTTP client (`httpx.AsyncClient(timeout=httpx.Timeout(30.0, connect=5.0))` covers connecting, each read, writes and pool waits) and an **overall deadline** for the whole operation:

```python
async def answer_with_deadline(question: str) -> str:      # Python 3.11+
    try:
        async with asyncio.timeout(25):
            docs = await retrieve(question)
            return await generate(question, docs)
    except TimeoutError:
        return "Sorry, that took too long. Please try again."
```

The transport read timeout is **per read**, not for the whole response: a streaming response that keeps sending bytes slowly never trips it. That is why you also need an overall deadline. `asyncio.timeout()` cancels whatever is running inside the block when time runs out and raises `TimeoutError` at the block. On older code you will see `asyncio.wait_for(coro, timeout)`, which does the same for a single awaitable.

For agent loops with several model calls, compute a **deadline budget**: each call gets `min(per_call_cap, time_remaining)`. The HR assistant project from Chapter 2 used a 27-second loop deadline under a 30-second request limit, each call getting the smaller of 20 seconds or the time left.

## Cancellation
Cancellation is how asyncio stops work: `task.cancel()` raises `asyncio.CancelledError` inside the task at its current `await`. Timeouts, `TaskGroup` failures and client disconnects in web servers all use it.

Rules:
1. **Clean up, then re-raise.** If you catch `CancelledError` to release resources, re-raise it. Swallowing it breaks timeouts and shutdown.
2. Prefer `try/finally` (or `async with`) for cleanup; it runs on cancellation too.
3. `CancelledError` is a `BaseException`, so `except Exception` does not catch it. That is deliberate - do not "fix" it with `except BaseException`.

```python
async def stream_answer(prompt: str):
    stream = await open_model_stream(prompt)
    try:
        async for token in stream:
            yield token
    finally:
        await stream.close()          # runs on normal end, error, or cancellation
```

Why this matters for money: when a user closes the tab mid-answer, the right behaviour is to cancel the upstream model stream so you stop paying for tokens nobody will read.

## Blocking code in async programs
Sometimes you must call blocking code: a sync SDK, a PDF parser, a local model, `sqlite3`. Run it off the event loop:

`await asyncio.to_thread(extract_pdf_text, path)` (3.9+) runs the function in the default thread pool and lets the loop keep serving other tasks. Threads work well for **blocking I/O** and for native code that releases the GIL. For **pure-Python CPU work** they do not give parallelism (see the GIL section); use a process pool instead.

Red flags inside `async def`: `time.sleep`, `requests.*`, sync database drivers, `subprocess.run`, CPU-heavy loops, and sync LLM SDK clients (`OpenAI()` instead of `AsyncOpenAI()`). Running asyncio in debug mode (`PYTHONASYNCIODEBUG=1` or `asyncio.run(main(), debug=True)`) logs callbacks that take longer than 100 ms, which is a quick way to find them.

## Robust HTTP calls with httpx
Official provider SDKs handle retries for you (both the OpenAI and Anthropic Python SDKs retry certain errors by default, configurable with `max_retries`). You still need to understand the logic, because you will call other HTTP APIs, write your own model gateway, or be asked to implement it in an interview.

### What to retry, and what not to
| Response | Retry? | Why |
|---|---|---|
| Connection error, timeout | Yes | Transient network problem |
| 429 Too Many Requests | Yes, after waiting | Rate limited; honour `Retry-After` if present |
| 500, 502, 503, 504 | Yes | Server-side, usually transient |
| 400, 401, 403, 404, 422 | **No** | Your request is wrong; retrying repeats the mistake |

### Exponential backoff with full jitter
Wait longer after each failure (exponential), and randomise the wait (jitter) so a thousand clients that failed at the same moment do not all retry at the same moment and knock the service over again.

```python
import asyncio
import random
import httpx

RETRYABLE = {429, 500, 502, 503, 504}

def retry_after_seconds(resp: httpx.Response) -> float | None:
    value = resp.headers.get("retry-after")
    try:
        return float(value) if value is not None else None
    except ValueError:
        return None           # HTTP-date form: fall back to backoff

async def post_with_retry(client: httpx.AsyncClient, url: str, payload: dict, *,
                          max_attempts: int = 5, base: float = 0.5, cap: float = 20.0) -> httpx.Response:
    for attempt in range(1, max_attempts + 1):
        delay: float | None = None
        try:
            resp = await client.post(url, json=payload)
        except httpx.TransportError:              # connect errors, timeouts, dropped connections
            if attempt == max_attempts:
                raise
        else:
            if resp.status_code not in RETRYABLE:
                resp.raise_for_status()           # other 4xx: raise immediately, do not retry
                return resp
            if attempt == max_attempts:
                resp.raise_for_status()           # out of attempts: surface the 429/5xx
            delay = retry_after_seconds(resp)
        if delay is None:
            delay = random.uniform(0, min(cap, base * 2 ** attempt))   # full jitter
        await asyncio.sleep(min(delay, 60.0))
    raise AssertionError("unreachable")
```

Points worth saying out loud:
- **Cap attempts and total wait.** A request that retries for five minutes is worse than a fast, clear error.
- **Honour `Retry-After`** when the server tells you how long to wait.
- **Do not retry 4xx** (other than 429). It is your bug.
- **Idempotency.** Retrying a pure generation is safe (you just pay twice). Retrying an action with side effects (sending an email, booking leave) is not unless the API supports an idempotency key or you check before repeating.
- **Retries multiply load.** If every layer retries three times, one failure becomes 27 calls. Retry at one layer.

The `tenacity` library expresses the same policy declaratively with decorators (`stop_after_attempt`, `wait_random_exponential`, `retry_if_exception_type`) and works with `async def` functions.

## Streaming LLM responses
Users judge speed by **time to first token**, not total time. Streaming lets them read while the model writes.

Providers stream using **Server-Sent Events (SSE)**: a long HTTP response where each event is `data: <payload>` followed by a blank line. The official SDKs give you an async iterator over events. Underneath, consuming an OpenAI-style stream with plain httpx looks like this:

```python
import json
import httpx

async def stream_events(client: httpx.AsyncClient, url: str, payload: dict):
    async with client.stream("POST", url, json=payload) as resp:
        resp.raise_for_status()
        async for line in resp.aiter_lines():
            if not line.startswith("data: "):
                continue                       # skip blank lines, comments, event names
            data = line.removeprefix("data: ")
            if data == "[DONE]":               # OpenAI-style end marker
                break
            yield json.loads(data)
```

Using `client.stream(...)` as a context manager guarantees the connection is released even if you stop early, and `aiter_lines()` yields lines as they arrive. The function is an **async generator** (`async def` + `yield`). Callers consume it with `async for`. When typing it in a `Protocol`, declare `def stream(...) -> AsyncIterator[str]` (not `async def`), because calling an async generator function returns the iterator directly.

## FastAPI for LLM apps
FastAPI is the default choice for Python AI services: async-native, typed with Pydantic, automatic OpenAPI docs, and a dependency-injection system that makes testing easy. The general framework (routing, parameters, status codes, auth, SQLAlchemy) is covered in the FastAPI cheat sheet; this section goes deeper on what is specific to **LLM** services: shared clients, streaming, slow startup, blocking agent code, rate limits and testing with a fake model.

### def vs async def endpoints
This decides whether your server stays responsive:
- `async def` endpoints run **on the event loop**. Use them when everything inside is awaited (async SDK, httpx, async DB driver). A single blocking call inside freezes all requests on that worker.
- Plain `def` endpoints are run by FastAPI **in a thread pool**, so blocking code inside them is acceptable. The pool is finite (Starlette's default capacity is 40 threads), so very slow blocking endpoints can still exhaust it.
- If an `async def` endpoint must call one blocking function, wrap that call: `await run_in_threadpool(fn, *args)` (from `fastapi.concurrency`) or `await asyncio.to_thread(fn, *args)`.

From the HR assistant project: the agent loop used a synchronous provider SDK, so the async `/chat` endpoint called `await run_in_threadpool(agent.run, ...)`. The event loop stayed free to serve health checks and other users while a turn took several seconds.

### A complete, runnable LLM service
Requirements: `pip install fastapi "uvicorn[standard]" httpx`. Save as `app/main.py` (with an empty `app/__init__.py`) and run `uvicorn app.main:app --reload`. It uses a stand-in model so it works without a key; swap in a real adapter behind the same protocol.

```python
# app/main.py
import asyncio
import json
import logging
import time
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from typing import Annotated, Literal, Protocol

import httpx
from fastapi import Depends, FastAPI, Request
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import BaseModel, Field

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("app")

# ---------- the model interface and a stand-in implementation ----------
class ChatModel(Protocol):
    def stream(self, messages: list[dict[str, str]]) -> AsyncIterator[str]: ...

class EchoModel:
    """Stand-in model so the service runs without an API key."""
    async def stream(self, messages: list[dict[str, str]]) -> AsyncIterator[str]:
        for word in f"You said: {messages[-1]['content']}".split():
            await asyncio.sleep(0.05)                 # pretend to wait on the network
            yield word + " "

# ---------- request schema ----------
class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=8000)

class ChatRequest(BaseModel):
    messages: list[Message] = Field(min_length=1, max_length=50)

# ---------- startup and shutdown ----------
def build_index() -> dict[str, str]:
    time.sleep(1.0)                                    # stand-in for slow, blocking ingestion
    return {"sick leave": "12 days"}

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = httpx.AsyncClient(timeout=httpx.Timeout(30.0, connect=5.0))
    app.state.llm = EchoModel()
    app.state.index = None

    async def warm_up() -> None:
        app.state.index = await asyncio.to_thread(build_index)
        logger.info("index ready")

    warm = asyncio.create_task(warm_up())              # do not block startup on ingestion
    yield                                              # the app serves requests here
    warm.cancel()
    await app.state.http.aclose()

app = FastAPI(title="LLM service", lifespan=lifespan)

# ---------- dependencies ----------
def get_llm(request: Request) -> ChatModel:
    return request.app.state.llm

LLM = Annotated[ChatModel, Depends(get_llm)]

# ---------- routes ----------
@app.get("/health")
async def health(request: Request):
    if request.app.state.index is None:
        return JSONResponse({"status": "starting"}, status_code=503)
    return {"status": "ok"}

def sse(event: str, data: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(data)}\n\n"

@app.post("/chat")
async def chat(body: ChatRequest, request: Request, llm: LLM) -> StreamingResponse:
    messages = [m.model_dump() for m in body.messages]

    async def events() -> AsyncIterator[str]:
        try:
            async for token in llm.stream(messages):
                if await request.is_disconnected():
                    logger.info("client went away; stopping generation")
                    return
                yield sse("token", {"text": token})
            yield sse("done", {})
        except Exception:
            logger.exception("generation failed")
            yield sse("error", {"message": "generation failed"})

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
```

Try it with `curl -N -X POST localhost:8000/chat -H "content-type: application/json" -d '{"messages":[{"role":"user","content":"hello there"}]}'` and you will see events arrive one by one.

Now the design decisions, which are what interviewers actually ask about.

### Lifespan: create expensive things once
`lifespan` is an async context manager: code before `yield` runs at startup, code after it at shutdown. It replaced the deprecated `@app.on_event("startup")` hooks. Use it to create **one shared `httpx.AsyncClient`** (connection pooling and TLS reuse make it much faster than a client per request), SDK clients, loaded prompt templates and in-memory indexes, and to close them cleanly.

Store them on `app.state` and hand them out through dependencies; never create them at import time, which makes tests slow and implementations impossible to swap.

### Readiness: do not block startup on slow work
Building an index or loading an embedding model can take tens of seconds. If that runs inside `lifespan` before `yield`, the server does not accept connections until it finishes, and an orchestrator may decide the container is dead. The pattern above starts the slow work in the background and makes `/health` return **503 "starting"** until it is done, then **200**. Load balancers and Kubernetes readiness probes then route traffic only to warm instances.

This is how the HR assistant project worked: ingestion ran in a background thread at startup, `/health` returned 503 for the 15 to 40 seconds it took, then 200; a document that failed to parse was logged and skipped rather than crashing startup, and if the embedding model could not load, retrieval fell back to keyword search only. Degrade, do not die.

### Dependency injection
`Depends` declares what an endpoint needs; FastAPI builds it per request. `Annotated[ChatModel, Depends(get_llm)]` packaged as `LLM` means every endpoint just declares `llm: LLM`. Dependencies can depend on other dependencies (current user -> tenant -> tenant's API key -> client), and a dependency written as a generator (`yield`) runs cleanup after the response, which is the standard pattern for database sessions:

```python
def get_db():
    db = SessionLocal()
    try:
        yield db          # the endpoint runs while we are paused here
    finally:
        db.close()        # runs after the response is sent
```

The big win is testing: `app.dependency_overrides[get_llm] = lambda: FakeModel(...)` swaps the model for a whole test without touching endpoint code.

### Streaming done properly
Streaming slashes *perceived* latency - users see the first token in under a second. The minimal version, an async generator yielding `f"data: {token}\n\n"` into a `StreamingResponse`, works for a demo; the full service above fixes four production problems:
1. **JSON-encode each payload.** A token containing a newline (`"\n\n"` is common in model output) would break SSE framing, because a blank line ends an event. `json.dumps` escapes it.
2. **Errors must be in-band.** Once streaming has started, the 200 status and headers are already sent; you cannot switch to a 500. Send an `error` event and let the client show it.
3. **Send an explicit end event** (`done`), so the client can tell "finished" from "connection dropped".
4. **Stop on disconnect.** Check `request.is_disconnected()` (and keep cleanup in `finally` blocks, because the server may also cancel the generator when the client goes away). This stops paying for tokens nobody reads.

Also note the headers: `Cache-Control: no-cache`, and `X-Accel-Buffering: no` which tells nginx not to buffer the response (a buffering proxy delivers your "stream" in one lump at the end - a classic "streaming works locally but not in production" bug). Libraries such as `sse-starlette` wrap this pattern, including keep-alive pings, if you prefer not to hand-roll it.

In the browser, `EventSource` only supports GET, so POST streams are read with `fetch` and a stream reader.

### Background tasks vs a real queue
FastAPI's `BackgroundTasks` (declare `tasks: BackgroundTasks` as a parameter, then `tasks.add_task(store_feedback, item)`) runs a function **after the response is sent**, in the same process. Good for small, best-effort work: logging analytics, sending a notification, writing feedback. Not good for anything slow, important or retryable: if the process restarts, the task is lost, and heavy work competes with request handling. Ingesting a 300-page PDF, re-embedding a corpus or running an evaluation suite belongs in a **job queue** with separate workers (Celery, RQ, Arq, Dramatiq or a cloud queue), with the API returning a job ID the client can poll.

### Rate limiting incoming traffic
LLM endpoints are expensive, so protect them per user or API key. A token bucket allows short bursts while enforcing an average rate: each key has a bucket holding up to `capacity` tokens (the burst) that refills at `rate` tokens per second; a request takes one token, and an empty bucket means **429 with a `Retry-After` header**. In FastAPI this is a dependency, for example `def rate_limit(x_api_key: Annotated[str, Header()]) -> str` that raises `HTTPException(status_code=429, ...)`, attached with `Depends(rate_limit)`; FastAPI maps `x_api_key` to the `x-api-key` header. An in-memory version is per process, so with several workers or replicas you move the counters to Redis. For LLM apps also consider a **token or cost budget** per tenant per day, not just a request count: one request with a 100-page document costs far more than a "hello".

### Testing an LLM service without an LLM
Requirements: `pip install pytest httpx`. The scripted fake makes tests fast, free and deterministic:

```python
# tests/test_chat.py
from fastapi.testclient import TestClient
from app.main import app, get_llm

class ScriptedModel:
    def __init__(self, tokens: list[str]) -> None:
        self.tokens = tokens
        self.seen: list[list[dict[str, str]]] = []

    async def stream(self, messages):
        self.seen.append(messages)
        for t in self.tokens:
            yield t

def test_chat_streams_tokens_then_done():
    fake = ScriptedModel(["Hello", " world"])
    app.dependency_overrides[get_llm] = lambda: fake
    try:
        with TestClient(app) as client:          # 'with' runs the lifespan
            with client.stream("POST", "/chat",
                               json={"messages": [{"role": "user", "content": "hi"}]}) as resp:
                assert resp.status_code == 200
                body = "".join(resp.iter_text())
        assert body.count("event: token") == 2
        assert '"Hello"' in body
        assert body.rstrip().endswith("data: {}")    # the final 'done' event
        assert fake.seen[0][-1]["content"] == "hi"   # the model received the user message
    finally:
        app.dependency_overrides.clear()
```

What makes this work:
- **`dependency_overrides`** replaces the real model for the test. Always clear it afterwards (a pytest fixture with `yield` is the tidy way).
- **`with TestClient(app)`** runs the lifespan, so startup code is exercised too. Without `with`, lifespan does not run.
- **The fake records its inputs**, so you can assert on what your code sent to the model (the prompt, the retrieved context, the tool results), not just what came back.
- A one-line companion test posts `{"messages": []}` and asserts a **422**: Pydantic rejects it before your code runs.

For async tests (calling async services directly), use `pytest-asyncio` with `asyncio_mode = "auto"` from Chapter 1, or test the app with `httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test")`. Note that `ASGITransport` does not run lifespan events by itself.

A healthy LLM test pyramid: many fast unit tests with fakes, a few integration tests against provider mocks, and a small **evaluation** suite against real models run before releases. The HR assistant project ran 161 deterministic tests with a scripted fake model in CI, plus a live smoke test of about 20 real queries - and that first live run still found four bugs, which is the argument for having both.

## Performance: the GIL, processes and NumPy
### What the GIL actually is
CPython's **Global Interpreter Lock** lets only one thread execute Python bytecode at a time in a process. It is released while a thread waits on I/O, and many C extensions (NumPy, most tokenizers and ML runtimes) release it during heavy native work. So:

| Workload | Threads | asyncio | Processes |
|---|---|---|---|
| Waiting on HTTP / LLM APIs | Good | Best (cheapest per task) | Overkill |
| Blocking library you cannot make async | Good | Use `to_thread` | Overkill |
| Pure-Python CPU work (parsing, loops) | No speedup | Blocks the loop | **Good** |
| NumPy / native code that releases the GIL | Can scale | Use `to_thread` | Good |

CPython 3.13 introduced an optional **free-threaded** build without the GIL, and later releases have continued that work. It is opt-in and not yet what most production deployments or libraries assume, so in interviews describe it as "changing the picture" rather than "the GIL is gone".

### Processes for CPU-bound work
`concurrent.futures.ProcessPoolExecutor` runs functions in separate processes, each with its own interpreter and GIL: `pool.map(parse_document, paths, chunksize=4)` inside `with ProcessPoolExecutor() as pool:`, guarded by `if __name__ == "__main__":` (required where processes are spawned, as on Windows and macOS). From async code: `await loop.run_in_executor(pool, parse_document, path)` with `loop = asyncio.get_running_loop()`. Arguments and results are pickled between processes, so send paths, not huge objects. In a web service, CPU-heavy work usually belongs in separate workers behind a queue rather than in the API process at all.

### NumPy vectorisation
Python loops over numbers are slow because each step goes through the interpreter. NumPy does the loop in compiled code over contiguous arrays. The canonical AI example is brute-force semantic search:

```python
import numpy as np

rng = np.random.default_rng(0)
docs = rng.normal(size=(50_000, 384)).astype(np.float32)     # 50k embeddings, 384 dims
docs /= np.linalg.norm(docs, axis=1, keepdims=True)           # normalise rows once
query = rng.normal(size=384).astype(np.float32)
query /= np.linalg.norm(query)

scores = docs @ query                          # 50,000 cosine similarities in one call
k = 5
top = np.argpartition(-scores, k)[:k]          # the k best, unordered: O(n)
top = top[np.argsort(-scores[top])]            # sort just those k
print(top, scores[top])
```

Normalising once turns cosine similarity into one matrix-vector product; `argpartition` avoids sorting 50,000 scores to get 5; `float32` halves memory with no meaningful loss for similarity search.

The pure-Python equivalent (`[sum(a * b for a, b in zip(d, query)) for d in docs]`) gives the same answer and is typically orders of magnitude slower. For a few hundred thousand vectors, this NumPy approach is often all you need - the HR assistant project used exactly this with 145 chunks and no vector database. Beyond a few million, or with filtering and updates, move to an ANN index or a vector database.

### pandas for evaluation and analysis
You will use pandas less in the serving path and more around it: analysing eval runs, logs and costs.

```python
import pandas as pd

df = pd.DataFrame({
    "model":     ["small", "small", "large", "large"],
    "correct":   [1, 0, 1, 1],
    "latency_s": [0.9, 1.1, 3.2, 2.8],
    "cost_usd":  [0.0004, 0.0005, 0.0060, 0.0055],
})
summary = (
    df.groupby("model")
      .agg(accuracy=("correct", "mean"),
           p95_latency=("latency_s", lambda s: s.quantile(0.95)),
           total_cost=("cost_usd", "sum"))
      .sort_values("accuracy", ascending=False)
)
print(summary)
```

Named aggregation (`new_name=("column", function)`) keeps the result readable. The same habit - avoid Python loops, use vectorised column operations - applies as in NumPy.

## Production tips
- Use **timeouts** on every outbound call.
- Add **retries with exponential backoff and jitter** for 429/5xx.
- Put CPU-heavy work (embedding big files) in a worker/queue, not in the request path.
- Use dependency injection (`Depends`) for clients so tests can swap them.

And a fuller checklist for an LLM service going live:

| Area | Checklist |
|---|---|
| Concurrency | Async SDK clients; semaphore per provider; no blocking calls in `async def` |
| Resilience | Transport timeouts plus an overall deadline; retries at one layer only; graceful fallback message |
| Streaming | JSON-encoded SSE events, `done` and `error` events, stop on disconnect, proxy buffering off |
| Limits | Max input size validated by Pydantic; per-key rate limit; per-tenant token budget |
| Observability | JSON logs with request ID, model, tokens, latency, retries and outcome |
| Testing | Fake model via `dependency_overrides`; provider mocks; separate eval suite against real models |

The async mistakes interviewers probe most: `await` in a `for` loop presented as concurrency, blocking calls inside `async def`, unbounded `gather`, swallowing `CancelledError`, fire-and-forget tasks without a reference, a new HTTP client per request, and forgetting that semaphores and in-memory limits are per process.
