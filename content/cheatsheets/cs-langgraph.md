# LangGraph Cheat Sheet

## Mental model
LangGraph models an agent or workflow as a **graph**:
- **State**: a shared typed object that every step reads and updates.
- **Nodes**: functions that take the state and return updates to it.
- **Edges**: which node runs next (fixed or conditional).
- **Checkpointer**: saves state after each step so runs can pause, resume and be inspected.

## Minimal graph
```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class State(TypedDict):
    question: str
    docs: list[str]
    answer: str

def retrieve(state: State):
    return {"docs": search(state["question"])}

def generate(state: State):
    return {"answer": llm(state["question"], state["docs"])}

builder = StateGraph(State)
builder.add_node("retrieve", retrieve)
builder.add_node("generate", generate)
builder.add_edge(START, "retrieve")
builder.add_edge("retrieve", "generate")
builder.add_edge("generate", END)

app = builder.compile()
result = app.invoke({"question": "What is our refund policy?"})
```

## Conditional edges (routing and loops)
```python
def route(state: State) -> str:
    return "generate" if grade(state["docs"]) == "relevant" else "rewrite"

builder.add_conditional_edges("retrieve", route, {"generate": "generate", "rewrite": "rewrite"})
builder.add_edge("rewrite", "retrieve")      # loop back, capped by recursion_limit
```

## Reducers: merging updates
By default a returned key **overwrites** the old value. Use a reducer to combine instead:
```python
import operator
from typing import Annotated

class State(TypedDict):
    messages: Annotated[list, operator.add]   # appended, not replaced
```
For chat agents, the built-in `MessagesState` already does this.

## Persistence and memory
```python
from langgraph.checkpoint.memory import MemorySaver

app = builder.compile(checkpointer=MemorySaver())
config = {"configurable": {"thread_id": "user-42"}}
app.invoke({"question": "Hi"}, config)       # same thread_id continues the conversation
```
Use a database-backed checkpointer (SQLite, Postgres) in production.

## Human-in-the-loop
Call `interrupt(payload)` inside a node to pause and show something to a human. Resume the same thread with `Command(resume=value)`. This needs a checkpointer.

## Handy features
| Feature | Use |
|---|---|
| `recursion_limit` | Hard cap on steps to stop runaway loops |
| Streaming (`stream`) | Show progress, tokens and tool calls as they happen |
| Subgraphs | Reuse a graph as a node, for multi-agent designs |
| Prebuilt `create_react_agent` | Quick tool-calling agent to start from |
| LangSmith tracing | See every node, prompt and tool call |

## When to use it
Choose LangGraph when you need explicit control flow, branching, loops, resumable runs or approval steps. For a simple tool-calling loop, a small hand-written loop is often clearer.
