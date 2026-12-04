> **Before you start:** the previous lesson, and *Writing the Agent Loop Yourself*. The example is a small cost model in plain Python.

## Why this matters

There are two ways to run the same Delay Desk request, and you have now seen both. The loop decides one step at a time: look something up, read the result, decide the next step. A plan decides every step up front, and code runs them. The first is usually called **ReAct** - reasoning and acting interleaved - and the second **plan-then-execute**.

Neither is right in general. They differ in cost, in latency, in how they cope with surprises, and in how much a reviewer can see before anything happens. Choosing deliberately, for each kind of request, is one of the decisions that separates a desk that is cheap and predictable from one that is neither.

## The idea

**ReAct: decide, act, observe, repeat.** The model sees each result before it chooses the next step, so it adapts naturally: a train that turns out to be cancelled sends it down a different path without anyone having planned for that. The price is one model call per step, each resending a conversation that has grown since the last. And its intentions are visible only one step at a time.

**Plan-then-execute: decide once, run in code.** One model call writes the plan; code runs every step without asking the model anything; one more call writes the reply from the results. That means fewer calls, and shorter ones, because the model never resends the intermediate conversation. The plan can be checked - or approved by a person - before anything runs. The price is brittleness: the plan was written before the facts, and when a fact contradicts it, the remaining steps are wrong.

**The hybrid most desks end up with.** Plan first, give each step an expectation, run the steps in code, and when an expectation fails, stop and ask for a revised plan for the remaining work - a bounded number of times. That is the next lesson.

| | ReAct (the loop) | Plan-then-execute |
|---|---|---|
| Model calls | one per step, plus the answer | one to plan, one to answer |
| Cost per call | grows with every step | stays small |
| Copes with a surprise | naturally | only by replanning |
| Reviewable in advance | no, one step at a time | yes, the whole plan |
| Best for | open-ended requests, exploration | known shapes, anything with a write |

**How to choose.** Ask three questions. How predictable are the steps for this kind of request? How bad is a wrong step - is there a write in it? Does anybody need to approve the course of action before it starts? Predictable steps, a write, or a need for approval all point towards a plan. Genuinely open questions, where the next step depends on what the last one found, point towards the loop.

## Example

The cost of one claim - two lookups and a write - in each shape, using the same rough token sizes as *Budgets in steps, tokens and time*.

```python
# two_shapes.py - the same Delay Desk request, run ReAct-style and plan-first.
SYSTEM, REQUEST, CALL, RESULT, PLAN, ANSWER = 300, 40, 30, 120, 150, 60  # rough token sizes
STEPS = ["find_booking", "find_disruption", "record_claim"]


def react(steps: list[str]) -> tuple[int, int]:
    """One model call per step: each sees the last result and resends everything so far."""
    conversation, spent, calls = [SYSTEM, REQUEST], 0, 0
    for _ in steps:
        calls += 1
        spent += sum(conversation) + CALL  # the model chooses the next tool
        conversation += [CALL, RESULT]  # its request, then the tool's answer
    calls += 1
    spent += sum(conversation) + ANSWER  # the model writes the reply
    return calls, spent


def plan_first(steps: list[str]) -> tuple[int, int]:
    """One call to plan, code runs every step, one call to write the reply."""
    calls, spent = 1, SYSTEM + REQUEST + PLAN
    conversation = [SYSTEM, REQUEST, PLAN] + [RESULT] * len(steps)  # code ran the plan
    calls += 1
    spent += sum(conversation) + ANSWER
    return calls, spent


for name, shape in [("ReAct", react), ("plan first", plan_first)]:
    calls, spent = shape(STEPS)
    print(f"{name:<11} model calls={calls}  tokens={spent}")
```

Output:

```text
ReAct       model calls=4  tokens=2410
plan first  model calls=2  tokens=1400
```

Three things to notice. Plan-first used half the model calls and a little under three-fifths of the tokens for the same three steps. Most of ReAct's extra cost is the conversation being resent: its fourth call carried every request and every result of the first three. And neither number says anything about correctness. Had the disruption turned out to be a cancellation, ReAct would simply have adapted, while plan-first would have needed a revised plan. Cost is only one row of the table above.

## Common mistakes

- **ReAct for fixed-shape requests.** Paying a model call per step to rediscover a path you could have written down.
- **Plan-first without expectations.** A plan that cannot notice it is stale runs straight into its write.
- **Plans full of guessed facts.** A planner that writes literal train ids instead of references is inventing data.
- **Comparing the shapes on one happy path.** Measure both on your full set of test requests, surprises included; *Testing, Evaluating and Tracing Agents* shows how.
- **Treating ReAct's reasoning text as an audit trail.** As *Reasoning models, standard models, and picking between them* warned, visible reasoning is more generated text. The audit trail is the tool calls and their results.

## Try it

Make the request bigger: a passenger with two bookings needs six lookups and writes in total. Give `STEPS` six entries and run both shapes again.

**Expected result:** `ReAct       model calls=7  tokens=5770` and `plan first  model calls=2  tokens=1760`. The gap widens with every step, because each ReAct call resends everything before it, while plan-first's two calls barely grow.

## Recap

- ReAct decides each step after seeing the last result; plan-then-execute decides every step first and runs them in code.
- ReAct adapts naturally, but costs a growing model call per step and shows its intentions only one step at a time.
- Plan-first is cheaper and reviewable in advance, but brittle when a fact contradicts the plan.
- The common hybrid plans first, checks an expectation at each step, and replans when one fails.
- Choose per kind of request: predictable steps, writes and approvals favour a plan.
