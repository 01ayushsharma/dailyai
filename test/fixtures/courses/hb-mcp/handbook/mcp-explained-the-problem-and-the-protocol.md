Before MCP, connecting an AI app to N tools meant writing N custom integrations - and repeating that for every AI app (the "N×M problem"). The **Model Context Protocol** is an open standard that fixes this: tools are exposed once as an MCP **server**, and any MCP-capable **client** can use them.

Make the arithmetic concrete, because interviewers like to hear it. Suppose your company has 3 AI applications (an IDE assistant, a support chatbot and an internal agent) and 4 systems they need (GitHub, a ticketing system, a database and an internal API). Without a shared protocol you write and maintain up to **3 x 4 = 12** integrations, each with its own auth handling, schemas and error conventions, and each breaking separately when an API changes. With MCP you write **4 servers** and each app needs **one MCP client implementation**: 4 + 3 = 7 pieces, and adding a fifth system means one new server that all three apps can use at once. It is the same idea that made USB or the Language Server Protocol valuable: agree on the interface once, and both sides can evolve independently.

What MCP standardises:

- **Discovery** - a client asks a server what it offers at runtime, instead of having tool definitions hard-coded.
- **Description** - every tool carries a name, a natural-language description and a JSON Schema for its inputs, in one format every client understands.
- **Invocation** - one request shape for calling a tool, reading a resource or fetching a prompt, and one shape for results and errors.
- **Lifecycle** - how a connection starts, how both sides declare what they support, and how it ends.

What MCP does **not** do: it does not run a model, decide when to call tools, or make a tool safe. The host application and its model decide what to call; the server decides what a call is allowed to do. Keeping that split in mind answers many security questions later.

## Roles
| Role | Example | Job |
|---|---|---|
| **Host** | Claude Desktop, an IDE, your chat app | The user-facing app; manages clients and permissions |
| **Client** | Created by the host, 1:1 with a server | Speaks the protocol |
| **Server** | GitHub, Postgres, your internal API | Exposes tools/resources/prompts |

Messages are **JSON-RPC 2.0**. A session starts with an `initialize` handshake where both sides declare their capabilities.

<figure class="diagram">
<svg viewBox="0 0 760 300" role="img" aria-labelledby="mcp-t mcp-d">
<title id="mcp-t">MCP architecture</title><desc id="mcp-d">A host application contains an LLM and several MCP clients. Each client connects to one MCP server using JSON-RPC over stdio or Streamable HTTP. Servers expose tools, resources and prompts.</desc>
<defs><marker id="ah-mcp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="20" y="24" width="300" height="262" rx="14" fill-opacity="0.4"/><text class="d-label" x="36" y="46">HOST APP (IDE, chat app, agent)</text>
<rect class="d-box" x="45" y="66" width="250" height="46" rx="10"/><text class="d-txt" x="170" y="94">LLM + permissions</text>
<rect class="d-box" x="45" y="135" width="250" height="42" rx="10"/><text class="d-txt" x="170" y="161">MCP client 1</text>
<rect class="d-box" x="45" y="185" width="250" height="42" rx="10"/><text class="d-txt" x="170" y="211">MCP client 2</text>
<rect class="d-box" x="45" y="235" width="250" height="42" rx="10"/><text class="d-txt" x="170" y="261">MCP client 3</text>
<path class="d-line" d="M170 112V133" marker-end="url(#ah-mcp)"/>
<rect class="d-box good" x="500" y="130" width="240" height="52" rx="10"/><text class="d-txt" x="620" y="153">GitHub server</text><text class="d-sub" x="620" y="170">tools</text>
<rect class="d-box good" x="500" y="182" width="240" height="52" rx="10" transform="translate(0 3)"/><text class="d-txt" x="620" y="208">Postgres server</text><text class="d-sub" x="620" y="225">resources + tools</text>
<rect class="d-box good" x="500" y="236" width="240" height="52" rx="10" transform="translate(0 3)"/><text class="d-txt" x="620" y="262">Your API server</text><text class="d-sub" x="620" y="279">tools + prompts</text>
<path class="d-line" d="M295 156H498" marker-start="url(#ah-mcp)" marker-end="url(#ah-mcp)"/><path class="d-line" d="M295 206H498" marker-start="url(#ah-mcp)" marker-end="url(#ah-mcp)"/><path class="d-line" d="M295 256H498" marker-start="url(#ah-mcp)" marker-end="url(#ah-mcp)"/>
<text class="d-sub" x="398" y="146">JSON-RPC 2.0</text><text class="d-sub" x="398" y="196">stdio or Streamable HTTP</text>
</svg>
<figcaption>One host, one client per server. Build a server once and every MCP-capable host can use it.</figcaption>
</figure>

A few details about the roles that interviewers probe:

- **The host owns the user and the model.** It decides which servers to connect, shows the user what is about to happen, asks for consent, and turns MCP tools into tool definitions its model can see. Security policy lives here as much as in the server.
- **Each client holds exactly one connection to one server.** A host talking to five servers runs five clients. That isolation matters: one server cannot see another server's traffic through the protocol.
- **A server can be local or remote.** Locally, the host launches it as a subprocess. Remotely, it is a web service that many hosts and users connect to.
- **The server is where credentials belong.** If the server wraps GitHub, the GitHub token lives in the server process, not in the model's context and not in the prompt.

## The three primitives
- **Tools** - functions the *model* decides to call (`create_issue`, `run_query`).
- **Resources** - read-only data the *application* attaches as context (a file, a schema).
- **Prompts** - parameterised templates the *user* picks (a slash-command).

Clients can also offer servers features such as **sampling** (ask the host's model to generate text) and **roots** (which folders the server may see).

The most useful way to remember the primitives is **who is in control**, because that tells you where to put safety checks.

| Primitive | Controlled by | Discovered with | Used with | Typical examples |
|---|---|---|---|---|
| **Tools** | The model | `tools/list` | `tools/call` | `search_tickets`, `create_issue`, `run_query` |
| **Resources** | The application | `resources/list`, `resources/templates/list` | `resources/read` | A file, a database schema, `ticket://T-42` |
| **Prompts** | The user | `prompts/list` | `prompts/get` | A "triage this ticket" slash command |

### Tools: actions the model chooses

A tool has a **name**, a **description** written for the model, and an **input schema** (JSON Schema). The host lists the server's tools, passes them to its model as ordinary function-calling definitions, and when the model asks for one, the client sends `tools/call` with the name and arguments. Because the model decides when tools run, tools are where prompt injection turns into action - so destructive tools need confirmation and server-side checks. Tools may also carry **annotations** such as `readOnlyHint` or `destructiveHint`; these are hints for the host's UI and are not a security boundary (chapter 3).

### Resources: context the application chooses

A resource is data identified by a **URI** (`file:///repo/README.md`, `postgres://db/schema`, `ticket://T-42`). The application decides which resources to attach to the conversation - for example, the user picks a file, or the host attaches the current schema. Servers can publish **resource templates** with URI parameters (`ticket://{ticket_id}`) so clients can construct URIs, and can support **subscriptions** so the client is notified when a resource changes. Resources are meant to be read without side effects.

A common confusion: "why not make everything a tool?" Because control matters. A read-only `get_schema` tool lets the model pull the schema whenever it wants; a schema *resource* lets the application decide to include it once, predictably, and lets a user see and choose what context the model receives.

### Prompts: templates the user chooses

A prompt is a named, parameterised message template that the user invokes explicitly, often surfaced as a slash command. The server returns ready-made messages, possibly embedding resources. Prompts let a server ship its best practices ("triage this ticket: check duplicates first, then priority rules") rather than leaving every user to write them.

### Client features: sampling, roots and elicitation

Requests do not only flow from client to server. A client can offer features the server may use, if both sides declared them during initialisation:

- **Sampling** - the server asks the client to run a model completion (`sampling/createMessage`). The server needs no model API key of its own, the host stays in control of which model runs and what it costs, and the host can let the user review the request and the result.
- **Roots** - the client tells the server which directories or URIs it may operate in (`roots/list`), and notifies it when they change. This scopes, for example, a filesystem server to the project the user opened.
- **Elicitation** - added in newer revisions of the specification: the server asks the client to collect structured input from the user mid-operation (for example, a missing parameter), with the user able to decline.

Utilities round this out: `ping`, progress notifications for long operations, cancellation, server logging sent to the client, and argument completion. List methods are paginated with a cursor. Servers can also send `list_changed` notifications when their tools, resources or prompts change, so the client can re-fetch them.

## What actually goes over the wire: the lifecycle

Every MCP interaction is JSON-RPC 2.0: **requests** (with an `id`, expecting a response), **responses** (a `result` or an `error` with the same `id`) and **notifications** (no `id`, no response). A connection has three phases.

<figure class="diagram">
<svg viewBox="0 0 760 390" role="img" aria-labelledby="mcplc-t mcplc-d">
<title id="mcplc-t">MCP connection lifecycle</title><desc id="mcplc-d">A sequence between an MCP client and an MCP server. Initialisation: the client sends initialize with its protocol version, capabilities and client info; the server replies with its protocol version, capabilities and server info; the client sends the initialized notification. Operation: the client lists tools and the server returns them with input schemas; the client calls a tool and the server returns content and an isError flag. Shutdown: the client closes stdin or ends the HTTP session.</desc>
<defs><marker id="ah-mcplc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box alt" x="110" y="15" width="140" height="34" rx="8"/><text class="d-txt" x="180" y="37">MCP client</text>
<rect class="d-box good" x="510" y="15" width="140" height="34" rx="8"/><text class="d-txt" x="580" y="37">MCP server</text>
<path class="d-line dash" d="M180 49V372"/><path class="d-line dash" d="M580 49V372"/>
<text class="d-label" x="16" y="114">INIT</text><text class="d-label" x="16" y="254">OPERATE</text><text class="d-label" x="16" y="358">SHUTDOWN</text>
<path class="d-line" d="M182 80H576" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="73">initialize: protocolVersion, capabilities, clientInfo</text>
<path class="d-line" d="M578 120H184" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="113">result: protocolVersion, capabilities, serverInfo</text>
<path class="d-line" d="M182 160H576" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="153">notifications/initialized (no response)</text>
<path class="d-line" d="M182 205H576" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="198">tools/list</text>
<path class="d-line" d="M578 240H184" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="233">result: tools with name, description, inputSchema</text>
<path class="d-line" d="M182 280H576" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="273">tools/call: name, arguments</text>
<path class="d-line" d="M578 315H184" marker-end="url(#ah-mcplc)"/><text class="d-sub" x="380" y="308">result: content blocks, isError</text>
<text class="d-sub" x="380" y="358">client closes stdin (stdio) or ends the HTTP session</text>
</svg>
<figcaption>Capabilities are negotiated once at the start. Until initialisation completes, neither side should send anything except pings (and server log messages).</figcaption>
</figure>

### 1. Initialisation and capability negotiation

The client opens with `initialize`, naming the protocol revision it prefers (revisions are identified by date strings) and the client features it supports:

```json
{"jsonrpc": "2.0", "id": 1, "method": "initialize",
 "params": {"protocolVersion": "2025-06-18",
            "capabilities": {"roots": {"listChanged": true}, "sampling": {}},
            "clientInfo": {"name": "my-host", "version": "1.0.0"}}}
```

The server replies with the revision it will speak and what it offers:

```json
{"jsonrpc": "2.0", "id": 1,
 "result": {"protocolVersion": "2025-06-18",
            "capabilities": {"tools": {"listChanged": true},
                             "resources": {"subscribe": true, "listChanged": true},
                             "prompts": {"listChanged": true},
                             "logging": {}},
            "serverInfo": {"name": "tickets", "version": "0.3.0"}}}
```

Then the client sends the `notifications/initialized` notification and normal operation begins. Two rules to remember:

- **Version negotiation:** if the server supports the client's requested revision it answers with the same one; otherwise it answers with a revision it does support, and the client disconnects if it cannot speak that. SDKs handle this for you; the date strings in these examples are illustrative.
- **Capabilities gate behaviour:** a server that did not declare `resources` should not receive `resources/read`; a client that did not declare `sampling` will not be asked for completions. Each side only uses what the other declared.

### 2. Operation

Discovery and calls look like this:

```json
{"jsonrpc": "2.0", "id": 2, "method": "tools/list"}

{"jsonrpc": "2.0", "id": 2, "result": {"tools": [{
  "name": "search_tickets",
  "description": "Search support tickets by status and optional text. Returns at most `limit` tickets.",
  "inputSchema": {"type": "object",
                  "properties": {"status": {"type": "string", "enum": ["open", "closed"]},
                                 "text": {"type": "string"},
                                 "limit": {"type": "integer", "minimum": 1, "maximum": 50}},
                  "required": ["status"]},
  "annotations": {"readOnlyHint": true}}]}}

{"jsonrpc": "2.0", "id": 3, "method": "tools/call",
 "params": {"name": "search_tickets", "arguments": {"status": "open", "limit": 2}}}

{"jsonrpc": "2.0", "id": 3, "result": {
  "content": [{"type": "text", "text": "{\"tickets\": [{\"id\": \"T-42\", \"title\": \"Login fails\"}]}"}],
  "isError": false}}
```

A tool result contains a list of **content blocks** (text, images, audio, links to resources or embedded resources). Newer revisions also let a tool declare an output schema and return structured content alongside the text.

### Two kinds of error

This distinction comes up in interviews and in debugging:

- **Protocol errors** are JSON-RPC errors: unknown method, malformed request, unknown tool name, invalid arguments. They come back as an `error` object with a code, and indicate a bug in the client or a mismatch between client and server.
- **Tool execution errors** are normal results with `"isError": true` and a message in the content: "ticket T-99 not found", "upstream API timed out". They are meant for the **model** to read and recover from, exactly like the "errors as data" principle in agent design.

```json
{"jsonrpc": "2.0", "id": 4, "error": {"code": -32602, "message": "Unknown tool: delete_all"}}

{"jsonrpc": "2.0", "id": 5, "result": {
  "content": [{"type": "text", "text": "Ticket T-99 not found. Ticket ids look like T-42."}],
  "isError": true}}
```

### 3. Shutdown

There is no special shutdown message. Over stdio, the client closes the server's input stream and waits for the process to exit (escalating to termination if it does not). Over HTTP, the client stops sending requests and can end its session explicitly.

## Transports
- **stdio**: host launches the server as a subprocess - simplest for local tools.
- **Streamable HTTP**: server runs remotely, supports multiple clients and OAuth-based auth.

### stdio in detail

The host starts the server process and exchanges newline-delimited JSON-RPC messages over the process's standard input and output. Consequences:

- **stdout belongs to the protocol.** A stray `print()` in a stdio server writes non-JSON bytes into the message stream and breaks the session. Log to **stderr**, which hosts typically capture into a log file.
- The server runs **with the user's privileges** and inherits the environment the host gives it. That is convenient (it can read local files and use local credentials) and dangerous (a malicious local server can do anything the user can).
- One process per client: there is no multi-user concern, and no network exposure.
- Startup time matters, because the host may launch the server on demand.

### Streamable HTTP in detail

The server is an independent web service exposing a **single MCP endpoint** (for example `https://tools.example.com/mcp`). Clients send each JSON-RPC message as an HTTP **POST**; the server answers either with a single JSON response or by opening a **Server-Sent Events** stream when it needs to send several messages (progress notifications, server-to-client requests) before the final response. A client can also open a GET stream to receive server-initiated messages. Key points:

- **Sessions:** a server may assign a session id in an `Mcp-Session-Id` response header during initialisation; the client sends it back on every later request. A session id identifies a conversation, **not a user** - never use it for authentication.
- **Protocol version header:** newer revisions require the client to send the negotiated version in an `MCP-Protocol-Version` header on subsequent requests.
- **Local HTTP servers must guard against DNS rebinding:** validate the `Origin` header and bind to `127.0.0.1` rather than all interfaces.
- **Auth:** remote servers authenticate with OAuth 2.1 bearer tokens (chapter 3).

Streamable HTTP was introduced in the 2025-03-26 revision of the specification and replaced the earlier HTTP+SSE transport, which used two separate endpoints. You may still meet servers and clients that only speak the older transport.

### Which transport when

| Question | stdio | Streamable HTTP |
|---|---|---|
| Who runs the server? | The host, as a subprocess | You, as a service |
| Users per server | One | Many |
| Auth | Inherits the local user | OAuth 2.1 bearer tokens, per-user authorisation |
| Network exposure | None | Yes: TLS, rate limits, Origin checks |
| Best for | Local files, dev tools, personal scripts, the MCP Inspector | Shared team tools, SaaS integrations, servers in front of internal APIs |
| Deployment | Ship a package or script | Container behind HTTPS, monitored like any API |

Many servers support both: stdio for local development and desktop hosts, HTTP for shared deployment. The incident-triage copilot project in chapter 2 runs its server either way with no code change.

## Where MCP sits next to function calling

MCP does not replace function calling; it feeds it. The model still sees ordinary tool definitions and emits ordinary tool calls. MCP standardises how those definitions are **discovered** and how calls are **delivered** to the process that executes them.

1. At startup, the host's client calls `tools/list` on each connected server.
2. The host converts each MCP tool (name, description, input schema) into its model provider's function-calling format.
3. The model emits a tool call. The host maps the tool name back to the right server and sends `tools/call`.
4. The result's content goes back to the model as a tool result.

So "MCP vs function calling" is a category error worth correcting politely in an interview: function calling is the model-facing mechanism inside one application; MCP is the application-to-tool protocol that lets any application use any tool server.

## Why it matters for your career
MCP is becoming the default integration layer for agents. Being able to explain it - and having built a server - is a strong differentiator in GenAI interviews.

The reason is practical: teams want their internal systems usable from many AI surfaces (IDEs, chat assistants, their own agents) without building each integration several times, and they need someone who understands both the protocol and its security implications. Chapter 2 gets you to a working, tested server; chapter 3 covers the security and architecture judgement that separates a demo from something a company will let near production data.

## What interviewers probe in this chapter

- "What problem does MCP solve?" - the M x N arithmetic, plus discovery, description and invocation.
- "Host, client, server?" - and why each client has exactly one server.
- "Tools vs resources vs prompts?" - who controls each and why that matters for safety.
- "Walk me through initialisation." - `initialize`, capabilities, version negotiation, `initialized`.
- "stdio or Streamable HTTP?" - with the stdout rule and the session-id-is-not-auth point.

## Common misconceptions

- "MCP is a model feature." It is a protocol between applications and tool servers; any model with function calling can benefit.
- "MCP makes tools safe." It makes them discoverable and callable. Safety is the job of the server's checks and the host's consent UI.
- "Resources are just read-only tools." The difference is control: resources are chosen by the application or user, tools by the model.
- "Tool annotations protect me." They are hints from the server, which may itself be untrusted.
