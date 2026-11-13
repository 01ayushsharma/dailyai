# Interview Rapid-Fire: 40 One-Liners

## LLM fundamentals
1. **What is a token?** A sub-word unit the model reads/writes; ~4 characters of English.
2. **What is attention?** Each token weighs every other token to build a context-aware representation.
3. **Why do LLMs hallucinate?** They predict plausible next tokens, not verified facts.
4. **Temperature?** Scales logits before sampling; lower = more deterministic.
5. **Context window?** Max tokens (input + output) the model can handle at once.
6. **Embedding?** A vector representing meaning so similar texts are close together.
7. **Encoder vs decoder?** Encoders understand (BERT); decoders generate (GPT).
8. **What is RLHF?** Tuning a model with human preference signals to be helpful and safe.
9. **Quantisation?** Storing weights in fewer bits (e.g. 4-bit) to save memory with small quality loss.
10. **KV cache?** Reuses past attention keys/values to speed up generation.

## RAG
11. **Why RAG?** Adds fresh, private knowledge without retraining and enables citations.
12. **Chunk size trade-off?** Small = precise but lacks context; large = context-rich but noisy.
13. **Hybrid search?** Combine keyword (BM25) and vector search.
14. **Reranker?** Cross-encoder that rescores top candidates for relevance.
15. **How to evaluate RAG?** Retrieval recall@k plus faithfulness and answer relevance.
16. **Agentic RAG?** An agent decides when/what to retrieve, rewrites queries and verifies answers.
17. **Lost in the middle?** Models use information at the start/end of long context better than the middle.

## Agents & MCP
18. **Agent?** An LLM looping over tool calls until a goal is met.
19. **Workflow vs agent?** Workflow: code controls the flow. Agent: model controls the flow.
20. **Function calling?** Model outputs a structured call; your code executes it.
21. **What is MCP?** An open protocol to connect AI apps to tools/data via a standard interface.
22. **MCP primitives?** Tools, resources, prompts.
23. **ReAct?** Reasoning + Acting interleaved.
24. **How do you stop runaway agents?** Max steps, budgets, timeouts, approvals.
25. **Multi-agent: why?** Specialisation and parallelism; costs more and is harder to debug.

## Fine-tuning
26. **LoRA?** Train small low-rank adapters instead of all weights.
27. **QLoRA?** LoRA on a 4-bit quantised base model.
28. **When not to fine-tune?** When RAG or better prompts solve it, or data is scarce/poor.
29. **DPO?** Direct preference optimisation from chosen/rejected pairs, no separate reward model.
30. **Catastrophic forgetting?** Tuning erases earlier abilities; mitigate with LoRA and mixed data.

## Production
31. **Reduce latency?** Stream, cache, smaller model, shorter prompts, parallel calls.
32. **Reduce cost?** Prompt caching, model routing, trimming context, batching.
33. **Prompt injection?** Malicious text that hijacks instructions; treat inputs as data and limit permissions.
34. **LLM-as-judge?** Using a model to grade outputs; validate against human labels.
35. **What to log?** Prompts, outputs, tool calls, latency, cost, user feedback.
36. **Guardrails?** Input/output filters, schema validation, PII redaction, allow-listed tools.
37. **Structured output?** JSON schema / constrained decoding for reliable parsing.
38. **Caching?** Exact-match, semantic, and provider prompt caching.
39. **Streaming?** Send tokens as generated to improve perceived latency.
40. **Biggest production lesson?** Build evals early - you can't improve what you don't measure.
