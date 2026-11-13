Type hints turn Python from "hope it works" into something your editor and CI can check. In AI apps they matter doubly because LLM outputs are **untrusted input** - you must validate them.

Keep two jobs apart. **Static typing** (hints + mypy/pyright) catches mistakes in *your* code before it runs; hints have no effect at runtime. **Runtime validation** (Pydantic) checks *data from outside* - request bodies, environment variables, JSON from a model - while the program runs. An AI backend needs both.

## Type hints you will actually use
```python
from collections.abc import Callable, Iterator, Sequence
from typing import Any, Literal

def top_k(scores: Sequence[float], k: int = 5) -> list[int]: ...
def stream_tokens(prompt: str) -> Iterator[str]: ...
def find_user(user_id: str) -> dict[str, Any] | None: ...       # may return None
Role = Literal["system", "user", "assistant", "tool"]          # a fixed set of strings
Scorer = Callable[[str, str], float]                           # a function type
```

Practical rules:
- Use built-in generics (`list[str]`, `dict[str, int]`) - no need to import `List`/`Dict` from `typing` on 3.9+.
- Write `X | None` (3.10+) instead of `Optional[X]`, and handle the `None` case - mypy will make you.
- Accept broad, return specific: take `Sequence[float]` or `Iterable[str]` as parameters (so callers can pass lists, tuples or generators), return a concrete `list`.
- `Literal` is perfect for model names, roles, routes and statuses. It documents the allowed values and Pydantic enforces them at runtime.
- `Any` switches checking off. Use it at the edges (raw JSON) and convert to real types quickly.

### TypedDict: typing the dicts you cannot avoid
SDKs and JSON give you dicts. `TypedDict` describes their shape for the type checker without changing them at runtime:

```python
from typing import Literal, NotRequired, TypedDict

class ChatMessage(TypedDict):
    role: Literal["system", "user", "assistant"]
    content: str
    name: NotRequired[str]          # optional key (3.11+)

msg: ChatMessage = {"role": "user", "content": "hi"}
```

A `TypedDict` is still a plain `dict` at runtime: zero overhead, zero validation. Great for typing messages you build yourself; not enough for data you receive.

### Protocol: interfaces without inheritance
`Protocol` gives you structural typing ("if it has these methods, it fits"). This is the single most useful typing feature for AI code, because it lets you swap model providers and fakes without a shared base class:

```python
from typing import Protocol

class ChatModel(Protocol):
    def complete(self, system: str, user: str) -> str: ...

class FakeModel:                      # note: does not inherit from ChatModel
    def __init__(self, replies: list[str]) -> None:
        self.replies = list(replies)
        self.calls: list[tuple[str, str]] = []

    def complete(self, system: str, user: str) -> str:
        self.calls.append((system, user))
        return self.replies.pop(0)

def summarise(model: ChatModel, text: str) -> str:
    return model.complete("Summarise in one sentence.", text)

print(summarise(FakeModel(["A short summary."]), "long text ..."))   # type-checks and runs
```

Any class with a matching `complete` method satisfies `ChatModel`: an OpenAI adapter, an Anthropic adapter, a local model, or a fake that records calls. The type checker verifies the match; at runtime nothing special happens. (Add `@typing.runtime_checkable` if you need `isinstance` checks, which only test that the methods exist.)

### Generics
Generics let one function or class work for many types while keeping precise types. Python 3.12 added a compact syntax:

```python
# Python 3.12+
def first[T](items: list[T]) -> T:
    return items[0]

x = first([1, 2, 3])          # checker infers int
```

On 3.11 the same thing uses `T = TypeVar("T")`. Pydantic models can be generic too, which is handy for API envelopes like `Page[Document]`.

### Annotated: attaching metadata to a type
`Annotated[int, ...]` is an `int` for the type checker, with extra metadata that libraries read. Pydantic reads constraints from it and FastAPI reads `Depends`, `Query` and `Header` from it:

```python
from typing import Annotated
from pydantic import Field

TopK = Annotated[int, Field(ge=1, le=50)]       # reusable constrained type
```

You will see `Annotated` everywhere in modern FastAPI code in Chapter 3.

## dataclass vs Pydantic vs TypedDict
| | `TypedDict` | `@dataclass` | Pydantic `BaseModel` |
|---|---|---|---|
| Runtime type | plain `dict` | normal class | class with validation |
| Validates input | No | No (hints are not enforced) | Yes, with clear errors |
| Coerces types | No | No | Yes in default (lax) mode, e.g. `"3"` -> `3` |
| JSON in/out | manual | manual | `model_validate_json`, `model_dump_json` |
| JSON Schema | No | No | `model_json_schema()` |
| Cost | none | very low | low, but real (Rust core in v2) |
| Use for | typing dicts you build | internal value objects | anything crossing a trust boundary |

The rule of thumb: **validate at the edges, trust in the middle**. Request bodies, settings, model output, tool arguments and third-party API responses go through Pydantic. Once data is validated, internal code can pass plain dataclasses or the models themselves around.

## Pydantic v2 in depth
Pydantic v2 rewrote the core in Rust (`pydantic-core`), so validation is much faster than v1, and renamed most of the API. If you learnt v1, the important renames are: `.dict()` -> `model_dump()`, `.json()` -> `model_dump_json()`, `parse_obj` -> `model_validate`, `parse_raw` -> `model_validate_json`, `@validator` -> `@field_validator`, `@root_validator` -> `@model_validator`, and `class Config` -> `model_config = ConfigDict(...)`.

### Fields and constraints
```python
from datetime import date
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field

class Document(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    doc_id: str = Field(pattern=r"^[A-Z]+-[A-Z0-9-]+$")
    title: str = Field(min_length=1, max_length=200)
    doc_type: Literal["policy", "faq", "wiki"]
    effective_date: date
    tags: list[str] = []          # fine in Pydantic: defaults are copied per instance

doc = Document.model_validate({"doc_id": "POL-LEAVE-V2", "title": "  Leave Policy ",
                               "doc_type": "policy", "effective_date": "2026-04-01"})
print(doc.title, doc.effective_date.year)   # Leave Policy 2026
```

The title was stripped and the ISO string became a real `date`. `extra="forbid"` means an unexpected key is an error rather than silently ignored - very useful when validating model output, because a model that invents a field is telling you something went wrong. (The default is `"ignore"`; use `"allow"` to keep extras.)

Unlike plain functions and dataclasses, `tags: list[str] = []` is safe in Pydantic, which copies mutable defaults per instance - a common follow-up to the mutable-default question.

By default Pydantic is **lax**: it converts compatible values (`"3"` -> `3`, `"2026-04-01"` -> `date`). Use `strict=True` on a field or `ConfigDict(strict=True)` when coercion would hide bugs.

### Validators
```python
from datetime import date
from pydantic import BaseModel, Field, field_validator, model_validator

class LeaveRequest(BaseModel):
    employee_id: str = Field(pattern=r"^E\d{4}$")
    leave_type: str
    start: date
    end: date

    @field_validator("leave_type")
    @classmethod
    def normalise_type(cls, v: str) -> str:
        v = v.strip().lower()
        if v not in {"annual", "sick"}:
            raise ValueError("leave_type must be 'annual' or 'sick'")
        return v

    @model_validator(mode="after")
    def check_range(self) -> "LeaveRequest":
        if self.end < self.start:
            raise ValueError("end must be on or after start")
        return self

LeaveRequest(employee_id="E2004", leave_type=" Annual ", start="2026-11-09", end="2026-11-13")
```

- `@field_validator` checks or transforms one field. It runs after type conversion by default (`mode="after"`); `mode="before"` sees the raw input, useful for cleaning strings before parsing.
- `@model_validator(mode="after")` sees the whole validated object - the place for cross-field rules such as date ranges.
- Raise `ValueError` (or `AssertionError`) inside validators; Pydantic wraps it into a `ValidationError` with the field location.

### Reading errors
```python
from pydantic import ValidationError

try:
    LeaveRequest(employee_id="2004", leave_type="vacation", start="2026-11-13", end="2026-11-09")
except ValidationError as e:
    print(e.error_count())                      # 2
    for err in e.errors(include_url=False):
        print(err["loc"], err["msg"])
# ('employee_id',) String should match pattern '^E\d{4}$'
# ('leave_type',) Value error, leave_type must be 'annual' or 'sick'
```

Field errors are collected together; the model-level `after` validator only runs if all fields were valid, which is why the date-range error is not in this list. `str(e)` gives a readable multi-line summary - exactly what you feed back to a model in the retry loop below.

### Serialising
`model_dump()` returns Python objects (dates stay `date`), `model_dump(mode="json")` returns JSON-safe values, and `model_dump_json()` returns a string. Useful options: `exclude_none=True`, `include`/`exclude`, `by_alias=True` (with `Field(alias=...)` for camelCase APIs). In FastAPI, `response_model` uses these to shape and filter what leaves your API.

### JSON Schema: the bridge to structured output
`Ticket.model_json_schema()` produces a JSON Schema dict. Provider structured-output modes and tool definitions take JSON Schema, so one Pydantic model can define the schema you send to the model **and** validate what comes back. The official SDKs accept Pydantic models directly in their parse helpers for exactly this reason (the GenAI handbook shows one).

### Discriminated unions: parsing "one of several shapes"
Agents and tool-using models return one of several action types. A discriminated union picks the right model from a tag field, with clear errors:

```python
from typing import Annotated, Literal, Union
from pydantic import BaseModel, Field, TypeAdapter

class Search(BaseModel):
    action: Literal["search"]
    query: str

class Answer(BaseModel):
    action: Literal["answer"]
    text: str
    citations: list[str] = []

Action = Annotated[Union[Search, Answer], Field(discriminator="action")]
parse_action = TypeAdapter(Action)

step = parse_action.validate_json('{"action": "search", "query": "sick leave policy"}')
print(type(step).__name__, step.query)      # Search sick leave policy
```

`TypeAdapter` validates types that are not `BaseModel` subclasses (unions, `list[Document]`, `dict[str, int]`). With the discriminator, Pydantic looks at `action` first and validates against only the matching model, so errors are about the right shape instead of a confusing list for every branch.

## Pydantic for structured LLM output
```python
from pydantic import BaseModel, Field, ValidationError

class Ticket(BaseModel):
    summary: str = Field(max_length=300)
    urgency: Literal["low", "medium", "high"]
    needs_human: bool = False

try:
    ticket = Ticket.model_validate_json(llm_output)
except ValidationError as e:
    # retry once, feeding the error back to the model
    ...
```
This **validate -> retry** loop is the backbone of reliable structured extraction.

(The snippet above is the idea in miniature; it needs `from typing import Literal` and an `llm_output` string. Here is the complete, runnable version.)

### The full validate-retry loop
```python
import logging
import re
from typing import Literal, Protocol
from pydantic import BaseModel, Field, ValidationError

logger = logging.getLogger("extract")

class ChatModel(Protocol):
    def complete(self, system: str, user: str) -> str: ...

class Ticket(BaseModel):
    summary: str = Field(max_length=300)
    urgency: Literal["low", "medium", "high"]
    needs_human: bool = False

SYSTEM = (
    "Extract a support ticket from the email. Reply with JSON only, matching this schema:\n"
    f"{Ticket.model_json_schema()}"
)
FENCE = re.compile(r"^`{3}(?:json)?\s*|\s*`{3}$")

def extract_ticket(model: ChatModel, email: str, max_attempts: int = 3) -> Ticket | None:
    user = email
    for attempt in range(1, max_attempts + 1):
        raw = model.complete(SYSTEM, user)
        cleaned = FENCE.sub("", raw.strip())          # models sometimes wrap JSON in code fences
        try:
            return Ticket.model_validate_json(cleaned)
        except ValidationError as e:
            logger.warning("attempt %d invalid: %s", attempt, e.errors(include_url=False))
            user = (
                f"{email}\n\nYour previous reply was:\n{raw}\n\n"
                f"It failed validation:\n{e}\n\nReturn corrected JSON only."
            )
    return None                                       # caller decides: default, queue for review, 4xx

class FakeModel:
    def __init__(self, replies: list[str]) -> None:
        self.replies = list(replies)
    def complete(self, system: str, user: str) -> str:
        return self.replies.pop(0)

fake = FakeModel([
    '{"summary": "Refund not received after 3 weeks", "urgency": "urgent"}',     # bad enum
    '{"summary": "Refund not received after 3 weeks", "urgency": "high", "needs_human": true}',
])
print(extract_ticket(fake, "I was promised a refund three weeks ago and nothing has arrived."))
# summary='Refund not received after 3 weeks' urgency='high' needs_human=True
```

Why each detail is there:
- **The schema is in the prompt**, generated from the model class, so prompt and validator can never drift apart.
- **The exact validation error goes back to the model.** "Input should be 'low', 'medium' or 'high'" is a precise instruction; models fix this kind of mistake reliably on the second try.
- **Attempts are capped** and the function returns `None` instead of looping forever or raising into the user's face. The caller chooses the fallback.
- **Every failure is logged**, so you can measure how often the first attempt fails. If it is often, fix the prompt or switch to provider-enforced structured output.

<figure class="diagram">
<svg viewBox="0 0 760 235" role="img" aria-labelledby="pyretry-t pyretry-d">
<title id="pyretry-t">Validate and retry loop</title><desc id="pyretry-d">The LLM reply is cleaned and validated with Pydantic. A valid reply becomes a typed object. An invalid reply sends the validation errors back to the model for another attempt, until the attempt limit is reached, after which a safe fallback is used.</desc>
<defs><marker id="ah-pyretry" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="40" width="130" height="58" rx="10"/><text class="d-txt" x="95" y="65">LLM call</text><text class="d-sub" x="95" y="82">schema in prompt</text>
<rect class="d-box" x="200" y="40" width="130" height="58" rx="10"/><text class="d-txt" x="265" y="65">Clean reply</text><text class="d-sub" x="265" y="82">strip code fences</text>
<rect class="d-box alt" x="370" y="40" width="150" height="58" rx="10"/><text class="d-txt" x="445" y="65">Pydantic validate</text><text class="d-sub" x="445" y="82">types, enums, limits</text>
<rect class="d-box good" x="570" y="40" width="160" height="58" rx="10"/><text class="d-txt" x="650" y="65">Typed object</text><text class="d-sub" x="650" y="82">safe to use in code</text>
<path class="d-line" d="M160 69H198" marker-end="url(#ah-pyretry)"/><path class="d-line" d="M330 69H368" marker-end="url(#ah-pyretry)"/><path class="d-line" d="M520 69H568" marker-end="url(#ah-pyretry)"/>
<text class="d-sub" x="544" y="60">valid</text>
<rect class="d-box warn" x="370" y="150" width="150" height="54" rx="10"/><text class="d-txt" x="445" y="173">Feed errors back</text><text class="d-sub" x="445" y="190">if attempts remain</text>
<path class="d-line dash" d="M445 98V148" marker-end="url(#ah-pyretry)"/><text class="d-sub" x="478" y="128">invalid</text>
<path class="d-line dash" d="M370 177H95V100" marker-end="url(#ah-pyretry)"/><text class="d-sub" x="232" y="170">retry with the error text</text>
<rect class="d-box warn" x="570" y="150" width="160" height="54" rx="10"/><text class="d-txt" x="650" y="173">Fallback</text><text class="d-sub" x="650" y="190">default or human review</text>
<path class="d-line" d="M520 177H568" marker-end="url(#ah-pyretry)"/><text class="d-sub" x="650" y="224">when the attempt limit is reached</text>
</svg>
<figcaption>The validate-retry loop: precise errors go back to the model, attempts are capped, and there is always a safe exit.</figcaption>
</figure>

### When to use provider-enforced structured output instead
Most major providers now offer a structured-output or JSON-schema mode that constrains generation so the reply matches your schema. Use it when available: first-attempt failures drop sharply. **Keep the Pydantic validation anyway** - schemas cannot express every business rule (date ranges, "citations must be among the retrieved IDs"), providers differ in which schema features they support, and you may switch providers later. The loop above then becomes a rarely used safety net instead of the main mechanism.

## Settings management
```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    openai_api_key: str
    model: str = "gpt-4.1-mini"
    max_retries: int = 3

settings = Settings()   # reads from environment / .env
```

That is the minimum. (Strictly, plain `BaseSettings` reads environment variables; reading a `.env` file needs `env_file` in the config, shown next, and `pydantic-settings` is a separate install: `pip install pydantic-settings`.) A production version adds a `.env` file, a prefix so variables do not clash, secret masking and a cached accessor:

```python
from functools import lru_cache
from typing import Literal
from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="APP_", extra="ignore")

    llm_provider: Literal["openai", "anthropic", "fake"] = "fake"
    openai_api_key: SecretStr | None = None        # reads APP_OPENAI_API_KEY
    model: str = "gpt-4.1-mini"
    max_retries: int = Field(default=3, ge=0, le=10)
    request_timeout_s: float = 30.0
    max_input_chars: int = 8000

@lru_cache
def get_settings() -> Settings:
    return Settings()
```

What each choice buys you:
- **Typed and validated at startup.** `APP_MAX_RETRIES=lots` fails immediately with a clear error, not at 3 a.m. on the first retry. Fail fast on bad config.
- **`SecretStr`** prints as `**********` in logs and reprs; you call `.get_secret_value()` only where the key is actually used.
- **A prefix** matters more than it looks: without one, a field called `model` silently reads any `MODEL` variable already set on the machine.
- **`Literal` for the provider** means a typo in `APP_LLM_PROVIDER` is caught at boot.
- **`lru_cache` on `get_settings`** builds the object once and gives FastAPI a function to depend on (and tests a function to override).
- **Environment variables override `.env`**, so the same image runs in dev, staging and production with different settings.

## Clean code rules that matter
1. Functions do one thing and are under ~30 lines.
2. Pass dependencies in (`def answer(q, retriever, llm)`) - this makes mocking trivial.
3. Prefer `dataclass`/`BaseModel` to raw dicts.
4. Raise specific exceptions; never `except Exception: pass`.
5. Log with `logging`, not `print`, and include request IDs.

Two more that are specific to LLM code:

6. **Put rules with a correct answer in code, not in the prompt.** Permissions, date maths, totals, token budgets and "which document applies" have right answers - compute them deterministically and let the model do what only it can do: understand language and write.
7. **Keep provider details behind one interface.** Message formats, tool-call shapes and quirks differ between providers. Translate at the boundary so the rest of your code speaks one format.

### From a real project: a provider-agnostic LLM layer
A production-style HR assistant project (the author's own; RAG over HR policies plus leave-management tools) had to run against Anthropic, OpenAI and Groq. The design kept the rest of the codebase unaware of which provider was active:

- **One small protocol**, roughly `complete(system, messages, tools, output_schema, allow_tools, timeout) -> LLMResponse`. The agent loop only ever called this.
- **One internal message format.** The agent always spoke a single format (system blocks, tool calls and tool results); each provider adapter translated to and from its own API.
- **Quirks handled in the adapter, not the agent.** One provider would not accept a JSON schema together with tools, so that adapter asked for JSON in the prompt and extracted it; one model sometimes sent `null` for optional tool arguments, so the adapter normalised those. None of this leaked into business logic.
- **A scripted fake implementing the same protocol** drove a large deterministic test suite with no API key, which is what made refactoring safe.
- **The provider was a typed setting**, so switching was a configuration change, not a code change.

The interview line from that project: *"The LLM interprets and writes; code enforces every rule that has a correct answer."* It is a good sentence to have ready, because it shows you know where models are unreliable.

## Common mistakes in typed AI code
- Treating type hints as validation: `def f(x: int)` happily accepts `"3"` at runtime, and `TypedDict` or `dataclass` output is never checked.
- Leaving `extra="ignore"` (the default) on output models, hiding unexpected keys from the model.
- Validating the JSON shape but not the meaning: a well-formed citation ID that was never retrieved is still a hallucination.
- Reading `os.environ` all over the codebase instead of one typed `Settings` object.
