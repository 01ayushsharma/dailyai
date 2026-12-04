> **Before you start:** this lesson assumes the shared module on the agent loop, or equivalent experience from the agents part of [AI Engineer](#/item/ai-engineer). It does not re-teach a loop, a tool call or a planner. It covers the separate question of how much of that loop a client will actually let run unattended, who decides, and what you have to show them. Kestrel Water is **fictional**.

## Why this matters

An agent that can call tools is, on your laptop, an interesting piece of engineering. Inside a utility it is a thing that can send a letter to a customer, book a visit to a street, move money, or do all three four hundred times before anyone opens the dashboard.

The shared module gave you the loop. What it could not give you is the fact that at a client the loop is not an engineering decision. The amount of autonomy your software gets is a decision made by people who will be accountable if it goes wrong: an operations manager whose crews get dispatched, a finance controller whose ledger moves, a security lead who has to explain it afterwards. They will decide by asking three questions, and if you have not prepared answers to those three questions you will get the default answer, which is no.

The useful news is that the default answer is not permanent. Autonomy is bought one action at a time, with evidence, and the buying starts in week two with a list.

## The idea

### Make the action register before you make the agent

An **action register** is a plain list of every distinct thing your software can cause to happen in the real world. Not functions: effects. For Waterline Assist in week two, the candidate list is short and already uncomfortable.

Read an account and its bills. Read a customer's contact. Draft a reply. Send a reply to a customer. Decide a billing dispute. Issue a refund. Raise a work order that puts a crew on a street. Change a priority on something already queued.

For each line you need four facts: is it reversible, and at what cost; who would notice if it were wrong, and how long would that take; what it costs when it is wrong once; and who at the client has the authority to sign for it. Fill that table and the autonomy conversation stops being philosophical. "Draft a reply" is reversible, noticed immediately by the agent reading it, costs nothing, and Priya can sign for it over coffee. "Issue a refund" is reversible only by asking a customer for money back, which nobody does, and it needs Eleni Marchetti's signature. Those two lines will not receive the same answer, and a design that treats them as one capability will be refused as a whole.

### The three questions a risk function asks

Every version of this conversation, at every client, reduces to three questions. Have the answers written down before the meeting.

**What is the worst thing one run can do?** Name the single worst action, concretely. Not "an incorrect output": "a customer in arrears is told their bill is cancelled".

**How would we find out?** Name the detection and the delay. "An agent sees it before it goes out" is a good answer. "It appears in a weekly report" is an answer that will cost you the autonomy you asked for.

**How do we undo it?** Name the undo and who performs it. If the undo is a phone call to a customer, say so.

Those three answers, multiplied, are **blast radius**: the worst single action, times how many times it can happen before someone notices. Blast radius is what a client is actually signing for, and the fastest way to get a yes is to make the radius small enough to be boring - which is usually a throughput cap, not a cleverer model.

### The ladder, and where a twelve-week engagement realistically lands

Clients do not grant autonomy as a single yes or no. They sign for it in four rungs, separately.

1. **It suggests, a person acts.** The software proposes; a human does the work. Nothing reaches the world except through a person who typed something.
2. **It drafts, a person approves.** The software prepares the complete action and a person releases it. This is where almost every first deployment of this kind belongs, and it is not a timid choice: the throughput gain from drafting is most of the benefit, and the approval step is also where your evaluation data comes from.
3. **It acts inside an envelope, logged.** The software acts without a person, but only inside limits enforced in code, with every action recorded and a cheap undo.
4. **It acts freely.** Rare in a client's production environment, and never in the first engagement.

Say out loud, in week two, which rung you are proposing for week twelve. At Kestrel that is rung two for anything a customer sees, and the sentence that makes it acceptable is that no customer-facing message is sent without an agent approving it (module 1).

### Limits are code, not instructions

A rule in a prompt is a request. A rule in code is a limit. Module 1 fixed this with Kestrel's refund policy and it is worth restating precisely, because the misreading is common and expensive: `POL-REF-02` sets `max_refund_gbp` to £75 **and** `requires_human` to 1, and those are two independent gates. The £75 ceiling caps what may be decided at all. The `requires_human` flag means every decision under that rule is reviewed by a person whatever the amount, so a £40 refund still goes to a human. Reducing this to "refunds over £75 need approval" would quietly automate a class of decision that Eleni never agreed to automate.

Write limits like that as checks in the code path, where a model cannot talk its way past them, and tell the client that is where they live. It is the single most reassuring thing you can say in a room full of people who have read about prompt injection, and module 11 is where it gets implemented.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| First autonomy conversation | Ask "can the agent send replies automatically?" | Bring the action register and ask which lines they would sign for, one at a time |
| Describing the worst case | "It could produce an incorrect response" | "A customer in arrears is told their bill is cancelled, and we find out when they ring back" |
| Setting the limit | State the rule in the prompt and show the prompt | Show the check in the code path and the test that proves it holds when the model misbehaves |
| Asking for more autonomy | Ask once, early, for the end state | Ask for rung two, run it for four weeks, and bring the error rate to the conversation about rung three |
| Containing a mistake | Rely on reviewing outputs carefully | Cap throughput, so one bad decision is one bad decision rather than four hundred |
| A sceptical front-line user | Reassure them the model is accurate | Ask them to break it, in front of you, and keep what they produce as test cases |
| An action that is cheap to undo | Automate it, since the undo is cheap | Automate it, and still log it where the operational owner can see the count rising |

The last row looks like a trick and is not. Cheap undo is a good reason to automate. It is not a reason to automate invisibly, because the first question after any surprise is how long it had been happening, and the only acceptable answer is a number.

## Example

This fictional exchange is week two at Kestrel, sitting at the end of the contact-centre floor with the operational owner and the agent you have been shadowing.

> **You:** I want to check something before I design it. If the assistant drafted a reply to a straightforward high-bill email, and the draft was good, would you ever want it sent without an agent reading it?
>
> **Priya Dalgleish:** If it were right every time, yes. That is where the saving is.
>
> **Dev Okonjo:** No.
>
> **Priya:** Dev.
>
> **Dev:** I have been doing this fourteen years. The ones that look straightforward are the ones that are not. Last month I had a high-bill email that was really a bereavement - the account holder had died, the daughter was writing, and the bill was the least of it. On paper that is a billing dispute about an estimated read. Your assistant would have sent her a very polite letter about meter accuracy.
>
> **You:** That is the kind of case I need. Can I write it down and use it as a test?
>
> **Dev:** You can have twenty of them. That is not the point I am making. The point is you cannot tell in advance which ones they are, so somebody has to look.
>
> **Priya:** What does it cost us if somebody looks?
>
> **You:** Reading and releasing a draft is maybe twenty seconds against the four minutes it takes to write one. You keep most of the saving and you keep Dev's eyes on every message. And I get something out of it too: every time an agent edits a draft before sending, that is a labelled example telling me what is wrong, which is how the thing gets better.
>
> **Dev:** Then I will stop arguing, but I want to see the ones it gets wrong, not a percentage.
>
> **You:** Agreed. I will bring the actual drafts, including the embarrassing ones.

Three things to notice. The question was asked about one specific action rather than about autonomy in general, which is why it produced an answer rather than a policy discussion. Dev's objection was not resistance to be managed - it was the single most valuable piece of design information in the first fortnight, and the right response was to ask for twenty more. And the final exchange sets a reporting habit that costs nothing now and buys credibility later: the sceptic asked for failures rather than aggregates, and agreeing to that in week two is much easier than being asked for it in week ten.

## Common mistakes

- **Asking for autonomy as a single question.** "Can it run automatically?" invites one answer for everything, and that answer is no. Ask line by line from the action register.
- **Describing risk in model language.** Hallucination rates do not mean anything to an operations manager. Describe the worst single action in the client's own vocabulary and let them judge it.
- **Putting the limit in the prompt.** Anyone who has read about prompt injection will ask where the limit lives, and "in the instructions" ends the conversation. Put it in code and show the test.
- **Collapsing two gates into one.** A review requirement and a value ceiling are different controls with different owners. Treat them separately or you will automate something nobody signed for.
- **Forgetting throughput.** The difference between a mistake and an incident is how many times it happened before someone looked. A cap is the cheapest control you will ever ship.
- **Treating the sceptic as an obstacle.** The person who refuses to trust it is the person whose edge cases make it trustworthy. Collect them, use them, and show them the failures first.
- **Promising rung three in week two.** Autonomy is earned with four weeks of evidence. Ask for the rung you can defend now, and name what evidence would justify the next one.

## Try it

Write the action register for a system you are building or have built, with every line filled in. Then mark each line with the rung you would propose for the first deployment, and the single piece of evidence that would justify moving it up one rung.

**Expected result:** two patterns usually appear. First, most lines sit at rung two and a couple belong at rung one forever, which is a healthier design than a uniform setting. Second, the evidence column is hard to write, and that difficulty is the finding - if you cannot say what evidence would earn more autonomy, you have no path to it, and the system will still be at rung two in two years because nobody ever defined what would change their mind.

### The action register and autonomy ladder

```text
ACTION REGISTER                              <client> - <system> - <date>
================================================================================
RUNGS   1 suggests, person acts    2 drafts, person approves
        3 acts in a coded envelope, logged, cheap undo    4 acts freely

 #  ACTION (an effect in the world, not a function name)
    Reversible?      <yes/no - and what the undo actually costs>
    Noticed by       <who, and how long after>
    Cost when wrong  <one occurrence, in their units>
    Signs for it     <NAME, role at the client>
    Proposed rung    <1-4> for <first deployment date>
    Evidence to move <what measurement, over what period, shown to whom>
    Hard limits      <enforced in code, not in a prompt - name the check>
    Throughput cap   <max per hour/day during the first N weeks>

 1  <e.g. draft a reply to a customer>
    ...
 2  <e.g. raise a work order>
    ...

WORST SINGLE ACTION ACROSS THE REGISTER
  What              <one sentence, in the client's words>
  Detection         <how, and the delay>
  Undo              <what, by whom>
  Blast radius      <worst action x occurrences before detection>

AGREED WITH
  <name, role, date>   <which lines they signed for>
```

## Recap

- Autonomy is granted one action at a time by people who are accountable for the result, so bring a list of actions rather than a request to automate, with the three answers already written: the worst single action, how it is detected and with what delay, and how it is undone.
- Blast radius is the worst action times how often it can repeat before detection, and a throughput cap shrinks it faster than any model improvement.
- A first deployment almost always belongs on the rung where the software drafts and a person approves; the approval step is also where your evaluation data comes from.
- Limits belong in code, where a model cannot argue with them, and a review requirement is a separate gate from a value ceiling.
- Kestrel Water and everyone in this lesson are fictional; the three questions are asked at every client.
