Large models do not fit on ordinary GPUs, and full training is out of reach for most teams. This lesson covers the two ideas that change that: quantisation, which shrinks weight memory, and LoRA, which trains a tiny set of extra weights. You will be able to do the memory maths for a 7B model and choose sensible LoRA settings.

## Number formats and memory

Weight memory is simply parameters multiplied by bytes per parameter.

| Format | Bytes per parameter | 7B weights | Notes |
|--------|--------------------|------------|-------|
| fp32 | 4 | 28 GB | Full precision |
| fp16 | 2 | 14 GB | Narrow range; can overflow |
| bf16 | 2 | 14 GB | fp32-like range; preferred on modern GPUs |
| int8 | 1 | 7 GB | 8-bit integers with scale factors |
| 4-bit NF4 | 0.5 | 3.5 GB | "NormalFloat", tuned to weight distributions |

Add 10-20% at inference for activations and the KV cache. Full fine-tuning with Adam needs about 16 bytes per parameter (weights, gradients, master copy, two optimiser moments) - roughly 112 GB for 7B.

## What quantisation does

Quantisation maps precise numbers onto a few levels. Weights are grouped into blocks; each block stores a scale factor and each weight stores a small integer. At compute time weights are dequantised to 16-bit for the matrix multiplication.

NF4 places its 16 levels where weights cluster (near zero), so it loses less than a uniform grid. **Double quantisation** also compresses the scale factors, saving about 0.4 bits per parameter. The cost is a small quality drop and slightly slower maths.

## LoRA: low-rank adaptation

An attention weight matrix W might be 4096 x 4096, about 16.8 million numbers. LoRA freezes W and learns an update from two thin matrices: A (r x 4096) and B (4096 x r), where r is the **rank**. The layer computes W·x + (alpha / r)·B·A·x.

With r = 16, A and B hold 131,072 numbers - under 1% of W. B starts at zero, so training begins from the unchanged model, and only A and B need gradients and optimiser state.

### The settings that matter

- **Rank (r):** capacity of the update. 8-16 suits style and format; raise it for harder skills.
- **Alpha:** scales the update; alpha = 2 x r is a common start.
- **Target modules:** which layers get adapters. Attention projections (`q_proj`, `k_proj`, `v_proj`, `o_proj`) are the minimum; adding MLP layers (`gate_proj`, `up_proj`, `down_proj`) often helps.

## QLoRA: LoRA on a 4-bit base

QLoRA loads the frozen base in 4-bit NF4 and trains 16-bit LoRA adapters on top. A 7B model then needs about 3.5 GB for weights plus a few GB for adapters and activations, so it fits on one 16 GB GPU.

```python
import torch
from transformers import BitsAndBytesConfig
from peft import LoraConfig

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True,
    bnb_4bit_compute_dtype=torch.bfloat16,
)
lora_config = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05, task_type="CAUSAL_LM",
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
)
```

After training, keep the adapter separate (swap one per customer) or merge B·A into W for a single model with no extra latency.

## Common mistakes

- Requesting bf16 on a GPU without it. The T4 lacks bf16, so use `torch.float16` and `fp16=True` there.
- Using a high rank on a tiny dataset; the extra capacity just memorises.
- Merging into a 4-bit model. Reload the base in 16-bit first, then merge.

## Practice

Estimate weight memory for a 13B model in bf16 and NF4, and count LoRA parameters for one 5120 x 5120 matrix at rank 8.

**Solution**

```python
params = 13e9
print(params * 2 / 1e9, params * 0.5 / 1e9)  # 26.0 GB, 6.5 GB
print(2 * 8 * 5120)                          # 81920 LoRA parameters
```

## Key takeaways

- Weight memory is parameters times bytes; NF4 is a quarter of bf16.
- LoRA freezes W and trains two rank-r matrices scaled by alpha / r.
- QLoRA pairs a 4-bit frozen base with 16-bit adapters to fit 7B training on one GPU.
- Merge adapters only into a 16-bit base.
