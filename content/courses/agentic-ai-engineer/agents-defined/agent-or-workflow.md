> **Before you start:** you can already call a hosted model from Python and read a JSON response. If not, work through the AI Engineer course first, or take the placement check in module 0.

## Why this matters

A product manager asks for "an agent that handles refunds". Three engineers build three different things. One ships a chat window. One ships a script that runs five prompts in a fixed order. One ships a program that decides for itself which of nine tools to call, and how many times, before it stops.

All three get called agents in the meeting. Only one of them is one. The difference is not marketing: it decides how you test the thing, how much it can cost you when it goes wrong, and whether a human needs to watch it. Get the label right and the engineering choices follow. Get it wrong and you will either over-build a problem that a `for` loop solved, or under-protect a program that can move money.

This lesson gives you one test that separates the three, and applies it to the same request three times.

## The idea

Here is the test, in plain words: **who decides what happens next?**

- If a **person** decides each next step, and the model only answers, you have a **chatbot**.
- If **your code** decides each next step, and the model fills in the blanks, you have a **workflow**.
- If the **model** decides each next step, from a set of actions you allowed, and your code just carries them out, you have an **agent**.

Three definitions, said precisely:

- A **chatbot** is a program that turns a person's message into a model reply, and stops. It may read documents or call a tool, but it hands control back to the person after every turn. The person is the loop.
- A **workflow** is a program whose control flow you wrote. The model appears at fixed points as a step: classify this, summarise that, draft this email. The sequence is in your source code, so you can read it, draw it and test every branch.
- An **agent** is a program that runs a loop in which a model repeatedly chooses the next action from a set of **tools** you defined, your code executes that action and feeds the result back, and the loop continues until a stop condition is met. A **tool** is just a function you have described to the model so it can ask for it by name.

The everyday version: a workflow is a recipe. Every step is written down in order, and a cook who cannot read ahead still produces the dish. An agent is a cook sent to a market with a budget, a shopping list and a rule about what not to buy. Nobody wrote down which stall to visit first. You get flexibility, and you also get a cook who might come back with the wrong thing, or spend the whole budget.

<figure class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="aow-t aow-d">
<title id="aow-t">Who decides the next step in each of the three shapes</title><desc id="aow-d">Three rows. In the chatbot row, a person sends a message, the model replies, and control returns to the person after every turn. In the workflow row, your code calls the model at step one, then step two, then step three, in an order fixed in the source. In the agent row, your code runs a loop: the model chooses a tool, your code runs the tool, the result goes back to the model, and the loop repeats until a stop condition is reached.</desc>
<defs><marker id="ah-aow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">WHO CHOOSES THE NEXT STEP</text>
<text class="d-sub" x="68" y="52" style="text-anchor:start">CHATBOT</text>
<rect class="d-box" x="190" y="34" width="130" height="34" rx="8"/><text class="d-txt" x="255" y="56">person asks</text>
<rect class="d-box" x="370" y="34" width="130" height="34" rx="8"/><text class="d-txt" x="435" y="56">model answers</text>
<rect class="d-box warn" x="550" y="34" width="180" height="34" rx="8"/><text class="d-txt" x="640" y="56">person decides again</text>
<path class="d-line" d="M320 51H368" marker-end="url(#ah-aow)"/><path class="d-line" d="M500 51H548" marker-end="url(#ah-aow)"/>
<text class="d-sub" x="70" y="124" style="text-anchor:start">WORKFLOW</text>
<rect class="d-box alt" x="190" y="106" width="130" height="34" rx="8"/><text class="d-txt" x="255" y="128">step 1: classify</text>
<rect class="d-box alt" x="370" y="106" width="130" height="34" rx="8"/><text class="d-txt" x="435" y="128">step 2: look up</text>
<rect class="d-box alt" x="550" y="106" width="180" height="34" rx="8"/><text class="d-txt" x="640" y="128">step 3: draft reply</text>
<path class="d-line" d="M320 123H368" marker-end="url(#ah-aow)"/><path class="d-line" d="M500 123H548" marker-end="url(#ah-aow)"/>
<text class="d-sub" x="76" y="196" style="text-anchor:start">AGENT</text>
<rect class="d-box good" x="190" y="178" width="150" height="34" rx="8"/><text class="d-txt" x="265" y="200">model picks a tool</text>
<rect class="d-box good" x="390" y="178" width="150" height="34" rx="8"/><text class="d-txt" x="465" y="200">your code runs it</text>
<rect class="d-box good" x="590" y="178" width="140" height="34" rx="8"/><text class="d-txt" x="660" y="200">stop? or loop</text>
<path class="d-line" d="M340 195H388" marker-end="url(#ah-aow)"/><path class="d-line" d="M540 195H588" marker-end="url(#ah-aow)"/>
<path class="d-line dash" d="M660 212V232H265V214" marker-end="url(#ah-aow)"/>
<text class="d-sub" x="455" y="245">the loop is the difference</text>
</svg>
</figure>

### The same request, three ways

A passenger writes to Tallypath Rail, the fictional train operator whose Delay Desk you will build in this course:

> "I was on the 07:15 to Dunnel Bay on 11 March and it got in over an hour late. Booking TP-4417. What am I owed?"

**As a chatbot.** The model reads the message and the compensation policy you pasted into its instructions, and writes back a sentence. It cannot check whether TP-4417 exists, whether that train was really late, or what the fare was. It produces a plausible answer and a human still has to do the work. Fine as a help page. Not a desk.

**As a workflow.** Your code does the deciding, in this order every time: extract the booking reference with the model; look the booking up in the database with ordinary Python; look up the disruption for that train and date; compute the amount with a function you wrote; ask the model to write the reply. Five steps, always five, in the order you typed. You can unit-test every one.

**As an agent.** Your code gives the model five tools (`find_booking`, `find_disruption`, `read_policy`, `issue_voucher`, `escalate`) and the passenger's message, then loops. The model asks for `find_booking` with `TP-4417`. Your code runs it and hands the result back. The model asks for `find_disruption`. Then `read_policy`. Then it issues a voucher, or escalates. You did not write that order. You wrote the tools and the stop conditions.

### Which one should you build?

Default to the workflow. It is cheaper, faster, and you can draw its control flow on a whiteboard. Reach for an agent when the shape of the work genuinely varies from request to request: some passengers attach a photo, some ask about three bookings at once, some want a rebooking rather than money, and some are not about a disruption at all. Writing a branch for every shape is where workflows stop being cheap.

The honest trade-off:

| | Workflow | Agent |
|---|---|---|
| Who writes the control flow | You | The model, within your tool set |
| Model calls per request | Fixed and known | Varies; must be budgeted |
| Testing | Every branch, deterministically | Scenarios and outcomes (module 15) |
| Worst case | A bad output in a known step | Many steps, many side effects, surprising order |
| Debugging | Read the code | Read the trace (module 16) |

Note what the test does **not** depend on. Not whether there is a chat window. Not whether the model is large. Not whether you used a framework. A LangGraph program with a hard-coded sequence of nodes is a workflow. Forty lines of plain Python with a `while` loop and tool dispatch is an agent. The loop and who controls it is the whole distinction.

## Example

Here are the workflow and the agent side by side, with a stand-in for the model so the code runs offline. Read the control flow, not the pretend model.

```python
# agent_vs_workflow.py - the same request handled two ways.
POLICY = {30: 25, 60: 50, 120: 100}  # delay in minutes -> percent of fare
BOOKINGS = {"TP-4417": {"train_id": "TP1042", "fare_pence": 4850}}
DISRUPTIONS = {"TP1042": 74}  # minutes late


def percent_for(delay_minutes: int) -> int:
    owed = 0
    for minimum, percent in sorted(POLICY.items()):
        if delay_minutes >= minimum:
            owed = percent
    return owed


def fake_model(prompt: str) -> str:
    """Stands in for a real model so this file runs with no key."""
    if prompt.startswith("extract"):
        return "TP-4417"
    if prompt.startswith("choose"):
        for tool in ("find_booking", "find_disruption", "read_policy"):
            if tool not in prompt:  # the prompt lists the tools already used
                return tool
        return "finish"
    return "finish"


def run_as_workflow(message: str) -> int:
    """The order of steps is written here, in the source, by me."""
    ref = fake_model("extract the booking reference from: " + message)
    booking = BOOKINGS[ref]
    delay = DISRUPTIONS[booking["train_id"]]
    return booking["fare_pence"] * percent_for(delay) // 100


def run_as_agent(message: str, max_steps: int = 6) -> list[str]:
    """The order of steps is chosen by the model, one step at a time."""
    history: list[str] = []
    for _ in range(max_steps):
        choice = fake_model("choose the next tool. done so far: " + ", ".join(history))
        if choice == "finish":
            break
        history.append(choice)
    return history


print("workflow award (pence):", run_as_workflow("... TP-4417 ..."))
print("agent tool order:", run_as_agent("... TP-4417 ..."))
```

Output:

```text
workflow award (pence): 2425
agent tool order: ['find_booking', 'find_disruption', 'read_policy']
```

Two things to notice. First, `run_as_workflow` has no loop and no choice: you can predict exactly what it does. Second, `run_as_agent` has a loop and a step limit, and the tool order came from the model. That step limit is not decoration. Without it, a model that never says "finish" runs forever. Module 4 turns this sketch into a real runner with budgets, stop conditions and cancellation.

## Common mistakes

- **Calling a fixed pipeline an agent.** If you can list the steps before the request arrives, it is a workflow. Nothing is wrong with that, but calling it an agent invites the wrong reviews and the wrong tests.
- **Reaching for an agent because the task is hard.** Difficulty is not the trigger; *variability of shape* is. A hard but identically shaped task is a workflow with a good prompt.
- **Letting "it uses tools" decide the label.** A workflow can call tools. The question is who chose which tool, and when.
- **Building an agent with no stop condition.** A loop with no step budget, no token budget and no cancel flag is not an agent, it is an outage waiting for traffic.
- **Treating the model's choice as a decision you can skip reviewing.** The model picks the step; your code still decides what each step is allowed to do. That boundary is where all the safety lives (module 14).

## Try it

Take the three Delay Desk requests below. For each, write one sentence saying whether you would build a chatbot, a workflow or an agent, and name the one fact that decided it.

1. "Tell me the compensation rules for a 45-minute delay." (A public help page, no booking involved.)
2. Every night, read yesterday's 2,000 delay claims, compute each award with the published bands, and write a payment file.
3. A support inbox where some messages are claims, some are rebooking requests, some attach a photo of a ticket, and some are about three journeys at once.

**Expected result:** (1) a chatbot, because a person asks and a person decides what to do with the answer. (2) a workflow, because every one of the 2,000 claims has the same shape and the steps are known in advance; an agent here only adds cost and risk. (3) an agent, because the shape of the work differs per message and writing a branch for each one is the expensive path. If you chose differently for (2), check whether you were reacting to the *volume* rather than to the *variation*.

## Recap

- The question that separates the three shapes is: who decides what happens next, the person, your code, or the model?
- A chatbot returns control to a person each turn; a workflow has its control flow in your source; an agent has a loop in which the model picks the next tool.
- Default to a workflow. Choose an agent when the shape of the work varies from request to request, not merely when the task is hard or high in volume.
- Tool use, chat windows, model size and frameworks do not decide the label. The loop does.
- Every agent needs stop conditions from the first line of code; a loop without a budget is an outage with a schedule.
