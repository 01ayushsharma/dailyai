> **Before you start:** you have made a model call before. If not, the [AI Engineer](/courses/ai-engineer) course covers the first call, API keys and the basics of tokens; this lesson is about what that call means once it sits inside a loop that runs hundreds of times.

## Why this matters

In a chat application, one model call is the whole product and nobody counts. In an agent, one request can be fifteen calls, and every one of them resends the entire conversation so far. A fifteen-step run does not cost fifteen times a one-step run. It costs closer to a hundred times, because step fifteen carries the text of steps one to fourteen with it.

That single fact drives most of what this course teaches later: why context windows fill up (module 6), why you summarise and trim (module 6), why you cache prefixes, why you budget steps (module 4) and why latency compounds. None of it makes sense until you can say exactly what you are paying for on each call.

So: what is in one call, what comes back, and what does each knob actually do?

## The idea

A model call is one HTTP request. You send a list of **messages**; you get back one **reply** and a **usage** report. The model keeps nothing between calls - the API is **stateless**, meaning each request must carry everything the model needs to know.

**Messages and roles.** A message is a role plus content. Three roles matter:

- **system** - standing instructions: who the model is, the policy, the rules. In an agent this is your most important source file (module 2).
- **user** - the request, and later the results of tools the agent called.
- **assistant** - what the model said before, including which tools it asked for.

The conversation grows by appending. Step 4 sends system + user + assistant + tool results + assistant + tool results + ... Nothing is removed unless you remove it.

**Tokens.** A **token** is a chunk of text the model counts in, roughly four characters of English, so about 750 words per 1,000 tokens. Two numbers come back from every call: **input tokens** (everything you sent) and **output tokens** (what it generated). Output tokens are several times more expensive than input tokens at every provider. The **context window** is the maximum input plus output tokens one call may use; exceed it and the call fails.

Estimating by character count is fine for budgets and tests. For money, use the usage figures the provider returns, or its token-counting endpoint.

**Latency.** Two parts: **time to first token** (how long before anything comes back, driven mostly by input size) and the generation rate (driven by output length). In an agent, total latency is roughly the sum over steps, and a user watching a spinner feels every one. Shortening a tool result shortens every later step.

**Temperature, and why it is fading.** **Temperature** is a number that controls how much randomness is used when picking each next token. Zero means "almost always take the most likely option", which gives the most repeatable behaviour. For agents you want the lowest practical value, because a tool call that varies run to run is a test you cannot write. Be aware, though, that several current models - the ones that reason before answering - reject sampling parameters such as `temperature` entirely. Write your adapter so the parameter is optional, and do not build a design on being able to set it.

**Stop reason.** Every reply says why it stopped. The ones you must handle: finished normally, wants to call a tool, and *hit the output limit*. That last one is the quiet killer. A reply truncated at `max_tokens` is often still valid-looking JSON-ish text that fails to parse, and the bug reads like a model quality problem rather than a limit you set too low.

<figure class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-labelledby="mca-t mca-d">
<title id="mca-t">Why cost grows faster than steps</title><desc id="mca-d">Three stacked bars for steps one, two and three. Each bar is wider than the last because the whole conversation so far is resent as input each time. Step one sends the system prompt and the request. Step two also sends the first assistant message and the first tool result. Step three adds another pair. The output part of each bar stays the same small size.</desc>
<text class="d-label" x="20" y="22">EVERY STEP RESENDS EVERYTHING BEFORE IT</text>
<text class="d-sub" x="46" y="62" style="text-anchor:start">step 1</text>
<rect class="d-box" x="110" y="44" width="180" height="26" rx="5"/><text class="d-sub" x="200" y="62">system + request</text>
<rect class="d-box good" x="296" y="44" width="70" height="26" rx="5"/><text class="d-sub" x="331" y="62">output</text>
<text class="d-sub" x="46" y="112" style="text-anchor:start">step 2</text>
<rect class="d-box" x="110" y="94" width="180" height="26" rx="5"/><text class="d-sub" x="200" y="112">system + request</text>
<rect class="d-box alt" x="296" y="94" width="190" height="26" rx="5"/><text class="d-sub" x="391" y="112">+ tool call and result 1</text>
<rect class="d-box good" x="492" y="94" width="70" height="26" rx="5"/><text class="d-sub" x="527" y="112">output</text>
<text class="d-sub" x="46" y="162" style="text-anchor:start">step 3</text>
<rect class="d-box" x="110" y="144" width="180" height="26" rx="5"/><text class="d-sub" x="200" y="162">system + request</text>
<rect class="d-box alt" x="296" y="144" width="190" height="26" rx="5"/><text class="d-sub" x="391" y="162">+ tool call and result 1</text>
<rect class="d-box alt" x="492" y="144" width="160" height="26" rx="5"/><text class="d-sub" x="572" y="162">+ call and result 2</text>
<rect class="d-box good" x="658" y="144" width="70" height="26" rx="5"/><text class="d-sub" x="693" y="162">output</text>
<text class="d-sub" x="380" y="206">input tokens per step grow with the history; output tokens stay small</text>
<text class="d-sub" x="380" y="226">this is why trimming a tool result pays off on every later step</text>
</svg>
</figure>

### The three numbers to keep per run

Record these from the first day, because you cannot add them retrospectively:

1. **Steps** - how many model calls one request took. The distribution matters more than the average; a tail of 20-step runs is where the money goes.
2. **Input and output tokens, summed over the run** - the real cost unit. Per-call figures hide the compounding.
3. **Wall-clock time per step** - which tells you whether the model or your tools are the slow part.

Module 16 turns these into traces. For now, simply refuse to write a loop that does not return them.

## Example

A small conversation that grows the way an agent's does, with the token arithmetic made visible. The model is a stand-in so this runs offline.

```python
# call_anatomy.py - what one call carries, and how it grows over a run.
from dataclasses import dataclass


@dataclass(frozen=True)
class ChatMessage:
    role: str
    content: str


def count_tokens_roughly(messages: list[ChatMessage]) -> int:
    """About four characters per token. Good enough for budgets, not for billing."""
    characters = sum(len(m.role) + len(m.content) for m in messages)
    return max(1, characters // 4)


SYSTEM = (
    "You are Tallypath Rail's Delay Desk. Apply the published compensation policy. "
    "Never promise an amount you have not computed with a tool. Escalate anything "
    "over the auto-approve limit to a human."
)

conversation = [
    ChatMessage("system", SYSTEM),
    ChatMessage("user", "Booking TP-4417, the 07:15 to Dunnel Bay was over an hour late."),
]

# Each step: the model replies, a tool runs, and both get appended.
steps = [
    ("call find_booking with TP-4417", '{"train_id":"TP1042","fare_pence":4850}'),
    ("call find_disruption with TP1042", '{"delay_minutes":74,"cancelled":false}'),
    ("call read_policy", '{"bands":{"30":25,"60":50,"120":100}}'),
]

input_total = 0
for step, (assistant_text, tool_result) in enumerate(steps, start=1):
    sent = count_tokens_roughly(conversation)
    input_total += sent
    print(f"step {step}: input {sent:4d} tokens, conversation {len(conversation)} messages")
    conversation.append(ChatMessage("assistant", assistant_text))
    conversation.append(ChatMessage("user", tool_result))

final = count_tokens_roughly(conversation)
input_total += final
print(f"step {len(steps) + 1}: input {final:4d} tokens, conversation {len(conversation)} messages")
print(f"input tokens billed across the run: {input_total}")
print(f"same text sent once would have been: {final}")
```

Output:

```text
step 1: input   66 tokens, conversation 2 messages
step 2: input   87 tokens, conversation 4 messages
step 3: input  108 tokens, conversation 6 messages
step 4: input  124 tokens, conversation 8 messages
input tokens billed across the run: 385
same text sent once would have been: 124
```

Three things to take from this. The conversation only ever grew. The run billed 385 input tokens to assemble 124 tokens of context, because the early messages were paid for four times. And the growth is caused as much by tool results as by the model: a tool that returns a whole booking record instead of the two fields needed makes every later step more expensive. That is the lever module 6 pulls.

## Common mistakes

- **Budgeting per call instead of per run.** A cheap model call in a 20-step loop is not a cheap request. Price the run.
- **Setting `max_tokens` low to save money.** You save a little and buy truncated replies that fail to parse. Set it to what a complete answer needs, and control cost by controlling steps and context.
- **Not checking the stop reason.** Treat "hit the output limit" as a distinct failure with its own handling, never as a parse error.
- **Assuming you can set `temperature`.** Several current models reject sampling parameters outright. Make it optional in your adapter and leave it unset by default.
- **Counting tokens with a third-party tokeniser.** Tokenisation differs per model and changes between versions; the usage figures in the response are the only ones that match your bill.
- **Forgetting that tool results are input tokens.** A 4,000-token log file pasted into the conversation is paid for on every remaining step of the run.

## Try it

Change one line of the example: make the first tool result the full booking record rather than two fields, by replacing it with this longer string:

```text
{"booking_ref":"TP-4417","passenger_name":"Rina Odell","email":"rina.odell@example.com","train_id":"TP1042","service_date":"2026-03-11","origin":"Ashcombe Central","destination":"Dunnel Bay","fare_class":"standard","ticket_type":"advance","fare_pence":4850,"seat":"24A","status":"travelled"}
```

Predict before you run it: by how much does the total rise, and why is it more than the size of the string you added?

**Expected result:** the run total rises from 385 to 574 input tokens. The longer result adds about 63 tokens to the conversation, but the run pays for it on step 2, step 3 and step 4 - three times, not once, which is the 189-token difference. That multiplier is the whole argument for returning narrow tool results, and it grows with the length of the run.

## Recap

- One model call is a stateless HTTP request carrying the whole conversation; the model remembers nothing between calls.
- Cost grows faster than steps, because every step resends everything before it - so budget per run, not per call.
- Input tokens, output tokens and the stop reason come back on every call; record all three, and handle "hit the output limit" as its own case.
- Keep temperature as low as the provider allows, and treat it as optional: several current models reject sampling parameters.
- Tool results are input tokens on every later step, so the cheapest optimisation available is returning less from each tool.
