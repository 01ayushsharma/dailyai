> **Before you start:** the previous lesson, and the `delaydesk/` package from module 1. No key is needed: the comparison here is run against two scripted models.

## Why this matters

The Delay Desk misclassifies one rebooking request in a week, and the proposal in the stand-up is to move everything to the reasoning model. It is a reasonable instinct and an expensive one, because the desk makes four model calls per claim and two thousand claims a night, and only one of those four calls is the step that got it wrong.

The decision is not which model the product uses. It is which model each step uses, and that is a different question with a cheaper answer. By the end of this lesson you can defend a per-step choice with numbers from your own traffic rather than from a leaderboard.

## The idea

In plain words: some models answer, and some models work it out first and then answer. The working-out is text. It is produced token by token like everything else, you pay for it, you wait for it, and most providers show you only a summary of it or nothing at all.

**A reasoning model** is one trained to generate an extended chain of intermediate text before committing to an answer, usually with a control that lets you ask for more or less of it. **Thinking tokens** are the tokens of that intermediate text: billed as output, counted against your limits, and not part of the answer your parser sees. **A standard model** produces the answer directly, which is what every example so far in this course has assumed.

What the extra thinking tends to buy is room to hold several constraints at once. A step like "find a route that gets this passenger to Marrow Hill tonight, honours an advance ticket, and does not exceed the rebooking uplift limit" has three constraints that interact, and a model that writes down the options before choosing is less likely to satisfy two of them and forget the third. What it costs is output tokens, wall-clock time, and a wider spread between the fastest and slowest response, which is the part that hurts a queue.

The everyday version: it is the difference between a colleague who answers in the corridor and one who goes back to their desk for ten minutes first. For "which form is this?", the corridor answer is right and the ten minutes are waste. For "can we get this passenger home tonight within the rules?", the ten minutes are the job.

### A trace is not an explanation

One trap is worth naming because it looks like a feature. When a provider shows you the model's working-out, it is tempting to log it as the reason for the decision and to show it to an auditor. Treat it as what it is: more text the model produced, generated under the same process as the answer. It can be fluent and still not be the mechanism that produced the final choice, and it can be edited by the provider into a summary before you see it. The audit trail for a Delay Desk decision is the FACTS block you assembled, the prompt version you sent, the reply you parsed and the figure your own code computed. Module 16 builds that properly.

### Choosing per step, not per product

Four questions, asked of each place a model is called:

1. **Can code check the answer?** If a schema, a lookup or a policy function can confirm it, a cheap model plus the check beats an expensive model without one.
2. **How many genuinely different outcomes are there?** Four labels is not a search. Nine possible rebooking routes is.
3. **Is a person waiting?** A passenger watching a spinner and an overnight queue have different budgets, and reasoning models vary more in latency than they do in cost.
4. **Do you have test cases for this step?** Without them you cannot tell whether the upgrade helped, and you will be arguing about one anecdote from the stand-up.

The default is the smallest standard model that passes your suite, with the checks in code. Reserve the reasoning model for steps that are open-ended and cannot be verified cheaply, and measure the swap on the twelve cases the next lesson builds.

| | Standard model | Reasoning model |
|---|---|---|
| Suits | classification, extraction, drafting from supplied facts | planning under several interacting constraints |
| Cost | output tokens are the answer | output tokens are the answer plus the working-out you do not see |
| Latency | fairly tight spread | wider spread, and the tail is what fills a queue |
| Testing | same suite, cheap to re-run | same suite, slower and dearer to re-run |
| Worst case | a confident wrong label your screen catches | a confident wrong plan your screen does not catch, several steps in |
| Debugging | reply in, reply out | a summary of reasoning that may not be the cause |

The last row is the one that decides most arguments. On a verifiable step, a wrong answer from a cheap model is caught and costs a retry. On an unverifiable one, neither model saves you, and the design question moves from "which model" to "how do I make this step verifiable", which is what modules 5 and 15 are about.

## Example

The scorecard as code, then the same step answered by two backends so the difference shows up in token counts rather than in opinion.

```python
# choosing.py - score each step of the desk, then price the two options on your own traffic.
from dataclasses import dataclass

from delaydesk.models import ChatMessage, ScriptedModel


@dataclass(frozen=True)
class Step:
    """One place in the Delay Desk where a model is called."""

    name: str
    branches: int  # how many genuinely different outcomes this step can reach
    checked_in_code: bool  # can we verify the answer without another model?
    calls_per_claim: int


def wants_reasoning(step: Step) -> bool:
    """Extra thinking earns its cost where the step is open and unverifiable."""
    return step.branches > 4 and not step.checked_in_code


STEPS = [
    Step("classify the request", branches=4, checked_in_code=True, calls_per_claim=1),
    Step("extract the booking reference", branches=2, checked_in_code=True, calls_per_claim=1),
    Step("plan a multi-leg rebooking", branches=9, checked_in_code=False, calls_per_claim=1),
    Step("write the passenger's reply", branches=3, checked_in_code=False, calls_per_claim=1),
]

for step in STEPS:
    print(f"{step.name:30} reasoning: {wants_reasoning(step)}")

# The same step, answered by two backends: one that replies, one that thinks out
# loud first. The scripted model reports the token counts either way.
question = [
    ChatMessage(role="system", content="Classify the request. Reply with one word."),
    ChatMessage(role="user", content="My train was over an hour late. What am I owed?"),
]
standard = ScriptedModel(script=["compensation"], name="standard")
thinker = ScriptedModel(
    script=[
        "Let me work through this. The passenger reports a delay of more than sixty "
        "minutes, which is a claim about money rather than a request to travel, so "
        "the label is not rebooking. They are asking what they are owed, which the "
        "policy bands answer. Therefore: compensation"
    ],
    name="reasoning",
)

replies = {}
for model in (standard, thinker):
    reply = model.complete(question)
    replies[model.name] = reply
    print(f"{model.name:10} output_tokens={reply.output_tokens:3}  starts {reply.text[:24]!r}")

extra = replies["reasoning"].output_tokens - replies["standard"].output_tokens
print("extra output tokens per classification:", extra)
print("on 2000 claims a night:", extra * 2000)
```

Output:

```text
classify the request           reasoning: False
extract the booking reference  reasoning: False
plan a multi-leg rebooking     reasoning: True
write the passenger's reply    reasoning: False
standard   output_tokens=  3  starts 'compensation'
reasoning  output_tokens= 66  starts 'Let me work through this'
extra output tokens per classification: 63
on 2000 claims a night: 126000
```

Three things to notice. The scorecard sends exactly one of four steps to the reasoning model, and it is the step with nine outcomes and no code check. The token arithmetic is the honest part of the argument: 126,000 extra output tokens a night, every night, to classify requests into four buckets that a schema already constrains. And `count_tokens_roughly` is four characters per token, so these are budget figures, not a bill - the shape of the comparison is what transfers to your traffic, not the numbers.

## Common mistakes

- **Choosing the model for the product.** Four calls per claim, four different jobs. The classifier and the planner have no reason to be the same model, and the cheapest saving in this module is usually downgrading three of the four.
- **Moving to a reasoning model instead of making the step checkable.** If nothing in your code can tell whether the plan was good, you have no way of knowing whether the upgrade helped. Build the check first; sometimes the check removes the need for the upgrade.
- **Logging the model's working-out as the decision's reason.** It is generated text, often a provider-written summary, and it may not be the cause of the answer. Log the facts you supplied, the prompt version and the computed figure.
- **Reading a benchmark table as a decision.** Public benchmarks are not your twelve requests, your prompt or your schema. The next lesson's harness answers the question you actually have.
- **Forgetting that thinking tokens are billed and capped.** A step that works in testing can hit a token limit in production and return a truncated answer, so check `finish_reason` rather than assuming you got a whole reply.
- **Assuming a reasoning model needs no schema.** It drifts too, and its replies are longer, so there is more prose for the JSON to hide in.

## Try it

Add a fifth step to `STEPS`: deciding whether a passenger's written account contradicts the disruption record, with `branches=2` and `checked_in_code=False`. Predict what the scorecard says, then decide whether you agree with it.

**Expected result:** `wants_reasoning` returns `False`, because two outcomes are not a search however awkward the judgement is. That is the right call, and the interesting part is why the step feels hard anyway: it is not short of thinking, it is short of a definition. "Contradicts" has to mean something checkable - the passenger says cancelled and the record says delayed, for instance - and once you write that comparison down you discover it is a code check, not a model call at all. If your instinct was to reach for a bigger model, the signal you were reading was ambiguity in the specification, which no model fixes.

## Recap

- A reasoning model spends extra billed tokens producing intermediate text before its answer; a standard model answers directly.
- Choose per step, not per product: the questions are whether code can check the answer, how many outcomes there are, whether a person is waiting, and whether you have test cases.
- The default is the smallest standard model that passes your suite, with the checks in code around it.
- The model's visible working-out is generated text, not an audit trail, and the record you keep is the facts, the prompt version and the computed figure.
- Price the difference on your own traffic before the stand-up: four calls per claim and two thousand claims a night make a per-call difference into a budget line.
