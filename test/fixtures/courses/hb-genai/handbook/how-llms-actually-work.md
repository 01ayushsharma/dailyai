A large language model is a neural network trained to **predict the next token** given all previous tokens. Everything else - chat, reasoning, code - emerges from doing this at massive scale.

That sentence is the most useful thing you can carry into an interview, because almost every practical behaviour of LLMs - hallucination, prompt sensitivity, context limits, cost, streaming, why temperature exists - follows from it. This chapter builds the picture from the bottom up: tokens, embeddings, attention, the transformer stack, how generation actually runs on a GPU, and how a raw next-token predictor becomes a helpful assistant. You do not need the maths to be a strong AI engineer, but you do need an accurate mental model, and we will use small worked numbers so the ideas stick.

## Next-token prediction, concretely
Give a model the text `The capital of France is` and it produces a score (a **logit**) for every token in its vocabulary - often 100,000 or more entries. A softmax turns scores into probabilities. Suppose the top four are:

| Next token | Logit | Probability |
|---|---|---|
| ` Paris` | 4.0 | 0.80 |
| ` a` | 2.0 | 0.11 |
| ` the` | 1.5 | 0.07 |
| ` Lyon` | 0.5 | 0.02 |

(For simplicity the probabilities are computed over these four only; the numbers are illustrative, not from a real model.)

The model then **picks one token** - the most likely, or a random draw weighted by probability (Chapter 2) - appends it to the input, and runs again to predict the token after that. A 500-token answer is 500 of these steps. Three things follow immediately:
- **Output is generated left to right, one token at a time**, which is why responses stream and why long outputs are slow.
- **The model is always choosing a plausible continuation**, not looking up a fact. If the plausible continuation is wrong, it will still be fluent. That is hallucination in one line.
- **The same prompt can give different outputs** whenever sampling is random.

## From text to tokens
Text is split into **tokens** (sub-word pieces) by a tokenizer such as BPE. "unbelievable" might become `un`, `believ`, `able`. Each token maps to an integer ID, then to an **embedding vector**.

### Why sub-words?
A word-level vocabulary cannot handle new words, typos, names or code. A character-level one makes sequences very long (and attention cost grows with length). Sub-words are the compromise: common words are single tokens, rare words are a few pieces, and anything at all can still be spelled out from bytes.

### Byte-Pair Encoding in one example
BPE learns its vocabulary from data:
1. Start with individual characters (modern tokenizers start from bytes).
2. Count every adjacent pair in the training corpus. Merge the most frequent pair into a new token.
3. Repeat until the vocabulary reaches the target size.

On a toy corpus of `low lower lowest`, the pair `l o` is frequent, so it becomes `lo`; then `lo w` becomes `low`; later `e r` may become `er`. After training, `lowest` might tokenise as `low` + `est`. Real tokenizers learn tens of thousands of merges from enormous corpora, so frequent English words, common code keywords and frequent word pieces each get their own token.

### Rules of thumb you will be asked about
- For English prose with common modern tokenizers, one token is roughly **4 characters or three-quarters of a word**. Treat this as an estimate only.
- **Other languages often cost more tokens** for the same meaning, especially scripts that were less common in the tokenizer's training data. A Hindi or Tamil prompt can use several times the tokens of its English translation, which means more cost and less effective context.
- **Code, JSON, numbers and unusual whitespace** tokenise less efficiently than prose. Long numbers may be split into chunks of digits, one reason models are unreliable at arithmetic.
- **Letter-level tasks are hard** ("how many r's in strawberry?") because the model sees token IDs, not letters.
- **Different model families use different tokenizers**, so the same text has different token counts. Always count with the model's own tokenizer.

### Counting tokens in code
Requirements: `pip install tiktoken` (OpenAI's open-source tokenizer library; other providers expose token-counting endpoints or ship their own tokenizers).

```python
import tiktoken

enc = tiktoken.get_encoding("o200k_base")       # encoding used by recent OpenAI models
text = "Unbelievable! The refund policy changed on 2026-04-01."
ids = enc.encode(text)
print(len(text), "chars ->", len(ids), "tokens")
print([enc.decode([i]) for i in ids])           # see where the boundaries fall
```

You count tokens to enforce budgets ("retrieved context may use at most 3,000 tokens"), to estimate cost before sending, and to make sure prompt plus expected output fit in the context window. In the HR assistant project mentioned later, every chunk of retrieved text was counted with tiktoken before it was packed into the prompt, so the corpus budget per call was enforced by code rather than hoped for.

## Embeddings: tokens become vectors
Each token ID indexes a row of a learned **embedding matrix**, giving a vector of a few thousand numbers. These vectors are trained so that tokens used in similar contexts end up close together. Everything after this point is arithmetic on vectors.

Keep two uses of the word apart: the **input embeddings inside an LLM** (one vector per token, the start of the forward pass) and **embedding models** that turn a whole passage into one vector for search (Chapter 3). They are related ideas, but in practice they are different models used for different jobs.

## The transformer in five steps
1. **Embed** tokens and add positional information.
2. **Self-attention**: every token computes how much to "attend" to every earlier token (queries, keys, values).
3. **Feed-forward network** transforms each position.
4. Repeat steps 2-3 across dozens of layers (with residual connections and normalisation).
5. A final layer outputs a **probability distribution over the vocabulary**; one token is sampled and appended. Repeat.

<figure class="diagram">
<svg viewBox="0 0 760 290" role="img" aria-labelledby="gtf-t gtf-d">
<title id="gtf-t">Decoder-only transformer generation loop</title><desc id="gtf-d">Input text is tokenized into ids, each id becomes an embedding plus position, and the vectors pass through a stack of transformer blocks. The output head produces logits over the vocabulary, sampling picks the next token, and that token is appended to the input for the next step.</desc>
<defs><marker id="ah-gtf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="40" width="130" height="58" rx="10"/><text class="d-txt" x="95" y="65">Input text</text><text class="d-sub" x="95" y="82">"The cat sat"</text>
<rect class="d-box" x="200" y="40" width="150" height="58" rx="10"/><text class="d-txt" x="275" y="65">Tokenizer</text><text class="d-sub" x="275" y="82">text to token ids</text>
<rect class="d-box" x="390" y="40" width="160" height="58" rx="10"/><text class="d-txt" x="470" y="65">Embedding</text><text class="d-sub" x="470" y="82">vector + position</text>
<rect class="d-box alt" x="590" y="40" width="140" height="58" rx="10"/><text class="d-txt" x="660" y="65">N blocks</text><text class="d-sub" x="660" y="82">attention + FFN</text>
<path class="d-line" d="M160 69H198" marker-end="url(#ah-gtf)"/><path class="d-line" d="M350 69H388" marker-end="url(#ah-gtf)"/><path class="d-line" d="M550 69H588" marker-end="url(#ah-gtf)"/>
<rect class="d-box" x="590" y="170" width="140" height="58" rx="10"/><text class="d-txt" x="660" y="195">Output head</text><text class="d-sub" x="660" y="212">logits over vocab</text>
<rect class="d-box" x="390" y="170" width="160" height="58" rx="10"/><text class="d-txt" x="470" y="195">Sampling</text><text class="d-sub" x="470" y="212">temperature, top-p</text>
<rect class="d-box good" x="200" y="170" width="150" height="58" rx="10"/><text class="d-txt" x="275" y="195">Next token</text><text class="d-sub" x="275" y="212">streamed to the user</text>
<path class="d-line" d="M660 98V168" marker-end="url(#ah-gtf)"/><path class="d-line" d="M590 199H552" marker-end="url(#ah-gtf)"/><path class="d-line" d="M390 199H352" marker-end="url(#ah-gtf)"/>
<path class="d-line dash" d="M275 170V134H470V100" marker-end="url(#ah-gtf)"/><text class="d-sub" x="372" y="126">append and repeat</text>
<text class="d-label" x="30" y="268">EACH BLOCK: x + Attention(Norm(x)), THEN x + FFN(Norm(x))</text>
</svg>
<figcaption>Generation is a loop: one full pass through the stack produces one token, which is appended to the input for the next pass.</figcaption>
</figure>

Let us open up the pieces that interviewers probe: attention, position, the feed-forward layers and the residual stream.

## Self-attention with real numbers
**The intuition.** To understand "it" in "The trophy did not fit in the suitcase because **it** was too big", the model must pull information from "trophy". Attention is the mechanism that lets each token gather information from the other tokens it needs, with learned, content-dependent weights.

**The mechanics.** Each token's vector is multiplied by three learned matrices to produce:
- a **query** (q): "what am I looking for?"
- a **key** (k): "what do I contain?"
- a **value** (v): "what do I pass on if someone attends to me?"

For the current token, compare its query with every token's key using a dot product, scale by the square root of the key dimension, softmax the scores into weights that sum to 1, and output the weighted sum of the values. In matrix form for all tokens at once: `softmax(Q K^T / sqrt(d_k)) V`.

**A worked example.** Three tokens, `The cat sat`, with tiny 2-dimensional vectors. We compute the attention output for `sat`:

| Token | Key k | Value v | q . k (q = [1, 1]) | / sqrt(2) | Softmax weight |
|---|---|---|---|---|---|
| The | [0.0, 0.5] | [1, 0] | 0.5 | 0.354 | 0.12 |
| cat | [2.0, 1.0] | [0, 1] | 3.0 | 2.121 | 0.71 |
| sat | [1.0, 0.0] | [1, 1] | 1.0 | 0.707 | 0.17 |

Output for `sat` = 0.12 x [1, 0] + 0.71 x [0, 1] + 0.17 x [1, 1] = **[0.29, 0.88]**.

`sat` attended mostly to `cat` (its subject), so its new representation is mostly `cat`'s value mixed with a little of the others. In a real model the vectors have 64 to 128 dimensions per head and the matrices are learned, but the arithmetic is exactly this. You can verify it:

```python
import numpy as np

q = np.array([1.0, 1.0])                                  # query for "sat"
K = np.array([[0.0, 0.5], [2.0, 1.0], [1.0, 0.0]])        # keys: The, cat, sat
V = np.array([[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]])        # values
scores = K @ q / np.sqrt(K.shape[1])
weights = np.exp(scores) / np.exp(scores).sum()
print(weights.round(2), (weights @ V).round(2))           # [0.12 0.71 0.17] [0.29 0.88]
```

### Why divide by sqrt(d_k)?
Dot products of long random vectors grow with their dimension. Large scores make the softmax extremely peaked, almost one-hot, which kills the gradients during training. Dividing by the square root of the dimension keeps the scores in a range where softmax behaves.

### Causal masking
In a decoder (GPT-style) model, a token may only attend to itself and **earlier** tokens; scores for future positions are set to minus infinity before the softmax. This is what makes training on next-token prediction honest (no peeking at the answer) and what makes generation left to right.

### Multi-head attention
Instead of one attention operation, the model runs many **heads** in parallel, each with its own smaller Q, K and V projections, then concatenates the results. Different heads can specialise - one tracking syntax, another coreference, another nearby tokens - though in practice head roles are messy. Many modern models share keys and values across groups of query heads (**grouped-query attention**), which shrinks the KV cache discussed below.

### The cost of attention
Every token compares itself with every earlier token, so the work grows with the **square of the sequence length**: 4x the tokens means roughly 16x the attention computation. Optimised kernels such as FlashAttention make this much faster and more memory-efficient in practice, but long contexts remain expensive. This is the root of "context limits" and of long-context pricing.

## Positional information
Attention by itself has no notion of order: shuffle the tokens and each one sees the same set of keys and values. Order must be injected.
- **Sinusoidal encodings** (the original 2017 transformer) add fixed sine and cosine patterns of different frequencies to each position's embedding.
- **Learned absolute positions** (early GPT models) learn one vector per position, which limits the model to the lengths seen in training.
- **Rotary position embeddings (RoPE)**, used by many current open models, rotate each query and key vector by an angle proportional to its position. The dot product between a query and a key then depends on their **relative** distance, which generalises better. Context-extension techniques often work by rescaling these rotations so a model trained on shorter sequences can handle longer ones.

The interview-ready summary: "Attention is order-blind, so position is injected - originally by adding sinusoidal or learned vectors, and in many modern models with RoPE, which encodes relative position by rotating queries and keys."

## Feed-forward layers, residuals and normalisation
After attention mixes information **between** tokens, a **feed-forward network** (two linear layers with a non-linearity, applied to each position independently) transforms information **within** each token. A large share of a model's parameters live in these layers, and they are thought to store much of its factual and pattern knowledge.

Each sub-layer is wrapped in a **residual connection** (`x + sublayer(norm(x))`): the input is added back to the output. Think of a "residual stream" running through the network that each layer reads from and writes small updates into. Residuals and **layer normalisation** are what make it possible to stack dozens of layers and still train them.

Mixture-of-experts (MoE) models replace the single feed-forward network with many "expert" networks and a router that sends each token to a few of them. Total parameters are large, but only a fraction are used per token, so compute per token is closer to a much smaller dense model.

## How generation runs: prefill, decode and the KV cache
Serving an LLM request has two phases with very different performance:
1. **Prefill**: the whole prompt is processed in one parallel pass. GPUs are good at this, so even long prompts are processed fairly quickly. Prefill time largely determines **time to first token (TTFT)**.
2. **Decode**: output tokens are produced one at a time, each needing a pass through the whole network. This phase is sequential and usually limited by memory bandwidth, so it sets **tokens per second**.

That is why output tokens are priced higher than input tokens by most providers, and why "make the answer shorter" is one of the most effective latency optimisations.

### The KV cache
When generating token 501, the keys and values for tokens 1 to 500 are the same as they were in the previous step. Recomputing them every step would be wasteful, so servers store them: the **KV cache**. Each new token then only computes its own query, key and value and attends over the cached keys and values.

The catch is memory. Per token, the cache holds a key and a value vector for every layer and every KV head:

`bytes per token = 2 (K and V) x layers x kv_heads x head_dim x bytes_per_number`

For a model shaped like Llama 3 8B (32 layers, 8 KV heads, head dimension 128) in 16-bit precision: 2 x 32 x 8 x 128 x 2 bytes = **128 KiB per token**. An 8,192-token conversation needs about **1 GiB** of cache; a 128K-token context needs about **16 GiB** - for one request, on top of the model weights. Serve 16 users with 8K contexts and that is another 16 GiB.

This one calculation explains a lot:
- **Why long context costs more** than its token count suggests: it consumes scarce GPU memory and limits how many requests a GPU can batch.
- **Why grouped-query attention and KV-cache quantisation exist**: fewer KV heads or fewer bytes per number shrink the cache directly.
- **Why prompt caching is possible** (Chapter 3): providers can keep the KV cache for a common prompt prefix and reuse it across requests.

## Why this explains common behaviour
| Behaviour | Reason |
|---|---|
| Hallucination | It optimises for *plausible* text, not verified truth |
| Context limits | Attention cost grows with sequence length |
| Prompt sensitivity | Different wording shifts the probability distribution |
| Streaming output | Tokens are generated one at a time |
| Bad at counting letters | It sees tokens, not characters |
| Output costs more than input | Decode is sequential; prefill is parallel |
| Knowledge cutoff | Weights are frozen after training; nothing updates them at inference |
| Different answers to the same prompt | Sampling is random unless you make it greedy |

## Training stages
1. **Pre-training** on huge text corpora (next-token prediction).
2. **Supervised fine-tuning** on instruction/response pairs.
3. **Preference tuning** (RLHF / DPO) to align with human preferences.
4. **Reasoning training** (for "thinking" models) using reinforcement learning on verifiable tasks.

### 1. Pre-training: learning the world's text
The model reads a vast corpus - web pages, books, code, papers - and learns to predict each next token. No labels are needed; the text is its own supervision. This is where knowledge, grammar, reasoning patterns and coding ability come from, and it is by far the most expensive stage. The result is a **base model**: it continues text brilliantly but does not follow instructions. Ask a base model "What is the capital of France?" and it may continue with more quiz questions.

### 2. Supervised fine-tuning (SFT): learning the assistant format
The base model is trained further on curated examples of instructions and good responses, often formatted as multi-turn chats with system, user and assistant roles. It learns to answer rather than continue, to follow formats and to use the chat template. The data is much smaller than pre-training, and quality matters more than quantity.

### 3. Preference tuning: learning what people prefer
SFT teaches format; preference tuning teaches judgement - helpfulness, honesty, harmlessness, tone.
- **RLHF**: people compare pairs of model responses; a **reward model** is trained to predict which one people prefer; then the LLM is optimised with reinforcement learning (classically PPO) to produce high-reward responses, with a penalty for drifting too far from the SFT model.
- **DPO (Direct Preference Optimisation)**: skips the separate reward model and the RL loop. It trains directly on preference pairs with a simple classification-style loss that raises the likelihood of the preferred response relative to the rejected one, compared against a frozen reference model. It is simpler and more stable, which is why it became popular, especially for open models.

Side effects worth knowing: preference tuning can make models **sycophantic** (agreeing with the user) or over-cautious, because raters reward agreeable, safe-sounding answers.

### 4. Reasoning training
For maths, code and logic, answers can be checked automatically (does the code pass the tests? is the final number right?). Reinforcement learning on such **verifiable rewards** lets models learn to produce long internal chains of reasoning that lead to correct answers more often. This produced the "thinking" or reasoning models covered in Chapter 3: slower and more expensive per answer, but much stronger on multi-step problems.

<figure class="diagram">
<svg viewBox="0 0 760 170" role="img" aria-labelledby="gtrain-t gtrain-d">
<title id="gtrain-t">From base model to assistant</title><desc id="gtrain-d">Pre-training on a large text corpus produces a base model. Supervised fine-tuning on instruction examples produces an instruct model. Preference tuning with RLHF or DPO aligns it with human preferences, and reinforcement learning on verifiable tasks produces a reasoning model.</desc>
<defs><marker id="ah-gtrain" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="30" y="50" width="150" height="62" rx="10"/><text class="d-txt" x="105" y="76">Pre-training</text><text class="d-sub" x="105" y="94">next token, huge corpus</text>
<rect class="d-box" x="215" y="50" width="150" height="62" rx="10"/><text class="d-txt" x="290" y="76">SFT</text><text class="d-sub" x="290" y="94">instruction examples</text>
<rect class="d-box alt" x="400" y="50" width="150" height="62" rx="10"/><text class="d-txt" x="475" y="76">Preference tuning</text><text class="d-sub" x="475" y="94">RLHF or DPO</text>
<rect class="d-box good" x="585" y="50" width="145" height="62" rx="10"/><text class="d-txt" x="657" y="76">Reasoning RL</text><text class="d-sub" x="657" y="94">verifiable rewards</text>
<path class="d-line" d="M180 81H213" marker-end="url(#ah-gtrain)"/><path class="d-line" d="M365 81H398" marker-end="url(#ah-gtrain)"/><path class="d-line" d="M550 81H583" marker-end="url(#ah-gtrain)"/>
<text class="d-sub" x="105" y="140">gives a base model</text><text class="d-sub" x="290" y="140">gives an instruct model</text><text class="d-sub" x="475" y="140">aligned assistant</text><text class="d-sub" x="657" y="140">thinking model</text>
</svg>
<figcaption>Each stage changes behaviour, not just knowledge: most knowledge comes from pre-training, most of the "assistant" from the later stages.</figcaption>
</figure>

## What interviewers probe in this chapter
- **"Explain attention to me like I am a product manager"** and then "now with Q, K and V". Have both levels ready; the worked example above is the second level.
- **"Why is long context expensive?"** Quadratic attention compute plus a KV cache that grows linearly with tokens and eats GPU memory.
- **"Why do models hallucinate?"** Plausibility, not truth, is the training objective; no built-in mechanism says "I do not know".
- **"Base vs instruct?"** and **"what does RLHF actually do?"** Format from SFT, preferences from RLHF or DPO.
- **Tokenisation consequences**: cost differences across languages, letter counting, numbers.

Common mistakes candidates make: saying the model "looks things up", claiming temperature 0 guarantees identical outputs, confusing embedding models with the LLM's internal embeddings, and saying attention compares each token with "the previous token" rather than with all earlier tokens.
