Once an LLM feature is live, the hard question is not "is it up?" but "is it still good?". In this lesson you will learn how to observe output quality with traces, online evaluations, drift signals and user feedback, and how to defend a production system against prompt injection.

## Traces: the unit of observability

A trace records everything that happened for one request: the user input, the retrieved chunks, the prompt version, each model call with its parameters, tool calls, the final output, latency, token counts and cost. Without traces, a complaint like "the bot gave a wrong answer yesterday" is impossible to debug.

Capture at least:

- request ID, user or session ID (pseudonymised), timestamp
- prompt name and version, model name
- retrieved document IDs and similarity scores
- input and output tokens, latency, any errors

Tools such as OpenTelemetry-based tracers or dedicated LLM observability platforms store this for you, but a structured JSON log line per step is a perfectly good start. Mind privacy: redact personal data and set a retention period.

## Online evaluations

Offline evals run before release on a fixed set. Online evals score a sample of real traffic continuously. A common approach is an LLM judge that grades a sample of responses against a short rubric.

```python
import json
import os
import random

from openai import OpenAI

client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
RUBRIC = ("Score the ANSWER from 1 to 5 for whether it is supported by the CONTEXT. "
          'Reply as JSON: {"score": <int>, "reason": "<short>"}')


def judge(context: str, answer: str, sample_rate: float = 0.05) -> dict | None:
    if random.random() > sample_rate:
        return None
    resp = client.chat.completions.create(
        model="gpt-4o-mini",
        response_format={"type": "json_object"},
        messages=[{"role": "system", "content": RUBRIC},
                  {"role": "user", "content": f"CONTEXT:\n{context}\n\nANSWER:\n{answer}"}],
    )
    return json.loads(resp.choices[0].message.content)
```

Run the judge asynchronously so it never slows the user's request, store the score on the trace, and chart the daily average. Periodically check the judge against human ratings; judges have biases too.

## Drift and user feedback

Quality changes even when your code does not.

- **Input drift** - users start asking about a new product or in a new language.
- **Data drift** - the knowledge base changes and retrieval returns different chunks.
- **Model drift** - a provider updates a model behind an alias. Pin dated model versions where you can.

Watch simple signals: topic distribution of queries, share of low-similarity retrievals, average answer length, refusal rate and judge scores. Pair them with explicit feedback (thumbs up or down, a "report" button) and implicit feedback (users rephrasing the same question, abandoning a session, or copying the answer). Feed flagged traces into your evaluation set.

## Defending against prompt injection

Monitoring tells you when something goes wrong; containment limits how bad it gets. Assume injection will sometimes succeed and design accordingly.

| Layer | Practice |
|---|---|
| Separate roles | Keep instructions in the system message; wrap untrusted content in clear delimiters and label it as data |
| Least privilege | Give the model only the tools and data scopes the task needs |
| Output checks | Validate structured outputs against a schema; block URLs, secrets or commands that should never appear |
| Approval | Require a human to confirm irreversible or external actions |
| Detection | Log and alert on known injection patterns and unusual tool-call sequences |

Delimiters and classifier-based detectors reduce risk but are bypassable; least privilege and approval are what actually bound the damage.

## Common mistakes

- Logging only final outputs, so you cannot tell whether a bad answer came from retrieval or generation.
- Trusting an LLM judge without ever calibrating it against human scores.
- Using an unpinned model alias and then being surprised by a quality shift.

## Practice

Thumbs-down rate doubles overnight but error rates are flat. Name two trace fields you would check first.

**Solution**

```text
1. Prompt and model version - did a deploy or provider update change them?
2. Retrieved document IDs and scores - did a re-index change what is retrieved?
```

## Key takeaways

- One trace per request, with prompt version and retrieved IDs, makes failures debuggable.
- Online LLM-judge evals on sampled traffic track quality continuously, if calibrated.
- Watch input, data and model drift alongside explicit and implicit user feedback.
- Treat prompt injection as inevitable and contain it with least privilege and approval.
