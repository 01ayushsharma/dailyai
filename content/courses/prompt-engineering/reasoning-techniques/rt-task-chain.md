## Goal

Build a three-step prompt chain that reviews a short policy document for an employee question: extract the relevant rules, reason about the case with chain-of-thought, then self-check the answer against the rules before showing it. Each step passes structured data to the next and is checked in code.

## Scenario

An HR team gets the same leave questions every week. They want an assistant that answers from the written leave policy, shows which rules it used, and refuses to guess when the policy does not cover a case. Wrong answers here cause real problems, so the team wants a check step before anything reaches an employee.

## Starter code

Setup: `pip install "openai==1.*"`. Set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL` and `MODEL` for other OpenAI-compatible providers). Save as `leave_chain.py`.

```python
# leave_chain.py
import json
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

POLICY = """R1. Full-time staff get 20 days of annual leave per calendar year.
R2. Part-time staff get annual leave in proportion to their weekly hours (full time is 40 hours).
R3. Up to 5 unused annual leave days can be carried into the next year; the rest are lost.
R4. Annual leave requests of more than 5 consecutive working days need 4 weeks' notice.
R5. Staff in their probation period (first 3 months) can take at most 3 days of annual leave.
R6. Sick leave does not count towards annual leave."""

QUESTIONS = [
    "I'm part-time at 24 hours a week. How many annual leave days do I get?",
    "I joined 6 weeks ago. Can I take a 4-day trip next month?",
    "I had 8 unused days last year. How many carry over?",
    "Can I swap annual leave for extra pay?",
]


def call(prompt: str, temperature: float = 0, json_mode: bool = False) -> str:
    kwargs = {"response_format": {"type": "json_object"}} if json_mode else {}
    return client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=temperature, **kwargs
    ).choices[0].message.content


def step1_relevant_rules(question: str) -> list[str]:
    # TODO: ask for JSON {"rule_ids": [...]} listing only rules that apply; [] if none.
    # Check in code that every id exists in POLICY.
    raise NotImplementedError


def step2_answer(question: str, rule_ids: list[str]) -> str:
    # TODO: send only the selected rules. Ask for reasoning in <thinking> tags and a
    # one- or two-sentence answer in <answer> tags that cites rule ids like (R2).
    # Return only the text inside <answer>.
    raise NotImplementedError


def step3_check(question: str, rule_ids: list[str], answer: str) -> str:
    # TODO: ask whether every claim in the answer follows from the cited rules.
    # Reply "OK" or a list of problems. Return the reply.
    raise NotImplementedError


NOT_COVERED = "The leave policy does not cover this. Please ask HR directly."

for question in QUESTIONS:
    rule_ids = step1_relevant_rules(question)
    if not rule_ids:
        print(f"Q: {question}\nA: {NOT_COVERED}\n")
        continue
    answer = step2_answer(question, rule_ids)
    verdict = step3_check(question, rule_ids, answer)
    status = "checked" if verdict.strip() == "OK" else f"NEEDS REVIEW: {verdict.strip()}"
    print(f"Q: {question}\nRules: {rule_ids}\nA: {answer}\n[{status}]\n")
```

## Steps

1. **Implement step 1.** Send the full policy and the question. Ask for `{"rule_ids": [...]}` with JSON mode. In code, keep only ids that match `re.findall(r"^R\d+", POLICY, re.M)` and return them.
2. **Implement step 2.** Build a policy excerpt containing only the selected rule lines. Ask the model to reason inside `<thinking>` tags (step by step: which rule applies, what numbers to use) and give a short answer inside `<answer>` tags that cites rule ids. Extract the answer with a regular expression.
3. **Implement step 3.** In a separate call, give the selected rules, the question and the answer, each in its own tag. Ask: "Does every claim in the answer follow from these rules, with correct arithmetic? Reply OK, or list each problem on its own line."
4. **Run it** on the four questions and read each result, including the rules chosen.
5. **Break it on purpose.** Temporarily change step 2 to say full-time is 37.5 hours. Run again and confirm step 3 flags the part-time answer as NEEDS REVIEW. Undo the change.
6. **Do the arithmetic in code** for the part-time case as a final guard: if R2 is selected and the question contains a number of hours, compute `20 * hours / 40` and check that this number appears in the answer.

## Expected output

Wording varies; the structure and facts should match:

```text
Q: I'm part-time at 24 hours a week. How many annual leave days do I get?
Rules: ['R1', 'R2']
A: You get 12 days of annual leave a year: 20 days x 24/40 hours (R1, R2).
[checked]

Q: I joined 6 weeks ago. Can I take a 4-day trip next month?
Rules: ['R5']
A: Not all of it as annual leave: during probation you can take at most 3 days (R5).
[checked]

Q: I had 8 unused days last year. How many carry over?
Rules: ['R3']
A: 5 days carry over and the other 3 are lost (R3).
[checked]

Q: Can I swap annual leave for extra pay?
A: The leave policy does not cover this. Please ask HR directly.
```

The 4-day trip question might also select R4; that is fine as long as the answer notes 4 days is not more than 5, so the notice rule does not apply.

## Self-check

- [ ] Step 1 returns structured JSON and unknown rule ids are filtered out in code.
- [ ] Step 2 receives only the selected rules, not the full policy.
- [ ] Reasoning stays inside `<thinking>`; only the `<answer>` text is printed.
- [ ] Step 3 is a separate call with labelled inputs and a strict "OK or problems" reply format.
- [ ] The uncovered question gets the fixed NOT_COVERED reply without calling steps 2 and 3.
- [ ] Your deliberate bug in step 5 was caught by the check step.
- [ ] The part-time number is also verified in code.

## Stretch goal

Add self-consistency to step 2 for numeric answers: sample three answers at temperature 0.7, extract the first number from each, and keep the majority. If all three disagree, mark the result NEEDS REVIEW without running step 3. Expected result: the four questions still produce the same answers, and you can print the vote counts for the part-time question, for example `{'12': 3}`.
