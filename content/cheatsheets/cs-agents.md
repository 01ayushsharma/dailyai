# AI Agents Cheat Sheet

## What is an agent?
An LLM running **in a loop**, deciding which **tools** to call until a goal is met.
```python
while not done and steps < MAX_STEPS:
    reply = llm(messages, tools=tools)
    if reply.tool_calls:
        for call in reply.tool_calls:
            result = run_tool(call.name, call.args)   # validate + sandbox
            messages.append(tool_result(call.id, result))
    else:
        done = True                                  # final answer
```

## Workflow vs agent
| | Workflow | Agent |
|---|---|---|
| Control flow | Fixed by your code | Chosen by the model |
| Predictability | High | Lower |
| Use for | Known, repeatable steps | Open-ended problems |
**Start with the simplest thing that works** - often a single prompt, then a workflow.

## Common patterns
- **Prompt chaining** - output of step A feeds step B.
- **Routing** - classifier sends the input to a specialised prompt/tool.
- **Parallelisation** - run independent sub-tasks together, then merge.
- **Orchestrator-workers** - a planner delegates to worker agents.
- **Evaluator-optimizer** - one model drafts, another critiques, loop.
- **ReAct** - interleave Reasoning and Acting (tool calls).

## Memory
- Short-term: the message history (trim or summarise when long).
- Long-term: vector store or key-value facts retrieved per task.

## Production guardrails
- Max steps and max budget per run.
- Allow-list tools; least-privilege credentials.
- Human approval for irreversible actions (payments, deletes, emails).
- Log every step (traces) for debugging and evals.
