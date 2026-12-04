## Why this matters

Models make mistakes they could have caught. A draft breaks a rule stated in the prompt; a calculation drops a step; a summary includes a claim the source never made. Two cheap techniques catch many of these: asking the model to **check its own work** against explicit criteria, and asking the same question **several times** and keeping the most common answer.

## The idea

### Self-check (critique and revise)

After the model produces an answer, a second prompt asks it to review that answer against a **checklist** and then fix what fails:

```text
draft -> [critique against checklist] -> list of problems -> [revise] -> final
```

What makes self-checks work:

- **Specific criteria.** "Is it good?" gets "Yes, it looks great." "Does every number in the summary appear in the source? List any that do not" gets a real check.
- **A separate call.** Checking in a fresh call, with the source and the draft clearly labelled, works better than "check your answer" tacked onto the same request.
- **Structured findings.** Ask for a list of problems (or `NONE`), so code can decide whether a revision is needed.
- **Tools beat opinions.** If something can be checked in code (word counts, JSON validity, a sum), check it in code. Use the model for checks that need judgement.

Self-checks are not perfect: a model can miss its own blind spots, and occasionally "fixes" something that was right. They are best at catching rule-breaking and unsupported claims.

### Self-consistency (sample and vote)

For questions with one short correct answer (a number, a label, a choice), ask the same question several times with some randomness (temperature around 0.7) and step-by-step reasoning, then take the **majority answer**. Different reasoning paths make different mistakes, but correct paths tend to agree. The disagreement itself is useful: if five samples give five different answers, the question is hard or ambiguous, and you can route it to a person.

Cost is the trade-off: five samples cost roughly five times as much. Use it for important, hard questions, not for everything.

## Example

Both techniques in one script. First a self-check on a summary, then self-consistency on a reasoning question:

```python
# self_check.py
import os
import re
from collections import Counter
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")


def ask(prompt: str, temperature: float = 0, n: int = 1) -> list[str]:
    response = client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=temperature, n=n
    )
    return [c.message.content for c in response.choices]


# --- Self-check: critique a summary against the source ---
source = ("The library opens at 9am on weekdays and 10am on Saturdays. It is closed on Sundays. "
          "Members can borrow up to 6 books for 21 days. Late returns cost Rs 2 per book per day.")
draft = ("The library is open every day from 9am. Members can borrow 6 books for three weeks, "
         "and late returns cost Rs 2 per day.")

critique = ask(f"""Check the summary against the source.
List every statement in the summary that is wrong, missing a condition, or not supported by the source,
one per line starting with "- ". If there are none, reply NONE.

<source>{source}</source>
<summary>{draft}</summary>""")[0]
print("Critique:\n", critique)

if critique.strip() != "NONE":
    final = ask(f"""Rewrite the summary so it fixes these problems. Keep it under 45 words.
<source>{source}</source>
<summary>{draft}</summary>
<problems>{critique}</problems>""")[0]
    print("Revised:\n", final)

# --- Self-consistency: sample several reasoning paths and vote ---
question = ("A train leaves at 10:40 and the journey takes 2 hours 35 minutes. "
            "It is delayed 25 minutes on the way. What time does it arrive? "
            "Think step by step, then give the time as HH:MM inside <answer> tags.")

samples = ask(question, temperature=0.7, n=5)
answers = [m.group(1) for s in samples if (m := re.search(r"<answer>\s*(\d{1,2}:\d{2})\s*</answer>", s))]
votes = Counter(answers)
best, count = votes.most_common(1)[0]
print("Votes:", dict(votes), "-> answer", best, f"({count}/{len(samples)} agree)")
```

Expected output (wording varies):

```text
Critique:
 - "open every day" is wrong: it is closed on Sundays.
 - "from 9am" is missing a condition: Saturdays open at 10am.
 - "Rs 2 per day" is missing "per book".
Revised:
 The library opens 9am on weekdays and 10am on Saturdays, and is closed on Sundays. Members can borrow up to 6 books for 21 days; late returns cost Rs 2 per book per day.
Votes: {'13:40': 5} -> answer 13:40 (5/5 agree)
```

The check of 10:40 + 2:35 + 0:25 = 13:40 is simple enough that all samples usually agree. On harder questions you will see splits like `{'13:40': 3, '13:15': 2}`; the majority is more often right than a single sample, and a weak majority is your signal to have a person look.

## Common mistakes

- **Vague critique prompts.** "Review this" invites praise. Give a checklist and ask for specific problems.
- **Always revising.** If the critique says `NONE`, keep the draft; revising "just in case" can introduce new errors.
- **Using the model where code can check.** Lengths, formats and sums belong in code.
- **Voting on long free-text answers.** Self-consistency needs short answers that can be compared exactly. Extract and normalise them first.
- **Sampling at temperature 0.** Every sample is then (nearly) the same, so the vote adds nothing.

## Try it

Write a self-check for a product description that must (1) mention the price, (2) stay under 60 words and (3) avoid the words "best" and "perfect". Check rule 2 and rule 3 in code, and use the model only for rule 1 plus a check that every feature mentioned appears in your product notes.

Expected result: for a draft that says "the perfect bottle" and invents a "lifetime warranty", your code flags "perfect", and the model critique flags the warranty as unsupported. After revision both checks pass.

## Recap

- Self-check: critique a draft against a specific checklist in a separate call, then revise only if problems are found.
- Check in code whatever code can check; use the model for judgement.
- Self-consistency: sample several reasoning paths at moderate temperature and take the majority answer.
- Low agreement between samples is a useful signal to escalate to a person.
- Both techniques cost extra calls, so use them where errors are expensive.
