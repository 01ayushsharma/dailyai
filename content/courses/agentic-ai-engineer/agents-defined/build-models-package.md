> **Build.** You extend the `delaydesk/` package. Everything runs offline, with no API key and no network. Python 3.11 or newer.

## Goal

Create the Delay Desk project: a Python package with a single model interface, a deterministic scripted fake model that every later exercise will use, three provider adapters that read their key from the environment, and the fictional Tallypath Rail data loaded into validated objects. Finish with tests that pass in under a second.

By the end you will have the foundation every other Build in this course adds to: `delaydesk.models` and `delaydesk.data`, plus a test suite you can run after every change.

## Scenario

Tallypath Rail has approved the Delay Desk project. You are the first engineer on it, and the first week is not about agents at all. It is about making sure that six months from now, with eight people on the team, nobody has to guess which model the code is talking to, nobody has a key in a file, and the test suite runs on a laptop on a train with no signal.

Two decisions get made this week and never revisited. First, **one seam**: all model access goes through one small interface, so swapping providers is a line at the edge of the program. Second, **offline by default**: the tests use a scripted model that replays fixed replies, so a red build means your code changed, not that a provider was slow.

### Why this shape, and not a simpler one

Two reasonable objections are worth answering before you write any code, because both come up in review.

*"Why not just call the provider's own client library?"* Because there are three of them, they disagree about almost everything - how the system prompt is passed, where the key goes, what the usage figures are called - and every one of those disagreements would otherwise appear in your business logic. One adapter per provider turns a scattered problem into three small files. We use plain HTTP through `httpx` rather than three vendor SDKs for the same reason: fewer dependencies, one shape to read, and nothing to install beyond what this course already pins.

*"Why a fake model rather than mocking the HTTP calls?"* Because a mock at the HTTP layer is a mock of one provider's wire format, which is exactly the detail the seam exists to hide. Mock the seam and the test says something about your agent. Mock `httpx` and the test says something about your understanding of a vendor's JSON, and it breaks when you change vendor.

The cost of both decisions is one extra layer of indirection. That is the right trade here, because you will be writing against this interface in every remaining module of the course.

## Files this Build adds

```text
delaydesk/
  __init__.py
  models.py                 <- the interface, the scripted fake, three adapters
  data.py                   <- typed records and the loader
  dataset/
    bookings.json           <- fictional
    trains.json             <- fictional
    disruptions.json        <- fictional
    policy.json             <- fictional
tests/
  test_models.py
  test_data.py
```

Nothing outside these files is touched, and nothing here depends on a later module.

## Step by step

**1. Set up the project.**

```powershell
mkdir delaydesk-project
cd delaydesk-project
python -m venv .venv
.venv\Scripts\activate
python -m pip install "pydantic==2.10.6" "httpx==0.28.1" "pytest==8.3.5"
```

On macOS or Linux, activate with `source .venv/bin/activate`; `python3` may be the command. Then create the folders: `delaydesk/dataset/` and `tests/`.

**2. Decide the interface before writing it.** Write down, in one sentence, what a model is to the rest of your code: *given a list of messages, return one reply with its text and its token counts*. That sentence is the whole of `ChatModel`. Resist adding streaming, retries or a plan-and-act method now. Narrow is not the same as frozen: you keep the interface small, and when a real need arrives you widen it once, deliberately, knowing what it is for. Module 3 is that moment - it adds tool calling - which is why `ModelReply` already reserves a `tool_calls` field for the answer to land in.

Three design choices worth understanding rather than copying:

- `complete()` takes `temperature` as `float | None`, defaulting to `None`, and the adapters only send it when it is set. Several current models reject sampling parameters outright, so an interface that insists on sending one cannot talk to them.
- `ModelReply` carries `input_tokens` and `output_tokens`, not just text. Module 4 budgets runs with these, and retrofitting them later means touching every call site.
- `ModelReply.tool_calls` is reserved, not used: it stays `None` all the way through module 2, and holds plain dicts from module 3 onward. Reserving the one widening you can already see costs nothing and keeps every call site valid when it arrives.
- Errors form a small tree: `DelayDeskError` at the root, `ModelError` beneath it, and `ScriptExhausted` and `MissingApiKey` beneath that. Callers can catch broadly or narrowly without string-matching messages.

**3. Write `delaydesk/models.py`.** The full file is below. Four parts: the error classes, the message and reply records, `ScriptedModel`, and the three adapters plus helpers.

The fake model is the part to read carefully. It replays its `script` in order, records every call in `calls`, and raises `ScriptExhausted` rather than inventing a reply when the list runs out. That last rule is doing real work: it turns "my loop ran more steps than I expected" from a silent cost into a failing test.

One caution about the adapters. The default model id in each one is an example of the *shape*, not a recommendation: providers retire model ids on published timetables, and a name that is current when you read this will be gone within a year or two. Check the provider's own model list before you point any of these at a real key, and treat the id as configuration rather than a constant. The same goes for parameter names that providers rename as they go - the OpenAI adapter sends `max_completion_tokens` because `max_tokens` is deprecated on that endpoint.

**4. Write `delaydesk/data.py` and the four dataset files.** The records are pydantic models, so a typo in the JSON is a loud validation error at load time rather than a `KeyError` in a tool three modules from now. That claim only holds if the types are tight enough to notice, so every closed set is a `Literal` rather than a `str`: `fare_class`, `ticket_type`, `status` and `cause`. This is the same rule `structured-output-schemas` gives for model output, applied to your own data.

It is worth proving rather than believing. Change one `fare_class` in `bookings.json` from `"standard"` to `"standrad"` and load the data:

```text
pydantic_core._pydantic_core.ValidationError: 1 validation error for DeskData
bookings.0.fare_class
  Input should be 'standard' or 'first' [type=literal_error, input_value='standrad', input_type=str]
    For further information visit https://errors.pydantic.dev/2.10/v/literal_error
```

That is the error naming the file position, the field and the values it allows. Had `fare_class` been a plain `str` with the allowed values written in a comment, the same typo would have loaded without a murmur and surfaced weeks later as a fare the pricing code could not classify. Write the comment as a type and the loader enforces it for you.

`DeskData` holds the four collections and the three lookups the module 3 tools will need: `find_booking`, `find_train` and `find_disruption`.

Two conventions are fixed here for the whole course. Money is an integer number of pence, in fields ending `_pence`; a float would produce `48.499999999999996` in a reconciliation report. And both `find_train` and `find_disruption` need a train *and* a date. A `Train` row is one train on one day: the route and the clock times repeat every morning, but the seats left do not, and only some days were disrupted. `TP2207` is full on 11 March; that fact belongs to the 11th, not to `TP2207`.

**5. Write the tests.** Two files, plain `assert` statements, no fixtures. They cover: the scripted model replays in order, it records what it was asked, it raises when exhausted, clearing its call log does not move its script position, replies carry token counts, `parse_structured` accepts clean JSON and fenced JSON and rejects prose, an adapter refuses to run with no key, every dataset file loads and validates, booking lookup is forgiving about case and spacing, an unknown reference returns `None`, train and disruption lookups both need the date, a typo in a closed set fails validation, and the policy bands pick the highest band reached.

Each test file starts by putting the project root on `sys.path`, so the file runs under `pytest` *and* as a plain script.

**6. Run them.**

```powershell
python -m pytest tests -q
```

## Expected output

```text
...................                                                      [100%]
19 passed in 0.28s
```

Your timing will differ; the count should not. Each file also runs on its own:

```powershell
python tests\test_data.py
```

```text
ok test_a_typo_in_a_closed_set_fails_validation
ok test_booking_lookup_ignores_case_and_spaces
ok test_bookings_point_at_trains_that_exist
ok test_disruption_lookup_needs_the_train_and_the_date
ok test_every_file_loads_and_validates
ok test_money_is_always_whole_pence
ok test_policy_bands_pick_the_highest_band_reached
ok test_train_lookup_needs_the_train_and_the_date
ok test_unknown_booking_returns_none
```

## Self-check

- [ ] `python -m pytest tests -q` reports 19 passed, with no network access.
- [ ] No API key appears anywhere in the repository, real or invented.
- [ ] `ScriptedModel(script=["a"])` raises `ScriptExhausted` on its second call, naming the counts.
- [ ] `load_desk_data().find_booking("tp-4417")` finds the booking despite the lower case.
- [ ] `load_desk_data().find_train("TP2207", "2026-03-11").seats_free` is `0`, and `find_train("TP2207", "2026-03-12")` is `None`: that service has no row on the 12th.
- [ ] `load_desk_data().find_disruption("TP1042", "2026-03-12")` returns `None`, because that train ran on the 12th but was only disrupted on the 11th.
- [ ] `DeskData.policy.percent_for_delay(74)` returns `50`, and `percent_for_delay(12)` returns `0`.
- [ ] Every money value you can find is an `int` whose field name ends in `_pence`.
- [ ] Deleting a required field from `bookings.json` makes `load_desk_data()` fail with a pydantic validation error naming the field. Put it back.
- [ ] Misspelling a `fare_class`, `ticket_type`, `status` or `cause` value fails the same way, naming the field and listing the values it allows. Put it back.

## Stretch goal

Add a `transcript()` method to `ScriptedModel` that returns the conversation it saw on its most recent call as a list of `"role: content"` strings, truncated to 80 characters each, and a test that asserts the first line starts with `system:`.

Then use it to catch a real class of bug: write a test that fails if the system prompt was *not* sent on every call. One line, and it is the test that saves you the afternoon when someone refactors the prompt assembly and drops the policy.

**Expected result:** `model.transcript()` on a model whose last call sent a system message and a user message returns two strings, the first beginning `system: You are Tallypath Rail's Delay Desk`. The all-calls assertion is `assert all(call[0].role == "system" for call in model.calls)`.

## The full code

### `delaydesk/__init__.py`

```python
"""Tallypath Rail Delay Desk - the running project for this course."""

__all__ = ["data", "models"]
```


### `delaydesk/models.py`

```python
"""Model access for the Delay Desk.

One interface, several implementations: a scripted fake model that needs no
network, and thin adapters for three hosted providers that read their key from
an environment variable.
"""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field
from typing import Protocol, TypeVar

from pydantic import BaseModel, ValidationError


class DelayDeskError(Exception):
    """Base class for every error this package raises."""


class ModelError(DelayDeskError):
    """Something went wrong while talking to a model."""


class ScriptExhausted(ModelError):
    """A ScriptedModel was called more times than its script allows."""


class MissingApiKey(ModelError):
    """A provider adapter was built without its key in the environment."""


@dataclass(frozen=True)
class ChatMessage:
    """One turn of the conversation sent to a model."""

    role: str  # "system", "user" or "assistant"
    content: str


@dataclass(frozen=True)
class ModelReply:
    """What a model gave back, plus what it cost."""

    text: str
    model: str
    input_tokens: int = 0
    output_tokens: int = 0
    finish_reason: str = "stop"
    # Filled in from module 3, when the model is allowed to ask for a tool.
    # Plain dicts for now; module 3 gives this field a proper type.
    tool_calls: list[dict] | None = None


class ChatModel(Protocol):
    """Every model the Delay Desk can use looks like this."""

    name: str

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
    ) -> ModelReply:
        """Send the conversation and return one reply."""


@dataclass
class ScriptedModel:
    """A fake model that replays a fixed list of replies, in order.

    Deterministic, offline and free. Every test and exercise in this course
    uses it, so results never depend on a provider being up.
    """

    script: list[str]
    name: str = "scripted"
    calls: list[list[ChatMessage]] = field(default_factory=list)
    # The script position is its own variable, not len(calls): a test that
    # clears or rebuilds the call log must not rewind or exhaust the script.
    _index: int = field(default=0, init=False, repr=False)

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
    ) -> ModelReply:
        if self._index >= len(self.script):
            raise ScriptExhausted(
                f"ScriptedModel has {len(self.script)} replies but was called "
                f"{self._index + 1} times"
            )
        text = self.script[self._index]
        self._index += 1
        self.calls.append(list(messages))
        return ModelReply(
            text=text,
            model=self.name,
            input_tokens=count_tokens_roughly(messages),
            output_tokens=max(1, len(text) // 4),
        )

    @property
    def call_count(self) -> int:
        """How many replies have been handed out, whatever `calls` holds."""
        return self._index


def count_tokens_roughly(messages: list[ChatMessage]) -> int:
    """A rough token count: about four characters per token.

    Good enough for budgets and tests. For real billing, ask the provider.
    """
    characters = sum(len(m.role) + len(m.content) for m in messages)
    return max(1, characters // 4)


T = TypeVar("T", bound=BaseModel)

# `{3} is three backticks; written this way so the pattern is safe in docs.
_FENCE = re.compile(r"`{3}(?:json)?\s*(.*?)`{3}", re.DOTALL)


def parse_structured(text: str, schema: type[T]) -> T:
    """Turn a model's reply into a validated object, or raise ModelError."""
    candidate = text.strip()
    fenced = _FENCE.search(candidate)
    if fenced:
        candidate = fenced.group(1).strip()
    try:
        payload = json.loads(candidate)
    except json.JSONDecodeError as exc:
        raise ModelError(f"reply was not JSON: {exc}") from exc
    try:
        return schema.model_validate(payload)
    except ValidationError as exc:
        raise ModelError(f"reply did not match {schema.__name__}: {exc}") from exc


def _require_key(variable: str) -> str:
    key = os.environ.get(variable)
    if not key:
        raise MissingApiKey(
            f"set {variable} in your environment, or use ScriptedModel for offline work"
        )
    return key


@dataclass
class OpenAIModel:
    """Adapter for OpenAI's chat completions endpoint."""

    name: str = "gpt-6-luna"
    base_url: str = "https://api.openai.com/v1"
    timeout_seconds: float = 30.0

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
    ) -> ModelReply:
        import httpx

        key = _require_key("OPENAI_API_KEY")
        response = httpx.post(
            f"{self.base_url}/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={
                "model": self.name,
                "messages": [{"role": m.role, "content": m.content} for m in messages],
                "max_completion_tokens": max_tokens,
                **({} if temperature is None else {"temperature": temperature}),
            },
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        choice = body["choices"][0]
        usage = body.get("usage", {})
        return ModelReply(
            text=choice["message"]["content"] or "",
            model=body.get("model", self.name),
            input_tokens=usage.get("prompt_tokens", 0),
            output_tokens=usage.get("completion_tokens", 0),
            finish_reason=choice.get("finish_reason", "stop"),
        )


@dataclass
class AnthropicModel:
    """Adapter for the Anthropic messages endpoint."""

    name: str = "claude-opus-5-5"
    base_url: str = "https://api.anthropic.com/v1"
    timeout_seconds: float = 30.0

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
    ) -> ModelReply:
        import httpx

        key = _require_key("ANTHROPIC_API_KEY")
        system = "\n\n".join(m.content for m in messages if m.role == "system")
        turns = [
            {"role": m.role, "content": m.content}
            for m in messages
            if m.role != "system"
        ]
        payload: dict[str, object] = {
            "model": self.name,
            "messages": turns,
            "max_tokens": max_tokens,
        }
        if temperature is not None:
            payload["temperature"] = temperature
        if system:
            payload["system"] = system
        response = httpx.post(
            f"{self.base_url}/messages",
            headers={"x-api-key": key, "anthropic-version": "2023-06-01"},
            json=payload,
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        text = "".join(
            block.get("text", "")
            for block in body.get("content", [])
            if block.get("type") == "text"
        )
        usage = body.get("usage", {})
        return ModelReply(
            text=text,
            model=body.get("model", self.name),
            input_tokens=usage.get("input_tokens", 0),
            output_tokens=usage.get("output_tokens", 0),
            finish_reason=body.get("stop_reason", "stop"),
        )


@dataclass
class GeminiModel:
    """Adapter for the Gemini generateContent endpoint."""

    name: str = "gemini-3.8-flash"
    base_url: str = "https://generativelanguage.googleapis.com/v1beta"
    timeout_seconds: float = 30.0

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
    ) -> ModelReply:
        import httpx

        key = _require_key("GOOGLE_API_KEY")
        system = "\n\n".join(m.content for m in messages if m.role == "system")
        contents = [
            {
                "role": "model" if m.role == "assistant" else "user",
                "parts": [{"text": m.content}],
            }
            for m in messages
            if m.role != "system"
        ]
        payload: dict[str, object] = {
            "contents": contents,
            "generationConfig": {
                "maxOutputTokens": max_tokens,
                **({} if temperature is None else {"temperature": temperature}),
            },
        }
        if system:
            payload["systemInstruction"] = {"parts": [{"text": system}]}
        response = httpx.post(
            f"{self.base_url}/models/{self.name}:generateContent",
            headers={"x-goog-api-key": key},
            json=payload,
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        candidate = body["candidates"][0]
        text = "".join(
            part.get("text", "") for part in candidate["content"].get("parts", [])
        )
        usage = body.get("usageMetadata", {})
        return ModelReply(
            text=text,
            model=self.name,
            input_tokens=usage.get("promptTokenCount", 0),
            output_tokens=usage.get("candidatesTokenCount", 0),
            finish_reason=candidate.get("finishReason", "stop"),
        )


def load_model(name: str | None = None) -> ChatModel:
    """Build the model named by DELAYDESK_MODEL, or a given name.

    With nothing set you get a ScriptedModel holding an empty script, so a
    missing setting fails on the first call rather than spending money. A name
    nobody recognises raises instead of guessing a provider.
    """
    choice = (name or os.environ.get("DELAYDESK_MODEL") or "scripted").lower()
    if choice == "openai":
        return OpenAIModel()
    if choice == "anthropic":
        return AnthropicModel()
    if choice == "gemini":
        return GeminiModel()
    if choice == "scripted":
        return ScriptedModel(script=[])
    raise DelayDeskError(f"unknown model {choice!r}")
```

### `delaydesk/data.py`

```python
"""The Delay Desk's fictional data: bookings, trains, disruptions and policy.

Tallypath Rail does not exist. Every name, station, time and amount in
``delaydesk/dataset/`` is invented for this course.

Money is always an integer number of pence, never a float, and every money
field ends in ``_pence``.

Every closed set of values is a ``Literal`` type, so a typo in the JSON is a
validation error at load time rather than a surprise inside a tool later.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, Field

DATASET_DIR = Path(__file__).parent / "dataset"

FareClass = Literal["standard", "first"]
TicketType = Literal["advance", "off_peak", "anytime"]
BookingStatus = Literal["booked", "travelled", "cancelled", "refunded"]
DisruptionCause = Literal["signal_failure", "flooding", "staff_shortage"]


class Booking(BaseModel):
    """One ticket bought by one passenger."""

    booking_ref: str
    passenger_name: str
    email: str
    train_id: str
    service_date: str  # ISO date, YYYY-MM-DD
    origin: str
    destination: str
    fare_class: FareClass
    ticket_type: TicketType
    fare_pence: int
    seat: str | None = None
    status: BookingStatus = "booked"


class Train(BaseModel):
    """One train on one day.

    One row per train per service date: the route and the clock times repeat,
    but the seats left do not, so the date belongs on the record.
    """

    train_id: str
    service_date: str  # ISO date, YYYY-MM-DD
    origin: str
    destination: str
    scheduled_departure: str  # local clock time, HH:MM
    scheduled_arrival: str
    seats_free: int = 0


class Disruption(BaseModel):
    """A published delay or cancellation affecting one service."""

    disruption_id: str
    train_id: str
    service_date: str
    cause: DisruptionCause
    delay_minutes: int = 0
    cancelled: bool = False
    published_at: str


class PolicyBand(BaseModel):
    """One Delay Repay band: this delay pays this share of the fare."""

    min_delay_minutes: int
    percent_of_fare: int


class Policy(BaseModel):
    """The compensation and rebooking rules the desk must apply."""

    version: str
    bands: list[PolicyBand] = Field(default_factory=list)
    cancellation_percent_of_fare: int = 100
    voucher_bonus_percent: int = 0
    auto_approve_limit_pence: int = 0
    rebooking_uplift_limit_pence: int = 0

    def percent_for_delay(self, delay_minutes: int) -> int:
        """The share of the fare owed for a delay of this length."""
        owed = 0
        for band in sorted(self.bands, key=lambda b: b.min_delay_minutes):
            if delay_minutes >= band.min_delay_minutes:
                owed = band.percent_of_fare
        return owed


class DeskData(BaseModel):
    """Everything the desk knows, with the lookups the tools will need."""

    bookings: list[Booking]
    trains: list[Train]
    disruptions: list[Disruption]
    policy: Policy

    def find_booking(self, booking_ref: str) -> Booking | None:
        ref = booking_ref.strip().upper()
        return next((b for b in self.bookings if b.booking_ref == ref), None)

    def find_train(self, train_id: str, service_date: str) -> Train | None:
        wanted = train_id.strip().upper()
        return next(
            (
                t
                for t in self.trains
                if t.train_id == wanted and t.service_date == service_date
            ),
            None,
        )

    def find_disruption(self, train_id: str, service_date: str) -> Disruption | None:
        wanted = train_id.strip().upper()
        return next(
            (
                d
                for d in self.disruptions
                if d.train_id == wanted and d.service_date == service_date
            ),
            None,
        )


def load_desk_data(dataset_dir: Path | None = None) -> DeskData:
    """Read the four JSON files and validate them into one DeskData."""
    folder = dataset_dir or DATASET_DIR

    def read(name: str) -> object:
        return json.loads((folder / f"{name}.json").read_text(encoding="utf-8"))

    return DeskData.model_validate(
        {
            "bookings": read("bookings"),
            "trains": read("trains"),
            "disruptions": read("disruptions"),
            "policy": read("policy"),
        }
    )
```

### `delaydesk/dataset/bookings.json`

```json
[
  {
    "booking_ref": "TP-4417",
    "passenger_name": "Rina Odell",
    "email": "rina.odell@example.com",
    "train_id": "TP1042",
    "service_date": "2026-03-11",
    "origin": "Ashcombe Central",
    "destination": "Dunnel Bay",
    "fare_class": "standard",
    "ticket_type": "advance",
    "fare_pence": 4850,
    "seat": "24A",
    "status": "travelled"
  },
  {
    "booking_ref": "TP-4418",
    "passenger_name": "Samuel Breck",
    "email": "samuel.breck@example.com",
    "train_id": "TP1042",
    "service_date": "2026-03-11",
    "origin": "Ashcombe Central",
    "destination": "Dunnel Bay",
    "fare_class": "first",
    "ticket_type": "anytime",
    "fare_pence": 11200,
    "seat": "2C",
    "status": "travelled"
  },
  {
    "booking_ref": "TP-4501",
    "passenger_name": "Nadia Harrow",
    "email": "nadia.harrow@example.com",
    "train_id": "TP2207",
    "service_date": "2026-03-11",
    "origin": "Pellingford",
    "destination": "Marrow Hill",
    "fare_class": "standard",
    "ticket_type": "off_peak",
    "fare_pence": 2630,
    "seat": "14D",
    "status": "booked"
  },
  {
    "booking_ref": "TP-4502",
    "passenger_name": "Tomas Vey",
    "email": "tomas.vey@example.com",
    "train_id": "TP2207",
    "service_date": "2026-03-11",
    "origin": "Pellingford",
    "destination": "Marrow Hill",
    "fare_class": "standard",
    "ticket_type": "advance",
    "fare_pence": 1980,
    "seat": null,
    "status": "booked"
  },
  {
    "booking_ref": "TP-4610",
    "passenger_name": "Priya Ansell",
    "email": "priya.ansell@example.com",
    "train_id": "TP3004",
    "service_date": "2026-03-12",
    "origin": "Kestrel Quay",
    "destination": "Ashcombe Central",
    "fare_class": "standard",
    "ticket_type": "anytime",
    "fare_pence": 7400,
    "seat": "31B",
    "status": "booked"
  },
  {
    "booking_ref": "TP-4288",
    "passenger_name": "Dermot Kyle",
    "email": "dermot.kyle@example.com",
    "train_id": "TP1118",
    "service_date": "2026-03-11",
    "origin": "Ashcombe Central",
    "destination": "Dunnel Bay",
    "fare_class": "standard",
    "ticket_type": "advance",
    "fare_pence": 3100,
    "seat": "9F",
    "status": "travelled"
  }
]
```

### `delaydesk/dataset/trains.json`

```json
[
  {
    "train_id": "TP1042",
    "service_date": "2026-03-11",
    "origin": "Ashcombe Central",
    "destination": "Dunnel Bay",
    "scheduled_departure": "07:15",
    "scheduled_arrival": "09:02",
    "seats_free": 12
  },
  {
    "train_id": "TP1042",
    "service_date": "2026-03-12",
    "origin": "Ashcombe Central",
    "destination": "Dunnel Bay",
    "scheduled_departure": "07:15",
    "scheduled_arrival": "09:02",
    "seats_free": 48
  },
  {
    "train_id": "TP1118",
    "service_date": "2026-03-11",
    "origin": "Ashcombe Central",
    "destination": "Dunnel Bay",
    "scheduled_departure": "08:15",
    "scheduled_arrival": "10:02",
    "seats_free": 3
  },
  {
    "train_id": "TP2207",
    "service_date": "2026-03-11",
    "origin": "Pellingford",
    "destination": "Marrow Hill",
    "scheduled_departure": "17:40",
    "scheduled_arrival": "18:55",
    "seats_free": 0
  },
  {
    "train_id": "TP2310",
    "service_date": "2026-03-11",
    "origin": "Pellingford",
    "destination": "Marrow Hill",
    "scheduled_departure": "18:40",
    "scheduled_arrival": "19:55",
    "seats_free": 22
  },
  {
    "train_id": "TP3004",
    "service_date": "2026-03-12",
    "origin": "Kestrel Quay",
    "destination": "Ashcombe Central",
    "scheduled_departure": "06:30",
    "scheduled_arrival": "08:10",
    "seats_free": 40
  }
]
```

### `delaydesk/dataset/disruptions.json`

```json
[
  {
    "disruption_id": "DSR-2026-03-11-01",
    "train_id": "TP1042",
    "service_date": "2026-03-11",
    "cause": "signal_failure",
    "delay_minutes": 74,
    "cancelled": false,
    "published_at": "2026-03-11T09:20"
  },
  {
    "disruption_id": "DSR-2026-03-11-02",
    "train_id": "TP2207",
    "service_date": "2026-03-11",
    "cause": "flooding",
    "delay_minutes": 0,
    "cancelled": true,
    "published_at": "2026-03-11T15:05"
  },
  {
    "disruption_id": "DSR-2026-03-12-01",
    "train_id": "TP3004",
    "service_date": "2026-03-12",
    "cause": "staff_shortage",
    "delay_minutes": 22,
    "cancelled": false,
    "published_at": "2026-03-12T08:25"
  }
]
```

### `delaydesk/dataset/policy.json`

```json
{
  "version": "tallypath-delay-repay-v1",
  "bands": [
    { "min_delay_minutes": 30, "percent_of_fare": 25 },
    { "min_delay_minutes": 60, "percent_of_fare": 50 },
    { "min_delay_minutes": 120, "percent_of_fare": 100 }
  ],
  "cancellation_percent_of_fare": 100,
  "voucher_bonus_percent": 10,
  "auto_approve_limit_pence": 5000,
  "rebooking_uplift_limit_pence": 2000
}
```

### `tests/test_models.py`

```python
"""Tests for delaydesk.models. Run with pytest, or as a plain script."""

import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from pydantic import BaseModel

from delaydesk.models import (
    ChatMessage,
    MissingApiKey,
    ModelError,
    ScriptedModel,
    ScriptExhausted,
    load_model,
    parse_structured,
)


def test_scripted_model_replays_its_script_in_order() -> None:
    model = ScriptedModel(script=["first reply", "second reply"])
    messages = [ChatMessage(role="user", content="hello")]

    assert model.complete(messages).text == "first reply"
    assert model.complete(messages).text == "second reply"
    assert model.call_count == 2


def test_scripted_model_records_what_it_was_asked() -> None:
    model = ScriptedModel(script=["ok"])
    model.complete([ChatMessage(role="user", content="price TP-4417")])

    assert model.calls[0][0].content == "price TP-4417"


def test_scripted_model_raises_when_the_script_runs_out() -> None:
    model = ScriptedModel(script=["only one"])
    model.complete([ChatMessage(role="user", content="a")])

    try:
        model.complete([ChatMessage(role="user", content="b")])
    except ScriptExhausted as error:
        assert "called 2 times" in str(error)
    else:  # pragma: no cover - the call above must raise
        raise AssertionError("expected ScriptExhausted")


def test_clearing_the_call_log_does_not_move_the_script() -> None:
    model = ScriptedModel(script=["first reply", "second reply"])
    model.complete([ChatMessage(role="user", content="a")])

    model.calls.clear()  # a later module may trim or rebuild this log

    assert model.complete([ChatMessage(role="user", content="b")]).text == "second reply"
    assert model.call_count == 2


def test_reply_reports_token_counts() -> None:
    model = ScriptedModel(script=["a reply that is a little longer"])
    reply = model.complete([ChatMessage(role="user", content="x" * 400)])

    assert reply.input_tokens > 50
    assert reply.output_tokens >= 1
    assert reply.model == "scripted"


class Decision(BaseModel):
    booking_ref: str
    award_pence: int


def test_parse_structured_accepts_plain_json() -> None:
    decision = parse_structured('{"booking_ref": "TP-4417", "award_pence": 2425}', Decision)

    assert decision.award_pence == 2425


def test_parse_structured_accepts_a_fenced_block() -> None:
    fence = "`" * 3  # one markdown code fence, built rather than typed
    reply = (
        f'Here you go:\n{fence}json\n'
        '{"booking_ref": "TP-4417", "award_pence": 0}\n' + fence
    )

    assert parse_structured(reply, Decision).booking_ref == "TP-4417"


def test_parse_structured_rejects_prose() -> None:
    try:
        parse_structured("I am afraid I cannot help with that.", Decision)
    except ModelError as error:
        assert "not JSON" in str(error)
    else:  # pragma: no cover
        raise AssertionError("expected ModelError")


def test_provider_adapter_refuses_to_run_without_a_key() -> None:
    import os

    from delaydesk.models import AnthropicModel

    saved = os.environ.pop("ANTHROPIC_API_KEY", None)
    try:
        AnthropicModel().complete([ChatMessage(role="user", content="hi")])
    except MissingApiKey as error:
        assert "ANTHROPIC_API_KEY" in str(error)
    else:  # pragma: no cover
        raise AssertionError("expected MissingApiKey")
    finally:
        if saved is not None:
            os.environ["ANTHROPIC_API_KEY"] = saved


def test_load_model_defaults_to_the_scripted_model() -> None:
    assert isinstance(load_model("scripted"), ScriptedModel)


if __name__ == "__main__":
    for name, test in sorted(globals().items()):
        if name.startswith("test_") and callable(test):
            test()
            print("ok", name)
```

### `tests/test_data.py`

```python
"""Tests for delaydesk.data. Run with pytest, or as a plain script."""

import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from pydantic import ValidationError

from delaydesk.data import Booking, load_desk_data

DATA = load_desk_data()


def test_every_file_loads_and_validates() -> None:
    assert len(DATA.bookings) == 6
    assert len(DATA.trains) == 6
    assert len(DATA.disruptions) == 3
    assert DATA.policy.version == "tallypath-delay-repay-v1"


def test_bookings_point_at_trains_that_exist() -> None:
    for booking in DATA.bookings:
        train = DATA.find_train(booking.train_id, booking.service_date)
        assert train is not None, booking.booking_ref


def test_train_lookup_needs_the_train_and_the_date() -> None:
    full = DATA.find_train("TP2207", "2026-03-11")
    spare = DATA.find_train("TP2310", "2026-03-11")
    next_day = DATA.find_train("TP1042", "2026-03-12")

    assert full is not None and full.seats_free == 0
    assert spare is not None and spare.seats_free == 22
    assert next_day is not None and next_day.seats_free == 48
    assert DATA.find_train("TP2207", "2026-03-12") is None


def test_a_typo_in_a_closed_set_fails_validation() -> None:
    record = DATA.bookings[0].model_dump()
    record["fare_class"] = "standrad"

    try:
        Booking.model_validate(record)
    except ValidationError as error:
        assert "fare_class" in str(error)
    else:  # pragma: no cover - the call above must raise
        raise AssertionError("expected ValidationError")


def test_booking_lookup_ignores_case_and_spaces() -> None:
    booking = DATA.find_booking("  tp-4417 ")

    assert booking is not None
    assert booking.passenger_name == "Rina Odell"
    assert booking.fare_pence == 4850


def test_unknown_booking_returns_none() -> None:
    assert DATA.find_booking("TP-0000") is None


def test_disruption_lookup_needs_the_train_and_the_date() -> None:
    hit = DATA.find_disruption("TP1042", "2026-03-11")

    assert hit is not None
    assert hit.delay_minutes == 74
    assert DATA.find_disruption("TP1042", "2026-03-12") is None


def test_policy_bands_pick_the_highest_band_reached() -> None:
    policy = DATA.policy

    assert policy.percent_for_delay(12) == 0
    assert policy.percent_for_delay(30) == 25
    assert policy.percent_for_delay(74) == 50
    assert policy.percent_for_delay(240) == 100


def test_money_is_always_whole_pence() -> None:
    for booking in DATA.bookings:
        assert isinstance(booking.fare_pence, int)


if __name__ == "__main__":
    for name, test in sorted(globals().items()):
        if name.startswith("test_") and callable(test):
            test()
            print("ok", name)
```

## Run the tests

```powershell
python -m pytest tests -q
```

Keep this command at hand: every Build from module 2 onwards adds files to this package, and this is the command that tells you the foundation still holds.
