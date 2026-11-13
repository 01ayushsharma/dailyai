# Fine-tuning Cheat Sheet

## Should you fine-tune?
| Need | Best tool |
|---|---|
| Fresh / private knowledge | **RAG** |
| Follow instructions better, change format | **Prompting** first |
| Consistent tone, style or strict format at scale | **Fine-tuning** |
| Cheaper/faster by distilling a big model into a small one | **Fine-tuning** |
| New skill the base model fails at | **Fine-tuning** (with good data) |
Order of attack: prompt -> few-shot -> RAG -> fine-tune.

## Methods
- **Full fine-tuning** - update every weight. Expensive, needs lots of GPU memory.
- **LoRA** - freeze the model, train small low-rank adapter matrices. ~1% of parameters.
- **QLoRA** - LoRA on a 4-bit quantised base model. Fits 7-8B models on a single consumer/free GPU.
- **SFT** - supervised fine-tuning on (prompt, ideal answer) pairs.
- **DPO / preference tuning** - learn from chosen vs rejected answers.

## Typical LoRA settings
| Setting | Starting point |
|---|---|
| rank `r` | 8-16 |
| `lora_alpha` | 2 × r |
| `lora_dropout` | 0.05 |
| learning rate | 1e-4 to 2e-4 |
| epochs | 1-3 |
| target modules | attention projections (`q_proj`, `v_proj`, ...) |

## Data format (chat JSONL)
```json
{"messages": [
  {"role": "user", "content": "Summarise: ..."},
  {"role": "assistant", "content": "..."}
]}
```
**Quality beats quantity** - a few hundred to a few thousand clean, diverse examples often suffice.

## Watch out for
Overfitting, catastrophic forgetting, leaked test data, and evaluating only on training-like prompts. Always compare against the base model on a held-out set.
