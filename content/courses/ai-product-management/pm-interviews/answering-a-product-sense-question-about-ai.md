> **Before you start:** read "The six rounds, and what each interviewer is actually testing" first. The worked answer uses an imaginary bank, not Pocketwise; the practice exchange uses Pocketwise's team, and both are **fictional and illustrative**.

## Why this matters

"Design an AI feature for a bank's mobile app" is the most common shape of question in an AI product loop, and the one strong candidates fail most often. They fail by being fast: inside a minute they have a chatbot, a model, a launch plan, and no user. The interviewer is scoring judgement about what to build, and a candidate who skips straight to how has shown the one habit the role exists to prevent. This lesson walks one answer from start to finish, with a weaker version alongside, so you can hear where the marks are.

## The idea

A product sense answer about AI has the same spine as any product sense answer, with two extra joints: a moment where you ask whether a model is needed, and a moment where you say how you would know it is good enough. A **talk track** is the order of moves you make out loud in an open question, chosen in advance so that your attention goes on the content rather than on what comes next. This one has six moves.

### The six moves

**1. Pin the goal.** Ask one or two questions that change the answer: whose goal (the bank's or the customer's), and which customers. If the interviewer says "your call", choose and say why.

**2. Pick one user and one job.** Name a segment and the moment they open the app. Not "customers", but "salaried people in their first job who check the app on payday to see what is left".

**3. List problems, choose one.** Three problems that user has, one sentence each, then choose by what it costs them today.

**4. Ask whether it needs a model.** Say aloud whether a rule, a better screen or a model fits the problem (module 3). This is the move the AI interviewer is waiting for, and it is often missing.

**5. Design the smallest version, including when it is wrong.** Describe what the user sees, then what they see when the model is wrong and how they undo it (module 7).

**6. Say how you would know.** One success measure, one guardrail, and the evaluation you would want before anyone outside the team sees it (modules 8 and 10). Close with what you would not build.

### The worked answer

Here is the answer, compressed into prose, as a strong candidate might say it in about six minutes.

"I'd like to check the goal first: is the bank trying to grow deposits, reduce support load, or keep customers who are drifting away? You've said retention, so I'll design for that. I'll pick salaried customers in their first two years of work, because they are the segment most likely to move banks and they check the app around payday. Three problems they have: they cannot tell what is committed before the month starts, they get surprised by a direct debit, and they do not know whether they are saving anything. The surprise debit is the one that costs them money, through overdraft fees, so I'll take that.

"Does it need a model? Partly. Known direct debits are a rule: the bank already knows the mandate and the date. What a rule cannot do is recognise a recurring payment that is not a mandate, like a subscription on a card. That is a pattern-recognition job, so a model earns its place there and nowhere else.

"The feature is a short list on the payday screen: 'coming out before your next salary', with the known debits marked as certain and the detected ones marked as likely. When it is wrong, the user taps 'not recurring' and it disappears and teaches the next guess. It never moves money and never blocks a payment, so a wrong answer costs a tap.

"Before launch I'd want the data scientist and me to agree a sample of real accounts with the recurring payments labelled by hand, and a bar on how often a 'likely' item is real, because a list full of false alarms trains people to ignore it. Success is fewer overdraft events in that segment over a quarter, compared with a holdout. The guardrail is the 'not recurring' tap rate. What I would not build: a chatbot that tells them whether they can afford something. That is advice, and it is a different conversation with compliance."

### The weaker answer, for comparison

"I'd build an AI financial assistant. Users can ask it anything about their money, it uses a large language model with the transaction history as context, and it gives personalised insights. We'd measure engagement and satisfaction scores, and we'd fine-tune it over time. We'd add guardrails so it doesn't give bad advice."

Every sentence there is defensible, and the answer still fails. It has no user, no problem, no reason a rule would not do, no failure state, a success measure that rises when people are confused, and "guardrails" standing in for a decision about advice that it never makes.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The opening | "Great question - I'd build an AI assistant" | "Is the goal retention, deposits or support load? That changes the user I pick" |
| Choosing a user | "All customers, since AI personalises" | "Salaried customers in their first two years, on payday" |
| The model question | Never asked | "Known debits are a rule; unrecognised subscriptions need a model" |
| The failure state | "The model will be accurate" | "Marked 'likely', one tap to dismiss, and the dismissal teaches the next guess" |
| When to mention evals | First minute, before the user exists | After the design, in two sentences: the sample, the bar |
| The interviewer says "you have two minutes" | Speed up and cover all six moves | Skip to a one-line design and the success measure, and say you skipped the rest |

The last row is uncomfortable because covering everything looks thorough, and an interviewer who cut you short may be testing exactly that. Rushing all six moves produces six half-sentences; saying "I'll skip the problem list and go straight to the design" shows you know which parts carry the weight. The honest version names what it dropped.

## Example

This fictional exchange is a practice session at Pocketwise. Felix Noronha, the product designer, is playing interviewer, and you are rehearsing the worked answer.

> **Felix Noronha:** You've got the payday list. What does it look like the first time someone opens it and it's wrong?
>
> **You:** They see a "likely" item that isn't recurring, they tap "not recurring", it goes.
>
> **Felix:** That's the second time. The first time they don't know what "likely" means. They see a streaming subscription listed as coming out and they cancelled it last month.
>
> **You:** Then the item should say why: "seen on the 4th of each of the last three months".
>
> **Felix:** Better. Now you've used thirty seconds on that. Where does it come from?
>
> **You:** From the evaluation paragraph. I'll cut the holdout detail and keep the bar.
>
> **Felix:** And if the interviewer is me, I'd rather hear the reason line than the holdout.
>
> **You:** Then the reason line goes in the design move and the holdout becomes one clause.

Felix opened with the failure state, which is what an interviewer who has shipped a product will do, and the answer was improved by it: an explanation line on each guess is cheaper than any amount of accuracy work. The second move was yours: you traded time from the evaluation paragraph rather than overrunning, because a product sense interviewer weights the design over the measurement.

## Common mistakes

- **Starting with the technology.** "I'd use a language model" in the first minute tells the interviewer you chose the tool before the problem. Name the user first.
- **Asking ten clarifying questions.** Two that change the answer are a skill; ten are stalling. If the interviewer says "your call", make it and say why.
- **Designing only the happy path.** Every AI design needs a sentence about what the user sees when it is wrong. Without it, the interviewer assumes you have not thought about it.
- **Using "guardrails" as a noun with no content.** Say what the guardrail is: a limit in code, a review step, a thing the feature never does.
- **Choosing engagement as the success measure.** A confusing feature is used more. Pick the change in the user's job, and a guardrail that would catch harm.
- **Never saying what you would not build.** One sentence of refusal shows the boundary you would hold after launch.

## Try it

You get the question "Design an AI feature for a food delivery app." You have chosen a user: people ordering lunch at work. The interviewer asks, "So where does the model come in?" Decide which of these to say: (a) "Recommending what to order", (b) "Predicting the delivery time more accurately", (c) "I'd first check whether a rule would do - reorder last Tuesday's lunch - before deciding a model is needed".

**Expected result:** (c), followed by a decision. The question invites you to name a model, and the strongest move is to ask whether a rule serves this user first: office lunch orders are repetitive, and "reorder" is deterministic, cheap and never wrong. Then decide: if the user's problem is choosing something new, a recommendation model earns its place; if it is the wait, the delivery estimate does. If you chose (a) straight away, you produced the answer every candidate gives and showed no judgement about need. If you chose (b), you may be right, but you have changed the problem without saying so.

### The product-sense talk track

```text
                                              Open product question, 6 minutes
1. Goal      One or two questions that change the answer. If "your call", choose.
2. User      One segment, one moment they open the product.
3. Problem   Three in a sentence each; choose by what it costs the user today.
4. Need      Rule, screen or model? Say which part, if any, needs a model.
5. Design    What they see; what they see when it is wrong; how they undo it.
6. Know      The sample and bar; one success measure; one guardrail.
   Close     One thing I would not build, and why.
If cut short: say which moves I am skipping, then give 5 and 6 in a line each.
```

## Recap

- A product sense interviewer is scoring what you choose to build; an answer that starts with the model has already lost the main marks.
- The AI-specific moves are asking whether a model is needed and designing what the user sees when it is wrong.
- Evaluation belongs after the design, in two sentences: the sample you would label and the bar you would hold.
- A weak answer can be made entirely of defensible sentences; it fails because it never makes a decision.
- Ending with one thing you would not build shows the boundary you would keep.
