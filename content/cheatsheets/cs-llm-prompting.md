# LLM APIs & Prompting Cheat Sheet

## Key parameters
| Parameter | What it does | Typical value |
|---|---|---|
| `temperature` | Randomness of sampling. 0 = most deterministic | 0-0.3 for facts/extraction, 0.7-1 for creative |
| `top_p` | Sample only from smallest set of tokens with cumulative prob p | 0.9-1.0 (tune temperature **or** top_p, not both) |
| `max_tokens` | Hard cap on output length | Set it - avoids runaway cost |
| `stop` | Strings that end generation | Useful for delimiters |
| `seed` | Best-effort reproducibility | Not a guarantee |

## Token maths
- ~1 token ≈ 4 characters ≈ 0.75 English words.
- **Cost** = (input tokens × input price) + (output tokens × output price). Output is usually several times pricier.
- The **context window** covers input + output together.

## Prompt skeleton
```text
ROLE:    You are a senior support engineer.
TASK:    Summarise the ticket in 2 sentences and classify urgency.
CONTEXT: <ticket>{ticket_text}</ticket>
FORMAT:  Return JSON: {"summary": str, "urgency": "low|medium|high"}
RULES:   If information is missing, use null. Do not invent facts.
```

## Techniques that work
- **Few-shot**: 2-5 diverse examples beat long instructions.
- **Chain-of-thought**: ask the model to reason step by step before the final answer (or use a reasoning model).
- **Delimiters**: wrap untrusted input in XML-style tags.
- **Structured output**: use JSON schema / tool calling instead of "please return JSON".
- **Self-check**: "Verify your answer against the context. If unsupported, say so."
- **Put long documents first, the question last.**

## Prompt-injection basics
Treat all retrieved or user-supplied text as **data, never instructions**. Limit tool permissions, validate outputs, and never let model output run unreviewed commands.
