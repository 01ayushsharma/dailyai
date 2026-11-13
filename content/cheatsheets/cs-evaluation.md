# LLM Evaluation Cheat Sheet

## Why evals come first
You cannot improve what you cannot measure. A small, honest eval set turns "it feels better" into a number you can track across prompt, model and retrieval changes.

## Build a golden set
1. Collect **30-100 real or realistic inputs** covering the main intents, edge cases and known failures.
2. Write the expected answer or **pass criteria** for each (exact value, required facts, forbidden content).
3. Tag each case (topic, difficulty) so you can slice results.
4. Add every production failure you find. The set should grow.

## Choose the right check
| Check | Use for |
|---|---|
| **Exact / regex / schema** | Classification, extraction, JSON validity |
| **Code execution / unit tests** | Code generation, SQL (compare results) |
| **Reference similarity** | Summaries, short answers (use with care) |
| **LLM-as-judge with a rubric** | Helpfulness, tone, faithfulness |
| **Human review** | Calibrating judges, final sign-off |

## LLM-as-judge rules
- Give a **specific rubric** and a score scale, and ask for brief reasoning first.
- For pairwise comparisons, **swap the order** and average, to cancel position bias.
- Judges favour long answers and their own model family. Use a different family when you can.
- **Calibrate**: score 30-50 cases by hand and check the judge agrees.

## Metrics by system type
| System | Metrics |
|---|---|
| RAG retrieval | recall@k, MRR, nDCG |
| RAG answer | faithfulness (grounded in context), answer relevance, context precision |
| Agent | task success rate, tool-call accuracy, steps, cost |
| Chat quality | pass rate on rubric, refusal correctness, safety violations |

## A minimal eval loop
```python
results = []
for case in dataset:
    output = app(case["input"])
    results.append({"id": case["id"], "ok": check(case, output)})

pass_rate = sum(r["ok"] for r in results) / len(results)
failures = [r["id"] for r in results if not r["ok"]]
print(f"{pass_rate:.1%} passed; failing cases: {failures}")
```

## Regression testing
- Run the suite in **CI** on every prompt, model or retrieval change.
- Set a **threshold** (for example: no drop above 2 points, zero safety failures).
- Version prompts and datasets; store results per run so you can diff them.
- Reduce noise: temperature 0 for evals, and repeat flaky cases several times.

## Offline vs online
Offline evals catch regressions before release; **online signals** (thumbs, retries, escalations, abandonment) tell you whether real users are happy. Use both, and feed online failures back into the offline set.
