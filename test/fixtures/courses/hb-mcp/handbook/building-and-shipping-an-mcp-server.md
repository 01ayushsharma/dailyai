This chapter takes you from a ten-line server to a realistic one with validation, a resource template, a prompt, a write tool with an idempotency key, tests, and a client that wires the server into an agent loop. It ends with a case study of a 20-tool server from a real project.

**Requirements for the code in this chapter:** Python 3.10+ and the official MCP Python SDK: `pip install "mcp[cli]"` (or `uv add "mcp[cli]"`). The examples use the SDK's high-level **FastMCP** interface from the 1.x line. The SDK evolves quickly; if you are on a newer major version, check its README for any renamed imports - the concepts are unchanged.

## A complete minimal server
```python
from mcp.server.fastmcp import FastMCP
import httpx

mcp = FastMCP("weather")

@mcp.tool()
async def get_forecast(city: str) -> str:
    """Get a short weather forecast for a city."""
    async with httpx.AsyncClient(timeout=10) as c:
        r = await c.get("https://wttr.in/" + city, params={"format": "3"})
        r.raise_for_status()
        return r.text

@mcp.resource("config://units")
def units() -> str:
    """The units this server uses."""
    return "metric"

@mcp.prompt()
def plan_trip(city: str) -> str:
    return f"Plan a 3-day trip to {city}, checking the forecast first."

if __name__ == "__main__":
    mcp.run()   # or mcp.run(transport="streamable-http")
```

What FastMCP derives for you from this code:

- The **tool name** comes from the function name (`get_forecast`).
- The **description** the model reads comes from the docstring. That docstring is a prompt; write it like one.
- The **input schema** comes from the type hints (`city: str` becomes a required string property).
- The **return value** is converted into content blocks.
- `mcp.run()` with no arguments speaks **stdio**; `transport="streamable-http"` starts an HTTP server instead (by default on `http://127.0.0.1:8000/mcp`).

The weather example calls a public website, so it needs network access when the tool runs; everything else in this chapter runs offline.

## A realistic server, step by step

A ticketing server is a good teaching example because it has reads, a write, ids, errors and a natural resource. It keeps data in memory so it runs anywhere.

```python
"""tickets_server.py - a small but realistic MCP server.
Requires: Python 3.10+, pip install "mcp[cli]".  Run: python tickets_server.py (stdio)."""
import logging
import sys
from typing import Annotated, Literal

from pydantic import Field
from mcp.server.fastmcp import Context, FastMCP

logging.basicConfig(stream=sys.stderr, level=logging.INFO)   # never log to stdout on stdio
log = logging.getLogger("tickets")

mcp = FastMCP("tickets")

TICKETS = {
    "T-41": {"id": "T-41", "title": "Password reset email never arrives", "status": "closed",
             "priority": "P3", "body": "Resolved: SPF record fixed.", "comments": []},
    "T-42": {"id": "T-42", "title": "Login fails with SSO", "status": "open",
             "priority": "P2", "body": "Users on the EU tenant get a 500 after the IdP redirect.",
             "comments": []},
    "T-43": {"id": "T-43", "title": "Export to CSV times out", "status": "open",
             "priority": "P3", "body": "Exports over 50k rows time out after 30 s.", "comments": []},
}
SEEN_KEYS: dict[str, dict] = {}            # idempotency key -> comment already created


def summary(t: dict) -> dict:
    """Project a ticket onto the few fields a model needs for a list view."""
    return {"id": t["id"], "title": t["title"], "status": t["status"], "priority": t["priority"]}


@mcp.tool()
def search_tickets(
    status: Literal["open", "closed"],
    text: Annotated[str, Field(description="Optional words to match in the title")] = "",
    limit: Annotated[int, Field(ge=1, le=50)] = 10,
) -> dict:
    """Search support tickets by status, optionally filtering by words in the title.
    Use this to find candidate tickets; then call get_ticket for full details.
    Returns at most `limit` ticket summaries (id, title, status, priority)."""
    words = text.lower().split()
    hits = [summary(t) for t in TICKETS.values()
            if t["status"] == status and all(w in t["title"].lower() for w in words)]
    return {"tickets": hits[:limit], "truncated": len(hits) > limit}


@mcp.tool()
def get_ticket(ticket_id: Annotated[str, Field(description="Ticket id, e.g. 'T-42'")]) -> dict:
    """Get one ticket's full details, including body and comments."""
    ticket = TICKETS.get(ticket_id)
    if ticket is None:
        raise ValueError(f"Ticket {ticket_id} not found. Ticket ids look like 'T-42'; "
                         "use search_tickets to find one.")
    return ticket


@mcp.tool()
async def add_comment(
    ticket_id: str,
    body: Annotated[str, Field(min_length=1, max_length=2000)],
    idempotency_key: Annotated[str, Field(description="Unique per intended comment; reuse it "
                                          "when retrying so the comment is not duplicated")],
    ctx: Context,
) -> dict:
    """Add a comment to a ticket. This WRITES data. Retrying with the same idempotency_key
    returns the original comment instead of adding a duplicate."""
    if idempotency_key in SEEN_KEYS:
        return {"comment": SEEN_KEYS[idempotency_key], "duplicate": True}
    ticket = TICKETS.get(ticket_id)
    if ticket is None:
        raise ValueError(f"Ticket {ticket_id} not found.")
    comment = {"n": len(ticket["comments"]) + 1, "body": body}
    ticket["comments"].append(comment)
    SEEN_KEYS[idempotency_key] = comment
    await ctx.info(f"comment added to {ticket_id}")   # MCP log message to the client
    log.info("comment added ticket=%s", ticket_id)    # server log (stderr)
    return {"comment": comment, "duplicate": False}


@mcp.resource("ticket://{ticket_id}")
def ticket_resource(ticket_id: str) -> str:
    """A ticket as plain text, for attaching to a conversation as context."""
    t = TICKETS.get(ticket_id)
    if t is None:
        raise ValueError(f"Ticket {ticket_id} not found.")
    return f"{t['id']} [{t['status']}, {t['priority']}] {t['title']}\n\n{t['body']}"


@mcp.prompt()
def triage_ticket(ticket_id: str) -> str:
    """Triage a ticket using the team's checklist."""
    return (f"Triage ticket {ticket_id}. First call get_ticket. Then search for similar "
            "closed tickets with search_tickets and say whether this is a duplicate. "
            "Finally propose a priority (P1-P4) with a one-line justification. "
            "Do not add comments unless the user asks.")


if __name__ == "__main__":
    mcp.run()
```

Walk through the decisions, because each one maps to an interview question:

1. **`Literal["open", "closed"]` becomes an enum** in the input schema. The model cannot invent a status.
2. **`Annotated[..., Field(...)]` adds descriptions and bounds** (`ge=1, le=50`, `max_length=2000`). Invalid arguments are rejected by validation before your code runs.
3. **Return objects, not bare lists.** `{"tickets": [...], "truncated": ...}` is unambiguous, extensible and tells the model when there is more. (Depending on SDK version, a bare list may also be split into several content blocks, which is another reason to wrap it.)
4. **Projection.** `search_tickets` returns four fields per ticket, not the whole record. `get_ticket` exists for detail. Small outputs save tokens on every later model call.
5. **Errors the model can act on.** Raising an exception inside a tool is reported to the client as a tool result with `isError` set, carrying your message. "Ticket ids look like T-42; use search_tickets" lets the model recover.
6. **The docstring says when to use the tool and how tools relate** ("find candidates, then call get_ticket"). It also flags the write ("This WRITES data").
7. **Idempotency on the write.** Clients and models retry. With an idempotency key, a retry returns the original comment.
8. **`ctx: Context` is injected by FastMCP** and is not part of the input schema. It lets a tool send log messages and progress to the client.
9. **Logging goes to stderr.** On stdio, stdout carries the protocol.
10. **A resource template** (`ticket://{ticket_id}`) lets a host attach a ticket as context without the model having to call a tool.
11. **A prompt** packages the team's triage procedure as a user-invoked template.

A write as consequential as closing a ticket or issuing a refund should go further than idempotency: require an explicit confirmation path the model cannot supply (chapter 3 covers the pattern, and the case study at the end of this chapter shows one).

## Registering with a client
```json
{
  "mcpServers": {
    "weather": { "command": "python", "args": ["weather.py"] }
  }
}
```

This is the shape used by desktop hosts such as Claude Desktop, whose config file lives at `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS and `%APPDATA%\Claude\claude_desktop_config.json` on Windows. Practical rules that save hours:

- **Use absolute paths** for both the interpreter and the script. The host does not start in your project directory, and `python` may resolve to a different interpreter without your packages.
- **Pass secrets through `env`**, not command-line arguments (which other processes can see):

```json
{
  "mcpServers": {
    "tickets": {
      "command": "/Users/me/proj/.venv/bin/python",
      "args": ["/Users/me/proj/tickets_server.py"],
      "env": { "TICKETS_API_TOKEN": "set-me" }
    }
  }
}
```

- **Restart the host** after editing the config, and check the host's MCP log files when a server does not appear - a crash on import shows up there, not in the chat.
- With `mcp[cli]` installed, `mcp install tickets_server.py` can register a server with Claude Desktop for you.

## Tool design rules (they matter even more here)
1. The **docstring is the prompt** - describe *when* to use the tool and what it returns.
2. Typed, validated parameters; enums for fixed choices.
3. Return compact text/JSON; paginate big results.
4. Never print to stdout in stdio servers (it corrupts the protocol) - log to stderr.
5. Return helpful errors the model can act on.

Further rules that come from shipping servers rather than demos:

6. **Design around tasks, not endpoints.** A REST API with 40 endpoints should usually become 5-10 tools shaped around what users actually do. Too many fine-grained tools confuse the model and spend context on definitions; one giant tool with a `mode` parameter is hard to describe. Aim for a small set of task-oriented tools with clear names, typed parameters and concise results.
7. **Disambiguate neighbouring tools in their descriptions.** If you have `search_tickets` and `list_tickets`, each should say when to prefer it.
8. **Do not expose parameters the model should not control.** Identity comes from the authenticated session, not an `as_user` argument.
9. **Project upstream payloads onto your own output shape.** You save tokens, and a breaking upstream change fails loudly inside your server instead of reaching the model as malformed data.
10. **Mark reads and writes honestly** in names, descriptions and annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`), so hosts can decide what to auto-approve.
11. **Paginate with a cursor or offset and say when results are truncated.**
12. **Keep names stable.** Clients, prompts and evals refer to tool names; renaming is a breaking change.

## Testing and debugging
Use the **MCP Inspector** to list tools, call them manually and view raw JSON-RPC. Add unit tests for tool functions, and an integration test with an MCP client.

### The MCP Inspector

The Inspector is a browser-based tool for exercising a server by hand. Two ways to launch it (the first needs Node.js):

```bash
npx @modelcontextprotocol/inspector python tickets_server.py
mcp dev tickets_server.py          # with "mcp[cli]" installed
```

Use it to check that every tool appears with the description and schema you expect, call tools with good and bad arguments, read resources and render prompts, and watch the raw messages. Most "the model never calls my tool" bugs are visible here: a missing docstring, a parameter typed as a free string where you meant an enum, or a server that crashes on start.

### Unit tests: call the functions directly

FastMCP's decorators register a function and hand it back unchanged, so plain functions are testable as plain Python (requires `pip install pytest`):

```python
"""test_tickets_unit.py"""
import pytest

from tickets_server import get_ticket, search_tickets


def test_search_filters_and_projects():
    out = search_tickets(status="open", text="login")
    assert out == {"tickets": [{"id": "T-42", "title": "Login fails with SSO",
                                "status": "open", "priority": "P2"}], "truncated": False}


def test_search_reports_truncation():
    assert search_tickets(status="open", limit=1)["truncated"] is True


def test_unknown_ticket_error_is_actionable():
    with pytest.raises(ValueError, match="use search_tickets"):
        get_ticket("T-99")
```

### Integration test: talk to the server over the real protocol

This launches the server as a subprocess over stdio, performs the real handshake, and checks discovery, a call, an error result and the idempotent write. It uses `asyncio.run` inside a normal test, so no async pytest plugin is needed:

```python
"""test_tickets_protocol.py"""
import asyncio
import json
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

SERVER = StdioServerParameters(command=sys.executable, args=["tickets_server.py"])


async def exercise():
    async with stdio_client(SERVER) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            names = {t.name for t in (await session.list_tools()).tools}
            assert names == {"search_tickets", "get_ticket", "add_comment"}

            ok = await session.call_tool("search_tickets", {"status": "open"})
            assert not ok.isError
            assert {t["id"] for t in json.loads(ok.content[0].text)["tickets"]} == {"T-42", "T-43"}

            missing = await session.call_tool("get_ticket", {"ticket_id": "T-99"})
            assert missing.isError and "not found" in missing.content[0].text

            args = {"ticket_id": "T-42", "body": "Reproduced on EU tenant", "idempotency_key": "k1"}
            first = await session.call_tool("add_comment", args)
            again = await session.call_tool("add_comment", args)
            assert json.loads(again.content[0].text)["duplicate"] is True
            assert not first.isError


def test_server_over_stdio():
    asyncio.run(exercise())
```

Run the tests from the directory that contains `tickets_server.py`. Add a **contract test** that snapshots each tool's name and input schema and fails when they change, so a breaking change is a deliberate decision rather than an accident.

### Evaluate with a real model

Unit and protocol tests prove the server works. They cannot tell you whether a model will **choose** the right tool. Write 20-50 realistic requests ("is there already a ticket about SSO login?"), run them through a host or agent with your server connected, and check which tools were called with which arguments. Tool-selection evals reveal vague descriptions and overlapping tools that no unit test can catch.

### Debugging checklist

- Server missing from the host: check the host's MCP logs; run the exact command from the config in a terminal; use absolute paths.
- Session dies after the first message: something printed to stdout.
- Model never calls the tool: read the description as if you were the model; look for overlap with another tool.
- Model calls it with bad arguments: tighten the schema (enums, bounds, formats) and improve error messages.
- Works in the Inspector but not in the host: environment differences (working directory, env vars, interpreter).

## Connecting from your own client: MCP inside an agent loop

Hosts like desktop apps do this for you, but building it once shows exactly how MCP and function calling fit together. The client below connects to the tickets server, converts its tools into Claude tool definitions, and runs a bounded agent loop that executes every tool call through MCP. Requirements: `pip install "mcp[cli]" anthropic` and an `ANTHROPIC_API_KEY`.

```python
"""mcp_agent.py - an agent whose tools all come from an MCP server."""
import asyncio
import sys

import anthropic
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

MODEL = "claude-opus-5-5"
MAX_STEPS = 6


def to_claude_tool(tool) -> dict:
    return {"name": tool.name, "description": tool.description or "",
            "input_schema": tool.inputSchema}


def result_text(result) -> str:
    return "\n".join(c.text for c in result.content if c.type == "text") or "(no text content)"


async def main(question: str):
    llm = anthropic.AsyncAnthropic()
    params = StdioServerParameters(command=sys.executable, args=["tickets_server.py"])
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            tools = [to_claude_tool(t) for t in (await session.list_tools()).tools]
            messages = [{"role": "user", "content": question}]
            for step in range(MAX_STEPS):
                last = step == MAX_STEPS - 1
                response = await llm.messages.create(
                    model=MODEL, max_tokens=16000, tools=tools, messages=messages,
                    tool_choice={"type": "none"} if last else {"type": "auto"})
                messages.append({"role": "assistant", "content": response.content})
                calls = [b for b in response.content if b.type == "tool_use"]
                if not calls:
                    return "".join(b.text for b in response.content if b.type == "text")
                results = []
                for call in calls:
                    r = await session.call_tool(call.name, call.input)   # MCP tools/call
                    results.append({"type": "tool_result", "tool_use_id": call.id,
                                    "content": result_text(r), "is_error": bool(r.isError)})
                messages.append({"role": "user", "content": results})
    return "Stopped: step budget exhausted."


if __name__ == "__main__":
    print(asyncio.run(main("Is there an open ticket about SSO login? Summarise it.")))
```

Points worth noticing: the model never knows the tools came from MCP; `isError` maps directly onto the provider's error flag, so the model sees tool failures as recoverable; and the step budget and the forced final answer are the host's job, not the server's. In production you would also add a timeout around each `call_tool`, a per-server allowlist (chapter 3), and a confirmation step before any tool the server marks as destructive. (Some model APIs can also connect to remote MCP servers directly on your behalf; the trade-off is less control over that loop.)

To connect to a remote server instead, swap the transport and keep everything else. In the 1.x SDK:

```python
from mcp.client.streamable_http import streamablehttp_client

async with streamablehttp_client("http://127.0.0.1:8000/mcp") as (read, write, _):
    async with ClientSession(read, write) as session:
        await session.initialize()
        ...
```

## Deploying remotely
Run over Streamable HTTP behind HTTPS, authenticate with OAuth 2.1 / bearer tokens, rate-limit, log tool calls, and version your tool schemas carefully.

A deployment checklist for a remote server:

- **Transport:** `mcp.run(transport="streamable-http")`, behind a reverse proxy or platform load balancer that terminates TLS. Configure host and port for your platform rather than relying on local defaults.
- **Auth:** validate a bearer token on every request; authorise per user inside each tool (chapter 3).
- **State:** if you run several replicas, either keep the server stateless or make session state shareable, because consecutive requests from one session may hit different replicas.
- **Timeouts:** set timeouts on every upstream call inside tools, shorter than the client's request timeout, and return a tool error ("upstream timed out, try a narrower query") rather than hanging.
- **Rate limits and quotas** per user and per tool, especially for tools that hit paid or fragile upstream APIs.
- **Observability:** log every call with tool name, caller identity, status, duration and a trace id; never log tokens or full payloads containing personal data.
- **Health:** a health endpoint that also reports whether upstream systems are reachable.

## Case study from a real project: the MCP server behind an incident-triage copilot

The author's incident-triage copilot project (introduced in the Agentic AI handbook) is a useful reference design because its agents reach data **only** through an MCP server the author built.

**Shape.** The server exposes **20 tools** across an alarm system, a ticketing system and operations; exactly two are writes. It runs over Streamable HTTP on its own port for the copilot backend, and over stdio for desktop hosts and the MCP Inspector, from the same code.

**One credential boundary.** The server holds both source-system bearer tokens - deliberately different tokens for the two systems, checked on the receiving side with a constant-time comparison (`hmac.compare_digest`) - and never logs them. The agent backend holds **no** source-system credential, so compromising the backend gives no access to the alarm or ticketing systems. The design test is simple: remove the MCP server and the copilot has no data.

**Output projection.** Each tool maps upstream payloads onto the server's own output models: an alarm record shrinks from 18 fields to 10. That saves tokens on every call, keeps the tool contract stable, and makes an upstream schema change fail inside the server rather than reaching an agent as malformed data.

**Error mapping.** Connector failures (auth, timeouts, upstream errors) are mapped to consistent tool errors. On the agent side, a failed tool becomes a visible degradation notice and the run continues.

**Discovery at runtime.** The backend opens one MCP session at startup and discovers the catalogue with `list_tools`. The supervisor's plan is validated against the **live** catalogue: a step naming a tool the server does not offer is dropped, never attempted. Each agent's allowlist is also checked against the live catalogue, and a test fails on any mismatch.

**Trace propagation.** A trace id minted at the edge crosses the MCP hop in the request's `_meta` field, where server middleware rebinds it, and reaches both source systems in headers. One search on the trace id reconstructs a request across six processes. The project notes that this was claimed before it actually worked; it was fixed only when a test checked the headers the upstream API really received over real sockets.

**Writes behind gates.** No agent is allowed to call either write tool. Ticket creation happens on a separate, human-initiated endpoint and passes three independent checks: an `approved=true` argument the tool requires, a `confirmed=true` flag at the ticketing API, and an idempotency key so a replayed approval returns the original ticket.

**A bug worth remembering.** When the MCP server was unreachable at startup, the failure surfaced as a cancellation error that would have crashed the backend instead of degrading. A test now covers that path. Startup and shutdown are where async MCP clients most often fail in surprising ways; test them on purpose.

## What interviewers probe in this chapter

- "Build a minimal server" - and explain what FastMCP derives from the docstring and type hints.
- "How do you make a tool hard to misuse?" - enums, bounds, no identity parameters, projection, actionable errors.
- "How do you test an MCP server?" - unit, protocol-level integration, contract snapshots, tool-selection evals.
- "Why must stdio servers never print?" - stdout is the protocol channel.
- "How does an MCP tool reach the model?" - `tools/list`, conversion to function-calling definitions, `tools/call`.

## Common mistakes

- `print()` debugging in a stdio server.
- Mirroring every REST endpoint as a tool.
- Returning raw upstream JSON or HTML.
- Relative paths in the host config.
- Writes without idempotency keys or confirmation.
- Only testing in the Inspector, never with a model choosing tools.
