A demo that impresses in a meeting is not a product. In this lesson you will learn a four-stage framework - Discover, Distill, Deploy, Deliver - for taking an LLM feature to production, and you will write a small evaluation gate that stops a bad change from shipping.

## Why LLM apps need their own ops

Traditional software is deterministic: the same input gives the same output, and unit tests catch regressions. LLM features are probabilistic, depend on a model you may not control, and fail in fuzzy ways such as a slightly worse answer rather than a crash. LLMOps is the set of practices that makes this manageable: evaluation sets, versioned prompts, monitoring and controlled rollout.

## The four stages

### Discover

Decide whether the problem suits an LLM at all, and define success before writing a prompt.

- Who is the user and what decision or task are they doing?
- What does a good answer look like? Collect 30-100 real examples with expected outcomes - this becomes your first evaluation set.
- What does failure cost? A wrong movie suggestion is cheap; a wrong dosage is not.

### Distill

Turn the idea into the simplest system that passes the evaluation set.

- Start with a strong model and a plain prompt to establish a quality ceiling.
- Add retrieval, tools or structured output only when a failing example shows you need them.
- Then try smaller or cheaper models and shorter prompts, keeping whichever is cheapest while still passing.

### Deploy

Package the system so it runs reliably for real traffic: prompts and model names in configuration, secrets in environment variables, timeouts and retries, guardrails, and tracing from day one.

### Deliver

Release gradually and keep improving. Use feature flags or a small percentage rollout, watch quality and cost dashboards, collect user feedback, and feed failures back into the evaluation set. Deliver loops back into Discover.

| Stage | Main question | Key artefact |
|---|---|---|
| Discover | Is this worth doing, and what is good? | Evaluation set, success metric |
| Distill | What is the simplest thing that works? | Prompt, model choice, eval scores |
| Deploy | Will it run reliably? | Config, CI pipeline, traces |
| Deliver | Is it working for users? | Dashboards, feedback, new eval cases |

## Evaluation gates in CI/CD

An evaluation gate runs your eval set in the pipeline and fails the build if quality drops below a threshold. It is the LLM equivalent of a failing unit test. The script below reads results produced by an earlier eval step and exits non-zero on regression.

```python
import json
import sys
from pathlib import Path

THRESHOLD = 0.85
MAX_DROP = 0.02

results = json.loads(Path("eval_results.json").read_text())
baseline = json.loads(Path("eval_baseline.json").read_text())

score = sum(r["passed"] for r in results) / len(results)
print(f"score={score:.3f} baseline={baseline['score']:.3f}")

if score < THRESHOLD or score < baseline["score"] - MAX_DROP:
    print("Evaluation gate failed")
    sys.exit(1)
print("Evaluation gate passed")
```

Wire it into CI after the step that runs the eval set:

```yaml
- name: Run evaluation set
  run: python run_evals.py --out eval_results.json
- name: Evaluation gate
  run: python eval_gate.py
```

Keep the gate eval set small enough to run on every pull request that touches prompts, and run a larger suite nightly.

## Common mistakes

- Skipping Discover and arguing about prompt wording with no agreed definition of a good answer.
- Building an elaborate agent before proving a single well-written prompt is not enough.
- Treating deployment as the finish line. Most of the learning happens in Deliver.

## Practice

Your gate allows a 2-point drop from baseline. Why might you also need an absolute threshold?

**Solution**

```text
Small allowed drops can accumulate: five changes each losing 1.5 points
would all pass a relative check yet lose 7.5 points overall. An absolute
floor stops that slow drift.
```

## Key takeaways

- Discover defines success and builds the evaluation set before any prompt work.
- Distill finds the simplest, cheapest system that passes.
- Deploy and Deliver add reliability, gradual rollout and a feedback loop.
- Evaluation gates in CI stop quality regressions the way unit tests stop bugs.
