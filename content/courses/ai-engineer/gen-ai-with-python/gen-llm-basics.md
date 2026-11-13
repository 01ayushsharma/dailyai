Before writing code against a model API, you need an accurate mental model of what a large language model does with your text. In this lesson you will learn how LLMs generate output, what tokens are and how to count them with `tiktoken`, and why the context window shapes every design decision you make.

## What an LLM actually does

A large language model is a neural network trained to predict the next piece of text given everything before it. At inference time it repeats one step in a loop:

1. Read the whole input so far (your prompt plus anything it has already generated).
2. Produce a probability for every possible next token.
3. Pick one token, influenced by settings such as `temperature`, and append it.
4. Stop when it produces an end token or reaches a length limit.

Three consequences follow directly. The model has **no memory between calls** - a chat app only seems to remember because it sends the conversation again each time. Output is **probabilistic**, so the same prompt can produce different answers. And the model knows only what was in its training data plus what you put in the prompt, which is why retrieval-augmented generation (RAG) exists.

Chat models are additionally fine-tuned to follow instructions and to work with **messages** that have roles: `system` (behaviour and rules), `user` (the person's input) and `assistant` (previous model replies).

## Tokens

Models do not read characters or words; they read **tokens**, which are chunks of text from a fixed vocabulary of tens of thousands of entries. Common words are usually a single token, rarer words split into several, and spaces are typically attached to the following word. As a rough guide, one token is about four characters or three-quarters of an English word. Other languages and code often use more tokens for the same meaning.

You can count tokens locally with OpenAI's `tiktoken` library (`pip install tiktoken`):

```python
import tiktoken

enc = tiktoken.get_encoding("o200k_base")   # encoding used by recent OpenAI models
ids = enc.encode("Tokenisation splits text into pieces.")
print(len(ids))                           # -> 7
print([enc.decode([i]) for i in ids])
# -> ['Token', 'isation', ' splits', ' text', ' into', ' pieces', '.']
```

Other providers use their own tokenisers, so treat `tiktoken` counts as close estimates for them. The exact usage for any call is returned in the API response, which you will see in the next lesson.

## Context windows

The **context window** is the maximum number of tokens a model can handle in one call, counting the input (system prompt, history, documents, tool definitions) **and** the generated output. Current models range from tens of thousands to over a million tokens; check each provider's model list for exact figures, as they change often.

| Concern | Why tokens matter |
| --- | --- |
| Cost | Providers bill per million input and output tokens, with output usually pricier |
| Latency | Longer inputs take longer to process; each output token takes time to generate |
| Limits | Exceeding the window causes an error or silently truncated history |
| Quality | Very long prompts can bury the important instruction among noise |

A bigger window is not a reason to send everything. Sending only the relevant documents is cheaper, faster and usually more accurate.

## Common mistakes

- **Estimating cost from word counts.** Count tokens, and remember output tokens are often several times the price of input tokens.
- **Forgetting the output budget.** If the input nearly fills the window, there is little room left for the reply.
- **Assuming the model remembers.** Each call is independent; history must be sent explicitly.

## Practice

Write a function that returns the number of tokens in a string and flags whether it fits within a given budget.

**Solution**

```python
def fits(text: str, budget: int) -> tuple[int, bool]:
    n = len(enc.encode(text))
    return n, n <= budget

print(fits("Hello world", 5))   # -> (2, True)
```

## Key takeaways

- An LLM predicts one token at a time and has no memory between calls.
- Tokens, not words, drive cost, speed and limits; count them with `tiktoken`.
- The context window covers input and output together.
- Send the smallest relevant context rather than everything that fits.
