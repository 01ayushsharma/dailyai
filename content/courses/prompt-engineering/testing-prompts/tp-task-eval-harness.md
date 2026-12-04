## Goal

Build a small evaluation harness for a meeting-summary prompt. It runs two prompt versions over an eval set, applies code checks and an LLM judge, prints a per-version scorecard and a case-by-case comparison, and saves the results to a JSON file so you can compare future versions against them.

## Scenario

Your team uses a prompt that summarises meeting notes into a short update for people who missed the meeting. People have complained that summaries sometimes drop deadlines, invent decisions or run far too long. You have written a new version of the prompt and need evidence that it is better before switching.

## Starter code

Setup: `pip install "openai==1.*"`. Set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL`, `MODEL` and `JUDGE_MODEL` for other OpenAI-compatible providers). Save as `summary_evals.py`.

```python
# summary_evals.py
import json
import os
from datetime import datetime
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")
JUDGE_MODEL = os.environ.get("JUDGE_MODEL", "gpt-4o")

PROMPTS = {
    "v1": "Summarise these meeting notes.\n\n{notes}",
    "v2": "TODO: write a better prompt with task, constraints (max 60 words, keep dates/owners), and format",
}

CASES = [
    {
        "id": "launch",
        "notes": "Launch moved from 3 June to 17 June because QA found a payment bug. "
                 "Meera fixes the bug by 10 June. Marketing emails are paused until then.",
        "must_include": ["17 June", "Meera", "10 June"],
        "must_not_include": [],
    },
    {
        "id": "no-decision",
        "notes": "Long discussion about switching the office coffee supplier. Prices compared. "
                 "No decision; revisit next month.",
        "must_include": ["no decision"],
        "must_not_include": ["decided to switch", "will switch"],
    },
    {
        "id": "hiring",
        "notes": "Two backend roles approved. Arjun writes job descriptions by Friday. "
                 "Budget for the frontend role was rejected.",
        "must_include": ["Arjun", "Friday", "rejected"],
        "must_not_include": [],
    },
    # TODO: add at least three more cases: a very long set of notes, notes with several owners,
    # and notes in which someone suggests an idea that is NOT agreed.
]

RUBRIC = {
    "faithful": "Every statement is supported by the notes; nothing is invented or overstated.",
    "complete": "All decisions, owners and deadlines in the notes appear in the summary.",
    "useful": "Someone who missed the meeting knows what changed and who does what next.",
}


def summarise(template: str, notes: str) -> str:
    return client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": template.replace("{notes}", notes)}],
        temperature=0,
    ).choices[0].message.content.strip()


def code_checks(summary: str, case: dict) -> list[str]:
    # TODO: word limit (60), must_include (case-insensitive), must_not_include (case-insensitive)
    raise NotImplementedError


def judge(notes: str, summary: str) -> dict:
    # TODO: rubric judge returning {criterion: {"reason": str, "pass": bool}}; JSON mode; temperature 0;
    # raise if any criterion is missing
    raise NotImplementedError


def evaluate(version: str) -> dict:
    results = {}
    for case in CASES:
        summary = summarise(PROMPTS[version], case["notes"])
        problems = code_checks(summary, case)
        verdict = judge(case["notes"], summary)
        problems += [f"judge: {c} - {v['reason']}" for c, v in verdict.items() if not v["pass"]]
        results[case["id"]] = {"summary": summary, "problems": problems, "pass": not problems}
    return results


if __name__ == "__main__":
    all_results = {v: evaluate(v) for v in PROMPTS}
    # TODO: print a scorecard per version, then a case-by-case table marking fixed / REGRESSED / same,
    # then save all_results with a timestamp, model names and prompts to results/<timestamp>.json
```

## Steps

1. **Write `v2`.** Include the task, the audience (people who missed the meeting), constraints (at most 60 words; keep every date, owner and decision exactly; say "no decision" when nothing was decided; never present suggestions as decisions) and format (a sentence of context, then bullets for actions). Wrap the notes in `<notes>` tags.
2. **Add three or more cases** as described in the TODO, each with `must_include` and `must_not_include` lists.
3. **Implement `code_checks()`.** Count words with `len(summary.split())` and compare text case-insensitively.
4. **Implement `judge()`** using the pattern from the LLM-as-judge lesson: notes and summary in tags, criteria listed, a reason before each pass/fail, JSON mode, temperature 0, and a check that all three criteria are present.
5. **Finish `__main__`.** Print `v1: X/N passed` and `v2: Y/N passed`, then one line per case with fixed, REGRESSED or same, then save to `results/<YYYYMMDD-HHMMSS>.json` (create the folder if needed).
6. **Calibrate the judge.** For three cases, read the summary yourself and decide pass/fail for each criterion before looking at the judge's verdict. Note any disagreement and, if needed, sharpen the rubric wording.
7. **Decide.** Write a one-line decision at the top of the file: switch to v2 or not, based on the scorecard and regressions.

## Expected output

Details vary. The shape should be:

```text
v1: 1/6 passed
v2: 6/6 passed

Case-by-case:
  launch        v1 FAIL (82 words; judge: complete - omits Meera's 10 June deadline)  v2 pass  -> fixed
  no-decision   v1 FAIL (judge: faithful - implies a switch was agreed)                v2 pass  -> fixed
  hiring        v1 pass                                                                v2 pass  -> same
  ...
Saved results/20261204-101500.json
```

The saved JSON contains each version's prompt text, the model names, and per-case summaries and problems.

## Self-check

- [ ] Both versions run on the same cases, model and temperature.
- [ ] Code checks handle length and required or banned phrases; the judge handles faithfulness, completeness and usefulness.
- [ ] The judge gives a reason before each verdict, and missing criteria raise an error.
- [ ] Your cases include an undecided suggestion that must not appear as a decision.
- [ ] The comparison lists regressions explicitly, not only totals.
- [ ] Results are saved with prompts and model names so the run can be reproduced.
- [ ] You compared at least three judge verdicts with your own judgement.

## Stretch goal

Add a `--baseline results/<file>.json` option (use `argparse`). When given, compare the current v2 results with the saved ones and exit with code 1 if any case that passed in the baseline now fails. Expected result: running twice with no changes exits with code 0; deliberately weakening v2 (for example removing the "no decision" rule) makes the run exit with code 1 and name the regressed case.
