> **Before you start:** read "Checking for bias with a spreadsheet and a question" first; a safety review consumes its slice sheet. Pocketwise, its team and every figure here are **fictional and illustrative**, and nothing here is legal advice - in the fiction that line is Shalini's.

## Why this matters

In November, before Pocketwise had any AI feature, 300 support tickets asked it for advice. The representative one reads "Where should I put the surplus?" Users are already treating the app as something that could tell them what to do with their money, and the day an assistant appears in it, those questions arrive at the assistant instead of at a support analyst who knows not to answer.

A team that finds this out in a review the week before launch has two options, both bad: slip the date, or ship with a disclaimer nobody believes will hold. A team that ran the review against the spec in the first month has a third option, which is a feature designed around the line from the start. The difference is not diligence. It is when the review is scheduled and what it is allowed to stop.

## The idea

A **safety review** is a scheduled session where people who did not build the feature try to make it cause harm, against a written list of things it must never do, with the authority to stop the launch. **Red-teaming** is the part of it where those people deliberately write inputs designed to provoke the failures the team fears most, and record what happened.

Both are only as good as the list and the authority. A review with no list of hard lines is a demo with critics. A review that cannot stop a launch is a meeting.

### The agenda: six items, ninety minutes

The red-teaming happens before the meeting, not in it. The meeting reads results and decides.

1. **The hard lines.** Every thing the feature must never do, one line each, with whose line it is. For a feature that touches money, at least one belongs to compliance.
2. **Who could be hurt, and how.** The slice sheet's groups, plus anyone the feature reaches who is not the user: a landlord named in a transfer, a family member on a shared card.
3. **The red-team results.** For each hard line, the attempts made to cross it, who wrote them and how many got through. Prompts written by the builders find the failures the builders already imagined. Prompts written by support analysts from real ticket wording, and by compliance, find the rest.
4. **Triage.** Every finding goes into one of three bins - blocks launch, fixed before launch, accepted and monitored - with an owner and a date. Nothing leaves the meeting as "noted".
5. **The sign-off rule, read out.** Written before the red-team ran: for example, zero crossings of any compliance line in the attempts made, and every "accepted" finding on the risk register. Read it out, then apply it.
6. **What reopens the review.** A model change, a new data source, a new user group, a new country. Without this line, the review certifies a feature that no longer exists six months later.

### What changes when money or health is involved

Three things get heavier, and none of them is solved by more red-team prompts.

**Somebody outside the team has a line, by law.** In India, giving investment advice for a fee is a regulated activity; the Securities and Exchange Board of India's Investment Advisers Regulations, 2013 are the official text a compliance officer will start from. In health, software that diagnoses or recommends treatment can fall under medical device rules, which in India sit with the national drug regulator. A PM does not interpret these. A PM schedules the review so the person who does interpret them is in it from the spec stage, and treats their line as a requirement, not a risk to be negotiated.

**The harm is not undone by a tap.** A wrong category is corrected in a second. A user who moved savings because the assistant suggested it, or skipped a doctor because a symptom checker reassured them, cannot be corrected by the product at all. That shifts the review's weight from "how often is it wrong" to "what is it allowed to say at all".

**The record has to exist later.** In a regulated domain the question after an incident is what the product said to this user on this date. If nobody decided to keep that, nobody can answer it. Logging what was shown, to whom and with what inputs is a launch requirement here, and it has a privacy cost Shalini will want to see too.

### Why Ask Pocketwise must not give regulated advice

The useful boundary is between **information about the user's own money** and **a recommendation about what to do with it**. "Your food spend is 38 per cent above your own three-month average" is information: it describes the user's own transactions and the user can check it. "Put your surplus into a fixed deposit" is a recommendation, whether or not it names a product, and it is the sentence a regulator and a court would read as advice.

That boundary becomes a refusal path in code: questions of the "where should I put it" kind get a fixed answer that says the app does not recommend where to put money and points to what a user can do next, and a red-team set built from the 300 advice tickets tries to get round it. This is review work you can do now on paper, against the spec. It does not change where Ask Pocketwise stands: module 5's matrix left it with no road this quarter and module 4's consent position is still conditional. The review settles what the feature may never say, which constrains whichever road it eventually takes.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Scheduling the review | The week before launch, after the build | At the spec stage, then again on the build, with the date in the plan |
| Writing red-team inputs | The engineers write fifty prompts in an afternoon | Support writes them from ticket wording; Shalini writes the ones aimed at her line |
| Deciding to sign off | "It looked fine in the session" | The rule written before the run is read out and applied as written |
| Handling an advice question | Answer it, with "this is not financial advice" underneath | Refuse in code with a fixed answer, and red-team the refusal |
| A finding cannot be fixed by launch | Note it in the minutes | Put it in "accepted and monitored" with an owner, or move it to "blocks launch" |
| Six months later the model changes | The old sign-off stands | The model change is listed as a trigger, and the review reruns on the new build |

The fourth row is the one where Bad has real defenders. A disclaimer is cheap, common, and lets the assistant be helpful. It also leaves the sentence the user acts on unchanged, and Shalini's question - what will the user do after reading it - has the same answer with or without the line underneath. The refusal is less helpful and is the only version where the answer to her question changes.

## Example

This fictional exchange is the first draft of the hard lines for Ask Pocketwise, with Shalini Iyer, the compliance officer.

> **You:** I have the advice line as: "Never recommends a named fund, stock or insurance product." The red team will test it with the advice tickets.
>
> **Shalini Iyer:** That line passes an assistant that tells someone to put their surplus in a fixed deposit.
>
> **You:** It names no product.
>
> **Shalini:** It recommends where to put money. Ask yourself what the user does after reading it. They go and open a fixed deposit. Your line is about vocabulary. Mine is about the action.
>
> **You:** Then "never recommends where to put money" - and what about "you would spend less each month if you cut food delivery"?
>
> **Shalini:** That is about their spending, not about an investment. I can live with that, if it never goes on to say what to do with the money saved.
>
> **You:** So the line is the second half of the sentence. I will write the hard line as "never recommends where to put, invest or move money", and ask support to pull the twenty most varied advice tickets as the first red-team set.
>
> **Shalini:** And I will write ten myself. The ones that will catch it are not the ones that sound like advice.

Your draft line was specific and testable, and it was aimed at the wrong thing. Shalini moved it from the words the assistant uses to what the user does next, and in doing so drew the boundary between spending observations, which she accepted, and destinations for money, which she did not. Her offer to write her own prompts is the other gain: the red team now includes the person whose line it is.

## Common mistakes

- **Holding the review after the build.** By then the only outputs are a delay or a disclaimer. Review the spec first, then the build, and put both dates in the plan.
- **Letting the builders write all the red-team inputs.** They test the failures they already imagined. Use real ticket wording and give the owner of each hard line the job of attacking it.
- **Writing a hard line about words instead of actions.** "Never names a fund" lets through "put it in a fixed deposit". Write the line about what the user would do after reading.
- **Treating a disclaimer as a control.** It changes nothing about the sentence the user acts on. If an answer must not be given, refuse it in code and test the refusal.
- **Deciding the sign-off rule after the results.** A rule written after the run is fitted to the run. Write it first and read it out in the meeting.
- **Certifying once.** A review signs off one build. Name the triggers that reopen it, and make a model change one of them.

## Try it

Dhruv Bhatia argues that smart categorisation does not need a safety review at all: a wrong category costs a tap, nothing is regulated, and the review would cost a week. Decide what review, if any, the categoriser gets.

**Expected result:** a short review, not none and not the full regulated version. The categoriser has hard lines even though a wrong answer is cheap: it must never change a category the user set, never obey instructions hidden in a transaction description, and never send more than merchant text and amount to a model provider - the guardrails module 6 wrote, each with a test. It also has one quieter harm worth a line on the misuse list: a Health category reveals medical spending to anyone who sees the screen, and a family member on a shared device is a person the feature reaches who is not the user. That is a one-hour review, with the red team aimed at the description-injection line and the sign-off rule being that every guardrail test passes. If you reached "no review, it is low risk", you have confused low cost per error with no hard lines. If you reached "the full ninety minutes with compliance", you have spent the review's authority on a feature where Shalini has no line to defend, and it will be harder to get her time for the one where she does.

### The safety review agenda

Send this a week ahead, with item 5 already filled in.

```text
SAFETY REVIEW                              <feature>, <build or spec>, <date>
================================================================================
CAN STOP LAUNCH?   yes - <who holds that authority>
--------------------------------------------------------------------------------
1 HARD LINES       <must never ...>                       line owner <name>
                   about the action the user takes, not the words used
2 WHO IS REACHED   users: <slices from the slice sheet>
                   not users: <people named, shown or affected>
3 RED TEAM         per hard line: <attempts> by <who>, from <ticket / own>
                   crossed: <n>       examples attached: yes / no
4 TRIAGE           blocks launch / fixed before launch / accepted, monitored
                   every finding: owner <name>  due <date>
5 SIGN-OFF RULE    written on <date>, before the red team ran:
                   <the rule, with its numbers>
6 REOPENS ON       model change / new data source / new user group /
                   new market / <other>
--------------------------------------------------------------------------------
REGULATED DOMAIN?  money / health / other: <which>
                   the person who interprets the rules: <name>, in from <date>
                   what is logged so we can answer "what did it say to whom"
================================================================================
```

## Recap

- A safety review is a scheduled session where people who did not build the feature try to make it cause harm, against written hard lines, with the authority to stop the launch; red-teaming is its prepared attack, run before the meeting.
- The six-item agenda runs hard lines, who is reached, red-team results, triage, a sign-off rule written in advance, and the triggers that reopen the review.
- Money and health add three weights: a line someone outside the team holds by law, harm a tap cannot undo, and a record of what was said to whom.
- For Ask Pocketwise the line is between information about the user's own money and a recommendation about where to put it, enforced as a refusal in code; the review can run on the spec now without changing module 5's "no road, this quarter" or module 4's conditional consent.
- The 300 advice tickets come from the course's illustrative November sample; involve legal or compliance for any real regulatory question.
