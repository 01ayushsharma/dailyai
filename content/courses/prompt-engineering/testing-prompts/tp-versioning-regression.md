## Why this matters

Prompts change all the time: a new rule here, a reworded instruction there, a model upgrade from the provider. Each change can silently break behaviour that used to work. If prompts live as strings scattered through code, you cannot tell which version produced a bad answer last Tuesday, or roll back quickly. Treating prompts like code, **versioned** and covered by **regression checks**, makes changes safe.

## The idea

**Versioning prompts**

- **Store prompts in files**, not inline strings: `prompts/support_reply/v3.txt`, or one YAML/JSON file per prompt with fields for the text, model and settings.
- **Give each version an id** and never edit a released version in place. A change creates `v4`.
- **Keep prompt, model and settings together.** The same text behaves differently on another model or temperature, so a "version" is the whole bundle.
- **Pin model versions** where your provider allows it (a dated model name instead of an alias that silently updates), and record them.
- **Log the version** with every call: prompt id, version, model. When someone reports a bad answer, you know exactly what produced it.
- **Write a short changelog**: what changed and why, and the eval result.

**Regression checks**

A **regression** is something that used to work and now does not. A **regression suite** is your eval set run automatically whenever a prompt, model or setting changes, with a pass/fail threshold:

```text
change prompt/model -> run eval suite -> compare with last released version
                                            |-> critical cases all pass + score >= threshold -> ok to release
                                            |-> otherwise -> block, read failures
```

Practical rules:

- Mark some cases **critical** (safety, money, legal). These must always pass.
- Set an overall threshold just below the current score (for example 90% if you are at 93%), so normal noise does not block every change, but real drops do.
- Run the suite with **pytest** so it fits into the same test command and CI pipeline as your code.
- Re-run the suite when the **provider updates a model**, even if you changed nothing.
- Model calls cost money and time, so keep the regression suite small and focused; run larger evals less often.

## Example

A prompt registry with versioned files and a pytest regression suite. Folder layout:

```text
prompts/
  ticket_router/
    v1.json
    v2.json
evals/
  router.jsonl
prompt_registry.py
test_router_regression.py
```

`prompts/ticket_router/v2.json`:

```json
{
  "id": "ticket_router",
  "version": "v2",
  "model": "gpt-4o-mini-2024-07-18",
  "temperature": 0,
  "system": "Route the support ticket to one team: billing, delivery, print-quality or account. If it mentions two topics, choose the team that must act first. If the ticket is empty or unclear, reply unknown. Reply with the label only.",
  "changelog": "v2: added the two-topics rule and the unknown label. Eval 6/6 (v1: 4/6)."
}
```

`prompt_registry.py`:

```python
import json
import logging
import os
from pathlib import Path
from openai import OpenAI

client = OpenAI()
log = logging.getLogger("prompts")
ACTIVE = {"ticket_router": os.environ.get("TICKET_ROUTER_VERSION", "v2")}


def load_prompt(prompt_id: str, version: str | None = None) -> dict:
    version = version or ACTIVE[prompt_id]
    return json.loads(Path(f"prompts/{prompt_id}/{version}.json").read_text(encoding="utf-8"))


def run(prompt_id: str, user_text: str, version: str | None = None) -> str:
    p = load_prompt(prompt_id, version)
    model = os.environ.get("MODEL", p["model"])  # allow override for other providers
    reply = client.chat.completions.create(
        model=model,
        messages=[{"role": "system", "content": p["system"]}, {"role": "user", "content": user_text or "(empty)"}],
        temperature=p["temperature"],
        max_tokens=5,
    ).choices[0].message.content.strip().lower()
    log.info("prompt=%s version=%s model=%s", prompt_id, p["version"], model)
    return reply
```

`test_router_regression.py` (setup: `pip install "pytest==8.*"`):

```python
import json
import pytest
from prompt_registry import run

CASES = [json.loads(line) for line in open("evals/router.jsonl", encoding="utf-8") if line.strip()]
CRITICAL = [c for c in CASES if "critical" in c["tags"]]
THRESHOLD = 0.9


@pytest.mark.parametrize("case", CRITICAL, ids=[c["id"] for c in CRITICAL])
def test_critical_cases(case):
    assert run("ticket_router", case["input"]) == case["expect"]["equals"]


def test_overall_pass_rate():
    passed = sum(run("ticket_router", c["input"]) == c["expect"]["equals"] for c in CASES)
    rate = passed / len(CASES)
    assert rate >= THRESHOLD, f"pass rate {rate:.0%} below {THRESHOLD:.0%}"
```

Tag two cases in `router.jsonl` as `critical` (for example the billing double-charge case), then run:

```bash
pytest -q test_router_regression.py
```

Expected output when everything holds:

```text
...                                                                    [100%]
3 passed in 6.21s
```

To test a candidate version, run `TICKET_ROUTER_VERSION=v3 pytest -q` (in PowerShell: `$env:TICKET_ROUTER_VERSION="v3"; pytest -q`). If it fails, the output names the critical case or shows the dropped pass rate, and production keeps using v2 until v3 passes.

## Common mistakes

- **Editing the live prompt in place.** You lose the ability to compare or roll back. Create a new version.
- **Versioning text but not model and settings.** The same words on a new model are a new version.
- **Using floating model aliases without noticing.** A provider update can change behaviour overnight; pin and re-test.
- **Thresholds set exactly at today's score.** Normal variation then fails every run. Leave a small margin, but keep critical cases strict.
- **Not logging the version per call.** Bug reports become impossible to trace.

## Try it

Create `prompts/ticket_router/v3.json` that removes the two-topics rule from the system text. Run the regression suite against v3.

Expected result: if `t5` (the blurry-photos refund case) is tagged critical, `test_critical_cases[t5]` fails; otherwise the pass-rate test may drop below the threshold. Either way, the suite catches the regression before release. Restore by keeping `ACTIVE` on v2.

## Recap

- Store prompts as versioned files bundling text, model and settings; never edit released versions.
- Pin model versions and log prompt id, version and model on every call.
- Run the eval set as a regression suite on every prompt or model change.
- Critical cases must always pass; overall thresholds leave a small margin for noise.
- Use pytest so prompt checks run alongside your normal tests.
