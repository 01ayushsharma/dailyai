# Project Overview: Fine-tune a Small LLM with LoRA

**Goal:** fine-tune a small open instruct model (1-3B parameters) with **LoRA** on a free Colab T4 GPU so that it performs one narrow task - *support-ticket triage to JSON* - better than the same model with a good prompt, and prove it with an honest evaluation.

Given a ticket such as "Paid twice for order 4471, need one refunded ASAP", the model must return exactly:

```text
{"category": "billing", "urgency": "high", "summary": "Customer charged twice for one order, wants a refund"}
```

The interesting engineering is not the training call. It is building a dataset you can trust, measuring baselines *before* training, keeping a sealed test set, and being able to explain every number you report.

## What you will build
- A balanced synthetic dataset generated with a strong LLM, a 100-ticket human review that estimates label quality, and a leak-checked 80/10/10 split.
- Baselines: the untuned model zero-shot and with a few-shot prompt.
- A LoRA training script using Hugging Face `transformers` `Trainer` and `peft`, with the loss computed on the answer tokens only, early stopping on validation loss, and an optional QLoRA variant.
- An evaluation script reporting JSON validity, category accuracy, macro-F1, urgency accuracy and throughput for every system.
- A merged model served from a small FastAPI endpoint, plus a model card and a script to publish the adapter.

## What you will learn
- Building and cleaning an instruction dataset
- What LoRA trains (and what it leaves frozen), and how rank, alpha and target modules matter
- Training with `transformers` + `peft` on a single small GPU
- Evaluating tuned versus base models honestly
- Merging and serving an adapter

## Architecture
<figure class="diagram">
<svg viewBox="0 0 760 280" role="img" aria-labelledby="pjlora-t pjlora-d">
<title id="pjlora-t">LoRA fine-tuning project pipeline</title><desc id="pjlora-d">Data stage: an LLM generates tickets with balanced labels, a sample of 100 is reviewed by hand, the data is de-duplicated and split 80/10/10 with the test split sealed, and zero-shot and few-shot baselines are measured. Model stage: LoRA adapters are trained on the frozen base model using the train and validation splits, the tuned model is evaluated on the same sealed test set against the baseline scores, the adapter is merged into the base weights, and the model is served behind a FastAPI endpoint.</desc>
<defs><marker id="ah-pj-lora-finetune" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="28">1. DATA</text>
<rect class="d-box" x="30" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="102" y="67">Generate tickets</text><text class="d-sub" x="102" y="84">LLM, balanced labels</text>
<rect class="d-box" x="215" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="287" y="67">Review labels</text><text class="d-sub" x="287" y="84">check 100 by hand</text>
<rect class="d-box good" x="400" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="472" y="67">Dedupe + split</text><text class="d-sub" x="472" y="84">80/10/10, seal test</text>
<rect class="d-box alt" x="585" y="42" width="145" height="58" rx="10"/><text class="d-txt" x="657" y="67">Baselines</text><text class="d-sub" x="657" y="84">zero-shot + few-shot</text>
<path class="d-line" d="M175 71H213" marker-end="url(#ah-pj-lora-finetune)"/><path class="d-line" d="M360 71H398" marker-end="url(#ah-pj-lora-finetune)"/><path class="d-line" d="M545 71H583" marker-end="url(#ah-pj-lora-finetune)"/>
<path class="d-line dash" d="M472 100V146H160V198" marker-end="url(#ah-pj-lora-finetune)"/><text class="d-sub" x="316" y="140">train + val splits</text>
<path class="d-line dash" d="M657 100V166H300V198" marker-end="url(#ah-pj-lora-finetune)"/><text class="d-sub" x="478" y="160">scores to beat</text>
<text class="d-label" x="30" y="186">2. MODEL</text>
<rect class="d-box alt" x="30" y="200" width="145" height="58" rx="10"/><text class="d-txt" x="102" y="225">LoRA training</text><text class="d-sub" x="102" y="242">frozen base + adapters</text>
<rect class="d-box warn" x="215" y="200" width="145" height="58" rx="10"/><text class="d-txt" x="287" y="225">Evaluate</text><text class="d-sub" x="287" y="242">same sealed test set</text>
<rect class="d-box" x="400" y="200" width="145" height="58" rx="10"/><text class="d-txt" x="472" y="225">Merge adapter</text><text class="d-sub" x="472" y="242">merge_and_unload()</text>
<rect class="d-box good" x="585" y="200" width="145" height="58" rx="10"/><text class="d-txt" x="657" y="225">Serve</text><text class="d-sub" x="657" y="242">FastAPI /triage</text>
<path class="d-line" d="M175 229H213" marker-end="url(#ah-pj-lora-finetune)"/><path class="d-line" d="M360 229H398" marker-end="url(#ah-pj-lora-finetune)"/><path class="d-line" d="M545 229H583" marker-end="url(#ah-pj-lora-finetune)"/>
</svg>
<figcaption>Data quality and baselines come first; the tuned model must beat the baseline scores on the same sealed test set before it is merged and served.</figcaption>
</figure>

**LoRA in one paragraph.** A full fine-tune updates every weight matrix W. LoRA freezes W and learns a low-rank update: two small matrices A and B so the layer computes W·x + (alpha/r)·B·A·x, where r (the rank) is small, such as 16. B starts at zero, so training begins exactly at the base model. For a 1.5B model this trains roughly 1% of the parameters, which is why it fits on a free T4 with 16 GB of memory, and the result is a small adapter file you can load on top of the base model or merge into it. **QLoRA** additionally stores the frozen base weights in 4-bit to save more memory; here it is an optional variant.

## Tech stack
| Part | Choice |
|---|---|
| Base model | A small instruct model with a chat template; the code defaults to `Qwen/Qwen2.5-1.5B-Instruct` (Apache-2.0, not gated) - change `MODEL_ID` to use another |
| Training | Hugging Face `transformers` (`Trainer`, `TrainingArguments`) + `peft` (`LoraConfig`, `get_peft_model`) + `datasets` |
| Data generation | Any strong chat model via the official `openai` SDK |
| Hardware | Google Colab T4 (16 GB) or any CUDA GPU; CPU works only for tiny smoke tests |
| Serving | FastAPI + `transformers` generate (vLLM or Ollama as options) |

## Prerequisites
- Python 3.11+, comfort with PyTorch tensors at a basic level, and the idea of training/validation/test splits.
- A Google account for Colab (free GPU availability varies) or your own CUDA GPU.
- An API key for a strong chat model to generate the dataset - or your own anonymized tickets, used with permission.
- A Hugging Face account if you want to publish the adapter.
- Check the terms of the provider whose model generates your data: some restrict using outputs to train other models.

## Folder layout
```text
lora-triage/
  requirements.txt
  common.py            # labels, prompt format, JSON parsing, metrics, JSONL helpers
  make_dataset.py      # LLM-generated tickets -> data/raw.jsonl
  review_sample.py     # 100-ticket human review and label-accuracy estimate
  split_dataset.py     # de-duplication, leakage check, 80/10/10 split
  evaluate.py          # zero-shot, few-shot or tuned model on the sealed test set
  train_lora.py        # LoRA training (optional --qlora)
  merge_adapter.py     # merge the adapter into the base weights
  serve.py             # FastAPI endpoint for the merged model
  publish.py           # upload adapter + model card to the Hugging Face Hub
  MODEL_CARD.md
  data/                # raw.jsonl, review.csv, train/val/test.jsonl
  out/                 # checkpoints, adapter, merged model, eval_results.jsonl
```

## Definition of done
- Test-set JSON validity, category accuracy, macro-F1 and urgency accuracy reported for **base zero-shot vs base few-shot vs tuned**, all on the same sealed test set.
- A label-quality estimate from your human review, reported next to the results (a model cannot be more trustworthy than its labels).
- The adapter published to the Hugging Face Hub with a complete model card.
- A tiny demo endpoint calling the tuned model.

# Step-by-Step Build

Do Steps 1-3 on your laptop (they only need Python and an API key). Steps 4-7 need a GPU: upload the project folder, including `data/`, to Colab (Runtime - Change runtime type - T4 GPU), run `!pip install -r requirements.txt` in a cell, then run the scripts with `!python script.py`. Save `out/` to Google Drive regularly - free sessions can disconnect.

## Step 1 - Set up the project and shared helpers
```bash
mkdir lora-triage
cd lora-triage
python -m venv .venv
# macOS / Linux:
source .venv/bin/activate
# Windows PowerShell (instead of the line above):
# .venv\Scripts\Activate.ps1
```

`requirements.txt` (transformers is pinned below 5.0 because argument names change between major versions):

```text
torch>=2.1
transformers>=4.45,<5.0
peft>=0.12
datasets>=2.19
accelerate>=0.30
openai>=1.30
fastapi>=0.110
uvicorn>=0.29
pydantic>=2.6
```

```bash
pip install -r requirements.txt
mkdir data out
```

Set your key for dataset generation (placeholder values; in Colab use `%env OPENAI_API_KEY=...` in a cell, or better, Colab's secrets panel):

```bash
export OPENAI_API_KEY="replace-with-your-key"
export OPENAI_MODEL="gpt-4o-mini"   # example only - use a strong model you can access
```

`common.py` keeps the task definition in one place, so the training data, the baselines and the server all use the identical prompt format:

```python
"""Shared pieces: labels, the prompt format, robust JSON parsing, metrics and JSONL helpers."""
import json
import re

CATEGORIES = ["billing", "delivery", "technical", "account", "refund", "other"]
URGENCIES = ["low", "medium", "high"]

INSTRUCTION = (
    "Classify the customer support ticket. Reply with JSON only, in exactly this form: "
    '{"category": one of ' + json.dumps(CATEGORIES) + ', "urgency": one of ' + json.dumps(URGENCIES)
    + ', "summary": "at most 15 words"}'
)


def target_json(row: dict) -> str:
    return json.dumps({"category": row["category"], "urgency": row["urgency"], "summary": row["summary"]},
                      ensure_ascii=False)


def build_messages(ticket: str, examples: list[dict] | None = None) -> list[dict]:
    """Chat messages for one ticket. Few-shot `examples` are only used for the prompted baseline."""
    messages = [{"role": "system", "content": INSTRUCTION}]
    for ex in examples or []:
        messages.append({"role": "user", "content": ex["ticket"]})
        messages.append({"role": "assistant", "content": target_json(ex)})
    messages.append({"role": "user", "content": ticket})
    return messages


def parse_output(text: str) -> dict | None:
    """The predicted labels, or None if the output is not JSON with valid labels."""
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if not match:
        return None
    try:
        data = json.loads(match.group())
    except json.JSONDecodeError:
        return None
    if data.get("category") not in CATEGORIES or data.get("urgency") not in URGENCIES:
        return None
    return data if isinstance(data.get("summary"), str) else None


def macro_f1(gold: list[str], pred: list[str | None], labels: list[str]) -> float:
    """Average of per-class F1, so rare classes count as much as common ones."""
    scores = []
    for label in labels:
        tp = sum(g == label and p == label for g, p in zip(gold, pred))
        fp = sum(g != label and p == label for g, p in zip(gold, pred))
        fn = sum(g == label and p != label for g, p in zip(gold, pred))
        precision = tp / (tp + fp) if tp + fp else 0.0
        recall = tp / (tp + fn) if tp + fn else 0.0
        scores.append(2 * precision * recall / (precision + recall) if precision + recall else 0.0)
    return sum(scores) / len(scores)


def read_jsonl(path: str) -> list[dict]:
    with open(path, encoding="utf-8") as f:
        return [json.loads(line) for line in f if line.strip()]


def write_jsonl(path: str, rows: list[dict]) -> None:
    with open(path, "w", encoding="utf-8") as f:
        for row in rows:
            f.write(json.dumps(row, ensure_ascii=False) + "\n")
```

```bash
python -c "from common import INSTRUCTION, parse_output; print(INSTRUCTION); print(parse_output('{\"category\": \"refund\", \"urgency\": \"high\", \"summary\": \"wants money back\"}'))"
```

**Expected output** (in PowerShell, put the second command in a small script if the nested quotes give you trouble):

```text
Classify the customer support ticket. Reply with JSON only, in exactly this form: {"category": one of ["billing", "delivery", "technical", "account", "refund", "other"], "urgency": one of ["low", "medium", "high"], "summary": "at most 15 words"}
{'category': 'refund', 'urgency': 'high', 'summary': 'wants money back'}
```

## Step 2 - Create the dataset
Generating tickets *conditioned on a label* gives you balanced classes: 6 categories x 3 urgencies = 18 cells, 56 tickets each, about 1,000 in total. Rotating personas and asking for typos, Hinglish and varied length makes the data less uniform than one big request would. The labels still come from the generator, so Step 3 checks how often they are actually right.

Create `make_dataset.py`:

```python
"""Generate synthetic support tickets with an LLM, balanced across category x urgency.

Usage: python make_dataset.py --per-cell 56     (18 cells x 56 = 1,008 tickets)
"""
import argparse
import itertools
import json
import os
import random
import re
from pathlib import Path

from openai import OpenAI

from common import CATEGORIES, URGENCIES, write_jsonl

# Example default only: set OPENAI_MODEL to a strong chat model your account can use.
MODEL = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
PERSONAS = ["a first-time online shopper", "a small-business owner", "a college student", "a busy parent",
            "a senior citizen", "a software developer", "a frequent traveller", "an angry long-time customer"]

PROMPT = """Write {n} realistic, varied customer support tickets for an Indian online electronics and lifestyle store.
Every ticket must clearly belong to category "{category}" and have urgency "{urgency}".
Urgency guide: high = money lost, safety issue, account locked or a deadline today; medium = needs action within days;
low = a question or minor annoyance.
Vary length (1-5 sentences), tone and writing quality (include some typos and some Hinglish), products and details.
Write as {persona}. Never include real names, phone numbers, emails or card numbers.
Return only a JSON list of objects with keys "ticket" and "summary" (summary: at most 15 words)."""


def generate(client: OpenAI, category: str, urgency: str, n: int, rng: random.Random) -> list[dict]:
    resp = client.chat.completions.create(
        model=MODEL, temperature=1.0,
        messages=[{"role": "user", "content": PROMPT.format(
            n=n, category=category, urgency=urgency, persona=rng.choice(PERSONAS))}],
    )
    text = resp.choices[0].message.content or ""
    match = re.search(r"\[.*\]", text, re.DOTALL)
    try:
        items = json.loads(match.group()) if match else []
    except json.JSONDecodeError:
        items = []
    return [
        {"ticket": str(i["ticket"]).strip(), "category": category, "urgency": urgency,
         "summary": str(i["summary"]).strip()}
        for i in items if isinstance(i, dict) and i.get("ticket") and i.get("summary")
    ]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--per-cell", type=int, default=56, help="tickets per (category, urgency) pair")
    parser.add_argument("--batch", type=int, default=8, help="tickets per API call")
    parser.add_argument("--out", default="data/raw.jsonl")
    args = parser.parse_args()
    rng = random.Random(0)
    client = OpenAI()
    rows = []
    for category, urgency in itertools.product(CATEGORIES, URGENCIES):
        cell, calls = [], 0
        while len(cell) < args.per_cell and calls < 3 * (args.per_cell // args.batch + 1):
            calls += 1
            cell += generate(client, category, urgency, min(args.batch, args.per_cell - len(cell)), rng)
        rows += cell[: args.per_cell]
        print(f"{category:<10} {urgency:<7} {len(cell[: args.per_cell]):>3} tickets  ({calls} calls)")
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    write_jsonl(args.out, rows)
    print(f"wrote {len(rows)} tickets to {args.out}")


if __name__ == "__main__":
    main()
```

```bash
python make_dataset.py --per-cell 56
```

**Expected output** (sample - the number of calls varies; check your provider's pricing before running):

```text
billing    low      56 tickets  (7 calls)
billing    medium   56 tickets  (7 calls)
billing    high     56 tickets  (8 calls)
(15 more lines)
wrote 1008 tickets to data/raw.jsonl
```

Open `data/raw.jsonl` and read 20 tickets before going further. If they all start the same way or sound alike, improve the prompt now - diversity is the main weakness of synthetic data.

## Step 3 - Review the labels and split the data
**Human review.** Sample 100 tickets, mark each label as correct or not, and turn that into an estimate of label accuracy. This number caps what your model can honestly claim: a model that matches noisy labels perfectly is still wrong wherever the labels are. Create `review_sample.py`:

```python
"""Human review: export 100 tickets to a CSV, mark each label correct (y) or not (n), then score.

Usage:
    python review_sample.py export     # writes data/review.csv
    python review_sample.py score      # after you filled the 'correct' column
"""
import csv
import math
import random
import sys

from common import read_jsonl

RAW, SHEET = "data/raw.jsonl", "data/review.csv"


def export(n: int = 100) -> None:
    rows = read_jsonl(RAW)
    sample = random.Random(1).sample(rows, min(n, len(rows)))
    with open(SHEET, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["ticket", "category", "urgency", "summary", "correct", "note"])
        writer.writeheader()
        for row in sample:
            writer.writerow({**row, "correct": "", "note": ""})
    print(f"wrote {len(sample)} rows to {SHEET} - fill the 'correct' column with y or n")


def score() -> None:
    with open(SHEET, newline="", encoding="utf-8") as f:
        marks = [row["correct"].strip().lower() for row in csv.DictReader(f)]
    done = [m for m in marks if m in ("y", "n")]
    if not done:
        sys.exit("no rows marked yet")
    p = sum(m == "y" for m in done) / len(done)
    margin = 1.96 * math.sqrt(p * (1 - p) / len(done))  # rough 95% interval (normal approximation)
    print(f"reviewed {len(done)} of {len(marks)}: estimated label accuracy {p:.0%} (roughly +/- {margin:.0%})")


if __name__ == "__main__":
    {"export": export, "score": score}[sys.argv[1] if len(sys.argv) > 1 else "export"]()
```

Use the `note` column to record *why* a label is wrong. If one pattern dominates (say, "medium" and "high" urgency are confused), fix the generation prompt and regenerate that part rather than training on it.

**Split.** Remove exact duplicates, split 80/10/10 with a fixed seed, and drop test tickets that are near-duplicates of training tickets (otherwise the test measures memorisation). The script prints a fingerprint of `test.jsonl`; write it down - if it ever changes, earlier results are no longer comparable. From now on, the test set is **sealed**: no prompt tuning, no hyperparameter choices and no few-shot examples may come from it. Create `split_dataset.py`:

```python
"""De-duplicate, split 80/10/10 and drop test tickets that nearly duplicate training tickets."""
import hashlib
import random
import re
from collections import Counter
from pathlib import Path

from common import read_jsonl, write_jsonl


def key(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", text.lower()).strip()


def near_duplicate(ticket: str, train_sets: list[set], threshold: float = 0.8) -> bool:
    words = set(key(ticket).split())
    return any(len(words & s) / max(1, len(words | s)) >= threshold for s in train_sets)


def main() -> None:
    rows = read_jsonl("data/raw.jsonl")
    seen, unique = set(), []
    for row in rows:
        k = key(row["ticket"])
        if k and k not in seen:
            seen.add(k)
            unique.append(row)
    print(f"raw: {len(rows)}  unique: {len(unique)}  exact duplicates removed: {len(rows) - len(unique)}")

    random.Random(42).shuffle(unique)
    n = len(unique)
    train, val, test = unique[: int(0.8 * n)], unique[int(0.8 * n): int(0.9 * n)], unique[int(0.9 * n):]
    train_sets = [set(key(r["ticket"]).split()) for r in train]
    clean_test = [r for r in test if not near_duplicate(r["ticket"], train_sets)]
    print(f"near-duplicates of training tickets dropped from test: {len(test) - len(clean_test)}")

    for name, part in (("train", train), ("val", val), ("test", clean_test)):
        write_jsonl(f"data/{name}.jsonl", part)
        counts = Counter(r["category"] for r in part)
        print(f"{name:<5} {len(part):>4}  {dict(sorted(counts.items()))}")
    digest = hashlib.sha256(Path("data/test.jsonl").read_bytes()).hexdigest()[:16]
    print(f"test.jsonl fingerprint: {digest} (record it; the test set is now sealed)")


if __name__ == "__main__":
    main()
```

```bash
python review_sample.py export
python review_sample.py score
python split_dataset.py
```

**Expected output** (format only - fill in your own numbers; the second line appears after you marked the CSV):

```text
wrote 100 rows to data/review.csv - fill the 'correct' column with y or n
reviewed 100 of 100: estimated label accuracy [X%] (roughly +/- [Y%])
raw: 1008  unique: [n]  exact duplicates removed: [n]
near-duplicates of training tickets dropped from test: [n]
train  [n]  {'account': [n], 'billing': [n], 'delivery': [n], 'other': [n], 'refund': [n], 'technical': [n]}
val    [n]  {'account': [n], 'billing': [n], 'delivery': [n], 'other': [n], 'refund': [n], 'technical': [n]}
test   [n]  {'account': [n], 'billing': [n], 'delivery': [n], 'other': [n], 'refund': [n], 'technical': [n]}
test.jsonl fingerprint: [16 hex characters] (record it; the test set is now sealed)
```

Open the CSV in a spreadsheet tool that respects UTF-8 (LibreOffice or Google Sheets); some versions of Excel garble non-ASCII text in CSV files.

## Step 4 - Baselines first
Before training anything, measure what the untuned model can do. `evaluate.py` runs one system over the sealed test set with greedy decoding and reports:

- **JSON validity** - share of outputs that parse and use valid labels (invalid outputs count as wrong in every accuracy below);
- **category accuracy** and **category macro-F1** (macro-F1 stops a model from looking good by ignoring a rare class);
- **urgency accuracy**;
- **throughput** - generated tokens per second and seconds per ticket on your hardware.

The few-shot baseline takes its three examples from the *training* split, one per category. That is your strongest no-training competitor - the number fine-tuning must beat. Every run is appended to `out/eval_results.jsonl`.

```python
"""Evaluate base zero-shot, base few-shot or the tuned model on the sealed test set.

Usage:
    python evaluate.py --mode zero-shot
    python evaluate.py --mode few-shot
    python evaluate.py --mode tuned --adapter out/adapter
    python evaluate.py --mode tuned --merged out/merged
"""
import argparse
import json
import os
import time

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

from common import CATEGORIES, build_messages, macro_f1, parse_output, read_jsonl

# Example default only: any small instruct model with a chat template works.
MODEL_ID = os.environ.get("MODEL_ID", "Qwen/Qwen2.5-1.5B-Instruct")


def load(adapter: str | None, merged: str | None):
    device = "cuda" if torch.cuda.is_available() else "cpu"
    dtype = torch.float16 if device == "cuda" else torch.float32
    path = merged or MODEL_ID
    tokenizer = AutoTokenizer.from_pretrained(path)
    model = AutoModelForCausalLM.from_pretrained(path, torch_dtype=dtype).to(device)
    if adapter:
        from peft import PeftModel
        model = PeftModel.from_pretrained(model, adapter)
    model.eval()
    return tokenizer, model, device


def generate(tokenizer, model, device: str, messages: list[dict], max_new_tokens: int = 96) -> tuple[str, int]:
    prompt = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
    inputs = tokenizer(prompt, return_tensors="pt", add_special_tokens=False).to(device)
    pad_id = tokenizer.pad_token_id if tokenizer.pad_token_id is not None else tokenizer.eos_token_id
    with torch.no_grad():
        out = model.generate(**inputs, max_new_tokens=max_new_tokens, do_sample=False, pad_token_id=pad_id)
    new_tokens = out[0][inputs["input_ids"].shape[1]:]
    return tokenizer.decode(new_tokens, skip_special_tokens=True), len(new_tokens)


def pick_shots(train: list[dict], k: int = 3) -> list[dict]:
    shots, seen = [], set()
    for row in train:
        if row["category"] not in seen:
            shots.append(row)
            seen.add(row["category"])
        if len(shots) == k:
            break
    return shots


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["zero-shot", "few-shot", "tuned"], required=True)
    parser.add_argument("--adapter")
    parser.add_argument("--merged")
    parser.add_argument("--limit", type=int, default=0, help="only the first N test tickets (smoke test)")
    args = parser.parse_args()
    if args.mode == "tuned" and not (args.adapter or args.merged):
        parser.error("--mode tuned needs --adapter or --merged")

    test = read_jsonl("data/test.jsonl")
    test = test[: args.limit] if args.limit else test
    shots = pick_shots(read_jsonl("data/train.jsonl")) if args.mode == "few-shot" else None  # never from test
    tokenizer, model, device = load(args.adapter, args.merged)

    preds, generated, start = [], 0, time.perf_counter()
    for row in test:
        text, n_tokens = generate(tokenizer, model, device, build_messages(row["ticket"], shots))
        generated += n_tokens
        preds.append(parse_output(text))
    seconds = time.perf_counter() - start

    gold_cat, gold_urg = [r["category"] for r in test], [r["urgency"] for r in test]
    pred_cat = [p["category"] if p else None for p in preds]
    pred_urg = [p["urgency"] if p else None for p in preds]
    n = len(test)
    report = {
        "mode": args.mode, "model": args.merged or MODEL_ID, "adapter": args.adapter, "n": n,
        "json_valid": round(sum(p is not None for p in preds) / n, 4),
        "category_accuracy": round(sum(g == p for g, p in zip(gold_cat, pred_cat)) / n, 4),
        "category_macro_f1": round(macro_f1(gold_cat, pred_cat, CATEGORIES), 4),
        "urgency_accuracy": round(sum(g == p for g, p in zip(gold_urg, pred_urg)) / n, 4),
        "tokens_per_second": round(generated / seconds, 1),
        "seconds_per_ticket": round(seconds / n, 3),
    }
    print(json.dumps(report, indent=2))
    os.makedirs("out", exist_ok=True)
    with open("out/eval_results.jsonl", "a", encoding="utf-8") as f:
        f.write(json.dumps(report) + "\n")


if __name__ == "__main__":
    main()
```

```bash
python evaluate.py --mode zero-shot --limit 5
python evaluate.py --mode zero-shot
python evaluate.py --mode few-shot
```

The `--limit 5` run is a quick smoke test (the first run also downloads the model, about 3 GB). **Expected output** (format only - these are the numbers you must beat, so record them):

```text
{
  "mode": "few-shot",
  "model": "Qwen/Qwen2.5-1.5B-Instruct",
  "adapter": null,
  "n": [n],
  "json_valid": [0.xx],
  "category_accuracy": [0.xx],
  "category_macro_f1": [0.xx],
  "urgency_accuracy": [0.xx],
  "tokens_per_second": [n],
  "seconds_per_ticket": [n]
}
```

Read 20 of the baseline's mistakes. If the few-shot model is already good enough for your use case, the honest conclusion is "don't fine-tune" - that is a valid and interview-worthy result.

## Step 5 - Train the LoRA adapter
Key choices in `train_lora.py`:

- **Loss on the answer only.** Each example is the chat prompt (system instruction + ticket) followed by the JSON answer and an end-of-sequence token. Prompt tokens get the label `-100`, which the loss ignores, so the model learns to *produce the answer* rather than to model tickets. The EOS token teaches it to stop after the JSON. (The simpler `DataCollatorForLanguageModeling(tokenizer, mlm=False)` trains on every token instead, and if the pad token equals the EOS token it masks the EOS too, so the model never learns to stop - one reason this guide uses a small custom collator.)
- **LoRA config.** `r=16`, `lora_alpha=32` (alpha/r = 2 scales the update), dropout 0.05, applied to `"all-linear"` layers (attention and MLP projections). Fewer target modules (attention only) train fewer parameters; try both in your experiments.
- **T4-friendly training.** The base model is loaded in float16; the trainable LoRA weights are cast to float32 so fp16 mixed precision works (T4 GPUs do not support bf16). Gradient checkpointing trades compute for memory. Effective batch size is 4 x 4 = 16.
- **Early stopping.** Validation loss is checked every 25 steps; training stops after 3 checks without improvement and the best checkpoint is restored.
- **`label_names=["labels"]`.** A PEFT model hides the base model's `forward()` signature, so the Trainer is told explicitly which input holds the labels - without it, evaluation may not report `eval_loss`.

```python
"""LoRA fine-tuning with transformers Trainer + peft. The loss covers the JSON answer tokens only.

Usage: python train_lora.py               (add --qlora for the optional 4-bit variant; CUDA only)
"""
import argparse
import os

import torch
from datasets import load_dataset
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, AutoTokenizer, EarlyStoppingCallback, Trainer, TrainingArguments

from common import build_messages, target_json

MODEL_ID = os.environ.get("MODEL_ID", "Qwen/Qwen2.5-1.5B-Instruct")
MAX_LEN = 512


def tokenize(row: dict, tokenizer) -> dict:
    """Prompt tokens get label -100 (ignored by the loss); only the JSON answer and EOS are learned."""
    prompt = tokenizer.apply_chat_template(build_messages(row["ticket"]), tokenize=False, add_generation_prompt=True)
    prompt_ids = tokenizer(prompt, add_special_tokens=False)["input_ids"]
    answer_ids = tokenizer(target_json(row), add_special_tokens=False)["input_ids"] + [tokenizer.eos_token_id]
    input_ids = (prompt_ids + answer_ids)[:MAX_LEN]
    labels = ([-100] * len(prompt_ids) + answer_ids)[:MAX_LEN]
    return {"input_ids": input_ids, "attention_mask": [1] * len(input_ids), "labels": labels}


def make_collator(pad_id: int):
    """Right-pad a batch: pad tokens are masked in attention and ignored by the loss."""
    def collate(batch: list[dict]) -> dict:
        width = max(len(x["input_ids"]) for x in batch)

        def pad(seq: list[int], value: int) -> list[int]:
            return seq + [value] * (width - len(seq))

        return {
            "input_ids": torch.tensor([pad(x["input_ids"], pad_id) for x in batch]),
            "attention_mask": torch.tensor([pad(x["attention_mask"], 0) for x in batch]),
            "labels": torch.tensor([pad(x["labels"], -100) for x in batch]),
        }
    return collate


def load_base(qlora: bool, use_cuda: bool):
    if qlora:  # optional variant: frozen base weights stored in 4-bit (needs CUDA and bitsandbytes)
        from peft import prepare_model_for_kbit_training
        from transformers import BitsAndBytesConfig
        bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                                 bnb_4bit_compute_dtype=torch.float16, bnb_4bit_use_double_quant=True)
        model = AutoModelForCausalLM.from_pretrained(MODEL_ID, quantization_config=bnb, device_map={"": 0})
        return prepare_model_for_kbit_training(model)
    model = AutoModelForCausalLM.from_pretrained(MODEL_ID, torch_dtype=torch.float16 if use_cuda else torch.float32)
    model = model.to("cuda" if use_cuda else "cpu")
    model.gradient_checkpointing_enable(gradient_checkpointing_kwargs={"use_reentrant": False})
    model.enable_input_require_grads()
    return model


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--epochs", type=float, default=3)
    parser.add_argument("--lr", type=float, default=2e-4)
    parser.add_argument("--rank", type=int, default=16)
    parser.add_argument("--qlora", action="store_true")
    parser.add_argument("--out", default="out")
    args = parser.parse_args()
    use_cuda = torch.cuda.is_available()

    tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
    if tokenizer.pad_token is None:
        tokenizer.pad_token = tokenizer.eos_token
    model = load_base(args.qlora, use_cuda)
    model.config.use_cache = False  # the generation cache is useless during training

    lora = LoraConfig(r=args.rank, lora_alpha=2 * args.rank, lora_dropout=0.05,
                      target_modules="all-linear", task_type="CAUSAL_LM")
    model = get_peft_model(model, lora)
    for param in model.parameters():  # trainable LoRA weights in fp32 for stable fp16 mixed precision
        if param.requires_grad:
            param.data = param.data.float()
    model.print_trainable_parameters()

    data = load_dataset("json", data_files={"train": "data/train.jsonl", "validation": "data/val.jsonl"})
    data = data.map(tokenize, fn_kwargs={"tokenizer": tokenizer}, remove_columns=data["train"].column_names)

    training_args = TrainingArguments(
        output_dir=f"{args.out}/checkpoints",
        num_train_epochs=args.epochs,
        learning_rate=args.lr,
        per_device_train_batch_size=4,
        per_device_eval_batch_size=8,
        gradient_accumulation_steps=4,
        lr_scheduler_type="cosine",
        warmup_ratio=0.05,
        logging_steps=5,
        eval_strategy="steps",
        eval_steps=25,
        save_strategy="steps",
        save_steps=25,
        save_total_limit=2,
        load_best_model_at_end=True,
        metric_for_best_model="eval_loss",
        greater_is_better=False,
        label_names=["labels"],
        fp16=use_cuda,
        report_to="none",
        remove_unused_columns=False,
        seed=42,
    )
    trainer = Trainer(
        model=model,
        args=training_args,
        train_dataset=data["train"],
        eval_dataset=data["validation"],
        data_collator=make_collator(tokenizer.pad_token_id),
        callbacks=[EarlyStoppingCallback(early_stopping_patience=3)],
    )
    trainer.train()
    print("best validation metrics:", trainer.evaluate())
    model.save_pretrained(f"{args.out}/adapter")  # only the LoRA weights, not the base model
    tokenizer.save_pretrained(f"{args.out}/adapter")


if __name__ == "__main__":
    main()
```

```bash
python train_lora.py
```

**Expected output** (sample for `Qwen/Qwen2.5-1.5B-Instruct` with r=16 - other models and ranks print different parameter counts; loss values are shown as x.xxxx because yours are the result):

```text
trainable params: 18,464,768 || all params: 1,562,179,072 || trainable%: 1.1820
{'loss': x.xxxx, 'grad_norm': x.xxxx, 'learning_rate': 0.000xxx, 'epoch': 0.1}
{'loss': x.xxxx, 'grad_norm': x.xxxx, 'learning_rate': 0.000xxx, 'epoch': 0.2}
{'eval_loss': x.xxxx, 'eval_runtime': x.x, 'eval_samples_per_second': x.x, 'eval_steps_per_second': x.x, 'epoch': 0.5}
(more training and evaluation lines)
best validation metrics: {'eval_loss': x.xxxx, 'eval_runtime': x.x, 'eval_samples_per_second': x.x, 'eval_steps_per_second': x.x, 'epoch': x.x}
```

What to watch: training loss should fall quickly (the output format is easy to learn), and validation loss should fall and then flatten. If validation loss rises while training loss keeps falling, the model is memorising - early stopping will restore the best checkpoint, but also consider fewer epochs or more varied data. If your session disconnects, re-run with the same `output_dir`; you can resume from the last checkpoint by changing the call to `trainer.train(resume_from_checkpoint=True)`.

**Optional QLoRA:** `pip install bitsandbytes`, then `python train_lora.py --qlora`. Compare memory use (`nvidia-smi`), time per step and the final test metrics against plain LoRA - that comparison is a good interview story.

## Step 6 - Evaluate the tuned model honestly
Run the tuned adapter through *the same script, the same test set and the same decoding settings* as the baselines:

```bash
python evaluate.py --mode tuned --adapter out/adapter
```

Then build your results table from `out/eval_results.jsonl`:

| System | JSON valid | Category acc. | Category macro-F1 | Urgency acc. | Tokens/s |
|---|---|---|---|---|---|
| Base, zero-shot | [ ] | [ ] | [ ] | [ ] | [ ] |
| Base, few-shot | [ ] | [ ] | [ ] | [ ] | [ ] |
| LoRA r=16 | [ ] | [ ] | [ ] | [ ] | [ ] |

Before you trust the table:

- **Compare against the few-shot baseline**, not the zero-shot one - beating a weak baseline proves little.
- **Look at the confusion between classes** (which categories get mixed up) and read 20 tuned-model mistakes. Some will be label errors; your Step 3 estimate tells you how many to expect.
- **Remember the test set is small.** With about 100 test tickets, one ticket is about one percentage point; small differences between runs are noise. Repeat training with another seed if a decision depends on a small gap.
- **Check for regressions on general ability.** Ask the tuned model (with the adapter loaded) 10 ordinary questions outside the task and compare with the base model. A narrow adapter often answers everything in JSON - acceptable for a dedicated triage endpoint, not for a general assistant.
- **Run one experiment at a time** and add a row per experiment: rank 4 versus 16 versus 64, attention-only versus all-linear, learning rate 1e-4 versus 2e-4, LoRA versus QLoRA.

## Step 7 - Merge, serve and publish
**Merge.** For serving, fold the adapter into the base weights so inference needs no PEFT code. Always merge into a full-precision (fp16/fp32) base, even if you trained with QLoRA. Create `merge_adapter.py`:

```python
"""Merge the LoRA adapter into the base weights so serving needs no peft code.

Usage: python merge_adapter.py --adapter out/adapter --out out/merged
"""
import argparse
import os

import torch
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer

MODEL_ID = os.environ.get("MODEL_ID", "Qwen/Qwen2.5-1.5B-Instruct")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--adapter", default="out/adapter")
    parser.add_argument("--out", default="out/merged")
    args = parser.parse_args()
    device = "cuda" if torch.cuda.is_available() else "cpu"
    dtype = torch.float16 if device == "cuda" else torch.float32  # never merge into a 4-bit base
    base = AutoModelForCausalLM.from_pretrained(MODEL_ID, torch_dtype=dtype).to(device)
    merged = PeftModel.from_pretrained(base, args.adapter).merge_and_unload()
    merged.save_pretrained(args.out)
    AutoTokenizer.from_pretrained(args.adapter).save_pretrained(args.out)
    print(f"merged model saved to {args.out}")


if __name__ == "__main__":
    main()
```

```bash
python merge_adapter.py
python evaluate.py --mode tuned --merged out/merged
```

The merged model should score the same as the adapter run (tiny differences from floating-point rounding are normal). If it does not, something went wrong in merging - do not ship it.

**Serve.** `serve.py` loads the merged model once and exposes `POST /triage`. Output that fails validation becomes an HTTP 502 - in production, route those tickets to a human queue or a larger model instead of guessing. A lock serialises generation, because one model instance on one GPU should handle one request at a time; for real throughput use a dedicated inference server such as vLLM, which can also serve LoRA adapters, or convert the merged model to GGUF for Ollama.

```python
"""Serve the merged model: POST /triage {"ticket": "..."} -> validated JSON labels.

Run: uvicorn serve:app --port 8000     (set MERGED_MODEL if the model is not in out/merged)
"""
import os
import threading
import time

import torch
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from transformers import AutoModelForCausalLM, AutoTokenizer

from common import build_messages, parse_output

MODEL_PATH = os.environ.get("MERGED_MODEL", "out/merged")
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForCausalLM.from_pretrained(
    MODEL_PATH, torch_dtype=torch.float16 if DEVICE == "cuda" else torch.float32).to(DEVICE)
model.eval()
lock = threading.Lock()
app = FastAPI(title="Ticket triage")


class TicketIn(BaseModel):
    ticket: str = Field(min_length=5, max_length=4000)


@app.post("/triage")
def triage(body: TicketIn):
    prompt = tokenizer.apply_chat_template(build_messages(body.ticket), tokenize=False, add_generation_prompt=True)
    inputs = tokenizer(prompt, return_tensors="pt", add_special_tokens=False).to(DEVICE)
    pad_id = tokenizer.pad_token_id if tokenizer.pad_token_id is not None else tokenizer.eos_token_id
    start = time.perf_counter()
    with lock, torch.no_grad():
        out = model.generate(**inputs, max_new_tokens=96, do_sample=False, pad_token_id=pad_id)
    text = tokenizer.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True)
    labels = parse_output(text)
    if labels is None:
        raise HTTPException(502, "Model returned invalid output; route this ticket to a human")
    return {**labels, "latency_ms": round((time.perf_counter() - start) * 1000)}
```

```bash
uvicorn serve:app --port 8000
curl -s -X POST http://127.0.0.1:8000/triage -H "Content-Type: application/json" -d '{"ticket": "Paid twice for order 4471, please refund one payment asap"}'
```

**Expected output** (sample - labels, wording and latency depend on your model and hardware):

```text
{"category":"billing","urgency":"high","summary":"Customer charged twice for one order and wants one payment refunded","latency_ms":[n]}
```

**Model card.** Write `MODEL_CARD.md`; it becomes the README of your Hub repository. Fill every bracket from your own runs:

```markdown
# Ticket-triage LoRA adapter for [base model id]

## What it does
Classifies an e-commerce support ticket into a category (billing, delivery, technical, account, refund, other)
and an urgency (low, medium, high), and writes a summary of at most 15 words, as JSON.

## Training data
- [N] synthetic tickets generated with [generator model] on [date], balanced across 18 category/urgency pairs.
- [N] tickets reviewed by hand: estimated label accuracy [X%] (+/- [Y%]).
- De-duplicated, split 80/10/10; test tickets near-duplicating training tickets were removed. The test split
  was never used for training, prompt design or hyperparameter choices.

## Training
LoRA r=[r], alpha=[alpha], dropout 0.05, all linear layers; [epochs] epochs, learning rate [lr], early stopping on
validation loss; [hardware], about [minutes] minutes.

## Evaluation (sealed test set, n=[N])
| System | JSON valid | Category accuracy | Category macro-F1 | Urgency accuracy |
|---|---|---|---|---|
| Base, zero-shot | [ ] | [ ] | [ ] | [ ] |
| Base, few-shot | [ ] | [ ] | [ ] | [ ] |
| This adapter | [ ] | [ ] | [ ] | [ ] |

## Limitations and intended use
Trained on synthetic English and Hinglish tickets for one fictional store; expect lower accuracy on real tickets
from other domains. Intended as a first-pass router with human review - not for automated refunds or account actions.
Outputs that fail JSON validation must be routed to a human.
```

**Publish.** Log in first: in Colab run `from huggingface_hub import notebook_login; notebook_login()`; elsewhere set the `HF_TOKEN` environment variable to a token with write access. The repository is created private so you can check it before making it public. Create `publish.py`:

```python
"""Upload the adapter folder, with MODEL_CARD.md as its README, to the Hugging Face Hub.

Usage: python publish.py your-username/ticket-triage-lora
"""
import shutil
import sys

from huggingface_hub import HfApi

repo_id = sys.argv[1]
shutil.copy("MODEL_CARD.md", "out/adapter/README.md")
api = HfApi()
api.create_repo(repo_id, repo_type="model", private=True, exist_ok=True)
api.upload_folder(folder_path="out/adapter", repo_id=repo_id, repo_type="model")
print(f"uploaded to https://huggingface.co/{repo_id} (private - make it public once the card is complete)")
```

```bash
python publish.py your-username/ticket-triage-lora
```

**Expected output** (sample - upload progress bars may appear first):

```text
uploaded to https://huggingface.co/your-username/ticket-triage-lora (private - make it public once the card is complete)
```

# Troubleshooting

## `torch.cuda.OutOfMemoryError` (CUDA out of memory)
Lower `per_device_train_batch_size` to 2 and raise `gradient_accumulation_steps` to 8 (same effective batch), lower `MAX_LEN`, keep gradient checkpointing on, try `--qlora`, or use a smaller model such as a 0.5B instruct model via `MODEL_ID`. Restart the Colab runtime after an OOM to free memory.

## `ValueError: Attempting to unscale FP16 gradients`
Trainable parameters are in float16. The cast loop after `get_peft_model()` fixes this - make sure it runs before the Trainer is created.

## `bf16` errors on Colab
T4 GPUs do not support bfloat16. Keep `fp16=True` and do not set `bf16=True` unless your GPU supports it (Ampere or newer).

## "The `metric_for_best_model` training argument is set to 'eval_loss', which is not found"
The Trainer did not compute a validation loss. Check that `label_names=["labels"]` is set and that the tokenized dataset still contains a `labels` column.

## Loss is `nan`
Usually the learning rate is too high for fp16 - try `--lr 1e-4`. It can also happen when an example's answer is entirely truncated (all labels `-100`): make sure prompts fit comfortably within `MAX_LEN`.

## The tuned model does not stop, or adds text after the JSON
It did not learn the end-of-sequence token. Check that `eos_token_id` is appended to every answer and that it is the token the chat template uses to end an assistant turn. `parse_output()` tolerates trailing text, but a model that stops cleanly is faster.

## Validation loss goes up while training loss goes down
Overfitting. Early stopping restores the best checkpoint; also try fewer epochs, a lower rank, more varied data or a higher dropout.

## Great test score, poor results on real tickets
Synthetic data differs from real data: real tickets are messier, longer and more ambiguous. Evaluate on a small set of real, anonymized tickets (with permission) before claiming anything about production performance.

## `bitsandbytes` import or CUDA errors with `--qlora`
bitsandbytes needs an NVIDIA GPU with CUDA. Skip QLoRA on CPU-only or Apple-silicon machines; plain LoRA is the default for a reason.

## A warning about `temperature` or `top_p` during evaluation
Some models ship a generation config with sampling settings; with `do_sample=False` they are ignored. The warning is harmless.

## The Colab session disconnected mid-training
Mount Google Drive and point `--out` at a Drive folder, then resume with `trainer.train(resume_from_checkpoint=True)`.

# Extensions and Interview Talking Points

## Level-ups
- **Hyperparameter sweep:** ranks 4/16/64 and two learning rates; plot test metrics against trainable parameters.
- **DPO stage:** collect preferred and rejected summaries and run a preference-optimisation step after supervised tuning.
- **Better labels by distillation:** label real tickets with a strong teacher model, then have humans audit a sample.
- **Multi-LoRA serving:** one base model with several task adapters (triage, sentiment, language detection) loaded side by side.
- **A regression suite for general abilities** that runs automatically after every training run.
- **Constrained decoding** or a JSON grammar at inference time, and compare it with fine-tuning for JSON validity.

## How to present it in 90 seconds
**EXAMPLE pitch - replace every bracket with your own measured numbers:**

> "I fine-tuned [base model] with LoRA on [N] synthetic support tickets to classify category and urgency and return JSON. I generated balanced data with a strong model, reviewed 100 tickets by hand - labels were about [X%] correct - and kept a sealed, de-duplicated test set. Against a few-shot prompted version of the same base model, category accuracy went from [A%] to [B%], macro-F1 from [C] to [D], and JSON validity from [E%] to [F%], while the adapter trains only about [P%] of the parameters and runs on a free T4. I trained with the loss on answer tokens only and early stopping on validation loss, merged the adapter for serving, and published it with a model card that states the limits: synthetic data and [your main failure mode]."

## Questions you should be ready for
- **Why not just prompt a bigger model?** Cost and latency per call, data privacy (a small model can run on your own hardware), consistency of output format, and independence from an external API. The honest answer also includes when prompting wins: little data, frequently changing requirements, or tasks needing broad knowledge.
- **How did you ensure there was no test leakage?** Exact and near-duplicate removal, a split made once with a fixed seed, a fingerprint of the test file, few-shot examples drawn from train only, and no decisions made by looking at test results.
- **What happens when the base model is upgraded?** The adapter is tied to the exact base weights, so you retrain it on the new base - cheap with LoRA - and re-run the same evaluation before switching.
- **How did you choose the LoRA rank, and what did you observe?** Start at 8-16 for a narrow task; compare ranks on validation loss and test metrics. Report what *you* saw, including "rank made little difference", which is common for narrow tasks.
- **What exactly does LoRA train?** Low-rank matrices A and B added to selected linear layers; the base weights stay frozen. The update is scaled by alpha/r, B starts at zero so training starts from the base model, and the adapter can be merged into the weights after training.
- **LoRA, QLoRA or full fine-tuning?** Full fine-tuning updates everything (most memory, risk of forgetting); LoRA trains a small adapter on frozen weights; QLoRA also stores the frozen weights in 4-bit, saving memory at some speed cost. For a narrow task on one small GPU, LoRA or QLoRA is the practical choice.
- **Why mask the prompt tokens in the loss?** The goal is to learn the mapping from ticket to answer, not to model ticket text; masking focuses the gradient on the answer and avoids rewarding the model for predicting the instruction.
- **When would you not fine-tune?** When a prompted model already meets the target, when there is no reliable data, or when requirements change weekly - each change would require new data and retraining.

# Self-Check Checklist

## Functionality
- [ ] `data/raw.jsonl` has about 1,000 balanced tickets and you have read at least 20 of them.
- [ ] `split_dataset.py` produced train, val and test files and you recorded the test fingerprint.
- [ ] Zero-shot and few-shot baselines ran on the full test set.
- [ ] Training finished with early stopping enabled and saved `out/adapter`.
- [ ] The merged model scores the same as the adapter, and `/triage` returns valid JSON.

## Quality and evals
- [ ] 100 tickets were reviewed by hand, with a label-accuracy estimate and notes on error patterns.
- [ ] One results table compares zero-shot, few-shot and tuned on the same sealed test set.
- [ ] You read at least 20 mistakes of the tuned model and classified them.
- [ ] At least one experiment (rank, target modules, learning rate or QLoRA) is recorded, even if it did not help.
- [ ] You checked the tuned model for regressions outside the task.

## Security
- [ ] Generated data contains no real names, phone numbers, emails or card numbers (spot-check it).
- [ ] API keys and Hugging Face tokens come from environment variables or Colab secrets, never from code or notebooks you share.
- [ ] You checked the data-generation provider's terms for training on its outputs.
- [ ] The model card states intended use and that invalid outputs go to a human.

## Interview readiness
- [ ] You can explain LoRA (A, B, rank, alpha, frozen base, merging) on a whiteboard.
- [ ] You can explain why the few-shot baseline is the number that matters.
- [ ] Your 90-second pitch uses only numbers from your own runs.
- [ ] You can answer every question above without notes.
