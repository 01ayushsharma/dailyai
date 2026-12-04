> **Before you start:** the previous lesson. The example injects its own `sleep`, so it runs in a fraction of a second.

## Why this matters

On a bad morning the disruption feed is slowest at 07:30, exactly when every passenger is asking about it. Some lookups time out, some bookings do not exist, and once in a while the desk's own code has a bug.

Each of those failures has a right owner, and getting the owner wrong is how an agent gives up on a recoverable hiccup, loops on an unrecoverable one, or talks its way around a bug as if the bug were a fact about the passenger's journey.

## The idea

**Four kinds of failure, four owners.**

| Kind | Delay Desk example | Who deals with it | What the model sees |
|---|---|---|---|
| Invalid arguments | `TP-1042` instead of `TP1042` | the model, by fixing the call | `invalid_arguments`, every problem listed |
| A fact to act on | booking not found, journey not eligible | the model, by telling the passenger | `booking_not_found` and what to ask |
| Transient | a timeout, a 429, a 503 | your code, by retrying with backoff | nothing - unless the retries run out |
| Defect | a `KeyError` inside your tool | nobody, during the run: stop and log | `internal_error`, and the run ends |

**One shape for every error value.** For example: `{"error": "booking_not_found", "message": "no booking TP-0000; ask the passenger to check the reference on their ticket"}`. The `error` code is stable, so tests and dashboards can count it. The `message` is one sentence for the model, saying what to do next.

**Transient failures are retried in code, not by the model.** Letting the model retry sounds simple and is expensive. Each attempt is a model call that resends the whole conversation, the model has no clock to wait with, and on the third failure it may "retry" with different arguments or give up and invent an answer. Your code can retry in a second or two, for free, with a policy you chose:

- **Exponential backoff.** Wait `base × 2^(attempt − 1)`: 0.5s, then 1s, then 2s, so a struggling service gets room to recover.
- **Jitter.** Multiply each wait by a random factor, so two thousand runs that failed together do not all retry in the same instant and knock the service over again.
- **A cap.** Three attempts, then give up with an `unavailable` error value, so a dead dependency costs seconds rather than minutes.
- **`Retry-After`.** When a rate-limited service tells you how long to wait, wait that long.
- **Only what is safe to repeat.** Retrying a read is harmless. Retrying a write is safe only if the write is idempotent, which is the next lesson.

**Defects stop the run.** A bug is not information the model can use. If the tool raised a `KeyError`, the honest result is "the desk failed" plus a log entry with the details, and in *Writing the Agent Loop Yourself* the loop ends the run on it rather than letting the model improvise around a broken tool.

## Example

A retry wrapper with an injected `sleep`, so the example runs instantly and the waits are visible.

```python
# retries.py - transient failures retried in code; everything else becomes an error value.
import time


class Transient(Exception):
    """A timeout or a 503: worth another attempt."""


class Failure(Exception):
    """A fact the model can act on, such as a booking that does not exist."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code, self.message = code, message


def call_tool(fn, *, attempts=3, base_delay=0.5, sleep=time.sleep) -> dict:
    for attempt in range(1, attempts + 1):
        try:
            return fn()
        except Failure as failure:  # not retried: trying again will not change it
            return {"error": failure.code, "message": failure.message}
        except Transient as hiccup:
            if attempt == attempts:
                return {"error": "unavailable", "message": f"still failing after {attempts} tries ({hiccup}); hand this to a colleague"}
            # Production code multiplies this by a random factor (jitter); left out here so the output repeats.
            sleep(base_delay * 2 ** (attempt - 1))
        except Exception:  # a defect in our code: not retried, not explained to the model
            return {"error": "internal_error", "message": "the desk failed; this has been logged"}


def flaky_feed(failures: int):
    """A disruption feed that times out `failures` times, then answers."""
    calls = 0

    def lookup() -> dict:
        nonlocal calls
        calls += 1
        if calls <= failures:
            raise Transient(f"timeout on attempt {calls}")
        return {"train_id": "TP1042", "disrupted": True, "delay_minutes": 74}

    return lookup


def missing_booking() -> dict:
    raise Failure("booking_not_found", "no booking TP-0000; ask the passenger to check the reference on their ticket")


def buggy_tool() -> dict:
    return {}["train_id"]


for name, fn in [("slow feed", flaky_feed(2)), ("dead feed", flaky_feed(5)), ("typo", missing_booking), ("bug", buggy_tool)]:
    slept = []
    print(f"{name}: {call_tool(fn, sleep=slept.append)} slept={slept}")
```

Output:

```text
slow feed: {'train_id': 'TP1042', 'disrupted': True, 'delay_minutes': 74} slept=[0.5, 1.0]
dead feed: {'error': 'unavailable', 'message': 'still failing after 3 tries (timeout on attempt 3); hand this to a colleague'} slept=[0.5, 1.0]
typo: {'error': 'booking_not_found', 'message': 'no booking TP-0000; ask the passenger to check the reference on their ticket'} slept=[]
bug: {'error': 'internal_error', 'message': 'the desk failed; this has been logged'} slept=[]
```

Three things to notice. The first lookup failed twice and still succeeded, and the model would never have known: the retries cost one and a half seconds of waiting and no tokens. The second gave up after three attempts with a message that tells the model what to do instead. And the two other failures were never retried at all: retrying a missing booking will not make it exist, and retrying a bug only repeats it.

## Common mistakes

- **Retrying everything.** A missing booking or a malformed argument fails the same way every time; only transient errors deserve another attempt.
- **Retrying forever, or without backoff.** Both turn a slow dependency into an outage.
- **Leaving out jitter.** Synchronised retries arrive as a second wave of traffic at the worst possible moment.
- **Sending stack traces to the model.** Log them; send a sentence.
- **Letting the model own retries.** It pays for every attempt and has no clock.
- **Reporting every exception as "unavailable".** A bug dressed up as a hiccup gets retried, then forgotten.

## Try it

Rate limits often come with advice. Give `Transient` an optional `retry_after` in seconds, and make the wrapper sleep that long instead of its own backoff when it is set. Test it with a feed that raises `Transient("429 too many requests", retry_after=3.0)` once and then answers.

**Expected result:** the lookup succeeds and `slept` is `[3.0]`. Then make the feed fail three times with `retry_after=3.0`: the result is the `unavailable` error value and `slept` is `[3.0, 3.0]`. The cap still applies, because a service that keeps asking you to wait is a service that is down.

## Recap

- Failures have owners: the model fixes invalid arguments and acts on facts, code retries transient errors, and defects stop the run.
- Every failure goes back to the model as one error value: a stable code and a sentence saying what to do.
- Retry transient errors in code, with exponential backoff, jitter and a cap, and respect `Retry-After`.
- Never retry missing data or bugs, and never retry a write unless it is idempotent.
