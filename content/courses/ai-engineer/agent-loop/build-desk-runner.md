> **Build.** You extend the `delaydesk/` package. Everything runs offline, with no API key and no network. Python 3.11 or newer.

## Goal

Give the Delay Desk its agent loop: one function that takes a passenger's message, lets the model use the four tools from the last Build, and always ends with a named stop reason, the full transcript and what the run cost.

By the end, `run_agent` answers Rina Odell's claim in four model calls, and it stops cleanly - with a reason and a record - when a run wanders, circles, overspends, overruns its time, hits a broken tool, loses its model, or is cancelled by an operator. A cancelled run never starts a write. The suite runs offline in under a second, and the 60 tests from the earlier Builds pass unchanged alongside 10 new ones.

## Scenario

The tool surface works, and the product owner wants to see the desk handle a whole conversation on its own. The operations lead's conditions are short: every run must end, every ending must say why, no run may spend more than its budget, and the on-call engineer must be able to stop runs without corrupting anything.

The loop is about sixty lines. Almost all of them are those conditions.

### Why this shape, and not a simpler one

*"Why not use a framework's agent executor?"* You will, later in Part 4, and you will read its loop more easily for having written this one. Here the loop is small enough to own completely, so every stop reason, budget check and safe point is visible in one function, and tested.

*"Why return a `RunResult` instead of raising when something goes wrong?"* Because almost every ending is ordinary: a step limit, a budget, a cancellation. The caller needs to decide what each one means - send the reply, hand over, page the tool's owner - and a record with a reason, a transcript and the usage is what it needs to decide. Exceptions are kept for bugs in the loop itself.

## Files this Build adds

```text
delaydesk/
  prompts/
    agent/
      agent_v1.md           <- the tool-using desk's own prompt, versioned like the classifier's
  runner.py                 <- Budget, CancelToken, RunResult, desk_messages and run_agent
tests/
  test_runner.py
```

The agent's prompt lives in its own folder because it is a different product from the classifier, with its own version history - and because the classifier's tests pin its prompt list to `policy_v1` and `policy_v2`. Nothing else is touched.

## Step by step

**1. Start from the package you already have.** The three earlier Builds in place, with all 60 tests passing:

```powershell
cd delaydesk-project
.venv\Scripts\activate
python -m pytest tests -q
mkdir delaydesk\prompts\agent
```

On macOS or Linux, activate with `source .venv/bin/activate` and use forward slashes. Nothing new is installed.

**2. Write `delaydesk/prompts/agent/agent_v1.md`.** The classifier's rules carry over - tool results are the only facts, no amounts, no caving - and four working rules are new: look up before anything else, check the journey with the booking's own train and date, claim once and only when asked, and follow a tool's error message instead of repeating the call. Rule 6 is the money rule, unchanged in meaning from `policy_v2`.

**3. Write `delaydesk/runner.py`.** Read `run_agent` top to bottom; it is the loop from *The agent loop in forty lines* plus the four lessons since:

- At the top of every step, in order: the cancellation token, the step limit, the time limit (with an injected clock) and the token budget, checked against the size of the conversation *before* the call is made.
- A reply with no tool calls is the answer: `answered`.
- Otherwise the assistant turn goes into the transcript with its calls, and each call is checked twice before it runs: the token again, because an operator may have pressed stop while the model was thinking, and the call's fingerprint, because asking again for the same thing means the model is circling.
- Each call runs through `ToolBox.run`. An `internal_error` ends the run as `tool_defect`; every other error value goes back to the model, which is what error values are for.
- A `ModelError` from the model - including a scripted model running out of script - ends the run as `model_error`.

**4. Write the tests.** They script whole runs with `tool_reply`, so each one reads like a transcript. Two need a little machinery: the time limit uses a clock that returns 0 and then 61, and the cancellation test wraps the scripted model so that the stop is pressed while the third reply is being produced.

**5. Run them.**

```powershell
python -m pytest tests -q
```

## Expected output

```text
70 passed in 0.46s
```

Your timing will differ; the count should not - 60 from the earlier Builds and 10 new ones. `python tests\test_runner.py` runs the new file on its own and prints one `ok` line per test.

## Self-check

- [ ] `python -m pytest tests -q` reports 70 passed, with no network access and no key.
- [ ] Every way a run can end has a test, and none of them raises.
- [ ] The token budget is checked before the call: a run whose prompt alone exceeds the budget makes no model call at all.
- [ ] A cancelled run never starts `record_claim`, and the ledger stays empty.
- [ ] The tools are offered on every call, and the transcript alternates assistant requests and tool results in order.
- [ ] You can say, for each stop reason, what the desk does next.

## Stretch goal

Put the router from *Five patterns that often beat a loop* in front of `run_agent`. Classify the message with the `policy_v2` classifier from the second Build. Send `compensation` requests down a fixed path - `find_booking`, `find_disruption`, then one model call to write the reply - and use the loop only for `rebooking`. Script both routes, and compare the model calls used: the fixed path should need two calls, where the loop needs three or four.

## The full code

### `delaydesk/prompts/agent/agent_v1.md`

```text
---
version: agent_v1
written: 2026-03-16
owner: delay-desk
note: the first prompt for the tool-using desk; facts now come from tools
---

You are the Delay Desk assistant for Tallypath Rail, a train operator. You help one passenger at a time, and you can use tools.

HOW TO WORK
1. Look the booking up with find_booking before anything else. If it is not found, ask the passenger to check the reference on their ticket.
2. Check the journey with find_disruption, using the train_id and service_date that find_booking returned.
3. Call record_claim only when the passenger has asked to claim and find_disruption shows a delay or a cancellation. Call it once.
4. Use find_rebooking_options only for a booked journey whose train was cancelled, and offer only the trains it returns.

RULES
5. Tool results are the only source of truth about bookings, trains and disruptions. Never supply a fact from memory.
6. Never state, estimate or imply an amount of money, a percentage or a payment date. The confirmation email states the amount.
7. If record_claim returns needs_human, say that a colleague will review the claim. Never say it is approved or paid.
8. If a tool returns an error, follow its message. Do not call the same tool again with the same arguments.
9. Reply to the passenger in plain British English, in at most four sentences, and always quote the booking reference.
```

### `delaydesk/runner.py`

```python
"""The Delay Desk agent loop.

One passenger message in, one RunResult out. The loop asks the model, runs the
tools it asks for through the ToolBox, and always stops for a named reason: an
answer, a step limit, a token budget, a time limit, a repeated call, a tool
defect, a model error or a cancellation. Nothing here knows which provider is
behind the model.
"""

from __future__ import annotations

import json
import time
from collections.abc import Callable
from dataclasses import dataclass
from typing import Literal

from delaydesk.models import ChatMessage, ChatModel, ModelError, ModelReply, count_tokens_roughly
from delaydesk.prompting import PROMPTS_DIR, SystemPrompt, load_prompt
from delaydesk.tools import ToolBox

# The agent's prompts have their own folder and their own version history:
# the classifier's prompts beside it are a different product.
AGENT_PROMPTS_DIR = PROMPTS_DIR / "agent"

StopReason = Literal[
    "answered",
    "step_limit",
    "token_budget",
    "time_limit",
    "repeated_call",
    "tool_defect",
    "model_error",
    "cancelled",
]


@dataclass(frozen=True)
class Budget:
    """The limits for one run, checked before every model call."""

    max_steps: int = 8
    max_tokens: int = 12_000
    max_seconds: float = 60.0


@dataclass
class CancelToken:
    """Set from outside the run - an operator, a shutdown - and checked at safe points."""

    reason: str | None = None

    def cancel(self, reason: str = "cancelled by an operator") -> None:
        self.reason = reason

    @property
    def cancelled(self) -> bool:
        return self.reason is not None


@dataclass(frozen=True)
class Step:
    """One model call, and the tool messages it led to."""

    number: int
    reply: ModelReply
    results: tuple[ChatMessage, ...] = ()


@dataclass
class RunResult:
    """How a run ended, and everything needed to explain it."""

    stop_reason: StopReason
    answer: str | None
    steps: list[Step]
    messages: list[ChatMessage]
    input_tokens: int
    output_tokens: int
    detail: str = ""

    @property
    def tokens(self) -> int:
        return self.input_tokens + self.output_tokens


def desk_messages(request: str, prompt: SystemPrompt | None = None) -> list[ChatMessage]:
    """How every desk conversation opens: the agent prompt, then the passenger."""
    prompt = prompt or load_prompt("agent_v1", AGENT_PROMPTS_DIR)
    return [prompt.as_message(), ChatMessage(role="user", content=request.strip())]


def _fingerprint(name: str, arguments: dict | None) -> str:
    """The same tool with the same arguments, whatever order the keys arrived in."""
    return f"{name}:{json.dumps(arguments, sort_keys=True)}"


def run_agent(
    messages: list[ChatMessage],
    model: ChatModel,
    toolbox: ToolBox,
    *,
    budget: Budget = Budget(),
    cancel: CancelToken | None = None,
    clock: Callable[[], float] = time.monotonic,
) -> RunResult:
    """Run the loop until it stops for a named reason. Never raises for a model's choices."""
    history = list(messages)
    steps: list[Step] = []
    spent_in = spent_out = 0
    started = clock()
    asked: set[str] = set()

    def stop(reason: StopReason, detail: str = "", answer: str | None = None) -> RunResult:
        return RunResult(reason, answer, steps, history, spent_in, spent_out, detail)

    while True:
        # Safe point: before paying for another model call.
        if cancel is not None and cancel.cancelled:
            return stop("cancelled", cancel.reason or "")
        if len(steps) >= budget.max_steps:
            return stop("step_limit", f"no answer after {len(steps)} model calls")
        elapsed = clock() - started
        if elapsed > budget.max_seconds:
            return stop("time_limit", f"{elapsed:.1f}s elapsed; the limit is {budget.max_seconds:.0f}s")
        needed = count_tokens_roughly(history)  # the next call resends all of it
        if spent_in + spent_out + needed > budget.max_tokens:
            return stop(
                "token_budget",
                f"{spent_in + spent_out} tokens spent and the next call needs about {needed}; "
                f"the budget is {budget.max_tokens}",
            )

        try:
            reply = model.complete(history, tools=toolbox.specs())
        except ModelError as error:
            return stop("model_error", str(error))
        spent_in += reply.input_tokens
        spent_out += reply.output_tokens

        if not reply.tool_calls:
            history.append(ChatMessage(role="assistant", content=reply.text))
            steps.append(Step(len(steps) + 1, reply))
            return stop("answered", answer=reply.text)

        history.append(
            ChatMessage(role="assistant", content=reply.text, tool_calls=tuple(reply.tool_calls))
        )
        results: list[ChatMessage] = []
        ending: tuple[StopReason, str] | None = None
        for call in reply.tool_calls:
            # Safe point: before every tool, and above all before a write.
            if cancel is not None and cancel.cancelled:
                ending = ("cancelled", f"{cancel.reason}, before {call.name}")
                break
            fingerprint = _fingerprint(call.name, call.arguments)
            if fingerprint in asked:
                ending = ("repeated_call", f"{call.name} was asked for again with the same arguments")
                break
            asked.add(fingerprint)
            run = toolbox.run(call)
            results.append(run.message)
            history.append(run.message)
            if run.error == "internal_error":
                ending = ("tool_defect", f"{call.name} failed inside the desk")
                break
        steps.append(Step(len(steps) + 1, reply, tuple(results)))
        if ending is not None:
            return stop(*ending)
```

### `tests/test_runner.py`

```python
"""Tests for delaydesk.runner. Run with pytest, or as a plain script."""

import json
import sys
from pathlib import Path

# So the file also runs as a plain script from anywhere: put the project root
# (the folder holding delaydesk/) on the import path.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from delaydesk.models import ScriptedModel, ToolCall, ToolSpec, tool_reply
from delaydesk.runner import Budget, CancelToken, desk_messages, run_agent
from delaydesk.tools import ClaimLedger, Tool, ToolBox, desk_toolbox

REQUEST = "My train on 11 March was 74 minutes late. Booking TP-4417. I'd like to claim, as a voucher please."
ANSWER = (
    "Thanks, Rina. Booking TP-4417: train TP1042 ran 74 minutes late, so your claim CLM-0001 "
    "is recorded and approved. The confirmation email has the details."
)


def ask(call_id: str, name: str, **arguments: object):
    return tool_reply(ToolCall(id=call_id, name=name, arguments=dict(arguments)))


LOOKUPS = [
    ask("c1", "find_booking", booking_ref="TP-4417"),
    ask("c2", "find_disruption", train_id="TP1042", service_date="2026-03-11"),
]
CLAIM = ask("c3", "record_claim", booking_ref="TP-4417", payout="voucher")


def test_a_run_looks_up_claims_and_answers() -> None:
    ledger = ClaimLedger()
    model = ScriptedModel(script=[*LOOKUPS, CLAIM, ANSWER])
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox(ledger=ledger))
    assert result.stop_reason == "answered" and result.answer == ANSWER
    assert len(result.steps) == 4 and len(ledger.claims) == 1
    roles = [message.role for message in result.messages]
    assert roles == ["system", "user", "assistant", "tool", "assistant", "tool", "assistant", "tool", "assistant"]
    assert json.loads(result.messages[3].content)["passenger_name"] == "Rina Odell"


def test_the_tools_are_offered_on_every_call() -> None:
    model = ScriptedModel(script=[*LOOKUPS, ANSWER])
    run_agent(desk_messages(REQUEST), model, desk_toolbox())
    assert len(model.offered) == 3
    assert all(names == model.offered[0] for names in model.offered)
    assert "record_claim" in model.offered[0]


def test_tokens_are_counted_across_the_run() -> None:
    model = ScriptedModel(script=[*LOOKUPS, ANSWER])
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox())
    assert result.input_tokens == sum(step.reply.input_tokens for step in result.steps)
    first, last = result.steps[0].reply.input_tokens, result.steps[-1].reply.input_tokens
    assert last > first, "every call resends the conversation so far"


def test_a_step_limit_ends_a_wandering_run() -> None:
    refs = ["TP-4417", "TP-4418", "TP-4501"]
    model = ScriptedModel(script=[ask(f"c{n}", "find_booking", booking_ref=ref) for n, ref in enumerate(refs)])
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox(), budget=Budget(max_steps=2))
    assert result.stop_reason == "step_limit"
    assert len(result.steps) == 2 and model.call_count == 2


def test_asking_again_for_the_same_thing_ends_the_run() -> None:
    model = ScriptedModel(script=[LOOKUPS[0], ask("c9", "find_booking", booking_ref="TP-4417")])
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox())
    assert result.stop_reason == "repeated_call"
    assert result.steps[-1].results == ()


def test_the_token_budget_is_checked_before_the_call() -> None:
    model = ScriptedModel(script=[ANSWER])
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox(), budget=Budget(max_tokens=50))
    assert result.stop_reason == "token_budget"
    assert model.call_count == 0, "nothing was spent"


def test_the_time_limit_uses_the_clock_it_is_given() -> None:
    ticks = iter([0.0, 61.0])
    model = ScriptedModel(script=[ANSWER])
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox(), clock=lambda: next(ticks))
    assert result.stop_reason == "time_limit" and model.call_count == 0


class StopWhileThinking:
    """Wraps a model: an operator presses stop while one particular reply is being produced."""

    name = "scripted"

    def __init__(self, inner: ScriptedModel, token: CancelToken, on_call: int) -> None:
        self.inner, self.token, self.on_call = inner, token, on_call

    def complete(self, messages, **options):
        reply = self.inner.complete(messages, **options)
        if self.inner.call_count == self.on_call:
            self.token.cancel("operator pressed stop")
        return reply


def test_a_cancelled_run_never_starts_the_write() -> None:
    ledger, token = ClaimLedger(), CancelToken()
    model = StopWhileThinking(ScriptedModel(script=[*LOOKUPS, CLAIM, ANSWER]), token, on_call=3)
    result = run_agent(desk_messages(REQUEST), model, desk_toolbox(ledger=ledger), cancel=token)
    assert result.stop_reason == "cancelled"
    assert result.detail == "operator pressed stop, before record_claim"
    assert ledger.claims == {}


def test_a_model_error_is_a_stop_reason_not_a_crash() -> None:
    result = run_agent(desk_messages(REQUEST), ScriptedModel(script=[]), desk_toolbox())
    assert result.stop_reason == "model_error"
    assert "0 replies" in result.detail


def test_a_tool_defect_ends_the_run() -> None:
    broken = ToolSpec(name="find_booking", description="Broken on purpose.", parameters={"type": "object", "properties": {}})
    box = ToolBox([Tool(broken, lambda: {}["train_id"])])
    model = ScriptedModel(script=[ask("c1", "find_booking"), ANSWER])
    result = run_agent(desk_messages(REQUEST), model, box)
    assert result.stop_reason == "tool_defect" and model.call_count == 1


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

The next module stops trusting the model's final reply: it plans the run up front and checks the answer against the ledger before anything is sent. These 70 tests are the floor it builds on.
