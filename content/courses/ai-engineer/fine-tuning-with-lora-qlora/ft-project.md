In this project you will fine-tune a small open model with QLoRA on a free Colab GPU, measure the change against the base model, and save the result both as a lightweight adapter and as a merged model. The task is deliberately narrow so that a few dozen examples and a few minutes of training produce a visible difference.

## The task and the plan

The goal is a model that rewrites a raw commit message as a single changelog line in a fixed house style: a category (`Added`, `Fixed`, `Changed`), a colon, and a short past-tense phrase. Base models tend to ramble; we want the exact format with no system prompt.

In Colab choose **Runtime > Change runtime type > T4 GPU**. The T4 has no bf16 support, so the code uses float16 throughout.

## Setup and data

`Qwen/Qwen2.5-0.5B-Instruct` is small enough to train in minutes and uses the standard `q_proj`/`v_proj` layer names.

```bash
pip install -q -U transformers peft trl datasets bitsandbytes accelerate
```

```python
import torch
from datasets import Dataset
from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
from peft import LoraConfig, PeftModel
from trl import SFTConfig, SFTTrainer

BASE_MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
pairs = [
    ("fix null pointer when user has no avatar", "Fixed: crash for users without an avatar"),
    ("add csv export to reports page", "Added: CSV export on the reports page"),
    ("bump timeout from 5s to 30s for uploads", "Changed: upload timeout raised to 30 seconds"),
    ("handle empty search query gracefully", "Fixed: error on empty search queries"),
    ("new dark mode toggle in settings", "Added: dark mode toggle in settings"),
    ("stop double charging on retry", "Fixed: duplicate charges when payments retry"),
]
data = [{"messages": [{"role": "user", "content": f"Changelog: {c}"},
                      {"role": "assistant", "content": a}]} for c, a in pairs]
train_ds = Dataset.from_list(data * 6)  # repeat the tiny set so each epoch has enough steps
test_prompts = ["Changelog: fix typo in password reset email", "Changelog: add webhook retries"]
```

A real project needs a few hundred varied examples and a separate test split; repeating six pairs is only acceptable in a demonstration.

## Baseline, then QLoRA training

Write one helper that generates with the chat template, and call it before training so you have a fair comparison.

```python
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL)

def generate(model, prompt):
    model.eval()  # disable dropout; trainer.train() switches back to training mode
    msgs = [{"role": "user", "content": prompt}]
    ids = tokenizer.apply_chat_template(msgs, add_generation_prompt=True, return_tensors="pt").to(model.device)
    out = model.generate(ids, max_new_tokens=40, do_sample=False)
    return tokenizer.decode(out[0][ids.shape[1]:], skip_special_tokens=True)

bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                         bnb_4bit_use_double_quant=True, bnb_4bit_compute_dtype=torch.float16)
model = AutoModelForCausalLM.from_pretrained(BASE_MODEL, quantization_config=bnb, device_map="auto")
before = {p: generate(model, p) for p in test_prompts}

lora = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, task_type="CAUSAL_LM",
                  target_modules=["q_proj", "k_proj", "v_proj", "o_proj"])
args = SFTConfig(output_dir="changelog-qlora", num_train_epochs=3, per_device_train_batch_size=4,
                 learning_rate=2e-4, logging_steps=5, fp16=True, report_to="none")
trainer = SFTTrainer(model=model, args=args, train_dataset=train_ds,
                     peft_config=lora, processing_class=tokenizer)
trainer.train()
```

`SFTTrainer` applies the chat template to the `messages` column, wraps the quantised model with the LoRA adapters, and prepares it for k-bit training. Watch the logged loss: it should fall steadily. If it drops to almost zero within a few steps, you are memorising - lower the epochs or the rank.

## Compare with the base model

```python
for p in test_prompts:
    print(p, "\n  base :", before[p], "\n  tuned:", generate(trainer.model, p))
```

Typical output shows the base model writing a sentence or two of explanation, while the tuned model returns something like `Fixed: typo in the password reset email`. Neither test prompt appeared in training, so the model has learnt the format, not the answers.

Treat this as a smoke test; a proper evaluation scores 50 or more unseen messages.

## Save the adapter and merge

The adapter is only a few megabytes and can be loaded on top of the base model at any time. To serve a single standalone model, reload the base in float16 (not 4-bit) and merge.

```python
trainer.save_model("changelog-adapter")
base = AutoModelForCausalLM.from_pretrained(BASE_MODEL, torch_dtype=torch.float16, device_map="auto")
merged = PeftModel.from_pretrained(base, "changelog-adapter").merge_and_unload()
merged.save_pretrained("changelog-merged")
tokenizer.save_pretrained("changelog-merged")
```

The merged folder loads with plain `AutoModelForCausalLM.from_pretrained` and needs no `peft` at inference time.

## Extend it

- Grow the dataset to 200 varied commits, add a 20% test split, and report the percentage of outputs matching the regex `^(Added|Fixed|Changed): .+$`.
- Add `gate_proj`, `up_proj` and `down_proj` to the target modules and compare loss and test accuracy against the attention-only run.
- Push the adapter to the Hugging Face Hub with `trainer.push_to_hub()` and load it in a fresh notebook.

## Key takeaways

- QLoRA lets you fine-tune on a free T4 by loading the base in 4-bit NF4 and training small adapters.
- Always capture base-model outputs first so improvements are measured, not assumed.
- `SFTTrainer` handles chat templates and PEFT wrapping when given a `messages` dataset and a `LoraConfig`.
- Save the adapter for flexibility; merge into a float16 base for simple deployment.
