## Why this matters

Every answer a language model gives you is shaped by one thing: the text you send it. That text is the **prompt**. If you understand what the model actually receives and how it reads it, most "the AI is being weird" moments become predictable. You will also understand why long prompts cost more, why models sometimes miscount letters, and why the model "forgets" things you told it yesterday.

## The idea

A **large language model (LLM)** is a program trained on a huge amount of text to do one job: given some text, predict what text comes next. A **prompt** is everything you give it before it starts predicting: your instructions, any documents you paste in, earlier messages in the chat, and examples.

The model does not read letters or whole words. It reads **tokens**. A token is a small chunk of text, often a whole common word (`the`, `cat`), part of a longer word (`un` + `believ` + `ably`), a punctuation mark or a piece of a number. A program called a **tokenizer** turns your text into a list of token numbers before the model sees it, and turns the model's output tokens back into text.

```text
Your text  ->  tokenizer  ->  [token ids]  ->  model predicts next token, again and again  ->  tokenizer  ->  reply text
```

The model writes its reply **one token at a time**. After each token it looks at everything so far (your prompt plus what it has already written) and picks the next token. That is why a reply streams in word by word.

Three practical consequences follow:

1. **Limits and prices are counted in tokens.** The **context window** is the maximum number of tokens the model can handle in one call, prompt and reply together. Providers bill per input token and per output token. In English a token is roughly three quarters of a word on average, but code, numbers and many other languages use more tokens per word.
2. **Letter-level tasks are awkward.** "How many r's are in strawberry?" is hard because the model sees a few token chunks, not ten separate letters.
3. **The model has no memory between calls.** Each API call is independent. A chat app "remembers" only because it sends the earlier messages again with every new request. If something is not in the prompt, the model does not know it (apart from what it learned during training).

## Example

Count tokens with `tiktoken`, OpenAI's open-source tokenizer library, then send a prompt. Setup:

```bash
pip install "openai==1.*" "tiktoken==0.8.*"
```

Set your key as an environment variable called `OPENAI_API_KEY`. If you use another OpenAI-compatible provider, also set `OPENAI_BASE_URL` to its address, and `MODEL` to one of its model names.

```python
# tokens_and_prompt.py
import os
import tiktoken
from openai import OpenAI

enc = tiktoken.get_encoding("o200k_base")  # the encoding used by GPT-4o models

for text in ["The cat sat on the mat.", "unbelievably", "4829301746", "Namaste duniya"]:
    ids = enc.encode(text)
    pieces = [enc.decode([i]) for i in ids]
    print(f"{text!r}: {len(ids)} tokens -> {pieces}")

client = OpenAI()  # reads OPENAI_API_KEY and, if set, OPENAI_BASE_URL
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

prompt = "In one sentence, explain what a token is to a ten-year-old."
response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": prompt}],
)
print(response.choices[0].message.content)
print("Tokens used:", response.usage.prompt_tokens, "in,", response.usage.completion_tokens, "out")
```

The first loop shows that a short common sentence becomes about one token per word, while the long number and less common words split into several pieces. Other models use other tokenizers, so exact counts differ between providers; treat `tiktoken` counts as a close estimate unless you are using an OpenAI model.

The `usage` numbers at the end come back with every response. They are the honest record of what you paid for.

## Common mistakes

- **Assuming the model remembers.** Sending "now make it shorter" in a fresh API call, without the earlier text, gives the model nothing to shorten.
- **Counting words instead of tokens.** A 3,000-word document is not 3,000 tokens. Measure with a tokenizer when limits or cost matter.
- **Treating the prompt as only your question.** Pasted documents, chat history and hidden system instructions are all part of the prompt and all use tokens.
- **Expecting exact character work.** Spelling backwards, counting letters or exact character limits are unreliable. Ask for word or sentence limits instead, or do the counting in code.
- **Hard-coding a key in the script.** Always read it from the environment.

## Try it

Run the tokenizer loop with four texts of your own: a sentence in English, the same sentence in another language you know, a line of Python code and a 16-digit number.

Expected result: the English sentence uses the fewest tokens per word; the other language, the code and the long number each split into more, smaller pieces. Then send the same four texts in one prompt with the question "Which of these will use the most tokens?" and compare the model's guess with your measured counts.

## Recap

- A prompt is all the text the model receives: instructions, documents, history and examples.
- Models read and write **tokens**, small chunks of text, one token at a time.
- Context limits and prices are measured in tokens; measure them with a tokenizer.
- Each API call is independent: the model only knows what is in the prompt plus its training.
