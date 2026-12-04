> **Before you start:** the two previous lessons, and *What one model call is made of* for why input tokens compound.

## Why this matters

A step limit stops a run that wanders. It does not stop a run that is expensive. Six steps on a short conversation and six steps on a conversation full of long tool results cost very different amounts, and a run waiting on a slow dependency can be cheap and still keep a passenger waiting for two minutes.

At Delay Desk scale these are not edge cases. The nightly batch handles two thousand claims, and a delay on the morning peak brings hundreds of messages at once. A budget per run is what makes the bill predictable and the wait bounded, and it is the only kind of limit that stops one bad run before it eats everybody else's share.

## The idea

**Three budgets, one per resource.**

- **Steps:** model calls per run. The cheapest guard and the bluntest.
- **Tokens:** input plus output, added up from the counts each `ModelReply` carries. Input dominates in agents, because every call resends the whole conversation.
- **Time:** wall-clock seconds since the run started, measured with `time.monotonic()` rather than the time of day, which can jump.

Money follows from tokens: multiply by a price table you keep in configuration, with the date you read the prices, and you can budget in pence.

**Check before the call, using an estimate.** The next call will send at least everything that is in the conversation now, so its size is known before you make it. Compare `spent + needed` with the limit and stop *before* the call that would cross it. Checking afterwards means learning about the overrun from the invoice.

**Inject the clock.** A time limit that reads the real clock can only be tested by waiting. Pass the clock in as a function, and a test can make a minute pass instantly.

**A budget stop is an outcome, not a crash.** `token_budget` and `time_limit` join the stop reasons from the last lesson. The passenger hears that a colleague will reply; the desk records the reason and the usage, and a dashboard shows how often it happens.

**Choose the numbers from evidence.** Run your test scenarios, look at what normal runs spend, and set each budget comfortably above the slowest normal run. Then watch how close real runs come. Too loose, and the budget never fires; too tight, and ordinary passengers are handed to colleagues for nothing. *Testing, Evaluating and Tracing Agents* shows how to measure this properly.

## Example

A simulated run in which each step adds a tool request and a tool result to the conversation, checked against three budgets with a fake clock.

```python
# budgets.py - stop before the call that would break the budget.
from dataclasses import dataclass


@dataclass(frozen=True)
class Budget:
    max_steps: int
    max_tokens: int
    max_seconds: float


class FakeClock:
    """A clock the test controls, so a time limit is testable without waiting."""

    def __init__(self) -> None:
        self.now = 0.0

    def __call__(self) -> float:
        return self.now


def run(budget: Budget, clock: FakeClock, step_seconds: float, steps_needed: int) -> str:
    conversation = [300, 40]  # rough token sizes: the system prompt, the passenger's message
    spent, step, started = 0, 0, clock()
    while True:
        needed = sum(conversation)  # the next call resends all of it
        if step == budget.max_steps:
            return f"step_limit after {step} calls, {spent} tokens"
        if spent + needed > budget.max_tokens:
            return f"token_budget before call {step + 1}: {spent} spent + {needed} needed > {budget.max_tokens}"
        if clock() - started > budget.max_seconds:
            return f"time_limit before call {step + 1}: {clock() - started:.0f}s elapsed"
        step += 1
        spent += needed + 30  # the input resent in full, plus 30 tokens of output
        clock.now += step_seconds  # the call and its tool take time
        if step == steps_needed:
            return f"answered in {step} calls, {spent} tokens"
        conversation += [30, 120]  # the tool request it made, then the tool's result


cases = [
    ("short run", Budget(8, 4_000, 30), 2, 3),
    ("long run", Budget(8, 4_000, 30), 2, 6),
    ("same, more budget", Budget(8, 10_000, 30), 2, 6),
    ("slow tools", Budget(8, 10_000, 30), 8, 6),
    ("too many steps", Budget(4, 10_000, 60), 2, 6),
]
for name, budget, step_seconds, steps_needed in cases:
    print(f"{name:<18} {run(budget, FakeClock(), step_seconds, steps_needed)}")
```

Output:

```text
short run          answered in 3 calls, 1560 tokens
long run           token_budget before call 6: 3350 spent + 1090 needed > 4000
same, more budget  answered in 6 calls, 4470 tokens
slow tools         time_limit before call 5: 32s elapsed
too many steps     step_limit after 4 calls, 2380 tokens
```

Three things to notice. Six calls cost 4,470 tokens, not six times the 370 of the first call: each call resent everything before it, so the cost per call rose by 150 every step. The long run stopped *before* call 6, with the arithmetic in its stop detail, so nobody has to reconstruct why. And the slow run was stopped by time while still well inside its token budget: the three limits protect different things.

## Common mistakes

- **Checking after the call.** By then the money is spent and the passenger has waited.
- **Counting only output tokens.** In an agent, input is most of the bill, because the conversation is resent on every step.
- **One daily budget for everything.** A single wandering run can spend the whole day's allowance. Budget per run, and keep the daily total as a second line of defence.
- **Using the time of day for elapsed time.** System clocks are adjusted; `time.monotonic()` is not.
- **Reading the real clock in tests.** Inject it, so a time limit is tested in microseconds.
- **Budgets with no record.** If you never look at what normal runs use, you cannot tell a sensible limit from a guess.

## Try it

Record what each call cost. Make `run` keep a list of `needed + 30` for every call it makes, return it alongside the message, and print it for the `same, more budget` case.

**Expected result:** `[370, 520, 670, 820, 970, 1120]`, which adds up to 4,470. Every call costs 150 tokens more than the one before - the tool request and the tool result it added - which is the compounding from *What one model call is made of*, measured.

## Recap

- Budget each run in steps, tokens and wall-clock time; each limit protects something different.
- Input tokens dominate an agent's cost, because every call resends the conversation.
- Check the budget before each call, using the size of the conversation as the estimate.
- Measure elapsed time with a monotonic clock, and inject it so tests never wait.
- A budget stop is a named outcome with the numbers in its detail, not an exception.
