## Why this matters

Code checks handle labels, formats and required facts. They cannot tell you whether a reply is polite, whether a summary captures the main point, or whether an answer actually addresses the question. Having people grade every output is slow and expensive. **LLM-as-judge** uses a model to grade outputs against a rubric, so you can evaluate open-ended text at scale, as long as you know its biases and check it against human judgement.

## The idea

A **judge prompt** gives a model the input, the output to grade and a **rubric**, and asks for a structured verdict. Two common formats:

- **Single-output grading**: "Does this reply meet each criterion?" Returns pass/fail (or a score) per criterion.
- **Pairwise comparison**: "Which of these two replies is better for this input, A or B?" Useful when comparing prompt versions.

Rules for reliable judges:

1. **Specific, checkable criteria.** "Mentions the refund deadline" is checkable. "Is high quality" is not.
2. **Binary per criterion.** Pass/fail for each criterion is more consistent than a 1-to-10 score. Add up passes if you need a number.
3. **Reason first, verdict last.** Ask for a short reason for each criterion before the verdict, in a fixed JSON shape.
4. **Temperature 0** and a capable model for judging.
5. **Give it the reference.** If you have the source document or a correct answer, include it; judging "is this supported by the source?" works better than "is this true?".

Known biases to design around:

| Bias | What happens | Mitigation |
|---|---|---|
| **Position bias** | In pairwise grading, the first (or second) answer is favoured. | Run both orders (A,B) and (B,A); count a win only if both agree. |
| **Verbosity bias** | Longer answers look better. | Add a criterion for length or concision; check length in code. |
| **Self-preference** | A model may favour text written in its own style. | Use a different model as judge where possible; validate with people. |
| **Vague rubric drift** | The judge interprets fuzzy criteria differently per case. | Make criteria concrete; add a short pass and fail example per criterion. |

**Calibrate** the judge: have a person grade 20 to 30 outputs, run the judge on the same outputs, and measure how often they agree. Where they disagree, fix the rubric wording. Only trust the judge for decisions once agreement is high on your cases.

## Example

A rubric judge for customer-support replies, returning per-criterion pass/fail with reasons:

```python
# llm_judge.py
import json
import os
from openai import OpenAI

client = OpenAI()
JUDGE_MODEL = os.environ.get("JUDGE_MODEL", "gpt-4o")

RUBRIC = {
    "addresses_issue": "The reply responds to the customer's actual problem, not a generic one.",
    "policy_correct": "Everything the reply says about policy is supported by the POLICY text. Pass if it says nothing about policy.",
    "clear_next_step": "The reply tells the customer exactly what to do next or what will happen next.",
    "tone": "Polite and calm, with at most one apology. No blame on the customer.",
}

JUDGE_PROMPT = """You are grading a customer-support reply.

<policy>{policy}</policy>
<customer_message>{message}</customer_message>
<reply>{reply}</reply>

For each criterion, give a one-sentence reason and then pass true or false.
Criteria:
{criteria}

Return only JSON: {{"<criterion>": {{"reason": string, "pass": boolean}}, ...}} with every criterion."""


def judge(policy: str, message: str, reply: str) -> dict:
    criteria = "\n".join(f"- {name}: {text}" for name, text in RUBRIC.items())
    prompt = JUDGE_PROMPT.format(policy=policy, message=message, reply=reply, criteria=criteria)
    raw = client.chat.completions.create(
        model=JUDGE_MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        response_format={"type": "json_object"},
    ).choices[0].message.content
    verdict = json.loads(raw)
    missing = set(RUBRIC) - set(verdict)
    if missing:
        raise ValueError(f"judge skipped criteria: {missing}")
    return verdict


policy = "Damaged items: free replacement or full refund, customer's choice. Ask for one photo of the damage."
message = "My lamp arrived with a cracked base. Order 5521."
replies = {
    "good": "Sorry about the cracked base on order 5521. Please reply with one photo of the damage, "
            "and tell us whether you'd prefer a free replacement or a full refund.",
    "bad": "We apologise. We apologise for any inconvenience. Refunds take 30 days and require the original box.",
}

for name, reply in replies.items():
    verdict = judge(policy, message, reply)
    passed = sum(v["pass"] for v in verdict.values())
    print(f"{name}: {passed}/{len(RUBRIC)}")
    for criterion, v in verdict.items():
        print(f"   {'PASS' if v['pass'] else 'FAIL'} {criterion}: {v['reason']}")
```

Expected output (reasons vary):

```text
good: 4/4
   PASS addresses_issue: It refers to the cracked base on order 5521.
   PASS policy_correct: Photo request and replacement/refund choice match the policy.
   PASS clear_next_step: It asks for a photo and the customer's preference.
   PASS tone: Polite with a single apology.
bad: 0/4
   FAIL addresses_issue: It does not mention the lamp or the crack.
   FAIL policy_correct: The 30-day and original-box conditions are not in the policy.
   FAIL clear_next_step: It does not say what the customer should do.
   FAIL tone: It apologises twice.
```

Note the doubled braces `{{ }}` in the template: they keep literal braces when using Python's `.format()`.

The code checks that every criterion came back, so a judge that skips one is caught rather than silently counted. In a real eval, you would also check things like word count in code instead of asking the judge.

## Common mistakes

- **"Rate this 1 to 10."** Scores drift and are hard to act on. Use pass/fail criteria.
- **Verdict before reasons.** The reason then just justifies a snap verdict. Ask for reasons first.
- **Pairwise grading in one order only.** Position bias decides close calls. Swap and require agreement.
- **Never comparing the judge with people.** An uncalibrated judge can be confidently wrong in a consistent way.
- **Using a judge for things code can check.** Lengths, formats and banned words belong in code.

## Try it

Write a third reply that is correct but very long (about 150 words, with a lot of friendly filler). Add a criterion `concise`: "Under 60 words and no filler sentences." Run the judge on all three replies, and also count words in code.

Expected result: the long reply passes `addresses_issue`, `policy_correct` and `clear_next_step`, but fails `concise`, and your code's word count agrees. If the judge passes it on `concise`, that is verbosity bias in action; rely on the code check for length.

## Recap

- LLM-as-judge grades open-ended outputs with a rubric and returns structured verdicts.
- Use specific pass/fail criteria, reasons before verdicts, temperature 0 and reference material.
- Watch for position, verbosity and self-preference bias; swap orders in pairwise grading.
- Calibrate against human grades before trusting the judge.
- Keep code checks for anything that code can check.
