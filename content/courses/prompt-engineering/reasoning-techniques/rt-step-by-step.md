## Why this matters

Ask a model a multi-step question, such as a pricing calculation with a discount, a tax and a delivery rule, and it may jump straight to a confident, wrong number. The model writes one token at a time, so a final answer written first has no worked steps behind it. Asking it to **reason step by step** before answering gives it room to work, and often fixes these errors with one extra sentence in the prompt.

## The idea

**Chain-of-thought (CoT) prompting** asks the model to write out intermediate reasoning before the final answer. Because each new token is generated after the earlier ones, the written steps become part of the context the model uses to reach the answer. In effect, the model gets a scratchpad.

Three common forms:

1. **Simple trigger**: add "Think step by step before answering." This alone often helps on maths, logic and multi-rule questions.
2. **Guided steps**: list the steps you want. "First list the items and prices. Then apply the discount. Then add tax. Then state the total." This gives more control and makes reasoning easier to check.
3. **Few-shot CoT**: examples that include worked reasoning, not just answers, so the model copies the method.

In an application you usually want the reasoning **separate** from the answer, so users or code can use the answer without wading through the working. Ask for the reasoning inside `<thinking>` tags and the final answer inside `<answer>` tags, then show or parse only the answer.

When does CoT help? Tasks with several dependent steps: arithmetic, applying multiple rules, comparing options against criteria, planning, and logic puzzles. When does it not help much? Simple lookups, classification of clear cases, rewriting or translation. There it mostly adds tokens, cost and delay. Reasoning models, covered in the last lesson of this module, already reason internally and need a different approach.

One caution: the written reasoning is not a guaranteed window into how the model reached its answer. It can look convincing and still contain a slip, or the answer can disagree with the steps. Treat it as a useful working document, not as proof.

## Example

A shipping cost question with several rules:

```text
Shipping rules for our shop:
- Base charge: Rs 60 per order.
- Orders over Rs 999 (before discounts) ship free, except to remote pincodes.
- Remote pincodes start with 79; they pay base charge + Rs 40 regardless of order value.
- Members get 10% off item prices; shipping is never discounted.

Customer: member, pincode 790001, cart: 2 x Rs 450 and 1 x Rs 180.

Work out the amount to pay.
Think step by step inside <thinking> tags: list the item total, apply the member discount,
decide the shipping rule, then add up.
Then give only the final amount in rupees inside <answer> tags, as a number.
```

```python
# step_by_step.py
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

RULES_AND_CASE = open("shipping_case.txt", encoding="utf-8").read()  # the prompt above, minus the last 3 lines

direct = RULES_AND_CASE + "\nReply with only the final amount in rupees as a number."
cot = RULES_AND_CASE + (
    "\nThink step by step inside <thinking> tags: list the item total, apply the member discount, "
    "decide the shipping rule, then add up.\n"
    "Then give only the final amount in rupees inside <answer> tags, as a number."
)


def ask(prompt: str) -> str:
    return client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0
    ).choices[0].message.content


print("direct:", ask(direct).strip())

reply = ask(cot)
match = re.search(r"<answer>\s*([\d.,]+)\s*</answer>", reply)
print("step by step:", match.group(1) if match else "no answer found")
print(reply.split("<answer>")[0])  # the working, for checking
```

The correct answer: items are 2 x 450 + 180 = 1080. The member discount takes 10% off: 972. The free-shipping threshold is checked before discounts (1080 > 999), but the pincode starts with 79, so the remote rule applies: 60 + 40 = 100 shipping. Total: 1072.

A typical run:

```text
direct: 1080
step by step: 1072
<thinking>
1. Item total: 2 x 450 = 900, plus 180 = 1080.
2. Member discount 10%: 1080 - 108 = 972.
3. Order is over 999 before discounts, but pincode 790001 is remote, so shipping is 60 + 40 = 100.
4. Total: 972 + 100 = 1072.
</thinking>
```

The direct answer often trips on one rule, for example treating the order as free shipping, or forgetting the discount. The guided steps walk through every rule in order, and the reasoning shows you exactly where any mistake happens.

For anything that matters, do the arithmetic in code once the model has decided which rules apply. Models are better at choosing rules than at adding numbers.

## Common mistakes

- **Adding CoT to every prompt.** Simple tasks get slower and more expensive with no gain.
- **Parsing the answer out of free-form reasoning.** Put the final answer in its own tag or field.
- **Showing raw reasoning to end users.** It can be long, confusing, or contain wrong intermediate steps. Show the answer, keep the working for logs.
- **Trusting the reasoning as proof.** Check results against known answers; the steps can look right and still be wrong.
- **Using CoT with reasoning models.** They already reason internally; extra instructions can make results worse (see the last lesson).

## Try it

Change the customer to a non-member at pincode 560001 with the same cart. Predict the answer yourself first, then run both prompts.

Expected result: the correct total is 1080 (no discount; 1080 is over 999 and the pincode is not remote, so shipping is free). The step-by-step version should state each rule and reach 1080. Check whether the direct version agrees.

## Recap

- Chain-of-thought asks for written reasoning before the answer, giving the model a scratchpad.
- Use a simple trigger, guided steps, or examples with worked reasoning.
- Keep reasoning and answer in separate tags; parse and show only the answer.
- Use CoT for multi-step tasks, not simple lookups, and do exact maths in code.
- Written reasoning helps checking but is not proof of correctness.
