> **Before you start:** this lesson assumes working Python - functions, type hints, exceptions, dictionaries and JSON. If any of that is shaky, the [Python for AI](/courses/python-for-ai) course covers it, and the files, JSON and errors module is the one to read.

## Why this matters

Open a production agent and read it top to bottom. You will find a dictionary mapping names to functions. A JSON encoder. An HTTP client with a timeout. A `try` block. A logging call. A loop with a counter. Somewhere in the middle, one function posts some text to a model and gets some text back.

That is the whole thing. The interesting part of an agent - the model choosing what to do - is perhaps five percent of the lines. The other ninety-five percent is the ordinary backend engineering you already know, and it is where almost every production failure lives. Agents do not fail because the model was not clever enough. They fail because a tool returned a `datetime` that would not serialise, because a call hung with no timeout, because an error message was swallowed, or because nobody logged what the agent actually did.

This lesson names the five ordinary pieces, so that when you write the loop in module 4 nothing in it is mysterious.

## The idea

Strip the model out and an agent is a **dispatcher**: something receives a name and some arguments, finds the matching function, calls it, and turns the result back into text. That is it. A web framework does the same thing with URLs. Here are the five pieces, each defined once.

**1. Functions behind names.** A **tool registry** is a dictionary from a tool name to a Python callable, plus a description of its arguments. The model never calls your function. It emits a name and a JSON object; your code looks the name up and calls it. If the name is not in the dictionary, nothing happens - which is the cheapest safety control in the whole system.

**2. JSON in both directions.** The only thing that crosses the boundary between your program and the model is text, and the agreed shape of that text is **JSON** (JavaScript Object Notation, a text format for nested data). Your arguments arrive as JSON and must be validated. Your results must be *serialisable*: turnable into JSON. A `datetime`, a `Decimal`, a numpy integer and a custom class are not, and each one has ruined somebody's afternoon. Convert at the boundary.

**3. HTTP with timeouts.** A model call is an HTTP request over the public internet. It can be slow, rate-limited, or hang. Three facts follow: always set a **timeout** (the longest you will wait before giving up), always distinguish a *retryable* failure (429 too many requests, 500-range server errors, connection errors) from a *final* one (400 bad request, 401 bad key), and never retry without a growing delay. Module 3 builds the retry wrapper properly.

**4. Errors as data, not as crashes.** In a normal program an exception ends the request. In an agent, a tool failure is usually a fact the model should hear: "booking TP-0000 was not found" lets it ask the passenger for the right reference. So tools return errors as values, in a shape the model can read, and only genuinely unrecoverable problems raise. The rule: catch at the tool boundary, return a short message saying what failed and what to do instead, and never hand a raw traceback to a model.

**5. Logging you can read afterwards.** Nobody watched the run. Whatever you did not record, you cannot debug. The minimum per step: a run id, a step number, the tool name, the arguments, a truncated result, how long it took, and the token counts. Write it as **structured logs** - one JSON object per line rather than a sentence - so you can filter later.

<figure class="diagram">
<svg viewBox="0 0 760 230" role="img" aria-labelledby="pe-t pe-d">
<title id="pe-t">The ordinary parts of one agent step</title><desc id="pe-d">A request enters. Your code sends an HTTP call with a timeout to the model and receives JSON back. The dispatcher validates the arguments and looks the tool name up in a registry of plain Python functions. The tool runs and returns a result or an error value, which is serialised back to JSON for the model. Every stage writes a structured log line.</desc>
<defs><marker id="ah-pe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">ONE STEP, WITHOUT THE MAGIC</text>
<rect class="d-box" x="20" y="38" width="140" height="54" rx="8"/><text class="d-txt" x="90" y="60">HTTP call</text><text class="d-sub" x="90" y="79">timeout, retries</text>
<rect class="d-box" x="200" y="38" width="140" height="54" rx="8"/><text class="d-txt" x="270" y="60">JSON in</text><text class="d-sub" x="270" y="79">name + arguments</text>
<rect class="d-box alt" x="380" y="38" width="160" height="54" rx="8"/><text class="d-txt" x="460" y="60">validate + dispatch</text><text class="d-sub" x="460" y="79">registry lookup</text>
<rect class="d-box good" x="580" y="38" width="160" height="54" rx="8"/><text class="d-txt" x="660" y="60">your function</text><text class="d-sub" x="660" y="79">plain Python</text>
<path class="d-line" d="M160 65H198" marker-end="url(#ah-pe)"/><path class="d-line" d="M340 65H378" marker-end="url(#ah-pe)"/><path class="d-line" d="M540 65H578" marker-end="url(#ah-pe)"/>
<rect class="d-box" x="380" y="120" width="160" height="50" rx="8"/><text class="d-txt" x="460" y="141">JSON out</text><text class="d-sub" x="460" y="159">result or error value</text>
<path class="d-line" d="M660 92V145H542" marker-end="url(#ah-pe)"/>
<path class="d-line dash" d="M380 145H90V94" marker-end="url(#ah-pe)"/>
<rect class="d-box warn" x="240" y="188" width="280" height="32" rx="8"/><text class="d-txt" x="380" y="209">structured log line for every stage</text>
</svg>
</figure>

Two consequences worth stating plainly.

The model is an **untrusted input source**. Not malicious, but unverified: the arguments it sends are no more trustworthy than a query string from a browser. You would never pass a browser's input straight into a payment call. The same rule applies here, and it is the whole reason module 14 exists.

And the hard parts of agent engineering are the hard parts of distributed systems: partial failure, retries that must not double-charge, state that must survive a restart. Nothing about a model makes those easier. Several things about a model - non-determinism, latency, cost per call - make them harder.

## Example

A tool registry, argument validation, errors as values, and a structured log, in one runnable file. No model yet: this is the ninety-five percent.

```python
# dispatch.py - the ordinary machinery under every agent.
import json
import time
from typing import Any, Callable

BOOKINGS = {
    "TP-4417": {"booking_ref": "TP-4417", "train_id": "TP1042", "fare_pence": 4850},
}

REGISTRY: dict[str, Callable[..., dict[str, Any]]] = {}


def tool(function: Callable[..., dict[str, Any]]) -> Callable[..., dict[str, Any]]:
    """Register a plain function as something the model may ask for by name."""
    REGISTRY[function.__name__] = function
    return function


@tool
def find_booking(booking_ref: str) -> dict[str, Any]:
    """Look up one booking. Returns an error value, not an exception."""
    hit = BOOKINGS.get(booking_ref.strip().upper())
    if hit is None:
        return {
            "error": "booking_not_found",
            "message": f"No booking {booking_ref!r}. Ask the passenger to re-check it.",
        }
    return hit


def dispatch(name: str, arguments: dict[str, Any], run_id: str, step: int) -> str:
    """Validate, call, serialise and log one tool call. Always returns JSON text."""
    started = time.perf_counter()
    if name not in REGISTRY:
        result = {"error": "unknown_tool", "message": f"{name!r} is not a tool"}
    elif not isinstance(arguments, dict):
        result = {"error": "bad_arguments", "message": "arguments must be an object"}
    else:
        try:
            result = REGISTRY[name](**arguments)
        except TypeError as error:  # wrong or missing argument names
            result = {"error": "bad_arguments", "message": str(error)}
        except Exception as error:  # a real bug: say so, do not leak the traceback
            result = {"error": "tool_failed", "message": type(error).__name__}
    text = json.dumps(result, separators=(",", ":"), sort_keys=True)
    log = {
        "run_id": run_id,
        "step": step,
        "tool": name,
        "arguments": arguments,
        "ok": "error" not in result,
        "ms": round((time.perf_counter() - started) * 1000),
        "result_chars": len(text),
    }
    print(json.dumps(log, sort_keys=True))
    return text


print(dispatch("find_booking", {"booking_ref": "tp-4417"}, "run-1", 1))
print(dispatch("find_booking", {"booking_ref": "TP-0000"}, "run-1", 2))
print(dispatch("find_booking", {"ref": "TP-4417"}, "run-1", 3))
print(dispatch("refund_everything", {}, "run-1", 4))
```

Output (the log line comes first, then the JSON handed back to the model; the `ms` figures will differ on your machine):

```text
{"arguments": {"booking_ref": "tp-4417"}, "ms": 0, "ok": true, "result_chars": 63, "run_id": "run-1", "step": 1, "tool": "find_booking"}
{"booking_ref":"TP-4417","fare_pence":4850,"train_id":"TP1042"}
{"arguments": {"booking_ref": "TP-0000"}, "ms": 0, "ok": false, "result_chars": 97, "run_id": "run-1", "step": 2, "tool": "find_booking"}
{"error":"booking_not_found","message":"No booking 'TP-0000'. Ask the passenger to re-check it."}
{"arguments": {"ref": "TP-4417"}, "ms": 0, "ok": false, "result_chars": 93, "run_id": "run-1", "step": 3, "tool": "find_booking"}
{"error":"bad_arguments","message":"find_booking() got an unexpected keyword argument 'ref'"}
{"arguments": {}, "ms": 0, "ok": false, "result_chars": 70, "run_id": "run-1", "step": 4, "tool": "refund_everything"}
{"error":"unknown_tool","message":"'refund_everything' is not a tool"}
```

Notice four things. The unknown tool `refund_everything` was refused by the registry lookup, before any code ran. A missing booking came back as a readable error value the model can act on, not a crash. A wrong argument name was caught and explained in words the model can use. And every call produced exactly one log line, including the failures - which is the only reason you will be able to answer "what did it do at 03:00?" later.

## Common mistakes

- **Letting tool exceptions escape into the loop.** One `KeyError` in one tool ends the whole run. Catch at the tool boundary and return an error value.
- **Returning a traceback to the model.** It wastes tokens, leaks file paths and internals, and tells the model nothing it can act on. Return a short code and a sentence that names the next move.
- **Forgetting that results must be JSON-serialisable.** `datetime`, `Decimal`, `set`, numpy types and ORM objects all raise at `json.dumps`. Convert at the tool's `return`.
- **Calling a model with no timeout.** The default in some clients is minutes, or none. A hung call holds a worker, and under load that is the outage.
- **Logging only successes, or logging a sentence.** You need the failures most, and you need to filter them later; one JSON object per line beats prose.
- **Trusting argument values because they came from a model.** Validate types, ranges and references exactly as you would for a public HTTP endpoint.

## Try it

Take the example above and make two changes.

1. Add a second tool, `read_policy()`, that returns `{"bands": {"30": 25, "60": 50, "120": 100}}`, and call it through `dispatch`.
2. Add `"service_date": datetime.date(2026, 3, 11)` to the booking that `find_booking` returns, and run the file again. Then fix what happens, without touching `dispatch`.

**Expected result:** step 1 now crashes *outside* the `try` block, in `json.dumps`, with `TypeError: Object of type date is not JSON serializable`. That is the serialisation rule biting: a tool may only return things JSON understands. The fix belongs in the tool, at its `return`, converting the date to a string with `.isoformat()`, which gives `"service_date":"2026-03-11"` in the output. Your `read_policy` call should log `"ok": true` and print `{"bands":{"120":100,"30":25,"60":50}}`. If you were tempted to pass `default=str` to `json.dumps` instead, note what that costs you: every unserialisable type in every tool now silently becomes some string or other, and you find out what it looks like in production.

## Recap

- An agent is mostly a dispatcher: a dictionary of names to functions, JSON on both sides, and a loop. The model is a small part of the file.
- The registry is a security control: a tool name that is not in the dictionary cannot run, however confidently the model asks for it.
- Tool failures are usually data for the model, so return short, actionable error values; raise only for genuinely unrecoverable problems.
- Every model call is an HTTP call: set a timeout, tell retryable failures from final ones, and back off between attempts.
- Log one structured line per step, successes and failures alike, or you will have no way to explain what happened overnight.
