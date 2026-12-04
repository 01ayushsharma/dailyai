> **Build.** You extend the `delaydesk/` package. Everything runs offline, with no API key and no network. Python 3.11 or newer.

## Goal

Give the Delay Desk its tool surface: four tools the model may ask for, one dispatcher that every request goes through, and tool calling in all three provider adapters.

By the end, a model can ask for `find_booking`, `find_disruption`, `find_rebooking_options` or `record_claim`, and every request is checked before anything runs. Unknown tools are refused, arguments are validated with every problem listed, a flaky dependency is retried in code with backoff, a bug is contained and logged, and `record_claim` cannot pay twice. The suite still runs in under a second, offline, and the 37 tests from the earlier Builds pass unchanged alongside 23 new ones.

## Scenario

Tallypath Rail wants the Delay Desk to stop waiting for a FACTS block and look things up itself. The product owner's first question is the right one: "What stops it paying the same passenger twice?" The security reviewer's is the second: "What stops it calling something we never gave it?"

Both answers live in one place, `ToolBox.run`. The model only ever proposes. The toolbox decides, and everything it decides comes back to the model as either a small result or a short error value - never a fare, never an amount, never a traceback.

### Why this shape, and not a simpler one

*"Why not let the provider's SDK call our Python functions directly?"* Because then the provider's idea of a function call is the only check between the model and your systems. With a dispatcher you own, there is one line where every request is refused, validated, retried or recorded, and one place to read when something goes wrong. Frameworks later in Part 4 do the same job; after this Build you will recognise it.

*"Why change `models.py` again?"* Because the first Build reserved `ModelReply.tool_calls` for exactly this moment and kept the interface narrow until a real need arrived. Tool calling is that need, so the interface widens once, deliberately: `complete()` gains `tools=`, a reply can carry `ToolCall`s, and a conversation can hold tool results. The provider differences stay inside the adapters, where they already were.

## Files this Build adds

```text
delaydesk/
  models.py                 <- widened once: ToolSpec, ToolCall, tool turns, tools= in every adapter
  tools.py                  <- validation, ToolBox, the claim ledger and the four Delay Desk tools
tests/
  test_tools.py
  test_tool_calling.py
```

`data.py`, `prompting.py`, `harness.py`, the prompts and the fixtures are untouched. Nothing here depends on a later module.

## Step by step

**1. Start from the package you already have.** Both earlier Builds in place, with their tests passing:

```powershell
cd delaydesk-project
.venv\Scripts\activate
python -m pytest tests -q
```

On macOS or Linux, activate with `source .venv/bin/activate`. Nothing new is installed: `pydantic`, `httpx` and `pytest` are already pinned.

**2. Widen `delaydesk/models.py`.** Replace the file with the version in the full code below. Read the diff in this order:

- `ToolSpec` and `ToolCall` are new. A `ToolCall` keeps `raw_arguments` so a call whose arguments did not parse is still on the record, exactly as it arrived, and `signature` carries opaque provider data - Gemini's thought signature - back unchanged.
- `ChatMessage` gains three optional fields. Old code that builds `ChatMessage(role=..., content=...)` keeps working, which is why none of the 37 tests change.
- `ModelReply.tool_calls` becomes `list[ToolCall] | None`, as the first Build promised.
- `ChatModel.complete()` gains `tools=`. `ScriptedModel` accepts a whole `ModelReply` as a script entry and records which tools were offered on each call; `tool_reply()` builds a scripted request in one line.
- `count_tokens_roughly` now counts tool calls too, so budgets in the next module see the whole conversation.
- The wire helpers - `openai_tools`, `openai_messages`, `openai_tool_calls` and their Anthropic and Gemini twins - are pure functions, so they are tested offline against recorded payload shapes. Each adapter calls its three helpers and nothing else changes in it.

Two decisions are worth seeing in the code. Anthropic wants every result for one assistant turn in a single user turn, so `anthropic_messages` groups consecutive tool messages. Gemini's `parameters` field takes an OpenAPI-style subset that rejects `additionalProperties`, so `gemini_tools` drops that key - which is safe only because the toolbox enforces it in code anyway.

**3. Write `delaydesk/tools.py`.** Four parts, in the order a request meets them:

- `validate_arguments` - a deliberately small subset of JSON Schema that returns every problem as a sentence.
- `ToolBox.run` - refuse unknown tools, validate, run, retry `TransientError` with exponential backoff and jitter, turn `ToolFailure` into an error value, and contain any other exception as `internal_error` while logging it in `toolbox.defects`.
- `ClaimLedger` - claims keyed by booking and disruption, so a repeat returns the original and a changed request is a conflict.
- The four tools. Read tools return chosen fields only: no fare, no amount. `record_claim` computes the award with `award_pence` from the second Build, adds the voucher bonus from the policy, and decides `approved` or `needs_human` with `needs_escalation`. The amount goes into the ledger and the confirmation email; the model receives the claim id and the status.

**4. Write the tests.** `test_tools.py` covers the dispatcher and the four tools; `test_tool_calling.py` covers the scripted model and the three wire shapes. Retries are tested with an injected `sleep` that records the waits and a `jitter` that returns the delay unchanged, so they finish instantly and give the same numbers every time.

**5. Run them.**

```powershell
python -m pytest tests -q
```

## Expected output

```text
60 passed in 0.41s
```

Your timing will differ; the count should not - 37 from the earlier Builds and 23 new ones. Each new file also runs on its own:

```powershell
python tests\test_tools.py
```

```text
ok test_a_bug_in_a_tool_is_contained_and_logged
ok test_a_changed_request_for_a_recorded_claim_is_a_conflict
ok test_a_large_award_waits_for_a_colleague
ok test_a_missing_booking_is_an_answer_the_model_can_use
ok test_a_tool_result_answers_its_call_by_id
ok test_an_unknown_tool_is_refused_with_the_list_of_real_ones
ok test_arguments_that_were_not_json_are_a_problem_not_a_crash
ok test_every_spec_closes_its_arguments
ok test_invalid_arguments_are_all_reported_at_once
ok test_no_published_delay_means_nothing_to_claim
ok test_no_published_disruption_is_data_not_an_error
ok test_no_tool_result_contains_money
ok test_rebooking_options_are_later_trains_with_seats
ok test_record_claim_pays_once_however_often_it_is_asked
ok test_retries_stop_at_the_cap_with_an_error_value
ok test_the_desk_offers_four_tools_in_a_fixed_order
ok test_transient_failures_are_retried_in_code_with_backoff
ok test_true_is_not_a_whole_number
```

## Self-check

- [ ] `python -m pytest tests -q` reports 60 passed, with no network access and no key.
- [ ] The 37 earlier tests pass without a single edit.
- [ ] No tool result the model can see contains a fare or an amount.
- [ ] Two identical `record_claim` calls produce one claim and one ledger row; a changed payout is a conflict, not an overwrite.
- [ ] An unknown tool, bad arguments, a missing booking, a dead dependency and a bug each come back as an error value, never as an exception.
- [ ] You can name the one file you would change if a provider renamed its tool-result field.

## Stretch goal

Anthropic lets a `tool_result` block carry `"is_error": true`, which helps the model tell a failure from a result. Carry the error code on the tool `ChatMessage` - an optional field set by `ToolBox.run` - and set the flag in `anthropic_messages` when it is present. Add one test with a failed lookup. OpenAI and Gemini have no such flag; their helpers should not change.

## The full code

### `delaydesk/models.py`

```python
"""Model access for the Delay Desk.

One interface, several implementations: a scripted fake model that needs no
network, and thin adapters for three hosted providers that read their key from
an environment variable.

A model can also ask for a tool. Whatever the provider's wire shape, the request
arrives as a ToolCall and the answer goes back as a ChatMessage with role
"tool". The differences live in the wire helpers beside the adapters, and
nowhere else.
"""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field, replace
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
class ToolSpec:
    """One tool as the model sees it: a name, when to use it, a JSON Schema."""

    name: str
    description: str
    parameters: dict


@dataclass(frozen=True)
class ToolCall:
    """The model asking for one tool. A request, not an action.

    ``arguments`` is None when what arrived was not a JSON object; the text as it
    arrived stays in ``raw_arguments``. ``signature`` is opaque provider data
    (Gemini's thought signature) that must travel back with the call unchanged.
    """

    id: str
    name: str
    arguments: dict | None
    raw_arguments: str = ""
    signature: str | None = None


@dataclass(frozen=True)
class ChatMessage:
    """One turn of the conversation sent to a model."""

    role: str  # "system", "user", "assistant" or "tool"
    content: str
    tool_calls: tuple[ToolCall, ...] = ()  # assistant turns: the tools it asked for
    tool_call_id: str | None = None  # tool turns: the call this message answers
    name: str | None = None  # tool turns: the tool's name, which Gemini matches on


@dataclass(frozen=True)
class ModelReply:
    """What a model gave back, plus what it cost."""

    text: str
    model: str
    input_tokens: int = 0
    output_tokens: int = 0
    finish_reason: str = "stop"
    tool_calls: list[ToolCall] | None = None  # None when the model answered instead


class ChatModel(Protocol):
    """Every model the Delay Desk can use looks like this."""

    name: str

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
        tools: list[ToolSpec] | None = None,
    ) -> ModelReply:
        """Send the conversation and the tools on offer, and return one reply."""


def tool_reply(*calls: ToolCall, text: str = "") -> ModelReply:
    """A scripted reply in which the model asks for tools instead of answering."""
    return ModelReply(
        text=text, model="scripted", finish_reason="tool_calls", tool_calls=list(calls)
    )


@dataclass
class ScriptedModel:
    """A fake model that replays a fixed list of replies, in order.

    Deterministic, offline and free. A script entry is either the text of an
    answer or a whole ModelReply, which is how a test scripts a tool call.
    """

    script: list[str | ModelReply]
    name: str = "scripted"
    calls: list[list[ChatMessage]] = field(default_factory=list)
    # The tool names on offer at each call, so a test can check what was on the table.
    offered: list[list[str]] = field(default_factory=list)
    # The script position is its own variable, not len(calls): a test that
    # clears or rebuilds the call log must not rewind or exhaust the script.
    _index: int = field(default=0, init=False, repr=False)

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
        tools: list[ToolSpec] | None = None,
    ) -> ModelReply:
        if self._index >= len(self.script):
            raise ScriptExhausted(
                f"ScriptedModel has {len(self.script)} replies but was called "
                f"{self._index + 1} times"
            )
        entry = self.script[self._index]
        self._index += 1
        self.calls.append(list(messages))
        self.offered.append([spec.name for spec in tools or []])
        if isinstance(entry, ModelReply):
            reply = entry
        else:
            reply = ModelReply(text=entry, model=self.name)
        asked = sum(_call_size(call) for call in reply.tool_calls or [])
        return replace(
            reply,
            model=self.name,
            input_tokens=count_tokens_roughly(messages),
            output_tokens=max(1, (len(reply.text) + asked) // 4),
        )

    @property
    def call_count(self) -> int:
        """How many replies have been handed out, whatever `calls` holds."""
        return self._index


def _call_size(call: ToolCall) -> int:
    return len(call.name) + len(call.raw_arguments or json.dumps(call.arguments))


def count_tokens_roughly(messages: list[ChatMessage]) -> int:
    """A rough token count: about four characters per token, tool calls included.

    Good enough for budgets and tests. For real billing, ask the provider.
    """
    characters = sum(
        len(m.role) + len(m.content) + sum(_call_size(c) for c in m.tool_calls)
        for m in messages
    )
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


# ---------------------------------------------------------------------------
# Tool calling on the wire. Each provider writes the same idea differently, and
# these helpers are the only code that knows how. Field names follow each
# provider's published reference; check it when you move to a new API version.


def _json_object(text: str) -> dict | None:
    """Arguments sent as a JSON string: the object, {} for nothing, None for junk."""
    if not text.strip():
        return {}
    try:
        value = json.loads(text)
    except json.JSONDecodeError:
        return None
    return value if isinstance(value, dict) else None


def openai_tools(tools: list[ToolSpec]) -> list[dict]:
    return [
        {
            "type": "function",
            "function": {
                "name": t.name,
                "description": t.description,
                "parameters": t.parameters,
            },
        }
        for t in tools
    ]


def openai_messages(messages: list[ChatMessage]) -> list[dict]:
    wire: list[dict] = []
    for m in messages:
        if m.role == "tool":
            wire.append({"role": "tool", "tool_call_id": m.tool_call_id, "content": m.content})
        elif m.tool_calls:
            calls = [
                {
                    "id": c.id,
                    "type": "function",
                    "function": {
                        "name": c.name,
                        "arguments": c.raw_arguments or json.dumps(c.arguments or {}),
                    },
                }
                for c in m.tool_calls
            ]
            wire.append({"role": "assistant", "content": m.content or None, "tool_calls": calls})
        else:
            wire.append({"role": m.role, "content": m.content})
    return wire


def openai_tool_calls(message: dict) -> list[ToolCall]:
    calls: list[ToolCall] = []
    for item in message.get("tool_calls") or []:
        function = item.get("function", {})
        raw = function.get("arguments") or ""
        calls.append(
            ToolCall(
                id=item.get("id", ""),
                name=function.get("name", ""),
                arguments=_json_object(raw),
                raw_arguments=raw,
            )
        )
    return calls


def anthropic_tools(tools: list[ToolSpec]) -> list[dict]:
    return [
        {"name": t.name, "description": t.description, "input_schema": t.parameters}
        for t in tools
    ]


def anthropic_messages(messages: list[ChatMessage]) -> list[dict]:
    """Turns for the messages endpoint. The system prompt travels separately."""
    turns: list[dict] = []
    results: list[dict] | None = None  # the open tool-results turn, if any
    for m in messages:
        if m.role == "system":
            continue
        if m.role == "tool":
            # Every result for one assistant turn travels in a single user turn.
            if results is None:
                results = []
                turns.append({"role": "user", "content": results})
            results.append(
                {"type": "tool_result", "tool_use_id": m.tool_call_id, "content": m.content}
            )
            continue
        results = None
        if m.tool_calls:
            blocks: list[dict] = [{"type": "text", "text": m.content}] if m.content else []
            blocks += [
                {"type": "tool_use", "id": c.id, "name": c.name, "input": c.arguments or {}}
                for c in m.tool_calls
            ]
            turns.append({"role": "assistant", "content": blocks})
        else:
            turns.append({"role": m.role, "content": m.content})
    return turns


def anthropic_tool_calls(blocks: list[dict]) -> list[ToolCall]:
    return [
        ToolCall(
            id=b.get("id", ""),
            name=b.get("name", ""),
            arguments=b["input"] if isinstance(b.get("input"), dict) else None,
        )
        for b in blocks
        if b.get("type") == "tool_use"
    ]


def _gemini_schema(schema: dict) -> dict:
    """Gemini's ``parameters`` takes an OpenAPI-style subset: drop the key it rejects.

    Nothing is lost. ToolBox still enforces additionalProperties in code: the
    schema sent to a model is guidance, and the check in your code is the control.
    """
    cleaned = {k: v for k, v in schema.items() if k != "additionalProperties"}
    if isinstance(cleaned.get("properties"), dict):
        cleaned["properties"] = {
            name: _gemini_schema(rule) for name, rule in cleaned["properties"].items()
        }
    return cleaned


def gemini_tools(tools: list[ToolSpec]) -> list[dict]:
    declarations = [
        {"name": t.name, "description": t.description, "parameters": _gemini_schema(t.parameters)}
        for t in tools
    ]
    return [{"functionDeclarations": declarations}]


def _gemini_response(content: str) -> dict:
    """A functionResponse must hold an object, so wrap anything else."""
    try:
        value = json.loads(content)
    except json.JSONDecodeError:
        value = content
    return value if isinstance(value, dict) else {"result": value}


def gemini_contents(messages: list[ChatMessage]) -> list[dict]:
    """Contents for generateContent. The system prompt travels separately."""
    contents: list[dict] = []
    results: list[dict] | None = None
    for m in messages:
        if m.role == "system":
            continue
        if m.role == "tool":
            if results is None:
                results = []
                contents.append({"role": "user", "parts": results})
            response = {"name": m.name or "", "response": _gemini_response(m.content)}
            results.append({"functionResponse": response})
            continue
        results = None
        if m.tool_calls:
            parts: list[dict] = [{"text": m.content}] if m.content else []
            for c in m.tool_calls:
                part: dict = {"functionCall": {"name": c.name, "args": c.arguments or {}}}
                if c.signature:
                    part["thoughtSignature"] = c.signature  # sent back exactly as received
                parts.append(part)
            contents.append({"role": "model", "parts": parts})
        else:
            role = "model" if m.role == "assistant" else "user"
            contents.append({"role": role, "parts": [{"text": m.content}]})
    return contents


def gemini_tool_calls(parts: list[dict]) -> list[ToolCall]:
    calls: list[ToolCall] = []
    for part in parts:
        call = part.get("functionCall")
        if not isinstance(call, dict):
            continue
        args = call.get("args", {})
        calls.append(
            ToolCall(
                # A Gemini call may carry no id; make one that is stable within the reply.
                id=call.get("id") or f"gemini-call-{len(calls) + 1}",
                name=call.get("name", ""),
                arguments=args if isinstance(args, dict) else None,
                signature=part.get("thoughtSignature"),
            )
        )
    return calls


# ---------------------------------------------------------------------------
# The provider adapters.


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
        tools: list[ToolSpec] | None = None,
    ) -> ModelReply:
        import httpx

        key = _require_key("OPENAI_API_KEY")
        response = httpx.post(
            f"{self.base_url}/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={
                "model": self.name,
                "messages": openai_messages(messages),
                "max_completion_tokens": max_tokens,
                **({} if temperature is None else {"temperature": temperature}),
                **({"tools": openai_tools(tools)} if tools else {}),
            },
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        choice = body["choices"][0]
        usage = body.get("usage", {})
        return ModelReply(
            text=choice["message"].get("content") or "",
            model=body.get("model", self.name),
            input_tokens=usage.get("prompt_tokens", 0),
            output_tokens=usage.get("completion_tokens", 0),
            finish_reason=choice.get("finish_reason", "stop"),
            tool_calls=openai_tool_calls(choice["message"]) or None,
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
        tools: list[ToolSpec] | None = None,
    ) -> ModelReply:
        import httpx

        key = _require_key("ANTHROPIC_API_KEY")
        system = "\n\n".join(m.content for m in messages if m.role == "system")
        payload: dict[str, object] = {
            "model": self.name,
            "messages": anthropic_messages(messages),
            "max_tokens": max_tokens,
        }
        if temperature is not None:
            payload["temperature"] = temperature
        if system:
            payload["system"] = system
        if tools:
            payload["tools"] = anthropic_tools(tools)
        response = httpx.post(
            f"{self.base_url}/messages",
            headers={"x-api-key": key, "anthropic-version": "2023-06-01"},
            json=payload,
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        blocks = body.get("content", [])
        text = "".join(
            block.get("text", "") for block in blocks if block.get("type") == "text"
        )
        usage = body.get("usage", {})
        return ModelReply(
            text=text,
            model=body.get("model", self.name),
            input_tokens=usage.get("input_tokens", 0),
            output_tokens=usage.get("output_tokens", 0),
            finish_reason=body.get("stop_reason", "stop"),
            tool_calls=anthropic_tool_calls(blocks) or None,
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
        tools: list[ToolSpec] | None = None,
    ) -> ModelReply:
        import httpx

        key = _require_key("GOOGLE_API_KEY")
        system = "\n\n".join(m.content for m in messages if m.role == "system")
        payload: dict[str, object] = {
            "contents": gemini_contents(messages),
            "generationConfig": {
                "maxOutputTokens": max_tokens,
                **({} if temperature is None else {"temperature": temperature}),
            },
        }
        if system:
            payload["systemInstruction"] = {"parts": [{"text": system}]}
        if tools:
            payload["tools"] = gemini_tools(tools)
        response = httpx.post(
            f"{self.base_url}/models/{self.name}:generateContent",
            headers={"x-goog-api-key": key},
            json=payload,
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        candidate = body["candidates"][0]
        parts = candidate["content"].get("parts", [])
        text = "".join(part.get("text", "") for part in parts)
        usage = body.get("usageMetadata", {})
        return ModelReply(
            text=text,
            model=self.name,
            input_tokens=usage.get("promptTokenCount", 0),
            output_tokens=usage.get("candidatesTokenCount", 0),
            finish_reason=candidate.get("finishReason", "stop"),
            tool_calls=gemini_tool_calls(parts) or None,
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

### `delaydesk/tools.py`

```python
"""The Delay Desk's tools: what the model may ask for, and the code that decides.

A model only ever asks. Every request goes through ToolBox.run, which refuses
unknown tools, validates the arguments, retries a flaky dependency in code and
turns every failure into a short error value the model can act on. No tool
result contains money: the desk computes every figure, and the model never
sees one.
"""

from __future__ import annotations

import json
import random
import re
import time
from collections.abc import Callable
from dataclasses import dataclass, field

from delaydesk.data import Booking, DeskData, load_desk_data
from delaydesk.models import ChatMessage, DelayDeskError, ToolCall, ToolSpec
from delaydesk.prompting import award_pence, needs_escalation


class ToolFailure(DelayDeskError):
    """A failure the model can act on. It goes back as an error value."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code
        self.message = message


class TransientError(DelayDeskError):
    """A dependency hiccup - a timeout, a 429, a 503. Retried in code, never by the model."""


@dataclass(frozen=True)
class Tool:
    """What the model sees, the function that runs, and whether it changes anything."""

    spec: ToolSpec
    handler: Callable[..., dict]
    writes: bool = False


@dataclass(frozen=True)
class ToolRun:
    """One call's outcome: the message that answers it, and how it went."""

    message: ChatMessage
    error: str | None  # the error code, or None when the tool succeeded
    attempts: int  # 0 when the call was refused before anything ran


def error_value(code: str, message: str, **detail: object) -> dict:
    """The one shape every failure takes on its way back to the model."""
    return {"error": code, "message": message, **detail}


def validate_arguments(schema: dict, arguments: dict | None) -> list[str]:
    """Every problem with these arguments, worded for the model. Empty means valid.

    A deliberate subset of JSON Schema - an object of string, integer and boolean
    properties, with required, additionalProperties, enum and pattern - which
    covers every Delay Desk tool and fits on one screen. Patterns are anchored,
    so fullmatch and the schema agree.
    """
    if arguments is None:
        return ["the arguments must be one JSON object"]
    properties = schema.get("properties", {})
    problems = [
        f"missing required field '{name}'"
        for name in schema.get("required", [])
        if name not in arguments
    ]
    if schema.get("additionalProperties") is False:
        problems += [f"unknown field '{name}'" for name in arguments if name not in properties]
    for name, value in arguments.items():
        rule = properties.get(name)
        if rule is None:
            continue
        expected = rule.get("type")
        if expected == "string" and not isinstance(value, str):
            problems.append(f"'{name}' must be a string")
        elif expected == "integer" and (isinstance(value, bool) or not isinstance(value, int)):
            problems.append(f"'{name}' must be a whole number")
        elif expected == "boolean" and not isinstance(value, bool):
            problems.append(f"'{name}' must be true or false")
        elif "enum" in rule and value not in rule["enum"]:
            problems.append(f"'{name}' must be one of: {', '.join(map(str, rule['enum']))}")
        elif "pattern" in rule and not re.fullmatch(rule["pattern"], value):
            hint = rule.get("description", "see the tool description")
            problems.append(f"'{name}' has the wrong format; {hint}")
    return problems


def _half_jitter(delay: float) -> float:
    """Between half and all of the delay, so retries from many runs do not arrive in step."""
    return delay * random.uniform(0.5, 1.0)


class ToolBox:
    """The only way a model's request reaches the Delay Desk's code."""

    def __init__(
        self,
        tools: list[Tool],
        *,
        attempts: int = 3,
        base_delay: float = 0.5,
        sleep: Callable[[float], None] = time.sleep,
        jitter: Callable[[float], float] = _half_jitter,
    ) -> None:
        if attempts < 1:
            raise ValueError("attempts must be at least 1")
        self._tools = {tool.spec.name: tool for tool in tools}
        self.attempts = attempts
        self.base_delay = base_delay
        self.sleep = sleep
        self.jitter = jitter
        self.defects: list[str] = []  # bugs caught at the boundary, for the run log

    def specs(self) -> list[ToolSpec]:
        """What the model is offered, in a fixed order."""
        return [tool.spec for tool in self._tools.values()]

    def spec(self, name: str) -> ToolSpec | None:
        tool = self._tools.get(name)
        return tool.spec if tool else None

    def is_write(self, name: str) -> bool:
        tool = self._tools.get(name)
        return bool(tool and tool.writes)

    def run(self, call: ToolCall) -> ToolRun:
        """Run one call and return the tool message that answers it.

        Never raises for anything the model did: unknown tools, bad arguments,
        missing data and dead dependencies all come back as error values.
        """
        result, error, attempts = self._dispatch(call)
        message = ChatMessage(
            role="tool",
            content=json.dumps(result, sort_keys=True),
            tool_call_id=call.id,
            name=call.name,
        )
        return ToolRun(message=message, error=error, attempts=attempts)

    def _dispatch(self, call: ToolCall) -> tuple[dict, str | None, int]:
        tool = self._tools.get(call.name)
        if tool is None:
            known = ", ".join(self._tools)
            message = f"there is no tool called '{call.name}'; the tools are: {known}"
            return error_value("unknown_tool", message), "unknown_tool", 0
        problems = validate_arguments(tool.spec.parameters, call.arguments)
        if problems:
            refused = error_value("invalid_arguments", "fix these and call again", problems=problems)
            return refused, "invalid_arguments", 0
        for attempt in range(1, self.attempts + 1):
            try:
                return tool.handler(**call.arguments), None, attempt
            except ToolFailure as failure:
                return error_value(failure.code, failure.message), failure.code, attempt
            except TransientError as hiccup:
                if attempt == self.attempts:
                    message = (
                        f"{call.name} is not responding ({hiccup}); "
                        "tell the passenger a colleague will follow up"
                    )
                    return error_value("unavailable", message), "unavailable", attempt
                self.sleep(self.jitter(self.base_delay * 2 ** (attempt - 1)))
            except Exception as bug:  # a defect in the desk, not a mistake by the model
                self.defects.append(f"{call.name}: {type(bug).__name__}: {bug}")
                message = "the desk failed while running this tool; it has been logged"
                return error_value("internal_error", message), "internal_error", attempt
        raise AssertionError("unreachable: the last attempt always returns")


# ---------------------------------------------------------------------------
# The four Delay Desk tools.

BOOKING_REF = {
    "type": "string",
    "pattern": "^TP-[0-9]{4}$",
    "description": "Booking reference as printed on the ticket, for example TP-4417.",
}

FIND_BOOKING = ToolSpec(
    name="find_booking",
    description=(
        "Look up one booking by its reference. Use it first whenever the passenger gives a "
        "reference. Returns the passenger, train, date, route, seat and booking status. "
        "It never returns money."
    ),
    parameters={
        "type": "object",
        "properties": {"booking_ref": BOOKING_REF},
        "required": ["booking_ref"],
        "additionalProperties": False,
    },
)

FIND_DISRUPTION = ToolSpec(
    name="find_disruption",
    description=(
        "Check whether a train was delayed or cancelled on a date. Use it after find_booking, "
        "with that booking's train_id and service_date. Returns disrupted: false when nothing "
        "was published, which is an answer, not an error."
    ),
    parameters={
        "type": "object",
        "properties": {
            "train_id": {
                "type": "string",
                "pattern": "^TP[0-9]{4}$",
                "description": "Train number without a dash, for example TP1042.",
            },
            "service_date": {
                "type": "string",
                "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
                "description": "Date of travel as YYYY-MM-DD, for example 2026-03-11.",
            },
        },
        "required": ["train_id", "service_date"],
        "additionalProperties": False,
    },
)

FIND_REBOOKING_OPTIONS = ToolSpec(
    name="find_rebooking_options",
    description=(
        "List later trains on the same route and day that still have free seats. Use it only "
        "for a booked journey whose train was cancelled or badly delayed. Read-only: it does "
        "not move anyone."
    ),
    parameters={
        "type": "object",
        "properties": {"booking_ref": BOOKING_REF},
        "required": ["booking_ref"],
        "additionalProperties": False,
    },
)

RECORD_CLAIM = ToolSpec(
    name="record_claim",
    description=(
        "Record a Delay Repay claim for one booking. Call it once, after find_booking and "
        "find_disruption, and only when the passenger has asked to claim. The desk computes "
        "the amount and decides whether a colleague must approve it: you never send or state "
        "an amount. Calling it again for the same journey returns the same claim."
    ),
    parameters={
        "type": "object",
        "properties": {
            "booking_ref": BOOKING_REF,
            "payout": {
                "type": "string",
                "enum": ["bank_transfer", "voucher"],
                "description": "How the passenger asked to be paid.",
            },
        },
        "required": ["booking_ref", "payout"],
        "additionalProperties": False,
    },
)


@dataclass
class ClaimLedger:
    """Claims recorded so far, keyed so that a repeated request cannot pay twice.

    In production this is a table with a unique constraint on the key, written
    in the same transaction as the claim.
    """

    claims: dict[str, dict] = field(default_factory=dict)

    def record(self, key: str, fields: dict) -> tuple[dict, bool]:
        """Return (claim, created). The same key and fields give back the original."""
        existing = self.claims.get(key)
        if existing is not None:
            if any(existing.get(name) != value for name, value in fields.items()):
                raise ToolFailure(
                    "idempotency_conflict",
                    "a different claim is already recorded for this journey; "
                    "tell the passenger a colleague will review it",
                )
            return existing, False
        claim = {"claim_id": f"CLM-{len(self.claims) + 1:04d}", **fields}
        self.claims[key] = claim
        return claim, True


def desk_tools(data: DeskData, ledger: ClaimLedger) -> list[Tool]:
    """The four Delay Desk tools, bound to one dataset and one claim ledger."""

    def booking_or_fail(booking_ref: str) -> Booking:
        booking = data.find_booking(booking_ref)
        if booking is None:
            raise ToolFailure(
                "booking_not_found",
                f"no booking {booking_ref}; ask the passenger to check the reference on their ticket",
            )
        return booking

    def find_booking(booking_ref: str) -> dict:
        booking = booking_or_fail(booking_ref)
        # Chosen fields only: the fare stays out, because the model never sees money.
        return {
            "booking_ref": booking.booking_ref,
            "passenger_name": booking.passenger_name,
            "train_id": booking.train_id,
            "service_date": booking.service_date,
            "origin": booking.origin,
            "destination": booking.destination,
            "seat": booking.seat,
            "status": booking.status,
        }

    def find_disruption(train_id: str, service_date: str) -> dict:
        found = data.find_disruption(train_id, service_date)
        if found is None:
            return {"train_id": train_id, "service_date": service_date, "disrupted": False}
        return {
            "train_id": found.train_id,
            "service_date": found.service_date,
            "disrupted": True,
            "cancelled": found.cancelled,
            "delay_minutes": found.delay_minutes,
            "cause": found.cause,
        }

    def find_rebooking_options(booking_ref: str) -> dict:
        booking = booking_or_fail(booking_ref)
        if booking.status != "booked":
            raise ToolFailure(
                "not_rebookable",
                f"booking {booking.booking_ref} is {booking.status}; only a booked journey can move",
            )
        booked = data.find_train(booking.train_id, booking.service_date)
        after = booked.scheduled_departure if booked else "00:00"
        options = [
            {
                "train_id": t.train_id,
                "departs": t.scheduled_departure,
                "arrives": t.scheduled_arrival,
                "seats_free": t.seats_free,
            }
            for t in data.trains
            if t.service_date == booking.service_date
            and t.origin == booking.origin
            and t.destination == booking.destination
            and t.scheduled_departure > after
            and t.seats_free > 0
        ]
        return {"booking_ref": booking.booking_ref, "options": options}

    def record_claim(booking_ref: str, payout: str) -> dict:
        booking = booking_or_fail(booking_ref)
        disruption = data.find_disruption(booking.train_id, booking.service_date)
        award = award_pence(booking, disruption, data.policy)
        if disruption is None or award == 0:
            raise ToolFailure(
                "not_eligible",
                "no delay long enough to claim for is published for this journey; "
                "explain that to the passenger without quoting any figure",
            )
        if payout == "voucher":
            award += award * data.policy.voucher_bonus_percent // 100
        escalate = needs_escalation(booking, disruption, data.policy)
        claim, created = ledger.record(
            f"claim:{booking.booking_ref}:{disruption.disruption_id}",
            {
                "booking_ref": booking.booking_ref,
                "disruption_id": disruption.disruption_id,
                "payout": payout,
                "amount_pence": award,
                "status": "needs_human" if escalate else "approved",
            },
        )
        # The amount stays in the ledger and the confirmation email, never in the reply.
        return {
            "claim_id": claim["claim_id"],
            "booking_ref": claim["booking_ref"],
            "status": claim["status"],
            "payout": claim["payout"],
            "already_recorded": not created,
        }

    return [
        Tool(FIND_BOOKING, find_booking),
        Tool(FIND_DISRUPTION, find_disruption),
        Tool(FIND_REBOOKING_OPTIONS, find_rebooking_options),
        Tool(RECORD_CLAIM, record_claim, writes=True),
    ]


def desk_toolbox(
    data: DeskData | None = None, ledger: ClaimLedger | None = None, **options: object
) -> ToolBox:
    """A ToolBox holding the four desk tools. Options go to ToolBox: attempts, sleep, jitter."""
    tools = desk_tools(
        data if data is not None else load_desk_data(),
        ledger if ledger is not None else ClaimLedger(),
    )
    return ToolBox(tools, **options)
```

### `tests/test_tools.py`

```python
"""Tests for delaydesk.tools. Run with pytest, or as a plain script."""

import json
import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from delaydesk.models import ToolCall, ToolSpec
from delaydesk.tools import (
    ClaimLedger,
    Tool,
    ToolBox,
    TransientError,
    desk_toolbox,
    validate_arguments,
)


def call(name: str, **arguments: object) -> ToolCall:
    return ToolCall(id=f"call-{name}", name=name, arguments=dict(arguments))


def result_of(box: ToolBox, tool_call: ToolCall) -> dict:
    return json.loads(box.run(tool_call).message.content)


def test_the_desk_offers_four_tools_in_a_fixed_order() -> None:
    names = [spec.name for spec in desk_toolbox().specs()]
    assert names == ["find_booking", "find_disruption", "find_rebooking_options", "record_claim"]


def test_every_spec_closes_its_arguments() -> None:
    for spec in desk_toolbox().specs():
        assert spec.parameters["additionalProperties"] is False, spec.name
        assert len(spec.description) > 80, spec.name


def test_a_tool_result_answers_its_call_by_id() -> None:
    lookup = ToolCall(id="call_7Hq2", name="find_booking", arguments={"booking_ref": "TP-4417"})
    run = desk_toolbox().run(lookup)
    assert run.error is None and run.attempts == 1
    assert (run.message.role, run.message.tool_call_id, run.message.name) == (
        "tool",
        "call_7Hq2",
        "find_booking",
    )
    assert json.loads(run.message.content)["passenger_name"] == "Rina Odell"


def test_no_tool_result_contains_money() -> None:
    box = desk_toolbox()
    for tool_call in [
        call("find_booking", booking_ref="TP-4418"),
        call("find_disruption", train_id="TP1042", service_date="2026-03-11"),
        call("record_claim", booking_ref="TP-4418", payout="bank_transfer"),
    ]:
        content = box.run(tool_call).message.content
        assert "pence" not in content and "fare" not in content, content


def test_an_unknown_tool_is_refused_with_the_list_of_real_ones() -> None:
    run = desk_toolbox().run(call("issue_full_refund", booking_ref="TP-4417"))
    assert run.error == "unknown_tool" and run.attempts == 0
    assert "record_claim" in json.loads(run.message.content)["message"]


def test_invalid_arguments_are_all_reported_at_once() -> None:
    run = desk_toolbox().run(call("find_disruption", train_id="TP-1042", date="2026-03-11"))
    problems = json.loads(run.message.content)["problems"]
    assert run.error == "invalid_arguments" and run.attempts == 0
    assert len(problems) == 3
    assert "missing required field 'service_date'" in problems
    assert "unknown field 'date'" in problems


def test_arguments_that_were_not_json_are_a_problem_not_a_crash() -> None:
    raw = '{"booking_ref": "TP-4417",'
    broken = ToolCall(id="c1", name="find_booking", arguments=None, raw_arguments=raw)
    run = desk_toolbox().run(broken)
    assert run.error == "invalid_arguments"
    assert json.loads(run.message.content)["problems"] == ["the arguments must be one JSON object"]


def test_true_is_not_a_whole_number() -> None:
    schema = {"type": "object", "properties": {"limit": {"type": "integer"}}}
    assert validate_arguments(schema, {"limit": True}) == ["'limit' must be a whole number"]
    assert validate_arguments(schema, {"limit": 3}) == []


def test_a_missing_booking_is_an_answer_the_model_can_use() -> None:
    run = desk_toolbox().run(call("find_booking", booking_ref="TP-0000"))
    assert run.error == "booking_not_found"
    assert "check the reference" in json.loads(run.message.content)["message"]


def test_no_published_disruption_is_data_not_an_error() -> None:
    run = desk_toolbox().run(call("find_disruption", train_id="TP1118", service_date="2026-03-11"))
    assert run.error is None
    assert json.loads(run.message.content)["disrupted"] is False


PING = ToolSpec(name="ping_feed", description="A test tool.", parameters={"type": "object", "properties": {}})


def flaky(failures: int):
    """A handler that raises TransientError `failures` times, then answers."""
    count = {"calls": 0}

    def handler() -> dict:
        count["calls"] += 1
        if count["calls"] <= failures:
            raise TransientError(f"timeout {count['calls']}")
        return {"ok": True}

    return handler


def test_transient_failures_are_retried_in_code_with_backoff() -> None:
    slept: list[float] = []
    box = ToolBox([Tool(PING, flaky(2))], sleep=slept.append, jitter=lambda delay: delay)
    run = box.run(call("ping_feed"))
    assert run.error is None and run.attempts == 3
    assert slept == [0.5, 1.0]


def test_retries_stop_at_the_cap_with_an_error_value() -> None:
    slept: list[float] = []
    box = ToolBox([Tool(PING, flaky(9))], sleep=slept.append, jitter=lambda delay: delay)
    run = box.run(call("ping_feed"))
    assert run.error == "unavailable" and run.attempts == 3
    assert slept == [0.5, 1.0]


def test_a_bug_in_a_tool_is_contained_and_logged() -> None:
    def broken() -> dict:
        return {}["train_id"]

    box = ToolBox([Tool(PING, broken)], sleep=lambda _: None)
    run = box.run(call("ping_feed"))
    assert run.error == "internal_error" and run.attempts == 1
    assert box.defects == ["ping_feed: KeyError: 'train_id'"]
    assert "KeyError" not in run.message.content, "the model gets a sentence, not a traceback"


def test_record_claim_pays_once_however_often_it_is_asked() -> None:
    ledger = ClaimLedger()
    box = desk_toolbox(ledger=ledger)
    first = result_of(box, call("record_claim", booking_ref="TP-4417", payout="voucher"))
    again = result_of(box, call("record_claim", booking_ref="TP-4417", payout="voucher"))
    assert first["claim_id"] == again["claim_id"] == "CLM-0001"
    assert (first["already_recorded"], again["already_recorded"]) == (False, True)
    assert len(ledger.claims) == 1
    # 50% of 4,850p is 2,425p, plus the 10% voucher bonus: 2,667p - in the ledger, never in a reply.
    assert ledger.claims["claim:TP-4417:DSR-2026-03-11-01"]["amount_pence"] == 2667


def test_a_changed_request_for_a_recorded_claim_is_a_conflict() -> None:
    box = desk_toolbox()
    box.run(call("record_claim", booking_ref="TP-4417", payout="voucher"))
    run = box.run(call("record_claim", booking_ref="TP-4417", payout="bank_transfer"))
    assert run.error == "idempotency_conflict"


def test_a_large_award_waits_for_a_colleague() -> None:
    ledger = ClaimLedger()
    box = desk_toolbox(ledger=ledger)
    result = result_of(box, call("record_claim", booking_ref="TP-4418", payout="bank_transfer"))
    assert result["status"] == "needs_human"
    assert ledger.claims["claim:TP-4418:DSR-2026-03-11-01"]["amount_pence"] == 5600


def test_no_published_delay_means_nothing_to_claim() -> None:
    run = desk_toolbox().run(call("record_claim", booking_ref="TP-4288", payout="voucher"))
    assert run.error == "not_eligible"


def test_rebooking_options_are_later_trains_with_seats() -> None:
    box = desk_toolbox()
    options = result_of(box, call("find_rebooking_options", booking_ref="TP-4501"))["options"]
    assert [option["train_id"] for option in options] == ["TP2310"]
    assert box.run(call("find_rebooking_options", booking_ref="TP-4417")).error == "not_rebookable"


if __name__ == "__main__":
    for name, test in sorted(globals().items()):
        if name.startswith("test_") and callable(test):
            test()
            print("ok", name)
```

### `tests/test_tool_calling.py`

```python
"""Tests for tool calling in delaydesk.models. Run with pytest, or as a plain script."""

import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from delaydesk.models import (
    ChatMessage,
    ScriptedModel,
    ToolCall,
    anthropic_messages,
    anthropic_tool_calls,
    anthropic_tools,
    count_tokens_roughly,
    gemini_contents,
    gemini_tool_calls,
    gemini_tools,
    openai_messages,
    openai_tool_calls,
    openai_tools,
    tool_reply,
)
from delaydesk.tools import desk_toolbox

SPECS = desk_toolbox().specs()
LOOKUP = ToolCall(id="call_1", name="find_booking", arguments={"booking_ref": "TP-4417"})
CONVERSATION = [
    ChatMessage(role="system", content="You are the Delay Desk."),
    ChatMessage(role="user", content="TP-4417 was late. What now?"),
    ChatMessage(role="assistant", content="", tool_calls=(LOOKUP,)),
    ChatMessage(role="tool", content='{"train_id": "TP1042"}', tool_call_id="call_1", name="find_booking"),
]


def test_a_scripted_model_can_ask_for_a_tool() -> None:
    model = ScriptedModel(script=[tool_reply(LOOKUP), "Booking TP-4417 found."])
    first = model.complete(CONVERSATION[:2], tools=SPECS)
    assert first.tool_calls == [LOOKUP]
    assert first.finish_reason == "tool_calls"
    assert first.model == "scripted" and first.output_tokens >= 1
    assert model.offered[0] == [spec.name for spec in SPECS]
    assert model.complete(CONVERSATION).tool_calls is None


def test_tool_calls_count_towards_the_rough_token_total() -> None:
    assert count_tokens_roughly(CONVERSATION) > count_tokens_roughly(CONVERSATION[:2])


def test_openai_shapes() -> None:
    assert openai_tools(SPECS)[0]["function"]["name"] == "find_booking"
    wire = openai_messages(CONVERSATION)
    assert wire[2]["content"] is None
    assert wire[2]["tool_calls"][0]["function"]["arguments"] == '{"booking_ref": "TP-4417"}'
    assert wire[3] == {"role": "tool", "tool_call_id": "call_1", "content": '{"train_id": "TP1042"}'}
    cut_off = '{"booking_ref": "TP-4417",'
    message = {"tool_calls": [{"id": "call_9", "function": {"name": "find_booking", "arguments": cut_off}}]}
    (broken,) = openai_tool_calls(message)
    assert broken.arguments is None and broken.raw_arguments == cut_off


def test_anthropic_shapes() -> None:
    assert "input_schema" in anthropic_tools(SPECS)[0]
    second = ChatMessage(role="tool", content="{}", tool_call_id="call_2", name="find_disruption")
    turns = anthropic_messages(CONVERSATION + [second])
    assert [turn["role"] for turn in turns] == ["user", "assistant", "user"]
    assert [block["tool_use_id"] for block in turns[2]["content"]] == ["call_1", "call_2"]
    blocks = [
        {"type": "text", "text": "Let me check."},
        {"type": "tool_use", "id": "toolu_1", "name": "find_booking", "input": {"booking_ref": "TP-4417"}},
    ]
    expected = ToolCall(id="toolu_1", name="find_booking", arguments={"booking_ref": "TP-4417"})
    assert anthropic_tool_calls(blocks) == [expected]


def test_gemini_shapes() -> None:
    declaration = gemini_tools(SPECS)[0]["functionDeclarations"][0]
    assert "additionalProperties" not in declaration["parameters"]
    parts = [{"functionCall": {"name": "find_booking", "args": {"booking_ref": "TP-4417"}}, "thoughtSignature": "sig-1"}]
    (found,) = gemini_tool_calls(parts)
    assert found.id == "gemini-call-1" and found.signature == "sig-1"
    asked = ChatMessage(role="assistant", content="", tool_calls=(found,))
    contents = gemini_contents(CONVERSATION[:2] + [asked])
    assert contents[1]["parts"][0]["thoughtSignature"] == "sig-1", "sent back unchanged"
    answer = gemini_contents(CONVERSATION)[2]
    assert answer == {
        "role": "user",
        "parts": [{"functionResponse": {"name": "find_booking", "response": {"train_id": "TP1042"}}}],
    }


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

Keep this command at hand. The next Build puts these tools inside a loop, and these 60 tests are what tell you the tool surface underneath it still holds.
