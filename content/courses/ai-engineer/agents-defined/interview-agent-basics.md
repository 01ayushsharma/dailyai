These are the questions that open an interview for an agent engineering role, and the ones that decide whether the conversation goes deeper. They start with definitions, which almost everyone can half-answer, and move towards the judgement calls that separate someone who has shipped an agent from someone who has read about them. Answer each one yourself before reading the model answer, out loud if you can; every answer here is short enough to say in under a minute. They also appear as practice flashcards.

**Q1. What is an agent, and how is it different from a workflow?**

An agent is a program in which a model repeatedly chooses the next action from a set of tools I defined, my code executes that action and feeds the result back, and the loop continues until a stop condition is met. A workflow is a program whose control flow I wrote: the model appears at fixed points as a step, but the sequence lives in my source code. The test is who decides what happens next - my code, or the model. Tool use does not settle it, because a workflow can call tools too; the loop and who controls it is the distinction. In practice I default to a workflow, because I can read its control flow and test every branch, and reach for an agent when the shape of the work varies from request to request.

**Q2. When would you tell a team not to build an agent?**

When the steps are known before the request arrives. If I can list them in advance, a workflow is cheaper, faster, easier to test and has a smaller blast radius, and I will not be able to justify the extra cost and non-determinism later. Volume is not a reason to use an agent - two thousand identically shaped claims a night are a batch job. The trigger is variation in shape: some requests need three tools, some need nine, some are not what they appear to be. I would also push back when the cost of an error is high and there is no way to catch or reverse it, because that combination means you end up with a human approving everything anyway, which is a workflow with extra steps.

**Q3. What are the levels of autonomy, and how do you decide where an agent sits?**

I think of it as a dial rather than a switch: suggest only, prepare an action for human approval, act within limits enforced in code, choose its own route within those limits, and run a queue unattended. The important move is to set the level per action rather than per agent, because reading a record and refunding a card deserve very different answers. I decide with reversibility and blast radius: if this fires a thousand times wrongly tonight, what does Monday look like? Reversible actions climb quickly; irreversible ones earn each step. And each step up has a price in engineering - approval queues, audit trails, budgets, checkpoints - so I only climb when that work is done.

**Q4. An agent must never pay out more than £50 without approval. Where do you put that rule?**

In code, in a function that runs before the payment tool, with tests. The model is the component I am trying to constrain, so a limit it has to respect voluntarily is not a control - it is advice to the thing I do not trust. I would also put a maximum in the output schema and mention the limit in the tool description, because those reduce how often the check fires, but neither of them is the enforcement. A useful way to frame it in an interview is that the prompt is for steering and the code is for stopping, and you need both doing their own job.

**Q5. Why does a ten-step agent run cost so much more than ten times a one-step run?**

Because the API is stateless: every call resends the whole conversation so far, so the system prompt, the original request and every tool result are paid for again on each remaining step. Input tokens therefore grow with the length of the run, and the total grows faster than the number of steps. The practical consequences are that I budget per run rather than per call, that I return narrow results from tools because a verbose result is paid for on every later step, and that I watch the tail of the step distribution rather than the average, because a small number of long runs is usually where the money goes.

**Q6. How do you get structured data out of a model reliably?**

I define a schema - typed fields, closed sets of values for anything categorical, and as few required fields as I can live with - and I validate every reply against it at the boundary. Where the provider supports constrained decoding or tool calling I use it, because that stops invalid output being generated at all, but I keep my own validation so the code survives a provider swap. I always give the model a legitimate way to say "not stated", usually a nullable field or an "unknown" enum value, because a model with no way to express uncertainty will fill the box with something plausible. On a validation failure I repair once by sending the specific error back, then escalate; I never substitute a default and never rescue broken JSON with a regular expression.

**Q7. Why abstract over model providers, and where do you put the seam?**

The seam goes at my own interface - one small protocol that says "given these messages, return one reply" - not at the HTTP layer. Putting it there buys three things: tests can push a fake implementation through it and run offline, swapping providers becomes a line at the edge of the program, and the differences between providers get written down once in an adapter instead of leaking into every file. Mocking `httpx` instead would tie my tests to one provider's wire format, which is the thing I was trying to isolate. I keep the interface deliberately narrow, and widen it once, deliberately, when a real need arrives rather than guessing on day one: tool calling is the next widening I expect, so the reply record already reserves a field for it.

**Q8. Describe how you test agent code without calling a real model.**

I use a scripted fake model that replays a fixed list of replies in order and records every call it received. That makes tests fast, free, deterministic and runnable with no key, which matters because one agent test is not one model call, it is twelve. Two details earn their keep. The script is finite, so running out of replies raises rather than repeating - which turns "the loop took more steps than I expected" into a failing test instead of a silent cost. And because the fake records what it was asked, I can assert on the prompt as well as the answer, which catches the prompt regressions that otherwise pass silently. I keep the fake dumb: the moment it starts interpreting the prompt, I am testing the fake.

**Q9. A tool fails. Walk me through how the agent should handle it.**

It depends on the kind of failure, and distinguishing them is most of the work. A business failure - the booking does not exist, the seat is gone - is information the model should hear, so the tool catches at its own boundary and returns a short error value naming what failed and what to try instead. A transient technical failure - a timeout, a rate limit, a 500 - is retried with a growing delay, a capped number of attempts and a budget for the whole run. A final technical failure - a bad request, a bad key - is not retried, because it will fail identically. And a genuine bug raises, but I never hand a raw traceback to the model: it wastes tokens, leaks internals and tells the model nothing it can act on.

**Q10. What do you log from an agent run, and why?**

One structured line per step, as JSON rather than prose so I can filter it later: a run id, the step number, the tool name, the arguments, a truncated result, the duration and the token counts. Nobody watched the run, so whatever I did not record I cannot debug, and I cannot add it retrospectively. I make sure failures are logged as carefully as successes, because those are the lines I will actually need. I also treat this as a prerequisite for autonomy rather than a follow-up: moving an agent above the approval line without an audit trail means mistakes stay invisible until a customer complains.

**Q11. Your agent tells a customer something incorrect and they act on it. Who is responsible?**

The organisation that ran the agent. A Canadian tribunal decided this directly in 2024, in Moffatt v. Air Canada, where an airline was held to incorrect advice its website assistant gave a customer; arguments that the assistant was responsible for its own answers, and that the correct information was available elsewhere on the same site, were both rejected. For me as an engineer that settles the design: anything the agent states that creates an obligation - an amount, a date, an entitlement - has to be computed by code and placed into the reply, not generated as prose. Free text is for apology and explanation. And policy lives in one versioned place, because two copies of a rule will diverge and the divergence is the incident.

**Q12. You inherit an agent that works in demos and behaves unpredictably in production. Where do you start?**

With observability, not with the prompt. I need traces of real runs first - what the agent was asked, which tools it called in which order, what came back, how many steps, how many tokens - because without those I would be guessing and shipping prompt changes on vibes. Once I can see runs, I look for the usual causes in order: no step or token budget, so some runs wander; tool results so verbose that later steps are drowning in context; errors returned as text the model cannot act on; and limits expressed in the prompt rather than in code. Then I build a small set of real scenarios with known correct outcomes, so that any fix can be shown to be a fix rather than a different set of failures.
