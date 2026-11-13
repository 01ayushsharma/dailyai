Once prompts are well structured, the next gains come from how the model thinks and what it sees. This lesson covers prompting for reasoning and self-checking, context engineering - deciding what goes into the context window and in what order - and prompting with images, audio and video.

## Prompting for reasoning

Multi-step problems go wrong when the model jumps straight to an answer. Asking it to work through the steps first gives it room to compute intermediate results.

```text
Before:
A train leaves at 09:40 and the trip takes 2 h 35 min with a 20 min delay.
When does it arrive?

After:
A train leaves at 09:40 and the trip takes 2 h 35 min with a 20 min delay.
Work through the times step by step, then give the final answer on a
last line starting with "Answer:".
```

Useful patterns:

- **Step by step, then answer:** a fixed final line lets code extract the result while the reasoning stays visible for debugging.
- **Self-check:** "Before answering, verify each figure against the source and fix any mismatch." A second pass catches arithmetic slips and unsupported claims.
- **Plan, then execute:** for long tasks, ask for an outline first and the full output second, possibly in separate calls.

Dedicated reasoning models already think internally; for them, state the goal and constraints clearly and skip the "think step by step" instruction.

## Context engineering

The context window is the model's entire working memory. Context engineering is the discipline of filling it with the right material, in the right order, within a token budget. A reliable layout:

1. **System rules** - role, constraints, output format.
2. **Reference material** - retrieved documents or data, each tagged with an id.
3. **Conversation memory** - a summary of older turns plus the last few turns verbatim.
4. **The current question** - last, so it is fresh when generation starts.

Practical rules:

- **Relevance over volume.** Five well-chosen chunks beat fifty loosely related ones; irrelevant text dilutes attention and costs money.
- **Mind the middle.** Models attend best to the start and end of long contexts, so place critical material there.
- **Ground and cite.** Tell the model to answer only from the reference material, cite ids and admit when the answer is missing.
- **Treat retrieved text as data.** Documents can contain injected instructions; delimit them and state that they are not commands.

## Multimodal prompting

Vision, audio and video models follow the same principles, with a few additions:

| Input | Prompting tips |
| --- | --- |
| Images | Say what to look at ("the table in the lower half"), ask for observations before conclusions, request uncertainty when quality is poor |
| Audio | Transcribe first, then prompt over the transcript; supply names and jargon to improve accuracy |
| Video | Sample key frames or use a model with native video input; ask for timestamped observations |

For images, a message mixes parts:

```python
content = [
    {"type": "text", "text": "List every value in the chart's legend, then describe the trend."},
    {"type": "image_url", "image_url": {"url": "https://example.com/sales-chart.png"}},
]
messages = [{"role": "user", "content": content}]
```

## Practice

Write a context layout for a support bot answering "Can I change my delivery address?" with two help-centre articles and a long chat history.

**Solution**

```text
System: support agent rules, answer only from <docs>, cite [id].
<docs>[a1] Changing delivery details ... [a2] Order cut-off times ...</docs>
<history_summary>Customer ordered a sofa yesterday.</history_summary>
Last 3 turns verbatim.
User: Can I change my delivery address?
```

## Key takeaways

- Ask for step-by-step reasoning with a fixed answer line, and add a self-check for accuracy.
- Context engineering means choosing, ordering and budgeting what the model sees.
- Put rules first, evidence next and the question last; keep context relevant.
- Multimodal prompts work best when you direct attention and ask for observations before conclusions.
