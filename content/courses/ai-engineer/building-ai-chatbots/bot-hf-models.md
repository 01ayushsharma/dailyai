Every chatbot, whether it calls a hosted API or runs locally, rests on the same three ideas: tokens, embeddings and the transformer. This lesson recaps them briefly and then shows you how to load open-source models from Hugging Face to generate text and compute embeddings on your own machine.

## The recap in one pass

- **Tokenisation** splits text into sub-word pieces and maps each to an integer id. Models see ids, never characters. Token counts set your context limit and, for hosted models, your bill.
- **Embeddings** turn each token id into a vector. Inside the model these vectors are refined layer by layer so that they carry meaning in context.
- **The transformer** refines them with self-attention, which lets every token weigh every other token. Decoder-only models (GPT, Llama, Qwen) predict the next token repeatedly to generate text. Encoder models (BERT-style) read the whole input at once and are used for sentence embeddings and classification.

For chatbots you usually need both: a decoder to write answers and an encoder to embed documents for retrieval.

## Generating text with a pipeline

`pipeline` bundles tokeniser, model and decoding into one call. Instruction-tuned models accept chat messages directly and apply their own chat template.

```bash
pip install transformers torch
```

```python
from transformers import AutoTokenizer, pipeline

CHAT_MODEL = "Qwen/Qwen2.5-0.5B-Instruct"

tok = AutoTokenizer.from_pretrained(CHAT_MODEL)
ids = tok("Tokenisation splits text into pieces.")["input_ids"]
print(len(ids), tok.convert_ids_to_tokens(ids))

chat = pipeline("text-generation", model=CHAT_MODEL)
messages = [{"role": "user", "content": "Give one tip for writing clear emails."}]
out = chat(messages, max_new_tokens=60)
print(out[0]["generated_text"][-1]["content"])
```

The output's `generated_text` is the whole conversation, so the last message is the model's reply. A 0.5B model runs on a laptop CPU; larger models need a GPU and `device_map="auto"`.

## Embeddings with AutoModel

`AutoTokenizer` and `AutoModel` give you lower-level control. A sentence embedding is commonly the mean of the token vectors, ignoring padding.

```python
import torch
from transformers import AutoModel

EMBED_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
etok = AutoTokenizer.from_pretrained(EMBED_MODEL)
emodel = AutoModel.from_pretrained(EMBED_MODEL)

batch = etok(["refund policy", "how do I get my money back"], padding=True, return_tensors="pt")
with torch.no_grad():
    hidden = emodel(**batch).last_hidden_state
mask = batch["attention_mask"].unsqueeze(-1)
vectors = (hidden * mask).sum(1) / mask.sum(1)
print(torch.cosine_similarity(vectors[0], vectors[1], dim=0).item())
```

The two phrases share almost no words, yet their similarity is high. That is exactly what lets a chatbot find the right passage for a question phrased differently from the document.

## Choosing an open model

| Concern | What to check |
|---------|---------------|
| Size | Parameters decide memory: roughly 2 GB per billion in 16-bit |
| Instruction tuning | Pick `-Instruct` or `-Chat` variants for conversation |
| Licence | Some weights forbid commercial use or need approval |
| Context length | Longer windows allow more retrieved text per answer |

## Common mistakes

- Feeding raw strings to an instruction model instead of chat messages, which skips the chat template and degrades answers.
- Using a decoder model's hidden states as retrieval embeddings. Use a model trained for embeddings.

## Practice

Compare how many tokens the chat tokeniser uses for an English sentence and its French translation.

**Solution**

```python
for s in ["Where is the station?", "Où est la gare ?"]:
    print(s, len(tok(s)["input_ids"]))
```

## Key takeaways

- Models operate on token ids; token counts drive context limits and cost.
- `pipeline("text-generation")` with chat messages is the quickest way to run an open chat model.
- `AutoTokenizer` and `AutoModel` with mean pooling produce sentence embeddings.
- Check size, instruction tuning, licence and context length before choosing a model.
