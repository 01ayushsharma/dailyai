No single technique makes an AI system safe. In this lesson you will see the main layers - interpretability, alignment training, internal-representation methods and runtime guardrails - and learn how a safety case ties them into an argument you can defend.

## Interpretability: LIME and SHAP

Interpretability asks why a model produced an output. For classic tabular models two methods dominate.

- **LIME** perturbs one input many times, watches how predictions change, and fits a small linear model around that single point. It is model-agnostic and intuitive, but results can vary between runs.
- **SHAP** assigns each feature a contribution based on Shapley values from game theory. Contributions add up exactly to the difference between this prediction and the average prediction, which makes results consistent and comparable.

Here is SHAP on a small scikit-learn model (`pip install shap scikit-learn`):

```python
import numpy as np
import shap
from sklearn.datasets import load_diabetes
from sklearn.ensemble import RandomForestRegressor

X, y = load_diabetes(return_X_y=True, as_frame=True)
model = RandomForestRegressor(n_estimators=100, random_state=0).fit(X, y)

explainer = shap.TreeExplainer(model)
contrib = explainer.shap_values(X.iloc[:1])[0]

base = float(np.ravel(explainer.expected_value)[0])
print(f"base value: {base:.1f}")
for name, value in sorted(zip(X.columns, contrib), key=lambda kv: -abs(kv[1]))[:3]:
    print(f"{name:>4}: {value:+.1f}")
print(f"prediction: {base + contrib.sum():.1f}")
```

The final line matches `model.predict(X.iloc[:1])` - SHAP's additivity property. For large language models these methods are much harder to apply, so treat token-level attributions as rough hints.

## Alignment training: RLHF and RLAIF

Pre-trained models predict text; they do not follow instructions or refuse harmful requests. Alignment training shapes that behaviour.

1. **Supervised fine-tuning** on examples of good responses.
2. **Reward model** trained on human comparisons: given two answers, which is better?
3. **Reinforcement learning** that nudges the model towards answers the reward model scores highly, with a penalty for drifting too far from the original model.

That is **RLHF** (reinforcement learning from human feedback). **RLAIF** replaces some human comparisons with judgements from a model guided by written principles, which scales better but inherits that model's blind spots. DPO skips the reward model and trains directly on preference pairs. All are vulnerable to reward hacking.

## Representation engineering and circuit breakers

These are research-stage ideas that work on a model's internal activations rather than its outputs.

- **Representation engineering** finds directions in activation space that correlate with a concept, such as honesty or harmfulness, then reads or adjusts them.
- **Circuit breakers** train a model so that when its internal state moves towards harmful content, those representations are redirected and generation breaks down, rather than relying only on a refusal the attacker can talk around.

Both need access to model weights, so API users rarely apply them directly. Be sceptical of claims that they solve jailbreaks completely.

## Practical guardrails

What you control in an application is the runtime layer.

| Guardrail | What it does | Example |
|---|---|---|
| Input filter | Screens requests before the model | Moderation endpoint, PII detection |
| Output filter | Screens responses before the user | Block leaked secrets, check citations |
| Tool allow-list | Limits actions the model can take | Read-only SQL role, fixed set of functions |
| Human approval | A person confirms consequential actions | Refunds over a threshold, outbound emails |

Layer them. A filter that catches 90% of attacks is useful when the remaining 10% can only reach read-only tools.

## Safety cases

A safety case is a structured, evidence-backed argument that a system is acceptably safe for a specific use. It states a claim ("the bot cannot issue unauthorised refunds"), the arguments (refunds need human approval) and the evidence (red-team results, access-control config). It forces you to define "safe enough" and makes gaps visible.

## Common mistakes

- Relying on the system prompt as a security boundary. It is guidance, not access control.
- Presenting a SHAP chart as proof a model is fair. It explains predictions; it does not audit outcomes across groups.

## Practice

Write a one-line claim and two pieces of supporting evidence for a safety case about an agent that can query a customer database.

**Solution**

```text
Claim: the agent cannot modify or delete customer records.
Evidence 1: it connects with a database role granted SELECT only.
Evidence 2: red-team log of 50 injection attempts, none produced writes.
```

## Key takeaways

- SHAP and LIME explain individual predictions; SHAP contributions add up exactly.
- RLHF and RLAIF shape model behaviour but can be reward-hacked.
- Representation engineering and circuit breakers act on internals and need weight access.
- Layered guardrails plus a written safety case are what an application team can deliver.
