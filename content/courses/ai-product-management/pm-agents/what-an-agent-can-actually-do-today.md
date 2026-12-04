> **Before you start:** module 2 introduced agents as one of five routes to a model; this lesson assumes that and goes further. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

A vendor shows Dhruv a demo: an assistant reads a user's inbox, finds an electricity bill, checks the due date and drafts the payment. It works, start to finish, in under a minute. Dhruv wants it in the roadmap by Friday. What he saw was one run, chosen by the vendor, on an inbox the vendor prepared. Nobody in the room knows how often it works on a messy inbox, what it does when it is wrong, or whether anyone would notice before the money moved. Those three unknowns are the job, and a demo answers none of them.

## The idea

An agent is useful when the work has several steps, each step is checkable, and a wrong step can be caught before it does damage. Most agent pilots fail on the last condition, not the first.

### What an agent is, in product terms

An **agent** is a model placed in a loop: it is given a goal, picks a next step, takes it with a tool, reads what came back and picks again, until it decides the goal is met. Three parts make it more than a chatbot.

- A **tool** is an action the product lets the model call: search the user's transactions, read a bill, set a reminder, send a payment. The model never touches anything directly; it asks, and your code does it. The list of tools is the list of things the agent can break.
- **Memory** is whatever the agent carries from one step to the next: the goal, what it has already done, what it found. Some of it lives in the model's context and is lost when that fills; some lives in a store your engineers build.
- **Multi-step work** is the reason to use an agent at all. If the task is one step, a single model call behind a gate does it more cheaply and more predictably.

Everything else in a vendor deck is a variation on those three.

### What it can do today

Today's agents are good at tasks where the steps are short, the tools are few and every result can be checked by looking: gathering information from several places and summarising it, filling a form from documents, drafting something a person then approves, triaging a queue into buckets. In each case a person, or deterministic code, sees the output before anything irreversible happens.

They are weak where the chain is long, the environment changes under them, or the last step cannot be undone. That is a statement about where errors land, not about how clever the model is, and it is why the capability you can buy and the capability you can ship are different things.

### The four failure modes in every pilot

These show up whatever the vendor and whatever the task.

1. **Compounding error.** Each step has its own error rate and the run succeeds only if every step does. A chain is weaker than its average link.
2. **Confident wrong action.** The agent misreads a document, then acts on the misreading with full fluency. A wrong sentence costs a reader's time; a wrong action has already happened.
3. **Losing the thread.** On a long task the agent forgets an earlier constraint, repeats a step it already took, or contradicts what it found ten steps ago, because its memory is thinner than it looks.
4. **Not knowing when to stop.** It loops, retrying a failing tool, or declares success on a goal it has not met. An agent rarely says "I could not do this" unless the product makes that an explicit, accepted outcome.

> **For technical readers.** An agent that reads content it did not write - an email, a web page, a bill PDF - can be steered by instructions hidden inside that content, which is called **prompt injection**. No current prompt or model reliably prevents it. The product consequence is a permission rule, not a prompt rule: a tool that moves money or sends data must not be callable on the strength of anything the agent read, only after a separate deterministic check or a person's confirmation.

### The honest success rate to plan around

Plan on the whole run, never the step. Take an illustrative chain for a bill: find the bill, read the amount, read the due date, pick the account. Suppose each step were as reliable as Pocketwise's rules are when they fire at all - 362 right out of 407 fired, 88.94 per cent of those 407. If the steps fail independently, all four come out right in 0.8894 multiplied by itself four times, about 0.626: roughly 62.6 per cent of runs. A step rate that sounds respectable becomes a run that fails more than one time in three. Real steps are rarely independent, so treat this as the shape of the problem, not a forecast, and ask for the measured end-to-end rate on runs the vendor did not choose.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| A vendor demo ends | "Ship it by Friday." | "Run it 50 times on inboxes we pick, and log every run." |
| Someone quotes a success rate | "95 per cent - great." | "95 per cent of steps or of whole runs, out of how many?" |
| Listing the tools | Give it every tool it might need. | Give it the fewest tools, and none that move money unattended. |
| The agent fails a run | Retry until it succeeds. | Record how it failed, and which of the four modes it was. |
| A run ends with no answer | Leave it out of the success rate. | Count "I could not do this" as an acceptable outcome, and design for it. |
| Choosing the first task | The longest, most impressive chain. | A short chain where every output is checked before it acts. |

Row five is where both columns sound defensible. Leaving the no-answer runs out makes the rate look cleaner and feels like protecting the pilot. It is the dishonest column: an agent that is never allowed to give up will act when it should have stopped, which is failure mode four.

## Example

This fictional exchange is the day after the vendor demo, with Arjun Velayudhan, the engineering lead.

> **You:** The bill demo was good. I'd like to pilot it on the reminder flow.
>
> **Arjun Velayudhan:** It was one run. On their data. Do you know how many runs it takes to get one like that?
>
> **You:** No. I'll ask them for their success rate.
>
> **Arjun:** They'll give you a step rate. Ask for whole runs, on our data, with the failures in the log.
>
> **You:** Fair. Fifty runs on real reminder cases, end to end, and I'll read the failures myself.
>
> **Arjun:** And it doesn't get the payment tool. Not in the pilot, not in the demo build.
>
> **You:** Agreed. It drafts; a person or a rule decides. If it can't draft, it says so and we count that.
>
> **Arjun:** Then I can give you a two-week answer.

Arjun refused the demo as evidence and named the number that matters: whole runs, on your data, with the failures visible. You moved from "ask for their rate" to fifty runs you read yourself, and from a pilot with every tool to one that cannot move money.

## Common mistakes

- **Treating a demo as a rate.** One chosen run is an existence proof. Ask for whole-run results, on your data, with the failures logged.
- **Quoting a step accuracy as the product's accuracy.** Four steps at 88.94 per cent each is about 62.6 per cent of runs under the independence assumption. Plan on the run.
- **Handing over every tool.** Each tool is something the agent can break. Start with read-only tools and add actions one at a time.
- **Reading only the successes.** The four failure modes show up in the failed runs. Classify every failure before deciding anything.
- **Punishing the agent for giving up.** If "I could not do this" counts as failure, the agent and the team both learn to act anyway.

## Try it

Tara offers a pilot: an agent that reads a user's uncategorised transactions and proposes a category for each, using two tools - search the user's past corrections, and look up the merchant. It never applies a category; the user taps to accept. Decide whether this is a reasonable first agent for Pocketwise, and name the failure mode you would watch most closely.

**Expected result:** yes, as a first pilot. The chain is short, both tools are read-only, and every output is checked by the user before it acts, so a wrong proposal costs a tap. The failure mode to watch is compounding error across the two lookups, and the measure is proposals accepted out of proposals shown, never a step rate. If you said no because agents are too unreliable, you judged the technology instead of where its errors land; this design is safe because of the tap, not because of the model.

### The agent pilot sheet

```text
                                                        <task>, <date>
GOAL           <the outcome the agent is asked to reach, in one line>
STEPS          <the chain, numbered; mark any step that cannot be undone>
TOOLS          <each tool, and READ or ACT next to it>
CHECK POINT    <who or what sees the output before anything ACTs>
RUN MEASURE    <whole runs right / whole runs attempted, on data we chose>
NO-ANSWER      <what the agent does when it cannot finish; counted as ok>
FAILURES       <each failed run tagged: compound / wrong action /
                lost thread / would not stop>
STOP IF        <the result that ends the pilot, written before it starts>
```

## Recap

- An agent is a model in a loop with tools and memory; it earns its cost only on multi-step work where each step can be checked.
- Expect four failure modes in every pilot: compounding error, confident wrong action, losing the thread and not knowing when to stop.
- Plan on the whole-run success rate measured on your data, never the step rate from a demo.
- Keep tools that move money or send data out of the agent's unattended reach, whatever the prompt says.
- Pocketwise's figures are illustrative.
