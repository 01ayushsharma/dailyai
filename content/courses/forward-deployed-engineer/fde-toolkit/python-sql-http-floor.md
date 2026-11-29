> **Before you start:** you already write Python, read SQL and call HTTP APIs - if any of the three is shaky, [Python for AI](#/item/python-for-ai) covers them properly. This lesson does not teach any of the three. It teaches what changes about them when the interpreter, the database and the network all belong to somebody else. All Kestrel Water data is **fictional**.

## Why this matters

Week one at Kestrel Water ends with a laptop that cannot reach the internet directly, a read-only credential on a database you may not alter, and an API whose documentation was written in 2019. Nothing about that is a skills problem. It is a *position* problem: on your own machine you own every layer, and on site you own none of them.

That is the whole difference between being a good engineer and being useful in the field. The floor under this job is not "knows Python". It is being able to open a strange schema, ask the one question that stops you building on a wrong assumption, and tell the difference between an API that said no and a network that said no - before you have spent a day on the wrong theory. The language itself you can look up; the language reference is not what is missing at four o'clock on a Thursday.

If you want the language, the shared modules and `python-for-ai` cover it properly. What follows is the slice you use on site, and the habits that go with it.

## The idea

### Python, on a machine you did not build

The constraint is not elegance, it is **what is already there**. On a client laptop or a client server, `pip install` may need a change request, an internal mirror, or a proxy exception that takes four days. So:

- **Standard library first.** `sqlite3`, `json`, `csv`, `pathlib`, `dataclasses`, `datetime`, `html`, `hashlib`, `subprocess`. Most of the first fortnight is possible with nothing else. Every dependency you add is a question you will answer in the security review in week six.
- **Pin what you do add, in a file, and know why each one is there.** "It came with the template" is not an answer you want to give to Noor Abubakar, Kestrel's IT security lead.
- **Target their Python, not yours.** Ask early. If their build servers run an older interpreter than your laptop, you want to know in week one, not when the first deployment fails.
- **A notebook is not a deliverable.** It is fine for the twenty minutes where you are finding out what a column contains. The moment anything in it matters to someone else, it becomes a file with a name, in version control, that runs end to end from a cold start.

The one habit that pays for itself: write every piece of analysis as a function that takes a connection and returns data, so that the same code can be run by you in a terminal, by a test, and later by the service. Work that only exists as cells in an order you happen to remember is work you will do twice.

### SQL, over a database you cannot migrate

This is the part that is genuinely different from most engineering jobs. The client's schema is not yours to fix. You will not add an index, you will not add a column, and if you ask for a migration you are asking for a change-advisory meeting, so you had better need it.

What you do instead:

- **Ask the database what it is.** `PRAGMA table_info(...)` in SQLite, `information_schema.columns` elsewhere. The diagram you were emailed is a description of the system somebody intended.
- **Profile before you trust a column.** Count the rows, count the distinct values, count the nulls, and look at the minimum and maximum. Three lines of SQL, and it is how you find out that a `CHECK` constraint has been off since 2021 or that eighty per cent of a column arrived in one week. This is a small taste of module 10, where profiling becomes the job.
- **Always use parameters.** Not only because `contacts.body` is text typed by a member of the public, but because string-formatted SQL is the thing a security reviewer greps for first, and finding one is how they decide how carefully to read the rest.
- **Read-only until proven otherwise.** Ask for a read-only credential on day one and keep it for as long as you can. "I physically cannot write to your billing database" is the most reassuring sentence available to you in week one, and it is free.
- **Never `SELECT *` into anything a person will read.** The column order of someone else's table is not a contract, and a report that silently gains a column is a report that silently loses trust.

### HTTP, through a network you do not control

Your request to Kestrel's billing API does not go to Kestrel's billing API. It goes to a proxy, which may be inspecting TLS with the client's own root certificate, which then decides whether that host is on an allow list, which then forwards it.

<figure class="diagram">
<svg viewBox="0 0 760 196" role="img" aria-labelledby="hp-t hp-d">
<title id="hp-t">The five places a request can fail, and who owns each one</title><desc id="hp-d">A request leaves your laptop and passes through DNS, the client's outbound proxy, TLS inspection using the client's own root certificate, and an allow list, before it reaches the billing API. Only the last step is the API. Failures at each earlier step look like API failures unless you read the status code: a 407 means the proxy wants credentials, a 403 with a policy message means the host is not allow-listed, and a certificate error means the client's root certificate is not trusted by your Python.</desc>
<text class="d-label" x="20" y="18">YOUR REQUEST, AND THE FOUR THINGS IT MEETS BEFORE THE API</text>
<rect class="d-box" x="20" y="34" width="128" height="52" rx="8"/><text class="d-txt" x="84" y="56">your laptop</text><text class="d-sub" x="84" y="73">httpx, a timeout</text>
<rect class="d-box warn" x="168" y="34" width="128" height="52" rx="8"/><text class="d-txt" x="232" y="56">proxy</text><text class="d-sub" x="232" y="73">407 = credentials</text>
<rect class="d-box warn" x="316" y="34" width="128" height="52" rx="8"/><text class="d-txt" x="380" y="56">TLS inspection</text><text class="d-sub" x="380" y="73">their root CA</text>
<rect class="d-box warn" x="464" y="34" width="128" height="52" rx="8"/><text class="d-txt" x="528" y="56">allow list</text><text class="d-sub" x="528" y="73">403 = not listed</text>
<rect class="d-box good" x="612" y="34" width="128" height="52" rx="8"/><text class="d-txt" x="676" y="56">billing API</text><text class="d-sub" x="676" y="73">404, 429, 500</text>
<path class="d-line" d="M148 60H166"/><path class="d-line" d="M296 60H314"/><path class="d-line" d="M444 60H462"/><path class="d-line" d="M592 60H610"/>
<rect class="d-box alt" x="20" y="106" width="720" height="34" rx="8"/><text class="d-txt" x="380" y="127">read the status code before the body: the body is often the proxy's, not the API's</text>
<rect class="d-box" x="20" y="150" width="720" height="34" rx="8"/><text class="d-txt" x="380" y="171">you own the first box. ask who owns each of the other four, by name, in week one</text>
</svg>
</figure>

Three practical consequences. **Set a timeout on every request** - the default in most clients is "wait forever", and a proxy that drops traffic silently will hang your service rather than fail it. **Respect the environment's proxy settings** (`HTTPS_PROXY`, `NO_PROXY`) rather than hard-coding a host, because they will change and they are not yours. And **read the status code before the body**, because a 407 or a policy-flavoured 403 is the network telling you something that has nothing to do with the API you are debugging.

The ladder, in order, when something does not connect: does the name resolve, does the TCP connection open, does TLS complete, does the proxy accept you, does the API accept you. Walking it in order takes five minutes. Guessing takes an afternoon and ends with you emailing the wrong team.

## Example

Two halves: a query over someone else's table, then a request through someone else's proxy. The HTTP half uses `httpx`'s mock transport so the whole file runs offline with no network.

```python
"""The floor, in one file: read someone else's table, then call something
through someone else's proxy. Python 3.11, stdlib plus httpx. Runs offline.
All Kestrel data is fictional."""
import json
import sqlite3

import httpx

# --- 1. SQL you did not design ------------------------------------------------

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.executescript("""
CREATE TABLE meter_readings (reading_id INTEGER PRIMARY KEY, meter_id TEXT,
  read_on DATE, value_m3 REAL,
  source TEXT CHECK (source IN ('customer','smart','visit','estimate')),
  quality TEXT);
""")
conn.executemany(
    "INSERT INTO meter_readings VALUES (?,?,?,?,?,?)",
    [(9001, "MTR-4471902", "2025-09-30", 412.0, "estimate", "ok"),
     (9002, "MTR-4471902", "2026-01-05", 498.5, "customer", "ok"),
     (9005, "MTR-4472310", "2025-09-28", 77.5, "estimate", "suspect"),
     (9006, "MTR-4472310", "2026-01-06", 96.0, "visit", "ok")],
)

# Ask the database what it is, rather than trusting the diagram you were sent.
columns = [r["name"] for r in conn.execute("PRAGMA table_info(meter_readings)")]
print("columns:", ", ".join(columns))

# Profile the column whose name you are about to believe. One query, every time.
print("source:", [tuple(r) for r in conn.execute(
    "SELECT source, count(*) AS n, min(read_on) AS first, max(read_on) AS last "
    "FROM meter_readings GROUP BY source ORDER BY n DESC")])

# The query itself: parameters, never string formatting, even for your own ids.
meter_id = "MTR-4471902"
reads = conn.execute(
    "SELECT read_on, value_m3, source, quality FROM meter_readings "
    "WHERE meter_id = ? ORDER BY read_on",
    (meter_id,),
).fetchall()
moved = round(reads[-1]["value_m3"] - reads[0]["value_m3"], 1)
print(f"{meter_id}: {reads[0]['read_on']} -> {reads[-1]['read_on']}, {moved} m3 consumed")

# --- 2. HTTP through a proxy you do not control -------------------------------

ROUTES = {
    "/no-proxy-auth": httpx.Response(407, text="Proxy Authentication Required"),
    "/not-allow-listed": httpx.Response(403, text="blocked by policy: host not in allow list"),
    "/v1/accounts/KW-100417": httpx.Response(
        200, json={"account_id": "KW-100417", "status": "active"}),
    "/v1/accounts/KW-000000": httpx.Response(404, json={"error": "unknown account"}),
}


def corporate_network(request: httpx.Request) -> httpx.Response:
    """Stands in for Kestrel's proxy and API so this lesson runs with no network."""
    return ROUTES.get(request.url.path, httpx.Response(502, text="bad gateway"))


def fetch(client: httpx.Client, path: str) -> str:
    """Read the status code before the body. The body is often the proxy's, not the API's."""
    try:
        reply = client.get(path)
    except httpx.TimeoutException:
        return f"{path}: timed out after {client.timeout.read}s - nothing was read"
    if reply.status_code == 407:
        return f"{path}: 407 - the proxy wants credentials; this is not your API failing"
    if reply.status_code == 403 and "allow list" in reply.text:
        return f"{path}: 403 from the network, not the API - ask for the host to be allow-listed"
    if reply.status_code >= 500:
        return f"{path}: {reply.status_code} - upstream or gateway; retry, then escalate"
    if reply.status_code >= 400:
        return f"{path}: {reply.status_code} - the API answered and said no: {reply.json()}"
    return f"{path}: 200 - {json.dumps(reply.json())}"


with httpx.Client(
    base_url="https://billing.kestrel.invalid",
    timeout=httpx.Timeout(5.0, connect=2.0),
    headers={"user-agent": "waterline/0.1 (ostrava-analytics)"},
    transport=httpx.MockTransport(corporate_network),
) as client:
    for path in ROUTES:
        print(fetch(client, path))
```

Output:

```text
columns: reading_id, meter_id, read_on, value_m3, source, quality
source: [('estimate', 2, '2025-09-28', '2025-09-30'), ('visit', 1, '2026-01-06', '2026-01-06'), ('customer', 1, '2026-01-05', '2026-01-05')]
MTR-4471902: 2025-09-30 -> 2026-01-05, 86.5 m3 consumed
/no-proxy-auth: 407 - the proxy wants credentials; this is not your API failing
/not-allow-listed: 403 from the network, not the API - ask for the host to be allow-listed
/v1/accounts/KW-100417: 200 - {"account_id": "KW-100417", "status": "active"}
/v1/accounts/KW-000000: 404 - the API answered and said no: {'error': 'unknown account'}
```

The profiling query is the most useful three lines in the file. It tells you the shape of `source` before you write a single line that depends on it - and `source` is a column this engagement will have opinions about later.

## Common mistakes

- **Debugging the API when the network said no.** A 407 and a policy-worded 403 are not the API. Read the status code, then the body, then decide whose problem it is.
- **No timeout.** The failure mode of a client network is usually silence, not an error. A service without timeouts does not fail; it stops.
- **String-formatted SQL.** Parameterise everything, including ids you believe you generated yourself. It is also the first thing a security reviewer looks for.
- **Trusting the schema diagram.** Ask the database. Then profile the two or three columns your design actually rests on.
- **Asking for write access you do not need.** Every extra permission is a question in the security review and a risk on the log. Read-only is a feature in week one.
- **Installing a package to do something the standard library does.** On a locked-down estate, each dependency costs you days now and answers later.
- **Leaving the work in a notebook.** If someone else will depend on the number, it belongs in a file that runs from cold.

## Try it

Using the Example, add a fifth route to `ROUTES` that returns `httpx.Response(429, json={"error": "rate limited"}, headers={"retry-after": "30"})`, and decide - without writing the retry - what `fetch` should print for it and why it is different from the 502 case.

**Expected result:** your branch should fire before the generic `>= 400` branch and should say something like *"429 - the API accepted you and is asking you to slow down; wait 30s"*. The point is the distinction: a 502 is somebody else's outage and a retry is a reasonable guess, whereas a 429 is the API working correctly and telling you the terms. Retrying a 429 immediately is how a pilot gets a vendor's whole IP range blocked by a client's platform team in week three, which is a conversation worth never having.

## Recap

- The floor is not knowing Python, SQL and HTTP; it is using them when the laptop, the database and the network belong to the client.
- Standard library first, pin what you add, target their interpreter, and never leave anything that matters in a notebook.
- You cannot migrate their schema, so ask the database what it is (`PRAGMA table_info`), profile any column your design rests on, parameterise everything, and stay read-only as long as you can.
- Your request meets DNS, a proxy, TLS inspection and an allow list before it meets the API; set timeouts, respect `HTTPS_PROXY`, and read the status code before the body.
- Walk the failure ladder in order - name, connection, TLS, proxy, API - instead of guessing which layer broke.
