Python is the glue language of AI: every major LLM SDK, vector database client, and orchestration framework ships a first-class Python library. As an AI engineer you are rarely doing heavy maths - you are **wiring models, data and tools together reliably**. That means your Python needs to be clean, typed, async-aware and testable.

This handbook is about the Python that shows up in real AI backends: the service that receives a user question, retrieves context, calls one or more models, validates what comes back, streams an answer and logs enough to debug it at 2 a.m. We will not spend time on syntax you already know. We will spend it on the parts that decide whether your code survives production and whether you sound senior in an interview.

## How to use this handbook
This chapter covers the Python core that AI code leans on (names and objects, generators, context managers, decorators, errors, logging, packaging). Chapter 2 is typing and Pydantic v2, Chapter 3 is async Python and FastAPI for LLM apps, and Chapter 4 is 25 interview questions with model answers, also available as flashcards.

All code targets **Python 3.11 or newer** (3.12+ where noted). Every snippet either runs as shown or says what it needs. Where a real model would be called, we use a small fake so you can run the code without an API key - which is also exactly how you should test LLM code.

## What interviewers look for
- You can write idiomatic Python (comprehensions, generators, context managers) without reaching for Google.
- You understand **how Python executes**: the GIL, I/O-bound vs CPU-bound work, and why `asyncio` helps with API calls.
- You structure code so that prompts, config and business logic are separate.

In practice the signals they look for are more specific than "knows Python":

| Signal | What it sounds like in an answer |
|---|---|
| You treat model output as untrusted | "I parse it into a Pydantic model and retry with the validation error." |
| You know where time goes | "The request is I/O bound, so async with a semaphore; the PDF parsing is CPU bound, so it goes to a process pool or a worker." |
| You design for testing | "The LLM client is injected, so tests use a scripted fake and run without a key." |
| You think about failure | "Every outbound call has a timeout, retries with jitter on 429 and 5xx, and a clear error when retries run out." |
| You can operate what you build | "Structured logs with a request ID, token counts and latency per call." |

Keep these five in mind; every chapter feeds one of them.

## The toolchain we use in this handbook
| Need | Tool |
|---|---|
| Environments & deps | `uv` or `venv` + `pip` |
| Validation & settings | `pydantic`, `pydantic-settings` |
| Web API | `FastAPI` + `uvicorn` |
| HTTP | `httpx` |
| Data | `numpy`, `pandas` |
| Testing | `pytest`, `pytest-asyncio` |
| Quality | `ruff`, `mypy` |

`uv` is a fast all-in-one replacement for `pip`, `venv` and `pip-tools` with a lock file (plain `venv` + `pip` is still fine). `httpx` beats `requests` here because it adds a native async client and fine-grained timeouts. `mypy` (or `pyright`) in CI is what turns type hints from comments into guarantees.

## How Python really handles your data
Most "weird Python bugs" in AI code come from not having a precise picture of names and objects. Get this right and half of the classic interview traps disappear.

### Names point at objects
A variable is a **name bound to an object**, not a box holding a value. Assignment never copies; it makes another name point at the same object.

```python
history = [{"role": "user", "content": "hi"}]
context = history            # same list, two names
context.append({"role": "assistant", "content": "hello"})
print(len(history))          # 2 - both names see the change
print(context is history)    # True: same object (identity)
print(context == history)    # True: equal values
```

`is` compares identity; `==` compares value. Use `is` only for singletons such as `None` (`if x is None`).

### Mutable vs immutable
`int`, `float`, `str`, `tuple`, `frozenset` and `bytes` are immutable: "changing" them creates a new object. `list`, `dict`, `set` and most custom objects are mutable. This matters constantly in AI code because chat histories, tool arguments and metadata are lists and dicts that get passed around.

The most famous consequence is the mutable default argument:

```python
def add_message(msg: str, history: list[str] = []) -> list[str]:   # bug
    history.append(msg)
    return history

add_message("a")
print(add_message("b"))   # ['a', 'b'] - the default list is shared across calls

def add_message_fixed(msg: str, history: list[str] | None = None) -> list[str]:
    history = [] if history is None else history
    history.append(msg)
    return history
```

The default is evaluated **once, when the function is defined**, so every call that relies on it shares one list. In a web server this leaks one user's conversation into another user's request - a real, embarrassing production bug.

### Copies: shallow and deep
`list(x)`, `x.copy()`, `dict(x)` and slicing make a **shallow** copy: a new outer container whose elements are the same objects. `copy.deepcopy(x)` recursively copies everything.

A common pattern is building each request from a shared prompt template such as `{"messages": [system_msg]}`. If you shallow-copy it and then append the user message, you mutate the template's inner list for every later request. Either deep-copy, or better, build new structures instead of mutating (`messages = [*template_messages, new_msg]`).

### The data model: making your objects feel built-in
Python's "dunder" methods let your classes plug into language features:

```python
from dataclasses import dataclass, field

@dataclass
class Conversation:
    system: str
    turns: list[dict[str, str]] = field(default_factory=list)   # safe mutable default

    def __len__(self) -> int:            # len(conv)
        return len(self.turns)

    def __iter__(self):                  # for turn in conv
        yield {"role": "system", "content": self.system}
        yield from self.turns            # delegate to another iterable

conv = Conversation("You are a helpful HR assistant.", [{"role": "user", "content": "Sick days?"}])
print(len(conv), [t["role"] for t in conv])   # 1 ['system', 'user']
```

`@dataclass` generated `__init__`, `__repr__` and `__eq__`, and `field(default_factory=list)` is the dataclass answer to the mutable default problem.

**Interview trap:** "What is printed?" questions around aliasing and defaults. Talk through names and objects out loud: "both names refer to one list, so..." That narration is what they are grading.

## Iterators and generators
An **iterable** is anything you can loop over (it has `__iter__`). An **iterator** is the object that produces values one at a time (it has `__next__` and raises `StopIteration` when done). A **generator** is the easiest way to write an iterator: a function containing `yield`.

```python
def countdown(n: int):
    while n > 0:
        yield n        # pause here, hand n to the caller
        n -= 1

gen = countdown(3)
print(next(gen), next(gen), next(gen))   # 3 2 1
# next(gen) now raises StopIteration
```

Calling `countdown(3)` runs **no code**; it returns a generator object. Each `next()` resumes the function until the next `yield`. State (the local `n`) is kept between calls.

### Why AI engineers care
1. **Memory.** A generator holds one item at a time. You can process a 5 GB JSONL file of documents or chat logs with constant memory.
2. **Streaming.** Token streams from an LLM are naturally iterators. Your code can consume and forward tokens as they arrive.
3. **Pipelines.** Small generators compose into readable data pipelines, each stage lazy.

Here is a lazy ingestion pipeline that reads paragraphs and packs them into chunks of bounded size - the first step of any RAG system:

```python
from collections.abc import Iterable, Iterator

def read_paragraphs(lines: Iterable[str]) -> Iterator[str]:
    buf: list[str] = []
    for line in lines:
        if line.strip():
            buf.append(line.strip())
        elif buf:                      # blank line ends a paragraph
            yield " ".join(buf)
            buf = []
    if buf:
        yield " ".join(buf)

def pack(paragraphs: Iterable[str], max_chars: int = 1200) -> Iterator[str]:
    current = ""
    for p in paragraphs:
        if current and len(current) + 1 + len(p) > max_chars:
            yield current
            current = p
        else:
            current = f"{current} {p}".strip()
    if current:
        yield current

text = "Leave policy.\nSick leave is 12 days.\n\nCarry forward up to 10 days.\n\nApply via the portal."
for i, chunk in enumerate(pack(read_paragraphs(text.splitlines()), max_chars=50)):
    print(i, chunk)
# 0 Leave policy. Sick leave is 12 days.
# 1 Carry forward up to 10 days. Apply via the portal.
```

Pass `open("corpus.txt", encoding="utf-8")` instead of `text.splitlines()` and the same pipeline streams a file of any size, because a file object is itself an iterator over lines.

### Batching: a helper you will write in every project
Embedding APIs accept batches. `itertools.batched` (Python 3.12+) does this; on 3.11 write it yourself:

```python
from itertools import islice
from collections.abc import Iterable, Iterator

def batched(items: Iterable[str], n: int) -> Iterator[list[str]]:
    it = iter(items)
    while batch := list(islice(it, n)):
        yield batch

print(list(batched(["a", "b", "c", "d", "e"], 2)))   # [['a', 'b'], ['c', 'd'], ['e']]
```

**Interview trap:** a generator can be consumed **once**. If you pass the same generator to two functions, the second sees nothing. If you need to iterate twice, materialise it with `list()` or recreate it.

## Context managers
A context manager sets something up and **guarantees** cleanup, even if an exception is raised. The `with` statement calls `__enter__` on the way in and `__exit__` on the way out.

You already use them for files. In AI services you use them for HTTP clients, database sessions and transactions, locks, temporary directories, and timing or tracing spans. The quickest way to write one is `contextlib.contextmanager`:

```python
import logging
import time
from contextlib import contextmanager

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("app")

@contextmanager
def timed(label: str):
    start = time.perf_counter()
    try:
        yield                                  # the body of the with-block runs here
    finally:
        logger.info("%s took %.3fs", label, time.perf_counter() - start)

with timed("retrieval"):
    time.sleep(0.2)                            # stand-in for real work
# INFO:app:retrieval took 0.200s
```

The `try/finally` is what makes the cleanup unconditional. Without it, an exception in the body would skip the log line.

The class form (`__enter__` / `__exit__(self, exc_type, exc, tb)`) is useful when the manager carries state or needs to inspect the exception - for example a transaction that commits when `exc_type is None` and rolls back otherwise. Returning `True` from `__exit__` suppresses the exception, which is almost never what you want. For async resources there is `async with` and `contextlib.asynccontextmanager`; FastAPI's lifespan (Chapter 3) is exactly that.

**Interview trap:** "How would you make sure a resource is always released?" The answer is a context manager (or `try/finally`), and the follow-up is often "and in async code?" - `async with` and `asynccontextmanager`.

## Decorators
A decorator is a function that takes a function and returns a new function. `@retry(...)` above a `def` is just `fn = retry(...)(fn)`. They are how frameworks attach behaviour (`@app.get`, `@pytest.fixture`, `@lru_cache`) and how you add cross-cutting concerns such as retries, timing and caching without cluttering business logic.

Here is a retry decorator with exponential backoff and jitter - a pattern you will meet again in Chapter 3:

```python
import functools
import logging
import random
import time

logger = logging.getLogger("app")

def retry(times: int = 3, base_delay: float = 0.5,
          exceptions: tuple[type[BaseException], ...] = (ConnectionError, TimeoutError)):
    def decorator(fn):
        @functools.wraps(fn)                   # keep fn.__name__, __doc__, signature
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return fn(*args, **kwargs)
                except exceptions as exc:
                    if attempt == times:
                        raise                  # out of attempts: let the caller see it
                    delay = base_delay * 2 ** (attempt - 1) * random.uniform(0.5, 1.5)
                    logger.warning("%s failed (%r), retry %d in %.2fs",
                                   fn.__name__, exc, attempt, delay)
                    time.sleep(delay)
        return wrapper
    return decorator

@retry(times=3, base_delay=0.1)
def fetch_page(url: str) -> str: ...      # retried on ConnectionError / TimeoutError
```

Three layers: `retry(...)` takes configuration and returns `decorator`; `decorator` takes the function and returns `wrapper`; `wrapper` runs on every call. `functools.wraps` copies the original name and docstring onto the wrapper - without it, logs, tracebacks and tools like FastAPI (which inspects signatures) see `wrapper` instead of your function.

In real projects you would usually use the `tenacity` library, but interviewers love asking for this because it tests closures, `*args/**kwargs` and exceptions in one go.

**Interview trap:** applying a sync decorator like this to an `async def` function does not work - `fn(*args)` returns a coroutine immediately and nothing is retried. An async version needs `async def wrapper` and `await fn(...)` and `await asyncio.sleep(...)`.

## Errors: design them, do not just catch them
Good error handling in an AI service means three things: failures are **specific** (you can tell a rate limit from a bad output), they **carry context**, and they are **handled at the right layer**.

```python
class LLMError(Exception):
    """Base class for everything that can go wrong talking to a model."""

class LLMUnavailable(LLMError):
    """Network failure, timeout or 5xx after retries."""

class LLMRateLimited(LLMError):
    def __init__(self, retry_after: float | None = None) -> None:
        super().__init__(f"rate limited (retry after {retry_after}s)")
        self.retry_after = retry_after

class LLMBadOutput(LLMError):
    """The model answered, but the answer failed validation."""
```

The API layer can `except LLMError` and return a friendly message, while retry logic catches only `LLMRateLimited` and `LLMUnavailable`.

When you translate a low-level exception into a domain one, chain it so the original traceback is kept:

```python
import json

def parse_reply(raw: str) -> dict:
    try:
        return json.loads(raw)
    except json.JSONDecodeError as exc:
        raise LLMBadOutput(f"reply was not JSON: {raw[:80]!r}") from exc
```

Rules worth saying in an interview:
1. Catch the narrowest exception you can handle. `except Exception: pass` turns outages into silent wrong answers.
2. Handle errors where you can **do** something (retry, fall back, return a 4xx); elsewhere let them propagate.
3. Never show raw exception text to users - it can leak prompts, keys or paths. Log it with the request ID; return a generic message.
4. `asyncio.CancelledError` and `KeyboardInterrupt` derive from `BaseException`, so `except Exception` correctly lets them through.

Python 3.11 added **exception groups** (`except*`) for when several concurrent tasks fail at once; you will meet them with `asyncio.TaskGroup` in Chapter 3.

## Logging like you will need it at 2 a.m.
`print` goes nowhere useful in production. Use the `logging` module, emit **structured** (JSON) lines, and attach a **request ID** to every line so you can follow one user's request across retrieval, model calls and tools.

`contextvars` gives you a per-request value that works correctly with both threads and asyncio tasks:

```python
import contextvars
import json
import logging

request_id: contextvars.ContextVar[str] = contextvars.ContextVar("request_id", default="-")

class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            "level": record.levelname,
            "logger": record.name,
            "msg": record.getMessage(),
            "request_id": request_id.get(),
        }
        for key in ("model", "input_tokens", "output_tokens", "latency_ms"):
            if hasattr(record, key):                 # fields passed via extra={...}
                payload[key] = getattr(record, key)
        return json.dumps(payload)

handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
logging.basicConfig(level=logging.INFO, handlers=[handler], force=True)
log = logging.getLogger("llm")

request_id.set("req-42")
log.info("llm call", extra={"model": "small", "input_tokens": 812, "output_tokens": 95, "latency_ms": 1430})
# {"level": "INFO", "logger": "llm", "msg": "llm call", "request_id": "req-42", "model": "small", ...}
```

Log one line per model call with model, tokens, latency, retries, outcome and request ID; it answers most cost, latency and quality questions later.

What **not** to log: API keys, full prompts containing personal data, raw user documents. Log IDs and sizes, and scrub emails and phone numbers if you must log text. Use `logger.exception(...)` inside `except` blocks so the traceback is included.

## Packaging and environments
"Works on my machine" is a packaging failure. A modern Python project declares everything in `pyproject.toml` and pins exact versions in a lock file.

### With uv
```bash
# one-time: install uv (see the uv docs for your OS), then
uv init --package my-ai-app       # creates pyproject.toml and a src/ layout
cd my-ai-app
uv add fastapi "uvicorn[standard]" httpx pydantic-settings
uv add --dev pytest pytest-asyncio ruff mypy
uv run pytest                     # runs inside the project's virtual environment
uv sync --frozen                  # in CI/Docker: install exactly what uv.lock says
```

With plain tools the equivalent is `python -m venv .venv`, activate it, `pip install -e ".[dev]"`, and pip-tools to compile a lock file.

### A pyproject.toml you can start from
```toml
[project]
name = "my-ai-app"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = [
    "fastapi>=0.115",
    "uvicorn[standard]>=0.30",
    "httpx>=0.27",
    "pydantic>=2.7",
    "pydantic-settings>=2.3",
]

[project.optional-dependencies]
dev = ["pytest>=8", "pytest-asyncio>=0.23", "ruff>=0.5", "mypy>=1.10"]
[tool.pytest.ini_options]
asyncio_mode = "auto"
testpaths = ["tests"]
```

(`uv add --dev` writes dev tools into a `[dependency-groups]` table instead of optional dependencies; both work, pick one per project.)

The principle interviewers want: **ranges in `pyproject.toml`, exact pins in the lock file, and CI installs from the lock**. Ranges keep the library flexible; the lock makes builds reproducible. LLM SDKs change quickly, so an unpinned deploy can silently pick up a breaking change.

## A project skeleton you can reuse
```text
my_ai_app/
  pyproject.toml
  src/app/
    main.py          # FastAPI entrypoint
    config.py        # pydantic-settings
    llm.py           # model client wrapper
    prompts/         # prompt templates as files
    services/        # business logic
  tests/
```
Keep **prompts out of code** and **secrets out of git**. These two habits alone separate junior from mid-level engineers in review.

Why each piece earns its place: **`llm.py`** is the one place for timeouts, retries, token logging and provider switching, and the one thing to fake in tests. **`prompts/`** as files because prompts change more often than code and deserve diffs in review. **`services/`** holds use cases and depends on interfaces, not on FastAPI, so business logic is testable without HTTP. **`config.py`** is the only place that reads environment variables. And `.env` lives in `.gitignore`, with a committed `.env.example`.

<figure class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="pylayers-t pylayers-d">
<title id="pylayers-t">Layers of an AI backend</title><desc id="pylayers-d">Requests enter the API layer, which calls services. Services depend on small interfaces for the LLM, retrieval and storage. Concrete adapters implement those interfaces, and tests swap in fakes. Configuration and prompts are loaded from outside the code.</desc>
<defs><marker id="ah-pylayers" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="40" width="160" height="58" rx="10"/><text class="d-txt" x="110" y="65">API layer</text><text class="d-sub" x="110" y="82">FastAPI routes</text>
<rect class="d-box" x="230" y="40" width="160" height="58" rx="10"/><text class="d-txt" x="310" y="65">Services</text><text class="d-sub" x="310" y="82">use cases, no HTTP</text>
<rect class="d-box alt" x="430" y="40" width="300" height="58" rx="10"/><text class="d-txt" x="580" y="65">Interfaces (Protocols)</text><text class="d-sub" x="580" y="82">ChatModel, Retriever, Repository</text>
<path class="d-line" d="M190 69H228" marker-end="url(#ah-pylayers)"/><path class="d-line" d="M390 69H428" marker-end="url(#ah-pylayers)"/>
<rect class="d-box good" x="430" y="160" width="140" height="58" rx="10"/><text class="d-txt" x="500" y="185">Real adapters</text><text class="d-sub" x="500" y="202">SDK, vector DB, SQL</text>
<rect class="d-box warn" x="590" y="160" width="140" height="58" rx="10"/><text class="d-txt" x="660" y="185">Test fakes</text><text class="d-sub" x="660" y="202">scripted replies</text>
<path class="d-line dash" d="M500 98V158" marker-end="url(#ah-pylayers)"/><path class="d-line dash" d="M660 98V158" marker-end="url(#ah-pylayers)"/>
<text class="d-sub" x="580" y="134">implemented by</text>
<rect class="d-box" x="30" y="160" width="360" height="58" rx="10"/><text class="d-txt" x="210" y="185">config.py + prompts/</text><text class="d-sub" x="210" y="202">settings from env, prompt files loaded at startup</text>
<path class="d-line dash" d="M310 158V100" marker-end="url(#ah-pylayers)"/>
</svg>
<figcaption>Depend on small interfaces: production wires in real adapters, tests wire in fakes, and nothing in the service layer knows the difference.</figcaption>
</figure>

With the core in place, the next chapter makes your code **checkable**: types, Pydantic, settings and the validate-retry loop.
