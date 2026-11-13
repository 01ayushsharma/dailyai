# Model Context Protocol Cheat Sheet

## In one line
MCP is an open standard (JSON-RPC) that lets AI apps connect to external **tools and data** through a uniform interface - "USB-C for AI".

## Architecture
```text
Host (Claude Desktop / IDE / your app)
  └── MCP Client  <---- JSON-RPC ---->  MCP Server (your tools & data)
```
One host can run many clients, each connected to one server.

## Primitives
| Primitive | Controlled by | Purpose |
|---|---|---|
| **Tools** | Model | Actions the LLM can call (search, create ticket) |
| **Resources** | Application | Read-only context (files, DB rows) |
| **Prompts** | User | Reusable prompt templates |

## Transports
- **stdio** - local servers launched as a subprocess.
- **Streamable HTTP** - remote servers; supports auth (OAuth).

## Minimal server (Python)
```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("demo")

@mcp.tool()
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b

if __name__ == "__main__":
    mcp.run()          # stdio by default
```

## MCP vs plain function calling
Function calling defines tools **inside one app**. MCP standardises how tools are **discovered and shared** across apps, so you write a server once and reuse it everywhere.

## Security checklist
- Treat tool descriptions and results as untrusted (prompt injection).
- Least-privilege tokens; scope per server.
- Confirm destructive actions with the user.
- Validate all tool inputs.
