Fine-tuning is the most expensive way to change a model's behaviour, so choose it deliberately. By the end of this lesson you will be able to explain what fine-tuning modifies, compare it with prompting and retrieval, and pick the right type for a problem.

## What each technique changes

A model's output depends on its weights and its input. Each technique changes one.

- **Prompting** changes the input. Instructions and examples last for one request.
- **Retrieval-augmented generation (RAG)** also changes the input: relevant documents are fetched at request time and placed in the prompt.
- **Fine-tuning** changes the weights. Training on your examples makes a behaviour the default.

Fine-tuning teaches *form* (tone, format, a narrow skill) well and *facts* poorly. Knowledge stored in weights is hard to update or cite, so facts belong in RAG.

## A decision table

| Need | Best first tool | Why |
|------|-----------------|-----|
| Answer questions about internal documents | RAG | Facts stay fresh and citable |
| Always reply in a strict JSON schema | Prompting, then fine-tuning | Prompt first; fine-tune if errors persist at volume |
| Match a house writing style | Fine-tuning | Style is hard to describe but easy to demonstrate |
| Replace a large model with a cheaper small one | Fine-tuning | A tuned small model can match a big one on a narrow task |
| Add today's prices or stock levels | RAG or tool calls | Weights cannot be retrained every hour |

Rule of thumb: try prompting, then RAG, and fine-tune only with a measured gap and hundreds of good examples.

## The fine-tuning taxonomy

### By how many weights change

- **Full fine-tuning** updates every parameter. With Adam in mixed precision that costs about 16 bytes per parameter - over 100 GB for a 7B model.
- **Parameter-efficient fine-tuning (PEFT)** freezes the original weights and trains a small number of new ones. LoRA, the most common method, often trains under 1% of the parameters.

### By what the data teaches

- **Continued pre-training** feeds raw domain text so the model absorbs its vocabulary.
- **Instruction tuning (supervised fine-tuning, SFT)** uses prompt-response pairs to teach a way of responding.
- **Preference tuning** uses pairs of responses where one is preferred. RLHF trains a reward model and optimises against it; **DPO (Direct Preference Optimisation)** learns directly from chosen and rejected pairs, which is simpler and more stable.

Most teams use PEFT with SFT, sometimes then DPO.

## What the data looks like

An SFT example is a conversation; a preference example adds a rejected answer.

```python
sft_example = {
    "messages": [
        {"role": "user", "content": "Summarise: The meeting moved to Friday."},
        {"role": "assistant", "content": "Meeting rescheduled to Friday."},
    ]
}

dpo_example = {
    "prompt": "Summarise: The meeting moved to Friday.",
    "chosen": "Meeting rescheduled to Friday.",
    "rejected": "There was a meeting and it is now possibly on another day.",
}
```

Quality matters far more than quantity.

## Common mistakes

- Fine-tuning to add knowledge; the model then invents details.
- Skipping an evaluation set. Hold back 10-20% of examples to compare base and tuned models.
- Training too long on a tiny dataset, which erodes general skills.

**Interview tip:** when asked "fine-tune or RAG?", explain that they solve different problems - RAG for knowledge, fine-tuning for behaviour - and that they combine well.

## Practice

Classify each requirement as prompting, RAG or fine-tuning: (a) answer from a 2,000-page product manual, (b) always respond in a pirate voice for a game with a 50-token prompt budget, (c) return dates in ISO format.

**Solution**

```text
(a) RAG - large, changing factual source that needs citations
(b) Fine-tuning - persistent style with almost no prompt space
(c) Prompting - a clear rule that one instruction handles well
```

## Key takeaways

- Prompting and RAG change the input; fine-tuning changes the weights.
- Fine-tune for behaviour, format and cost; use RAG for facts.
- PEFT methods such as LoRA train a tiny fraction of the parameters.
- SFT teaches from examples; DPO teaches from preferred versus rejected answers.
