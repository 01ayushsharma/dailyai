# Project Overview: Build Your Own MCP Server

**Goal:** wrap a real REST API as an **MCP server** and use it from an AI client such as Claude Desktop or an MCP-capable IDE - with validated inputs, confirmation before destructive actions, helpful error messages, and an automated contract test.

To keep everything runnable offline, you will first build a small task-manager REST API (it plays the role of the "third-party service", with bearer-token auth like a real one), then wrap it with the official MCP Python SDK. Swapping the mock for a real API later only changes the `api()` helper.

## What you will build
| Tool | Purpose |
|---|---|
| `list_tasks(status)` | Read open, done or all tasks |
| `create_task(title, due)` | Create a task with an optional `YYYY-MM-DD` due date |
| `complete_task(task_id, confirm)` | Mark done - in two steps, so the model must ask the user first |
| `today()` | Today's date, so the model can turn "Friday" into a real date |

Plus a **resource** `tasks://summary` (counts and overdue tasks the app can attach as context) and a **prompt** `weekly_review` (a reusable template the user can pick). You will test it with the MCP Inspector, with a scripted client, and in a real host - and optionally serve it over Streamable HTTP behind a bearer token.

## What you will learn
- MCP tools, resources and prompts in practice, and who controls each
- stdio and Streamable HTTP transports
- Input validation, auth and error design for model-facing APIs
- Writing tool descriptions that make models choose correctly
- Testing with the MCP Inspector and with a contract test

## Architecture
<figure class="diagram">
<svg viewBox="0 0 760 280" role="img" aria-labelledby="pjmcp-t pjmcp-d">
<title id="pjmcp-t">MCP server project architecture</title><desc id="pjmcp-d">A host application such as Claude Desktop or an IDE contains the LLM and an MCP client. The client talks JSON-RPC to your MCP server over stdio locally or Streamable HTTP remotely; the MCP Inspector can connect the same way for testing. The server exposes tools, a resource and a prompt, and calls the Tasks REST API over HTTP with a bearer token.</desc>
<defs><marker id="ah-pj-mcp-server" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="20" y="24" width="200" height="168" rx="14" fill-opacity="0.4"/><text class="d-label" x="34" y="44">HOST APP</text>
<rect class="d-box" x="40" y="56" width="160" height="50" rx="10"/><text class="d-txt" x="120" y="78">LLM</text><text class="d-sub" x="120" y="95">chooses a tool</text>
<rect class="d-box" x="40" y="124" width="160" height="50" rx="10"/><text class="d-txt" x="120" y="146">MCP client</text><text class="d-sub" x="120" y="163">one per server</text>
<path class="d-line" d="M120 106V122" marker-end="url(#ah-pj-mcp-server)"/>
<rect class="d-box warn" x="40" y="212" width="160" height="50" rx="10"/><text class="d-txt" x="120" y="234">MCP Inspector</text><text class="d-sub" x="120" y="251">test without a host</text>
<rect class="d-box good" x="290" y="24" width="230" height="238" rx="14" fill-opacity="0.4"/><text class="d-label" x="304" y="44">YOUR MCP SERVER (FastMCP)</text>
<rect class="d-box" x="305" y="56" width="200" height="50" rx="10"/><text class="d-txt" x="405" y="78">Tools</text><text class="d-sub" x="405" y="95">list / create / complete</text>
<rect class="d-box" x="305" y="124" width="200" height="50" rx="10"/><text class="d-txt" x="405" y="146">Resource</text><text class="d-sub" x="405" y="163">tasks://summary</text>
<rect class="d-box" x="305" y="192" width="200" height="50" rx="10"/><text class="d-txt" x="405" y="214">Prompt</text><text class="d-sub" x="405" y="231">weekly_review</text>
<path class="d-line" d="M202 149H288" marker-start="url(#ah-pj-mcp-server)" marker-end="url(#ah-pj-mcp-server)"/><text class="d-sub" x="245" y="140">JSON-RPC</text><text class="d-sub" x="245" y="168">stdio / HTTP</text>
<path class="d-line dash" d="M202 237H288" marker-start="url(#ah-pj-mcp-server)" marker-end="url(#ah-pj-mcp-server)"/>
<rect class="d-box" x="600" y="104" width="140" height="74" rx="10"/><text class="d-txt" x="670" y="132">Tasks REST API</text><text class="d-sub" x="670" y="150">FastAPI + SQLite</text><text class="d-sub" x="670" y="166">bearer token</text>
<path class="d-line" d="M520 141H598" marker-end="url(#ah-pj-mcp-server)"/><text class="d-sub" x="560" y="132">httpx</text><text class="d-sub" x="560" y="160">REST</text>
</svg>
<figcaption>The host's MCP client speaks JSON-RPC to your server over stdio (local) or Streamable HTTP (remote); your server turns tool calls into authenticated REST calls.</figcaption>
</figure>

Who controls what matters in interviews: **tools** are chosen by the *model*, **resources** are attached by the *application or user* as context, and **prompts** are picked by the *user*, typically as slash-commands. Your server never sees the LLM directly - it only answers JSON-RPC requests from the client - so it must validate every input as if a stranger sent it.

## Tech stack
| Part | Choice |
|---|---|
| MCP server | Official MCP Python SDK (`mcp`), `FastMCP` API |
| HTTP client | httpx (async) |
| Mock third-party API | FastAPI + uvicorn + SQLite |
| Testing | MCP Inspector (`npx @modelcontextprotocol/inspector`) and the SDK's own client |
| Hosts | Claude Desktop, or any IDE or app that supports MCP servers |

## Prerequisites
- Python 3.11+ (the MCP SDK itself needs 3.10 or newer).
- Node.js 18+ for `npx` - only needed to run the MCP Inspector.
- Optional: an MCP-capable host such as Claude Desktop. **No LLM API key is needed**: the host brings the model; your server only provides capabilities.
- Basic async Python (`async def`, `await`) and HTTP status codes.

## Folder layout
```text
mcp-tasks/
  requirements.txt
  tasks_api/
    __init__.py        # empty
    api.py             # mock third-party REST API (bearer-token auth)
  server.py            # the MCP server: tools, resource, prompt
  smoke_test.py        # contract test through the official MCP client
  remote_server.py     # optional: Streamable HTTP behind a bearer token
```

## Definition of done
- Works in a real MCP client with natural-language commands ("create a task to prepare for my RAG interview, due Friday").
- Every tool, the resource and the prompt work in the MCP Inspector, and error cases come back as readable tool errors.
- `complete_task` never completes anything without an explicit confirmation step.
- API failures (service down, bad token, unknown id, invalid date) produce helpful messages instead of stack traces.
- `smoke_test.py` passes against a fresh database.

# Step-by-Step Build

Run all commands from the `mcp-tasks/` folder with your virtual environment active. You will need two or three terminals: one for the Tasks API, one for the MCP server or Inspector, and one for tests.

## Step 1 - Set up the project and a mock Tasks API
```bash
mkdir mcp-tasks
cd mcp-tasks
python -m venv .venv
# macOS / Linux:
source .venv/bin/activate
# Windows PowerShell (instead of the line above):
# .venv\Scripts\Activate.ps1
```

`requirements.txt`:

```text
mcp[cli]>=1.8
httpx>=0.27
fastapi>=0.110
uvicorn>=0.29
pydantic>=2.6
```

```bash
pip install -r requirements.txt
```

If you prefer uv, `uv venv` followed by `uv pip install -r requirements.txt` does the same.

Create `tasks_api/__init__.py` (empty) and `tasks_api/api.py`. It behaves like a typical SaaS API: versioned paths, bearer-token auth, JSON in and out, proper status codes (401, 404, 409, 422).

```python
"""A small task-manager REST API standing in for a real third-party service.

Run: uvicorn tasks_api.api:app --port 8765
"""
import hmac
import os
import sqlite3
from contextlib import contextmanager
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Literal

from fastapi import Depends, FastAPI, Header, HTTPException, Query
from pydantic import BaseModel, Field

DB_PATH = Path(os.environ.get("TASKS_DB", "tasks.db"))
API_TOKEN = os.environ.get("TASKS_API_TOKEN", "dev-token-change-me")

app = FastAPI(title="Example Tasks API")


@contextmanager
def db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        with conn:
            yield conn
    finally:
        conn.close()


with db() as _conn:
    _conn.execute("""CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, due TEXT,
        status TEXT NOT NULL DEFAULT 'open', created_at TEXT NOT NULL, completed_at TEXT)""")


def now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def check_token(authorization: str = Header("")) -> None:
    if not hmac.compare_digest(authorization.encode(), f"Bearer {API_TOKEN}".encode()):
        raise HTTPException(401, "Missing or invalid bearer token")


class NewTask(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    due: date | None = None


@app.get("/v1/tasks", dependencies=[Depends(check_token)])
def list_tasks(status: Literal["open", "done", "all"] = "open", limit: int = Query(50, ge=1, le=200)):
    where = "" if status == "all" else " WHERE status = ?"
    params = ([] if status == "all" else [status]) + [limit]
    with db() as conn:
        rows = conn.execute(f"SELECT * FROM tasks{where} ORDER BY due IS NULL, due, id LIMIT ?", params)
        return [dict(r) for r in rows]


@app.get("/v1/tasks/{task_id}", dependencies=[Depends(check_token)])
def get_task(task_id: int):
    with db() as conn:
        row = conn.execute("SELECT * FROM tasks WHERE id = ?", (task_id,)).fetchone()
    if row is None:
        raise HTTPException(404, "Task not found")
    return dict(row)


@app.post("/v1/tasks", status_code=201, dependencies=[Depends(check_token)])
def create_task(task: NewTask):
    with db() as conn:
        cur = conn.execute("INSERT INTO tasks (title, due, created_at) VALUES (?, ?, ?)",
                           (task.title, task.due.isoformat() if task.due else None, now()))
        row = conn.execute("SELECT * FROM tasks WHERE id = ?", (cur.lastrowid,)).fetchone()
    return dict(row)


@app.post("/v1/tasks/{task_id}/complete", dependencies=[Depends(check_token)])
def complete_task(task_id: int):
    with db() as conn:
        updated = conn.execute("UPDATE tasks SET status = 'done', completed_at = ? WHERE id = ? AND status = 'open'",
                               (now(), task_id)).rowcount
        row = conn.execute("SELECT * FROM tasks WHERE id = ?", (task_id,)).fetchone()
    if row is None:
        raise HTTPException(404, "Task not found")
    if updated == 0:
        raise HTTPException(409, "Task is already done")
    return dict(row)
```

Start it in its own terminal and try it (on Windows PowerShell use `curl.exe`, or open `http://127.0.0.1:8765/docs`):

```bash
uvicorn tasks_api.api:app --port 8765
```

```bash
curl -s -X POST http://127.0.0.1:8765/v1/tasks -H "Authorization: Bearer dev-token-change-me" -H "Content-Type: application/json" -d '{"title": "Read the MCP spec", "due": "2026-11-05"}'
curl -s http://127.0.0.1:8765/v1/tasks -H "Authorization: Bearer dev-token-change-me"
curl -s http://127.0.0.1:8765/v1/tasks
```

**Expected output** (sample - timestamps will differ):

```text
{"id":1,"title":"Read the MCP spec","due":"2026-11-05","status":"open","created_at":"2026-10-29T18:02:11+00:00","completed_at":null}
[{"id":1,"title":"Read the MCP spec","due":"2026-11-05","status":"open","created_at":"2026-10-29T18:02:11+00:00","completed_at":null}]
{"detail":"Missing or invalid bearer token"}
```

## Step 2 - Write the MCP server: tools, a resource and a prompt
`server.py` is the whole MCP server. A few design decisions to notice as you read it:

- **Descriptions are the API for the model.** The docstring of each tool becomes its description; it says *when* to use the tool and the exact argument formats. Type hints become the JSON Schema - `Literal["open", "done", "all"]` turns into an enum the model can see.
- **Validate even though the model "should" be right.** `create_task` checks the title length and parses the date itself, with an error message that shows the expected format.
- **Errors are messages for the model.** `api()` turns HTTP failures into short, actionable sentences. When a tool raises, FastMCP returns a tool result marked as an error, which the model can read and react to ("No task with that id. Call list_tasks...").
- **Destructive actions take two steps.** `complete_task` with `confirm=false` only returns a preview and an instruction to ask the user; the docstring tells the model not to confirm on the user's behalf. Many hosts also ask the user before running any tool - this adds a second, server-side layer.
- **Untrusted text is trimmed.** Task titles come from outside (anyone could have created them), so `task_view()` strips control characters and returns only the fields the model needs.
- **stdout belongs to the protocol.** In stdio mode, JSON-RPC messages travel over stdout, so every log line goes to stderr. A stray `print()` breaks the connection.

```python
"""MCP server exposing the Tasks API as tools, a resource and a prompt.

Run over stdio (for MCP hosts and the Inspector):  python server.py
Run over Streamable HTTP on 127.0.0.1:8000/mcp:     python server.py --http
"""
import logging
import os
import sys
from datetime import date
from typing import Literal

import httpx
from mcp.server.fastmcp import FastMCP

# In stdio mode stdout carries JSON-RPC messages, so logs must go to stderr.
logging.basicConfig(stream=sys.stderr, level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logging.getLogger("httpx").setLevel(logging.WARNING)
log = logging.getLogger("mcp-tasks")

API_URL = os.environ.get("TASKS_API_URL", "http://127.0.0.1:8765").rstrip("/")
API_TOKEN = os.environ.get("TASKS_TOKEN", "dev-token-change-me")
MAX_TITLE = 200

mcp = FastMCP("tasks")


async def api(method: str, path: str, **kwargs) -> dict | list:
    """Call the Tasks API and turn failures into short, actionable messages for the model."""
    headers = {"Authorization": f"Bearer {API_TOKEN}"}
    try:
        async with httpx.AsyncClient(base_url=API_URL, headers=headers, timeout=10) as client:
            r = await client.request(method, path, **kwargs)
    except httpx.TimeoutException:
        raise RuntimeError("The task service timed out. Try again in a moment.") from None
    except httpx.HTTPError as exc:
        raise RuntimeError(f"Could not reach the task service ({type(exc).__name__}). Is it running?") from None
    log.info("%s %s -> %s", method, path, r.status_code)
    if r.status_code == 401:
        raise RuntimeError("The task service rejected our credentials. Check TASKS_TOKEN.")
    if r.status_code == 404:
        raise RuntimeError("No task with that id. Call list_tasks to see valid ids.")
    if r.status_code == 409:
        raise RuntimeError("That task is already done.")
    if r.status_code == 422:
        raise RuntimeError(f"The task service rejected the input: {r.text[:200]}")
    if r.status_code >= 400:
        raise RuntimeError(f"The task service returned HTTP {r.status_code}.")
    return r.json()


def task_view(t: dict) -> dict:
    """Only the fields the model needs. Titles are untrusted text: strip control characters, cap length."""
    title = "".join(ch for ch in str(t["title"]) if ch.isprintable())[:MAX_TITLE]
    return {"id": t["id"], "title": title, "due": t["due"], "status": t["status"]}


@mcp.tool()
def today() -> str:
    """Return today's date as YYYY-MM-DD plus the weekday.

    Use it to turn relative dates such as "Friday" or "next week" into real dates before calling create_task.
    """
    d = date.today()
    return f"{d.isoformat()} ({d.strftime('%A')})"


@mcp.tool()
async def list_tasks(status: Literal["open", "done", "all"] = "open") -> dict:
    """List the user's tasks, soonest due date first.

    Use when the user asks what is pending, overdue, due soon or already finished.
    Args:
        status: "open" (default), "done" or "all".
    """
    tasks = await api("GET", "/v1/tasks", params={"status": status, "limit": 50})
    return {"count": len(tasks), "tasks": [task_view(t) for t in tasks]}


@mcp.tool()
async def create_task(title: str, due: str | None = None) -> dict:
    """Create a new task for the user.

    Args:
        title: short description of the task, at most 200 characters.
        due: optional due date in YYYY-MM-DD format. Call today() first to resolve words like "Friday".
    """
    title = title.strip()
    if not title or len(title) > MAX_TITLE:
        raise ValueError(f"title must be between 1 and {MAX_TITLE} characters")
    if due is not None:
        try:
            date.fromisoformat(due)
        except ValueError:
            raise ValueError("due must be a date in YYYY-MM-DD format, for example 2026-12-31") from None
    return task_view(await api("POST", "/v1/tasks", json={"title": title, "due": due}))


@mcp.tool()
async def complete_task(task_id: int, confirm: bool = False) -> dict:
    """Mark a task as done. This changes data, so it always takes two calls.

    1. Call with confirm=false. You get the task back: show it to the user and ask them to confirm.
    2. Only after the user explicitly says yes, call again with confirm=true. Never confirm on your own.
    Args:
        task_id: the numeric id from list_tasks.
        confirm: must be true to actually complete the task.
    """
    task = task_view(await api("GET", f"/v1/tasks/{task_id}"))
    if not confirm:
        return {"needs_confirmation": True, "task": task,
                "message": f"Ask the user to confirm completing task {task['id']}: {task['title']!r}."}
    return {"completed": True, "task": task_view(await api("POST", f"/v1/tasks/{task_id}/complete"))}


@mcp.resource("tasks://summary")
async def tasks_summary() -> str:
    """Counts of open, overdue and finished tasks, plus the overdue items - context for planning."""
    tasks = await api("GET", "/v1/tasks", params={"status": "all", "limit": 200})
    today_iso = date.today().isoformat()
    open_tasks = [t for t in tasks if t["status"] == "open"]
    overdue = [t for t in open_tasks if t["due"] and t["due"] < today_iso]
    lines = [f"Open: {len(open_tasks)}", f"Overdue: {len(overdue)}", f"Done: {len(tasks) - len(open_tasks)}"]
    lines += [f"- overdue #{t['id']}: {task_view(t)['title']} (due {t['due']})" for t in overdue[:10]]
    return "\n".join(lines)


@mcp.prompt()
async def weekly_review(focus: str = "") -> str:
    """Weekly review: what got done, what is overdue, and a plan for the next 7 days."""
    summary = await tasks_summary()
    extra = f"\nPay special attention to: {focus}" if focus else ""
    return (f"Here is my current task summary:\n{summary}\n\n"
            "Run my weekly review. Call list_tasks with status 'all', then give me: "
            "1) what I finished, 2) what is overdue and why it might be stuck, "
            "3) a plan for the next 7 days with at most 5 priorities. "
            "Do not create or complete tasks without asking me first." + extra)


if __name__ == "__main__":
    log.info("starting tasks MCP server; API at %s", API_URL)
    if "--http" in sys.argv:
        mcp.run(transport="streamable-http")  # default endpoint: http://127.0.0.1:8000/mcp
    else:
        mcp.run()  # stdio
```

Start it once directly to make sure it imports cleanly. It will sit waiting for JSON-RPC on stdin - that is correct. Press Ctrl+C to stop it.

```bash
python server.py
```

**Expected output** (sample, on stderr - nothing should appear on stdout):

```text
2026-10-29 23:41:07,512 INFO starting tasks MCP server; API at http://127.0.0.1:8765
```

## Step 3 - Test with the MCP Inspector
The MCP Inspector is the official debugging UI: it starts your server, connects as a client, and lets you list and call everything by hand while showing the raw JSON-RPC traffic. With the Tasks API still running, start it from a second terminal:

```bash
npx @modelcontextprotocol/inspector python server.py
```

(`mcp dev server.py`, installed with `mcp[cli]`, launches the same Inspector.) The command prints a local URL - open it, check that the transport is STDIO with the command `python server.py`, and click **Connect**. Then work through this list:

1. **Tools - List Tools.** All four tools appear with their descriptions. Open `list_tasks` and check that `status` is offered as an enum.
2. Run `today`, then `create_task` with `{"title": "Prepare for RAG interview", "due": "2026-11-06"}`.
3. Run `create_task` with `due` set to `next friday` - the result must be flagged as an **error** with the format hint, not a crash.
4. Run `complete_task` with the new id and no `confirm` - you get `needs_confirmation`. Run it again with `confirm` set to true.
5. Run `complete_task` with id `9999` - a readable "No task with that id" error.
6. **Resources** - read `tasks://summary`. **Prompts** - get `weekly_review` with a `focus` value.
7. Stop the Tasks API and call `list_tasks` again - "Could not reach the task service". Start it again.

**Expected output** (sample - the `create_task` result as the Inspector shows it; ids and dates will differ):

```text
{
  "id": 2,
  "title": "Prepare for RAG interview",
  "due": "2026-11-06",
  "status": "open"
}
```

Keep the Inspector's message history open while you do this once: seeing `initialize`, `tools/list` and `tools/call` requests and their responses is the fastest way to understand what MCP actually is.

## Step 4 - Add an automated contract test
Clicking through the Inspector does not scale. `smoke_test.py` starts `server.py` exactly like a host would (over stdio, using the SDK's own client) and exercises every capability, including an error path. Run it after every change.

The environment is passed explicitly: the SDK's stdio client does not forward your whole environment to the server process by default, so variables such as `TASKS_TOKEN` would otherwise be missing - the same reason host configs have an `env` section.

```python
"""Contract test: start server.py over stdio with the official MCP client and exercise every feature.

Run: python smoke_test.py   (the Tasks API must be running)
"""
import asyncio
import json
import os
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
from pydantic import AnyUrl


def text_of(result) -> str:
    return "\n".join(getattr(block, "text", "") for block in result.content)


async def main() -> None:
    params = StdioServerParameters(command=sys.executable, args=["server.py"], env=dict(os.environ))
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            tools = await session.list_tools()
            names = sorted(t.name for t in tools.tools)
            assert names == ["complete_task", "create_task", "list_tasks", "today"], names
            print("tools:", names)

            created = await session.call_tool("create_task", {"title": "Prepare for RAG interview", "due": "2026-11-06"})
            assert not created.isError, text_of(created)
            task = json.loads(text_of(created))
            print("create_task:", task)

            listed = json.loads(text_of(await session.call_tool("list_tasks", {"status": "open"})))
            assert any(t["id"] == task["id"] for t in listed["tasks"])
            print("list_tasks: count =", listed["count"])

            preview = json.loads(text_of(await session.call_tool("complete_task", {"task_id": task["id"]})))
            assert preview["needs_confirmation"] is True
            done = json.loads(text_of(await session.call_tool("complete_task", {"task_id": task["id"], "confirm": True})))
            assert done["task"]["status"] == "done"
            print("complete_task: confirmation required, then", done["task"]["status"])

            bad = await session.call_tool("create_task", {"title": "x", "due": "next friday"})
            assert bad.isError
            print("bad date ->", text_of(bad)[:90])

            missing = await session.call_tool("complete_task", {"task_id": 999999})
            assert missing.isError
            print("unknown id ->", text_of(missing)[:90])

            summary = await session.read_resource(AnyUrl("tasks://summary"))
            print("resource:", summary.contents[0].text.splitlines()[:3])

            prompt = await session.get_prompt("weekly_review", {"focus": "interview prep"})
            print("prompt:", prompt.messages[0].content.text.splitlines()[0])
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    asyncio.run(main())
```

```bash
python smoke_test.py
```

**Expected output** (sample - ids, counts and the exact error prefix added by the SDK will differ; server log lines on stderr are left out):

```text
tools: ['complete_task', 'create_task', 'list_tasks', 'today']
create_task: {'id': 3, 'title': 'Prepare for RAG interview', 'due': '2026-11-06', 'status': 'open'}
list_tasks: count = 2
complete_task: confirmation required, then done
bad date -> Error executing tool create_task: due must be a date in YYYY-MM-DD format, for example 2026-12
unknown id -> Error executing tool complete_task: No task with that id. Call list_tasks to see valid ids.
resource: ['Open: 1', 'Overdue: 0', 'Done: 1']
prompt: Here is my current task summary:
ALL CHECKS PASSED
```

## Step 5 - Connect a real MCP client
Hosts start stdio servers themselves, using a command you put in their config. For **Claude Desktop**, open its config file (Settings - Developer - Edit Config, or directly: `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS, `%APPDATA%\Claude\claude_desktop_config.json` on Windows) and add:

```json
{
  "mcpServers": {
    "tasks": {
      "command": "/absolute/path/to/mcp-tasks/.venv/bin/python",
      "args": ["/absolute/path/to/mcp-tasks/server.py"],
      "env": {
        "TASKS_API_URL": "http://127.0.0.1:8765",
        "TASKS_TOKEN": "dev-token-change-me"
      }
    }
  }
}
```

Use **absolute paths** and the Python inside your virtual environment - the host does not activate your venv. On Windows the interpreter is `.venv\Scripts\python.exe`, and backslashes must be doubled inside JSON (`"C:\\Users\\you\\mcp-tasks\\server.py"`). Fully quit and restart the host after editing. IDEs and other hosts use very similar JSON (a command, arguments and environment variables); check your client's documentation for the file location and top-level key.

Keep the Tasks API running, then try these in the host:

- "What's on my task list?"
- "Create a task to prepare for my RAG interview due Friday."
- "Mark the RAG interview task as done." (it should ask you to confirm first)
- Pick the `weekly_review` prompt from the host's prompt or slash-command menu, if it shows prompts.

**Expected output** (sample - the host's wording and the order of tool calls will differ):

```text
You:   Create a task to prepare for my RAG interview due Friday.
Tool:  today() -> "2026-10-29 (Thursday)"
Tool:  create_task(title="Prepare for RAG interview", due="2026-10-30")
Host:  Done - I've added "Prepare for RAG interview", due Friday 30 October 2026.
You:   Mark it as done.
Tool:  complete_task(task_id=3, confirm=false)
Host:  Just to confirm: mark task 3 "Prepare for RAG interview" as done?
You:   Yes.
Tool:  complete_task(task_id=3, confirm=true)
Host:  Marked as done.
```

If the model picks the wrong tool or passes a badly formatted argument, improve the docstring - that is the lever you control - and re-test.

## Step 6 - Go remote with Streamable HTTP (optional)
stdio is perfect for a server running on the user's own machine. To share one server between users or machines, use **Streamable HTTP**: `python server.py --http` serves the MCP endpoint at `http://127.0.0.1:8000/mcp`. A remote server must never be open to the world, so `remote_server.py` wraps the SDK's Streamable HTTP app (the same app `mcp.run(transport="streamable-http")` uses internally) in a tiny ASGI middleware that requires a bearer token. If your SDK version differs, check the SDK README for how it exposes this app.

```python
"""Optional: serve the MCP server over Streamable HTTP behind a bearer-token check.

Run: python remote_server.py    (endpoint http://127.0.0.1:8000/mcp)
Before exposing it anywhere, put it behind HTTPS (a reverse proxy or your platform's TLS).
"""
import hmac
import os

import uvicorn

from server import mcp

TOKEN = os.environ.get("MCP_SERVER_TOKEN", "")


class BearerAuth:
    """Minimal ASGI middleware: reject HTTP requests that lack the right bearer token."""

    def __init__(self, app, token: str) -> None:
        self.app = app
        self.expected = f"Bearer {token}".encode()

    async def __call__(self, scope, receive, send):
        if scope["type"] == "http":
            supplied = dict(scope.get("headers") or []).get(b"authorization", b"")
            if not hmac.compare_digest(supplied, self.expected):
                await send({"type": "http.response.start", "status": 401,
                            "headers": [(b"content-type", b"application/json"), (b"www-authenticate", b"Bearer")]})
                await send({"type": "http.response.body", "body": b'{"error": "unauthorized"}'})
                return
        await self.app(scope, receive, send)  # lifespan events pass straight through


if __name__ == "__main__":
    if len(TOKEN) < 32:
        raise SystemExit("Set MCP_SERVER_TOKEN to a long random value first.")
    uvicorn.run(BearerAuth(mcp.streamable_http_app(), TOKEN), host="127.0.0.1", port=8000)
```

Generate a token, start the server, and check that requests without it are refused:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
export MCP_SERVER_TOKEN="paste-the-generated-value-here"   # PowerShell: $env:MCP_SERVER_TOKEN = "..."
python remote_server.py
curl -s -i -X POST http://127.0.0.1:8000/mcp -H "Content-Type: application/json" -d "{}"
```

**Expected output** (sample - the last command, from a second terminal; header order and dates will differ):

```text
HTTP/1.1 401 Unauthorized
date: Thu, 29 Oct 2026 18:20:41 GMT
server: uvicorn
content-type: application/json
www-authenticate: Bearer
transfer-encoding: chunked

{"error": "unauthorized"}
```

To test the authenticated path, connect the MCP Inspector with the **Streamable HTTP** transport to `http://127.0.0.1:8000/mcp` and add the `Authorization: Bearer [your-token]` header in its authentication settings. For a real deployment, also add: HTTPS, request logging (without secrets), rate limits per token, validation of the `Origin` header, and - for multi-user servers - per-user OAuth, which the MCP specification and the SDK support. A single shared token is fine for a personal server, not for a product.

# Troubleshooting

## The client connects, then immediately disconnects (stdio)
Something wrote to stdout - a `print()`, a library banner or a debugger. In stdio mode stdout must contain only JSON-RPC. Log to stderr (as `server.py` does) and run `python server.py` by hand to see any startup error.

## `ModuleNotFoundError: No module named 'mcp'` when the host starts the server
The host is using a different Python. Point `command` at the absolute path of the interpreter inside `.venv`, not at plain `python`.

## The tools do not appear in Claude Desktop
Fully quit and restart the app after editing the config, validate the JSON (a trailing comma is enough to break it), and check the MCP logs. Claude Desktop writes them to `~/Library/Logs/Claude/` on macOS and to `%APPDATA%\Claude\logs` on Windows.

## "Could not reach the task service"
The Tasks API is not running, or `TASKS_API_URL` is wrong in the environment of the process that runs `server.py` (remember: the host's `env` block, not your terminal).

## "The task service rejected our credentials"
`TASKS_TOKEN` (used by the MCP server) must match `TASKS_API_TOKEN` (used by the API). Both default to the same development value; if you change one, change the other.

## `npx: command not found`
Install Node.js 18 or newer; `npx` ships with it. The Inspector is only a testing tool - your server does not need Node.js.

## The Inspector cannot start the server
Run the exact same command in a terminal from the same folder and read the error. Relative paths are resolved from the folder the Inspector was started in.

## The model completes tasks without asking
The two-step pattern relies on the model following the tool description, and most hosts also ask the user to approve tool calls. For a hard guarantee, keep destructive operations behind a human-only interface, or use MCP elicitation (the server asks the user directly) if your SDK and host support it.

## `address already in use` on port 8000
Another server is using it (perhaps a uvicorn from another project). Stop it, then start the HTTP server again.

## Remote requests always get 401
The header must be exactly `Authorization: Bearer [token]` with the same value as `MCP_SERVER_TOKEN` in the server's environment.

# Extensions and Interview Talking Points

## Level-ups
- **OAuth per-user authentication** for the remote server, so each user's token only sees their tasks.
- **Pagination and filtering tools** (`search_tasks(query, due_before)`) with cursors instead of a fixed limit of 50.
- **Elicitation or confirmation for destructive tools**, replacing the two-call pattern where hosts support it.
- **Tool annotations** that tell hosts which tools are read-only and which are destructive.
- **Contract tests in CI:** run `smoke_test.py` against a throwaway database on every push.
- **A real backend:** swap the mock for GitHub issues, Todoist or Jira by rewriting only `api()` and `task_view()`.
- **Publish it** with a README that lists every tool, example prompts, required environment variables and the security model.

## How to present it in 90 seconds
**EXAMPLE pitch - replace the brackets with your own details:**

> "I built an MCP server that exposes a task-manager API to any MCP host. It has [N] tools with typed, validated inputs, a summary resource and a weekly-review prompt. I treated the tool descriptions as the model-facing API, made the destructive tool a two-step confirm, and turned every API failure into a message the model can act on. I tested it three ways: by hand in the MCP Inspector, with a contract test that drives the server through the official client and checks [N] cases including error paths, and in [your host] with natural-language requests. Then I served it over Streamable HTTP behind token auth. The main thing I learned was [your real lesson - for example how much tool-description wording changed which tool the model picked]."

## Questions you should be ready for
- **Why MCP instead of a custom plugin for each app?** One server works with every MCP-capable host, instead of N integrations for N apps. The protocol standardises discovery (list tools, resources, prompts), invocation and transport, so hosts and servers can evolve independently.
- **How did you write tool descriptions so the model chooses correctly?** Say when to use the tool (and when not), give exact argument formats with an example, keep tools non-overlapping, and test with real phrasing in a host - then iterate on the wording.
- **What if a task title contains a prompt injection?** Tool output is untrusted data that lands in the model's context. Mitigations: return only needed fields, strip control characters and cap lengths, make write actions require confirmation, and give the server least-privilege API credentials so a hijacked model cannot do much.
- **stdio or HTTP - what are the trade-offs?** stdio: the host launches the server locally, no network exposure, simple, one user. Streamable HTTP: shared and remote, works across machines, but you now own authentication, TLS, rate limiting and multi-tenancy.
- **Tools versus resources versus prompts?** Tools are model-controlled actions, resources are application-controlled context, prompts are user-selected templates. Choosing the right primitive keeps the model from having to "decide" things the user or app should control.
- **How do you test an MCP server?** Unit-test the business logic, use the Inspector for exploration, and run contract tests through the official client (including error cases) in CI. Finally, test real phrasing in a host, because a correct server can still be badly described.
- **What happens when the backing API is slow or down?** Timeouts on every call, clear "service unavailable" messages the model can relay, no partial writes, and idempotent write operations so a retry is safe.

# Self-Check Checklist

## Functionality
- [ ] The Tasks API creates, lists and completes tasks, and rejects requests without the token.
- [ ] `python server.py` starts without writing anything to stdout.
- [ ] All tools, the resource and the prompt work in the MCP Inspector.
- [ ] `python smoke_test.py` prints ALL CHECKS PASSED.
- [ ] A real host can create a task from "due Friday" and asks before completing one.

## Quality and evals
- [ ] Every tool description says when to use the tool and the exact argument formats.
- [ ] Error paths (bad date, unknown id, API down, wrong token) return readable tool errors.
- [ ] You changed at least one description after watching a model misuse a tool, and noted the effect.

## Security
- [ ] Logs go to stderr and never include tokens.
- [ ] Destructive actions need an explicit confirmation step.
- [ ] Titles from the API are treated as untrusted text (trimmed, capped).
- [ ] The remote server refuses requests without a strong bearer token, and you can list what a production deployment would add (HTTPS, OAuth, rate limits, Origin checks).
- [ ] Real API tokens live in environment variables or the host's `env` block, never in the code.

## Interview readiness
- [ ] You can explain the host, client and server roles, and who controls tools, resources and prompts.
- [ ] You can describe what travels over the wire for a tool call (from the Inspector history).
- [ ] Your 90-second pitch uses only details from your own build.
- [ ] You can answer every question above without notes.
