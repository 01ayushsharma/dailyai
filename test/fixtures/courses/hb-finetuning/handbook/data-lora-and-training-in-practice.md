This is the hands-on chapter. It covers the part that decides whether a fine-tune works (the data), the maths of LoRA and QLoRA that interviewers ask you to derive, the hyperparameters and how to tune them, and how to read a training run like an engineer rather than hope it worked.

## Data is the product
- **Quality > quantity.** A few hundred to a few thousand carefully curated, diverse examples can be enough for SFT.
- Match the **real distribution** of inputs you expect.
- Include hard cases and refusals/edge cases.
- De-duplicate; remove PII; hold out a **test set** from day one.
- Use a stronger model to draft synthetic data, then **filter and review**.

Every one of those bullets hides a failure that teams discover the hard way. The model learns *exactly* what the data shows it, including the inconsistencies, the shortcuts and the formatting accidents. If two annotators label the same kind of ticket differently, the model learns to be inconsistent. If every training answer starts with "Certainly!", so will every production answer.

### Where training data comes from

| Source | Strengths | Risks |
|---|---|---|
| Production logs with human corrections | Real distribution and edge cases | PII, existing errors, consent rules |
| Expert-written examples | Highest quality | Slow, expensive, may not match real inputs |
| Existing labels (CRM fields, ticket categories) | Large and free | Often noisy or inconsistent |
| Synthetic data from a stronger model | Fast, covers rare cases | Homogeneous, inherited errors, licence terms |

The best datasets usually mix sources: real inputs (so the distribution is right) with outputs written or corrected by experts or by a strong model under review (so the targets are right).

### How much data, roughly

These are starting points from common practice, not guarantees. Always let your evaluation curve decide.

| Task type | Typical starting size | Notes |
|---|---|---|
| Output format or style | 100 to 1,000 | Consistency matters more than count |
| Classification into a fixed taxonomy | 50 to 200 per class, more for confusable classes | Balance rare classes deliberately |
| Extraction into a schema | 500 to 3,000 | Cover every field, including "not present" |
| Narrow generation (summaries, replies) | 1,000 to 10,000 | Diversity of inputs is the key |
| Tool-calling in your schema | 1,000 to 5,000 | Include "no tool needed" and error cases |
| A genuinely new skill or language | Tens of thousands or more | Consider whether a bigger base model is cheaper |

A practical method: train on 25%, 50% and 100% of your data and plot the test metric. If the curve is still climbing steeply at 100%, more data will help. If it is flat, more of the *same* data will not; you need different data (harder cases, better labels) or a different approach.

### Formats

**Chat format** is the default for instruction-tuned models. Each line of a JSONL file is one conversation:

Chat-format JSONL:
```json
{"messages":[{"role":"system","content":"You are a support triager."},
             {"role":"user","content":"My invoice is wrong"},
             {"role":"assistant","content":"{\"category\":\"billing\",\"urgency\":\"medium\"}"}]}
```

**Prompt-completion format** (`{"prompt": ..., "completion": ...}`) is simpler for single-turn tasks, and **preference format** (`{"prompt": ..., "chosen": ..., "rejected": ...}`) is used for DPO and relatives, covered in the next chapter.

### Chat templates and loss masking: the two silent killers

Instruction-tuned models were trained with a specific **chat template**: special tokens that mark where the system, user and assistant turns begin and end. The tokenizer usually ships this template, and `tokenizer.apply_chat_template(messages)` renders a conversation into exactly the string the model expects.

Two rules:

1. **Train and serve with the same template.** If you train with one format and your server applies another, quality drops in ways that look like "the fine-tune did not work".
2. **Compute the loss only on the assistant's tokens.** You want the model to learn to *produce* answers, not to predict the user's question. Training on prompt tokens wastes capacity and, with long prompts, drowns out the signal from short answers. Most training libraries support this (often called completion-only or assistant-only loss); confirm it is on by inspecting the label mask of one batch, where prompt positions should be set to the ignore index (usually -100).

A related bug: the **end-of-sequence token**. If the assistant's turn in the training data does not end with the end-of-turn or EOS token, or if that token is masked out of the labels (a common accident when the pad token is set equal to the EOS token), the model never learns to stop. The symptom is a model that answers correctly and then keeps generating.

### Quality checklist

Before training, read at least 100 random examples yourself. Then check:

- **Consistency:** would two experts give the same output? Write a labelling guideline and measure agreement.
- **Coverage:** every category, field, language and input length you expect in production.
- **Hard negatives:** look-alike classes, requests to refuse, inputs where the right answer is "ask" or "not present".
- **No shortcuts:** if every urgent ticket says "ASAP", the model learns the word, not the urgency.
- **Length:** how many examples exceed the maximum sequence length (truncation can cut off the answer).
- **PII and secrets:** remove or mask them; models can memorise and repeat rare strings.

### De-duplication

Duplicates over-weight some examples, and duplicates *across* splits make your test score a lie. Remove **exact duplicates** by hashing a normalised input, and **near-duplicates** (the same template email with a different name) with MinHash or embedding similarity, inspecting what gets removed.

### Contamination and leakage

**Contamination** means test examples (or close variants) appear in training. **Leakage** is the broader version: information in training that would not be available at prediction time.

- Split **before** you augment or generate synthetic variants, or paraphrases of test items land in training.
- Split **by group** (customer, document, conversation, template), or the model learns the customer rather than the task.
- Split **by time** when the task drifts: train on older data, test on the latest month, the closest offline proxy for production.
- On public benchmarks, check n-gram overlap with your training data.

### Splits

Use train / validation / test (for example 80 / 10 / 10). The **validation set** picks checkpoints and hyperparameters; the **test set** is touched only for final comparisons, or it stops measuring generalisation. Keep a separate **regression set** of general prompts to catch forgetting (next chapter).

### A data-preparation script you can trust

This is plain Python with no library assumptions. It validates the chat format, removes exact duplicates on the normalised user input, and splits by a group key so related examples never cross splits.

```python
import hashlib, json, random, re
from collections import defaultdict

def norm(text: str) -> str:
    return re.sub(r"\s+", " ", text.lower()).strip()

def valid(ex: dict) -> bool:
    msgs = ex.get("messages")
    if not isinstance(msgs, list) or len(msgs) < 2:
        return False
    roles = [m.get("role") for m in msgs]
    return roles[-1] == "assistant" and all(isinstance(m.get("content"), str) and m["content"].strip() for m in msgs)

def user_text(ex: dict) -> str:
    return " ".join(m["content"] for m in ex["messages"] if m["role"] == "user")

rows = [json.loads(line) for line in open("raw.jsonl", encoding="utf-8")]
rows = [r for r in rows if valid(r)]

seen, unique = set(), []
for r in rows:
    h = hashlib.sha256(norm(user_text(r)).encode()).hexdigest()
    if h not in seen:
        seen.add(h)
        unique.append(r)

# Group key: e.g. the customer or source document. Related rows stay together.
groups = defaultdict(list)
for r in unique:
    groups[r.get("group_id", id(r))].append(r)

keys = sorted(groups, key=str)
random.Random(42).shuffle(keys)
n = len(keys)
split = {"train": keys[: int(0.8 * n)], "val": keys[int(0.8 * n): int(0.9 * n)], "test": keys[int(0.9 * n):]}

for name, ks in split.items():
    with open(f"{name}.jsonl", "w", encoding="utf-8") as f:
        for k in ks:
            for r in groups[k]:
                r = {k2: v for k2, v in r.items() if k2 != "group_id"}
                f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(name, sum(len(groups[k]) for k in ks))
```

Add near-duplicate detection and token-length statistics (using your model's tokenizer) once this baseline is in place.

### Synthetic data: powerful and dangerous

Generating training data with a strong model is now standard. Done well, it fills gaps in coverage and creates rare cases you could never collect. Done badly, it produces a model that is confidently, uniformly wrong.

A pipeline that holds up:

1. **Seed with real inputs.** Generate *outputs* for real inputs where possible, or generate inputs conditioned on real examples, so the distribution stays anchored.
2. **Generate with explicit diversity.** Vary persona, length, tone, language and difficulty in the generation prompt; otherwise every synthetic ticket reads alike.
3. **Filter automatically.** Schema validation, length limits, de-duplication, and a rubric-based check by a model *different from the generator* where possible.
4. **Review a sample by hand.** Track the rejection rate; if it is high, fix the generation prompt rather than filtering harder.
5. **Keep synthetic data out of your test set.** Test on real, human-verified data. Otherwise you are measuring how well the student imitates the teacher's style.

The risks to name in an interview: **homogeneity** (synthetic text is less varied, so the model handles messy real inputs worse), **inherited errors** (the student learns the teacher's mistakes), **self-preference** (the same model family generating and judging inflates scores), **terms of use** (some providers restrict training on outputs), and **narrowing over generations** when models are repeatedly trained on model outputs without fresh real data.

## Full fine-tuning vs LoRA vs QLoRA: the memory maths

To train, the GPU must hold the weights, the gradients, the optimiser state and the activations. For the popular AdamW optimiser in standard mixed-precision training, a common rule of thumb per trainable parameter is:

```text
bf16 weights            2 bytes
bf16 gradients          2 bytes
fp32 master weights     4 bytes
Adam moment m (fp32)    4 bytes
Adam moment v (fp32)    4 bytes
------------------------------
                       16 bytes per trainable parameter (plus activations)
```

Exact numbers vary with the framework and options (8-bit optimisers, sharding, offloading), but 16 bytes per parameter is the figure to reason with.

### Worked example: an 8-billion-parameter model

**Full fine-tuning** trains all 8B parameters:

```text
8e9 x 16 bytes = 128 GB   (before activations)
```

That needs several 80 GB GPUs with sharding (for example DeepSpeed ZeRO or FSDP).

**LoRA** freezes the base and trains only small adapters. With the configuration in the worked example below (about 42M trainable parameters):

```text
Frozen base in bf16:   8e9  x 2 bytes  = 16 GB
Adapters, trained:     42e6 x 16 bytes = ~0.7 GB
Total                                  = ~17 GB  (plus activations)
```

That fits a single 24 GB to 48 GB GPU, depending on sequence length and batch size.

**QLoRA** stores the frozen base in 4 bits (0.5 bytes per parameter). Embedding and output layers usually stay in 16-bit, so for a Llama-3-8B-style model the base comes to roughly 5 to 6 GB:

```text
~7e9 linear-layer params x 0.5 bytes    = ~3.5 GB
~1e9 embedding/output params x 2 bytes  = ~2.1 GB
Adapters, trained                       = ~0.7 GB
Total                                   = ~6-7 GB  (plus activations)
```

That fits a 16 GB GPU, which is why QLoRA made single-GPU and free-notebook fine-tuning practical.

<figure class="diagram">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="ftmem-t ftmem-d">
<title id="ftmem-t">Training memory for an 8B model</title><desc id="ftmem-d">Approximate memory for weights, gradients and optimiser state when training an 8 billion parameter model. Full fine-tuning needs about 128 gigabytes, LoRA with a 16-bit base about 17 gigabytes, and QLoRA with a 4-bit base about 6 to 7 gigabytes, each before activations.</desc>
<defs><marker id="ah-ftmem" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="20" y="40" width="170" height="48" rx="10"/><text class="d-txt" x="105" y="69">Full fine-tune</text>
<rect class="d-box warn" x="210" y="44" width="480" height="40" rx="6"/><text class="d-txt" x="450" y="69">~128 GB + activations</text>
<rect class="d-box" x="20" y="115" width="170" height="48" rx="10"/><text class="d-txt" x="105" y="144">LoRA (bf16 base)</text>
<rect class="d-box alt" x="210" y="119" width="64" height="40" rx="6"/><text class="d-sub" x="354" y="143">~17 GB + activations</text>
<rect class="d-box" x="20" y="190" width="170" height="48" rx="10"/><text class="d-txt" x="105" y="219">QLoRA (4-bit base)</text>
<rect class="d-box good" x="210" y="194" width="25" height="40" rx="6"/><text class="d-sub" x="320" y="218">~6-7 GB + activations</text>
<path class="d-line dash" d="M210 262H690"/>
<text class="d-label" x="210" y="284">WEIGHTS, GRADIENTS, OPTIMISER STATE; BAR LENGTH TO SCALE</text>
</svg>
<figcaption>Rule-of-thumb numbers for AdamW mixed precision. Activations come on top and grow with sequence length and batch size.</figcaption>
</figure>

### Activations: the part people forget

The numbers above exclude **activations**, the intermediate values stored during the forward pass for use in the backward pass. They scale with batch size x sequence length x hidden size x number of layers, and with long sequences they can exceed the weights. Even in LoRA, where the base is frozen, activations must be stored because gradients flow backwards *through* the frozen layers to reach the adapters.

Levers when you run out of memory, in order: **gradient checkpointing** (recompute activations in the backward pass; large saving for somewhat slower steps), a **smaller per-device batch with gradient accumulation** (same effective batch), a **shorter maximum sequence length** (check the length distribution), **QLoRA instead of LoRA**, and finally **more GPUs with sharding**.

## How LoRA works
Instead of updating a weight matrix **W**, learn two small matrices **A** and **B** so the update is **ΔW = B·A** with low rank *r*. Only A and B train; the base stays frozen. At inference, merge ΔW into W (no extra latency) or swap adapters per task.

<figure class="diagram">
<svg viewBox="0 0 760 280" role="img" aria-labelledby="lora-t lora-d">
<title id="lora-t">How LoRA works</title><desc id="lora-d">The input x goes through the frozen weight matrix W and, in parallel, through two small trainable matrices A and B. The two results are added to give the output h.</desc>
<defs><marker id="ah-lora" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="20" y="115" width="70" height="50" rx="10"/><text class="d-txt" x="55" y="146">x</text>
<rect class="d-box" x="170" y="35" width="210" height="80" rx="10"/><text class="d-txt" x="275" y="68">W (pretrained, frozen)</text><text class="d-sub" x="275" y="88">d × d = 16.8M values when d = 4096</text>
<rect class="d-box good" x="170" y="165" width="95" height="70" rx="10"/><text class="d-txt" x="217" y="195">A</text><text class="d-sub" x="217" y="214">r × d</text>
<rect class="d-box good" x="285" y="165" width="95" height="70" rx="10"/><text class="d-txt" x="332" y="195">B</text><text class="d-sub" x="332" y="214">d × r</text>
<text class="d-label" x="170" y="256">TRAINABLE (r = 8: 65K values, 0.4%)</text>
<circle class="d-box" cx="470" cy="140" r="18"/><text class="d-txt" x="470" y="145">+</text>
<rect class="d-box alt" x="540" y="115" width="190" height="50" rx="10"/><text class="d-txt" x="635" y="137">h = Wx + BAx</text><text class="d-sub" x="635" y="153">same shape as before</text>
<path class="d-line" d="M90 140H130V75H168" marker-end="url(#ah-lora)"/><path class="d-line" d="M90 140H130V200H168" marker-end="url(#ah-lora)"/>
<path class="d-line" d="M265 200H283" marker-end="url(#ah-lora)"/><path class="d-line" d="M380 75H470V120" marker-end="url(#ah-lora)"/><path class="d-line" d="M380 200H470V160" marker-end="url(#ah-lora)"/><path class="d-line" d="M488 140H538" marker-end="url(#ah-lora)"/>
</svg>
<figcaption>Only A and B receive gradients. After training you can merge B·A into W or keep it as a small swappable adapter.</figcaption>
</figure>

### The maths, precisely

Take one linear layer with a frozen weight matrix W of shape d_out x d_in. LoRA adds a trainable update built from two matrices:

```text
A : r x d_in        (initialised with small random values)
B : d_out x r       (initialised to zeros)

h = W x + (alpha / r) * B A x
```

Three details matter in interviews:

1. **B starts at zero**, so B A = 0 at the start of training. The adapted model is *exactly* the base model at step 0, and training moves it away gradually. That makes LoRA stable.
2. **The product B A has shape d_out x d_in**, the same as W, but its rank is at most r. A rank-8 update to a 4096 x 4096 matrix can only change the layer along 8 directions.
3. **The scaling factor alpha / r** multiplies the update. It lets you change r without re-tuning the learning rate as much: with alpha fixed, doubling r halves the scale per direction. Many practitioners set alpha = r or alpha = 2r.

The diagram shows the square case d_in = d_out = d = 4096. The frozen matrix has 4096 x 4096 = 16,777,216 values. A rank-8 adapter has 8 x 4096 + 4096 x 8 = 65,536 trainable values, about 0.39% of that one matrix.

### Parameter counts: the general formula

For one adapted matrix of shape d_out x d_in at rank r:

```text
LoRA params = r x (d_in + d_out)
```

### Worked example: LoRA on a Llama-3-8B-style model

Dimensions: hidden size 4096, 32 layers, MLP intermediate size 14,336, and grouped-query attention where the key and value projections output 1,024 (8 key-value heads x 128). Use rank r = 16.

| Matrix (per layer) | Shape (out x in) | r x (in + out) |
|---|---|---|
| q_proj | 4096 x 4096 | 16 x 8,192 = 131,072 |
| k_proj | 1024 x 4096 | 16 x 5,120 = 81,920 |
| v_proj | 1024 x 4096 | 16 x 5,120 = 81,920 |
| o_proj | 4096 x 4096 | 16 x 8,192 = 131,072 |
| gate_proj | 14336 x 4096 | 16 x 18,432 = 294,912 |
| up_proj | 14336 x 4096 | 16 x 18,432 = 294,912 |
| down_proj | 4096 x 14336 | 16 x 18,432 = 294,912 |

```text
Attention only (q,k,v,o):  425,984 per layer x 32 = 13,631,488   (~13.6M)
All linear layers:       1,310,720 per layer x 32 = 41,943,040   (~41.9M)

Model size ~8.0B parameters
All-linear adapters: 41.9M / 8.0B = ~0.52% of parameters
Adapter file in bf16: 41.9M x 2 bytes = ~84 MB  (the base model is ~16 GB)
```

Being able to produce this table on a whiteboard is a strong signal. It also explains two practical facts: adapters are tiny to store and ship, and targeting the MLP layers roughly triples the adapter size compared with attention only.

### Why low rank works

Pretrained models already contain most of the capability you need. Research on fine-tuning found that the weight *changes* needed to adapt a large model to a task have low "intrinsic rank": they live in a small subspace. LoRA bets on that, and for style, format and narrow tasks the bet usually pays. It is a weaker bet for teaching large amounts of genuinely new capability, which is one reason full fine-tuning still exists.

### Variants worth knowing by name

**rsLoRA** scales by alpha / sqrt(r) instead of alpha / r, which behaves better at high ranks. **DoRA** splits each weight into magnitude and direction and applies LoRA to the direction, sometimes closing part of the gap to full fine-tuning. Prefix tuning and prompt tuning exist but are less used today.

## QLoRA in one page

QLoRA combines three ideas: **4-bit NormalFloat (NF4)** storage of the frozen base, a data type designed for roughly normally distributed weights, stored in blocks with their own scales; **double quantisation** of those per-block scales; and **paged optimisers** that move optimiser state between GPU and CPU memory to survive spikes from long sequences. During each pass, 4-bit blocks are de-quantised on the fly to bf16, used and discarded; the LoRA adapters are trained in 16-bit.

The trade-offs to state: QLoRA uses far less memory, its quality is usually close to 16-bit LoRA, and its steps are slower because of the de-quantisation work. If the model fits in 16-bit on your hardware, plain LoRA is faster; use QLoRA when it does not.

## LoRA hyperparameters and how to tune them

| Setting | What it controls | Sensible start | When to change |
|---|---|---|---|
| r (rank) | Adapter capacity | 16 | Raise to 32 or 64 for complex tasks with lots of data; lower to 8 for small data or simple format tasks |
| lora_alpha | Update scale (alpha / r) | 2 x r (or equal to r) | Treat as tied to learning rate; keep the ratio fixed when changing r |
| lora_dropout | Regularisation on the adapter input | 0.05 | Raise to 0.1 for small datasets that overfit; 0 for large datasets |
| target_modules | Which matrices get adapters | All linear layers | Attention-only to save memory; all-linear usually gives better quality |
| learning_rate | Step size | 2e-4 for LoRA/QLoRA (1e-4 for larger models) | Lower if loss spikes or general ability drops; full fine-tuning uses roughly 10x smaller rates |
| epochs | Passes over the data | 1 to 3 | Fewer for large datasets; stop when validation metrics peak |
| effective batch size | Gradient noise | 16 to 64 sequences | Larger batches are smoother; use gradient accumulation |
| max sequence length | Truncation point | 95th to 99th percentile of your data | Never truncate away answers |
| warmup | Ramp-up at start | ~3% of steps | Longer if early loss spikes |
| scheduler | LR decay | Cosine or linear | Rarely the first thing to tune |

### A tuning procedure that does not waste a week

1. **Get one run working end to end** with the defaults above on a small slice of data. Check that loss falls, that the label mask is right and that generated outputs look plausible.
2. **Fix the data before the hyperparameters.** Error analysis on the validation set usually reveals data problems, which are worth more than any sweep.
3. **Tune learning rate first**, over a small grid such as 5e-5, 1e-4, 2e-4, 4e-4. It has the largest effect.
4. **Then epochs**, using validation metrics to pick the checkpoint rather than fixing a number in advance.
5. **Then rank and target modules**, comparing r = 8, 16, 32 and attention-only versus all-linear.
6. **Change one thing at a time**, keep the seed fixed, and log every run's config, data version and scores. Two runs with different seeds give you a feel for noise; differences smaller than that noise are not real.

### Hyper-parameter intuition
Higher rank = more capacity but more overfitting risk. Learning rate too high -> forgetting; too low -> no change. Watch **training vs validation loss**: diverging curves mean overfitting.

Two more that hold up: **learning rate and alpha are coupled** (doubling alpha acts much like doubling the adapter's learning rate), and **rank is rarely the bottleneck** (for format and style tasks, r = 8 and r = 64 often score similarly, and adding MLP targets usually helps more than raising rank).

## A QLoRA training sketch (Hugging Face)

The sketch below follows the Hugging Face stack: `transformers` for the model, `bitsandbytes` for 4-bit loading, `peft` for LoRA and `trl` for the supervised trainer. **Assumption:** it is written against the API shape of recent releases (2025 to 2026). These libraries rename arguments regularly (for example, the trainer argument for the tokenizer is `processing_class` in recent TRL, and older releases used `tokenizer`; the evaluation argument is `eval_strategy`, formerly `evaluation_strategy`). Check the release notes of the versions you install, and treat this as a map of the moving parts rather than copy-paste production code.

```python
import torch
from datasets import load_dataset
from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
from peft import LoraConfig, prepare_model_for_kbit_training
from trl import SFTTrainer, SFTConfig

BASE = "your-org/your-instruct-model"   # any causal LM that ships a chat template

tokenizer = AutoTokenizer.from_pretrained(BASE)

bnb = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",            # 4-bit NormalFloat
    bnb_4bit_use_double_quant=True,       # quantise the block scales too
    bnb_4bit_compute_dtype=torch.bfloat16,
)
model = AutoModelForCausalLM.from_pretrained(BASE, quantization_config=bnb, device_map="auto")
model = prepare_model_for_kbit_training(model)   # gradient checkpointing, stable norms

lora = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                  target_modules="all-linear", task_type="CAUSAL_LM")

data = load_dataset("json", data_files={"train": "train.jsonl", "validation": "val.jsonl"})

args = SFTConfig(
    output_dir="out/triage-lora",
    num_train_epochs=2,
    learning_rate=2e-4,
    lr_scheduler_type="cosine",
    warmup_ratio=0.03,
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,        # effective batch size 16
    bf16=True,
    logging_steps=10,
    eval_strategy="steps", eval_steps=50,
    save_strategy="steps", save_steps=50, save_total_limit=3,
    load_best_model_at_end=True, metric_for_best_model="eval_loss",
    report_to="none",
)

trainer = SFTTrainer(model=model, args=args,
                     train_dataset=data["train"], eval_dataset=data["validation"],
                     processing_class=tokenizer, peft_config=lora)
trainer.train()
trainer.save_model("out/triage-lora/final")      # saves the adapter, not the base
```

To explain it without the code: the base is loaded in NF4 with bf16 compute; adapters of rank 16 and alpha 32 (scale 2) go on every linear layer; the effective batch is 16 via accumulation; evaluation and checkpointing run every 50 steps and the best checkpoint is kept. The trainer applies the chat template to the `messages` field. Whether loss is computed only on completions depends on dataset format and version (recent TRL defaults to completion-only loss for prompt-completion data and offers an assistant-only option for conversations), so **verify the label mask on one batch** rather than trusting the default.

### Estimating the run before you start

```text
Examples: 5,000 x ~600 tokens       = 3.0M tokens per epoch
Effective batch: 16 sequences        -> 5,000 / 16 = ~313 steps per epoch
2 epochs                             = ~625 steps, ~6M training tokens
Eval every 50 steps                  = ~12 evaluations
```

Measure the time per step in the first minute and extrapolate.

## Training loop essentials

### Reading loss curves

| What you see | Likely cause | What to do |
|---|---|---|
| Train and validation loss both fall, then flatten | Healthy | Pick the checkpoint where validation metrics peak |
| Train loss keeps falling, validation loss rises | Overfitting | Fewer epochs, more or more varied data, more dropout, early stopping |
| Loss spikes or becomes NaN | Learning rate too high, bad example, precision issue | Lower LR, longer warm-up, gradient clipping, check for empty or huge examples |
| Loss barely moves | LR too low, adapters not attached, labels all masked | Print trainable parameter count; inspect the label mask |
| Loss suspiciously low from the start | Leakage, or loss computed on easy prompt tokens | Check splits and the completion-only mask |
| Validation loss falls but task metric does not improve | Loss is a proxy; model gets better at the easy tokens | Evaluate with the real metric on generated outputs |

**Loss is not the metric.** Cross-entropy loss measures how likely the model finds the reference tokens. Your product cares about whether the JSON parses, whether the label is right, whether the summary is faithful. During training, run a small generation-based evaluation (for example 100 validation examples, greedy decoding, scored by your real metric) at each checkpoint.

### Checkpointing and reproducibility

Keep the best few checkpoints by *task metric*, and record the base model revision, data hashes, chat template, training config, library versions and seed, with the evaluation script versioned alongside.

### The bug checklist

When a fine-tune "did not work", check before touching hyperparameters: same chat template in training and serving; loss only on assistant tokens; EOS present and labelled; answers not truncated; adapters attached (the trainable parameter count should be a fraction of a percent, not zero and not 100%); evaluation decoding matches production; no test leakage.

## What interviewers probe in this chapter

Derive a LoRA parameter count and say why B starts at zero; estimate training memory for the three methods; explain alpha / r; describe your data pipeline and splits; read a loss curve; name the silent bugs (template mismatch, loss on prompt tokens, missing EOS). Avoid the usual mistakes: random splits of grouped data, picking checkpoints by training loss, and too many epochs on small data.
