> **Build.** You create the `waterline/` package that every later Build in this course extends. It runs **entirely offline** against a deterministic fake model: no API key, real or fake-looking, appears anywhere, and nothing reaches the network. Python 3.11 or newer. All Kestrel Water data is **fictional**.

## Goal

Stand up Waterline Assist end to end on your laptop: a settings object read from the environment, a provider interface with a scripted fake model and two real adapters that never run, the six Kestrel tables in SQLite with fictional seeds, a FastAPI service, a plain-HTML staff screen, and thirty-five tests that run under `pytest` and as plain scripts.

By the end you can hand a colleague one command and have them see the same thing you see, with no key, no network and no client data. That property is what makes everything after this module possible - and it is the property a client's security reviewer will ask you about in week six.

## Scenario

It is the end of week one at Kestrel Water. You have the schema **Maja Thornbury** gave you, a fictional extract of a few accounts, and nothing else. **Gaurav Lindqvist** wants to see something next week. Noor Abubakar, the IT security lead, has already asked what the thing will need to reach.

What you build this week is deliberately not a feature. It is the floor: a package whose shape answers those questions before they are asked. Where does configuration come from? The environment, one object, validated at start-up. Where does the model live? Behind one interface, with a fake in front of it, so every test is deterministic and nothing phones home. Where does the client's data live? In SQLite, from seed files you can show anyone. What do staff see? A page, not a notebook.

### Why this shape, and not a simpler one

*"Why a protocol and a fake model when no model is being called yet?"* Because the alternative is adding a provider later and discovering that model calls have grown into six files. One interface, chosen before there is anything to call, costs you twenty lines now and means module 11 can swap in a real provider by changing one setting. The fake is not a stub for the real thing; it is the thing the test suite will use forever, because a suite that calls a provider needs a key, a budget and both companies being up, and will be quietly disabled the first time it is slow.

*"Why plain HTML and a hand-written renderer rather than a template engine?"* One fewer dependency to explain in a security review, and the rendering boundary stays visible - you can see `escape()` on every value in one file. If the client's team prefers a template engine later, that is their call to make after you have gone.

*"Why does `create_app` take its settings and model as arguments?"* So that a test can hand it a throwaway database and a scripted model, and so that importing `waterline.api` never reads your environment, never creates a file and never chooses a provider. Modules that build an app at import time are modules that cannot be tested without configuring the world first.

## Files this Build adds or changes

```text
waterline-project/
  requirements.txt
  waterline/
    __init__.py        version, and the promise that this package runs offline
    config.py          Settings, load_settings, ConfigError
    models.py          Message, ChatModel, ScriptedModel, the two adapters, build_model
    db.py              the six-table schema, seeds, connection, the reads, the policy gate
    api.py             create_app: the service and the staff screen
    data/
      accounts.json  meter_readings.json  bills.json
      contacts.json  work_orders.json     policy_rules.json
    screen/
      __init__.py
      render.py        page, contact_list, contact_detail - escaping every value
  tests/
    _support.py        temp_settings and the plain-script runner
    test_config.py  test_models.py  test_db.py  test_api.py
```

Nothing else exists yet. `intake.py`, `draft.py`, `triage.py`, `policy.py`, `decide.py` and the rest of the plan arrive in later modules, and each one may use only what is here.

## Step by step

**1. Make the project and the environment.**

```powershell
mkdir waterline-project
cd waterline-project
python -m venv .venv
.venv\Scripts\activate
mkdir waterline\data
mkdir waterline\screen
mkdir tests
```

On macOS or Linux, activate with `source .venv/bin/activate` and use forward slashes. Then `requirements.txt`, pinned to minor versions, because "it worked on my laptop" is the sentence this file exists to prevent:

```text
fastapi==0.115.*
httpx==0.28.*
uvicorn==0.34.*
pytest==8.3.*
```

```powershell
pip install -r requirements.txt
```

**2. Write `waterline/config.py`.** `Settings` is a frozen dataclass with seven fields and **no key field** - that absence is the design. `load_settings` reads `WATERLINE_ENV`, `WATERLINE_DB`, `WATERLINE_SEED_DIR`, `WATERLINE_PROVIDER`, `WATERLINE_MODEL`, `WATERLINE_TIMEOUT_S` and the standard `HTTPS_PROXY`, collects every problem into a list, and raises `ConfigError` once with all of them. Two refusals are deliberate: `prod` may not use the fake model, and any `WATERLINE_*` variable whose name contains `KEY`, `SECRET`, `TOKEN` or `PASSWORD` is rejected with a message saying where credentials actually belong. `OPENAI_API_KEY` and `ANTHROPIC_API_KEY` are left alone, because the adapter reads those and config never sees them.

**3. Write `waterline/models.py`.** Four things.

`Message` is a frozen dataclass with a role and content, and it validates the role, so a typo is caught where it is written rather than in a provider's error response. `ChatModel` is a `Protocol` with a `name` and one method, `complete(messages) -> str`, and it is the only thing the rest of the package knows about a model.

`ScriptedModel` replays a fixed list of replies in order, records every call, and raises `ScriptExhausted` when it runs out. The recording matters as much as the replay: a test can assert *what was sent*, and a feature that quietly stops calling the model fails loudly instead of passing.

`OpenAIAdapter` and `AnthropicAdapter` share a base class that refuses to be constructed without its environment variable, and reads the key inside `_key()` - a local, never an attribute. No test exercises them; their job is to make the shape honest and to prove that the only place a credential can enter this package is the environment.

`build_model(settings, script=...)` is the single place a provider is chosen.

**4. Write `waterline/db.py` and the six seed files.** The schema is module 1's, unchanged: same tables, same column names, same types, with the same `CHECK` constraints on `meter_readings.source`, `contacts.channel` and `work_orders.kind`. `load_seeds` reads one JSON array per table, so the fictional data is readable by anyone who asks what you are holding - which, on a client site, somebody will.

Two functions at the bottom deserve attention. `pence()` turns a GBP `REAL` into an integer so amounts are never compared with `==`. `refund_needs_human(rule, amount_gbp)` implements the two gates from module 1 as two independent checks: `requires_human` first, on its own, and only then the `max_refund_gbp` ceiling. It lives here for now and moves to `waterline/policy.py` in module 11 with the same signature.

**5. Write `waterline/screen/render.py`.** Three functions returning strings, and one private `_cell()` that every value passes through. There is no template engine and no JavaScript. The stylesheet is a constant served by the app, so the page works on a machine that cannot reach a font or a CDN - which is most client machines.

**6. Write `waterline/api.py`.** `create_app(settings, model)` builds everything and returns the app. It creates the schema and loads the seeds once, then closes that connection, because **a SQLite connection belongs to the thread that opened it** - each request opens its own through a small `session()` helper. Six routes: `/health`, `/api/contacts`, `/api/accounts/{id}`, `/api/model/selftest`, the stylesheet, and the two staff pages. The exception handler gives staff a readable page and the API a status code and a reason.

`/api/model/selftest` is worth a sentence. It sends one fixed message through the `ChatModel` interface and returns the reply. It is not a feature and will never be shown to staff; it exists so that "is the model wired up?" is a question with a one-line answer in every environment.

**7. Write the tests.** No pytest fixtures anywhere, so each file also runs as a plain script - on a client machine where `pytest` is not installed, `python tests\test_db.py` still works. `_support.temp_settings()` points every test at a throwaway database in a temporary directory, so no test can ever touch `kestrel.db`.

**8. Run everything.**

```powershell
python -m pytest tests -q
```

## Expected output

```text
...................................                                      [100%]
35 passed in 1.86s
```

Your timing will differ; the count should not. Each file also runs on its own:

```powershell
python tests\test_db.py
```

```text
ok test_consumption_is_a_difference_of_cumulative_reads
ok test_money_is_compared_in_pence_never_with_equals
ok test_seeding_twice_does_not_duplicate_rows
ok test_the_channel_and_kind_checks_are_enforced_by_the_database
ok test_the_priority_services_flag_survives_the_round_trip
ok test_the_schema_has_exactly_the_six_tables
ok test_the_seeds_load_offline
ok test_the_two_policy_gates_are_independent
ok test_untriaged_contacts_are_what_the_screen_lists
```

And the service, started on a spare port:

```powershell
python -m uvicorn "waterline.api:create_app" --factory --port 8765
```

`GET /health` answers with the payload the tests read:

```json
{
  "status": "ok",
  "version": "0.1.0",
  "env": "local",
  "provider": "fake",
  "model": "scripted",
  "db_file": "kestrel.db",
  "tables": {
    "accounts": 3,
    "meter_readings": 6,
    "bills": 5,
    "contacts": 3,
    "work_orders": 2,
    "policy_rules": 3
  }
}
```

Read that payload as a client would. It says what is running, in which environment, against which database, through which provider, with how many rows in each table - and there is no field in it where a credential could ever appear. Open `http://127.0.0.1:8765/` and you get the three waiting contacts; open `CNT-20260112-0948` and the customer's `<-` and `&` arrive as `&lt;-` and `&amp;`, which is the escaping boundary doing its one job.

## Self-check

- [ ] `python -m pytest tests -q` reports 35 passed, with no network and no key set.
- [ ] Each of `tests\test_config.py`, `test_models.py`, `test_db.py`, `test_api.py` runs as a plain script and prints `ok` lines.
- [ ] `grep -ri "api_key\|sk-\|secret" waterline tests` finds only the *names* of environment variables and the messages that refuse them - never a value.
- [ ] `load_settings({"WATERLINE_ENV": "uat", "WATERLINE_PROVIDER": "acme"})` raises one `ConfigError` naming **both** problems.
- [ ] `repr(load_settings({}))` contains no field whose name contains "key".
- [ ] `ScriptedModel(["one"])` raises `ScriptExhausted` on its second call, and the message says which call it was.
- [ ] `OpenAIAdapter("any-model-id")` raises `MissingCredential` when `OPENAI_API_KEY` is unset, and the message names the variable.
- [ ] `refund_needs_human` returns `True` for `POL-REF-02` at £10 (the flag alone), `False` for `POL-LEAK-01` at £250 (exactly at the ceiling) and `True` at £260. Change either gate and a test fails.
- [ ] Inserting a contact with `channel='carrier_pigeon'` raises `sqlite3.IntegrityError` - the client's constraints are enforced by the database, not by your code remembering to.
- [ ] Deleting a row from `waterline/data/contacts.json` fails `test_the_seeds_load_offline` rather than silently shrinking the screen.
- [ ] The staff page contains no `<script` tag and no unescaped `<` from any contact body.
- [ ] `waterline/api.py` has no module-level `app`: importing it reads nothing and creates nothing.

## Stretch goal

Add `GET /api/policy/{topic}?amount_gbp=...` returning the rule and whether that amount needs a human, and a test proving it agrees with `refund_needs_human` on all four cases from the self-check.

**Expected result:** four lines of route and one test, and you will immediately want to put the £75 figure somewhere convenient - resist it. The number comes from `policy_rules`, which is Kestrel's data and **Eleni Marchetti's** to change; the endpoint reads the row. When you have it working, notice that the endpoint now tells any caller what Kestrel's policy is, which is a question for module 12 rather than today: write it on your own list rather than solving it here.

## The full code

### `waterline/__init__.py`

```python
"""Waterline Assist - Ostrava Analytics at Kestrel Water (fictional engagement).

Everything in this package runs offline. No network call is made unless a real
provider adapter is selected, and no API key is ever stored in this package.
"""

__version__ = "0.1.0"
```

### `waterline/config.py`

```python
"""One settings object, read once from environment variables, with no secrets in it."""
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

ENVIRONMENTS = ("local", "staging", "prod")
PROVIDERS = ("fake", "openai", "anthropic")

PACKAGE_DIR = Path(__file__).resolve().parent
DEFAULT_SEED_DIR = PACKAGE_DIR / "data"


class ConfigError(RuntimeError):
    """Raised at start-up, listing every problem at once."""


@dataclass(frozen=True)
class Settings:
    """Everything the service needs to start. Deliberately printable.

    There is no API key field. Keys are read from the environment by the
    provider adapter at call time and are never copied onto an object that a
    log line, a traceback or a /health response could render.
    """

    env: str = "local"
    db_file: Path = Path("kestrel.db")
    seed_dir: Path = DEFAULT_SEED_DIR
    provider: str = "fake"
    model: str = "scripted"
    timeout_s: float = 20.0
    proxy_url: str | None = None

    @property
    def is_prod(self) -> bool:
        return self.env == "prod"

    def summary(self) -> str:
        """One line for the start-up log and the health endpoint."""
        return (
            f"env={self.env} provider={self.provider} model={self.model} "
            f"db={self.db_file.name} timeout={self.timeout_s}s "
            f"proxy={'set' if self.proxy_url else 'none'}"
        )


def load_settings(environ: dict[str, str] | None = None) -> Settings:
    """Build Settings from environment variables. Raises ConfigError listing all problems."""
    src = os.environ if environ is None else environ
    problems: list[str] = []

    env = src.get("WATERLINE_ENV", "local").strip().lower()
    if env not in ENVIRONMENTS:
        problems.append(f"WATERLINE_ENV must be one of {', '.join(ENVIRONMENTS)}, got {env!r}")

    provider = src.get("WATERLINE_PROVIDER", "fake").strip().lower()
    if provider not in PROVIDERS:
        problems.append(f"WATERLINE_PROVIDER must be one of {', '.join(PROVIDERS)}, got {provider!r}")

    raw_timeout = src.get("WATERLINE_TIMEOUT_S", "20")
    try:
        timeout_s = float(raw_timeout)
        if timeout_s <= 0:
            raise ValueError
    except ValueError:
        timeout_s = 20.0
        problems.append(f"WATERLINE_TIMEOUT_S must be a positive number, got {raw_timeout!r}")

    db_file = Path(src.get("WATERLINE_DB", "kestrel.db"))
    seed_dir = Path(src.get("WATERLINE_SEED_DIR", str(DEFAULT_SEED_DIR)))
    model = src.get("WATERLINE_MODEL", "scripted").strip()
    proxy_url = src.get("HTTPS_PROXY") or src.get("https_proxy") or None

    if env == "prod" and provider == "fake":
        problems.append("WATERLINE_PROVIDER=fake is refused when WATERLINE_ENV=prod")
    if env != "local" and str(db_file) in {":memory:", "kestrel.db"}:
        problems.append(f"WATERLINE_DB must be an explicit path outside local, got {str(db_file)!r}")
    for name in sorted(src):
        if name.startswith("WATERLINE_") and any(
            word in name for word in ("KEY", "SECRET", "TOKEN", "PASSWORD")
        ):
            problems.append(f"{name} is not a setting; provider keys are read by the adapter, not by config")

    if problems:
        raise ConfigError("settings rejected:\n  - " + "\n  - ".join(problems))

    return Settings(
        env=env,
        db_file=db_file,
        seed_dir=seed_dir,
        provider=provider,
        model=model,
        timeout_s=timeout_s,
        proxy_url=proxy_url,
    )
```

### `waterline/models.py`

```python
"""The provider interface: one protocol, one deterministic fake, two thin adapters.

Every test and every Build in this course runs against ScriptedModel. The
adapters exist so the shape is honest; they read their key from an environment
variable at call time and are never exercised by a test.
"""
from __future__ import annotations

import os
from dataclasses import dataclass, field
from typing import Protocol, Sequence, runtime_checkable


@dataclass(frozen=True)
class Message:
    """One turn. role is 'system', 'user' or 'assistant'."""

    role: str
    content: str

    def __post_init__(self) -> None:
        if self.role not in ("system", "user", "assistant"):
            raise ValueError(f"unknown role {self.role!r}")

    def as_dict(self) -> dict[str, str]:
        return {"role": self.role, "content": self.content}


@runtime_checkable
class ChatModel(Protocol):
    """The only thing the rest of waterline knows about a model."""

    name: str

    def complete(self, messages: Sequence[Message]) -> str:
        """Return the assistant's reply as plain text."""


class ScriptExhausted(RuntimeError):
    """The scripted model was called more times than it has replies."""


class MissingCredential(RuntimeError):
    """A provider adapter was built without its key in the environment."""


@dataclass
class ScriptedModel:
    """Replays a fixed list of replies, in order. Deterministic and offline."""

    replies: Sequence[str]
    name: str = "scripted"
    calls: list[list[Message]] = field(default_factory=list)

    def complete(self, messages: Sequence[Message]) -> str:
        if len(self.calls) >= len(self.replies):
            raise ScriptExhausted(
                f"{self.name}: call {len(self.calls) + 1} but the script has "
                f"{len(self.replies)} replies"
            )
        self.calls.append(list(messages))
        return self.replies[len(self.calls) - 1]

    @property
    def spent(self) -> int:
        return len(self.calls)


class _HttpAdapter:
    """Shared plumbing for the real providers. Never used in a test."""

    env_var = ""
    endpoint = ""

    def __init__(self, model: str, *, timeout_s: float = 20.0, proxy_url: str | None = None):
        if not os.environ.get(self.env_var):
            raise MissingCredential(
                f"{type(self).__name__} needs {self.env_var} in the environment. "
                "It is never read from a file, a setting or a prompt."
            )
        self.name = model
        self.model = model
        self.timeout_s = timeout_s
        self.proxy_url = proxy_url

    def _key(self) -> str:
        """Read at call time, held in a local, never stored on self."""
        key = os.environ.get(self.env_var)
        if not key:
            raise MissingCredential(f"{self.env_var} disappeared from the environment")
        return key


class OpenAIAdapter(_HttpAdapter):
    env_var = "OPENAI_API_KEY"
    endpoint = "https://api.openai.com/v1/chat/completions"

    def complete(self, messages: Sequence[Message]) -> str:
        import httpx

        payload = {"model": self.model, "messages": [m.as_dict() for m in messages]}
        with httpx.Client(timeout=self.timeout_s, proxy=self.proxy_url) as client:
            reply = client.post(
                self.endpoint,
                headers={"Authorization": f"Bearer {self._key()}"},
                json=payload,
            )
        reply.raise_for_status()
        return reply.json()["choices"][0]["message"]["content"]


class AnthropicAdapter(_HttpAdapter):
    env_var = "ANTHROPIC_API_KEY"
    endpoint = "https://api.anthropic.com/v1/messages"

    def complete(self, messages: Sequence[Message]) -> str:
        import httpx

        system = " ".join(m.content for m in messages if m.role == "system")
        turns = [m.as_dict() for m in messages if m.role != "system"]
        payload = {"model": self.model, "max_tokens": 1024, "messages": turns}
        if system:
            payload["system"] = system
        with httpx.Client(timeout=self.timeout_s, proxy=self.proxy_url) as client:
            reply = client.post(
                self.endpoint,
                headers={"x-api-key": self._key(), "anthropic-version": "2023-06-01"},
                json=payload,
            )
        reply.raise_for_status()
        return reply.json()["content"][0]["text"]


def build_model(settings, *, script: Sequence[str] | None = None) -> ChatModel:
    """The one place a provider is chosen. Local and staging default to the fake."""
    if settings.provider == "fake":
        return ScriptedModel(list(script or ["(scripted model: no reply configured)"]))
    adapters = {"openai": OpenAIAdapter, "anthropic": AnthropicAdapter}
    adapter = adapters[settings.provider]
    return adapter(settings.model, timeout_s=settings.timeout_s, proxy_url=settings.proxy_url)
```

The two adapters post to the endpoints the providers publish today. They are never run in this course, so treat both the endpoint paths and any model id as configuration to check against the provider's own documentation before you point anything at a key.

### `waterline/db.py`

```python
"""The client's six tables, in SQLite, loaded from fictional seed files.

The schema is module 1's contract and does not change. Later modules add
tables; they never edit these six.
"""
from __future__ import annotations

import json
import sqlite3
from pathlib import Path
from typing import Any, Iterable, Mapping

TABLES: tuple[str, ...] = (
    "accounts",
    "meter_readings",
    "bills",
    "contacts",
    "work_orders",
    "policy_rules",
)

SCHEMA = """
CREATE TABLE IF NOT EXISTS accounts (
  account_id TEXT PRIMARY KEY, premise_id TEXT NOT NULL, holder_name TEXT NOT NULL,
  address TEXT, postcode TEXT, tariff TEXT, meter_id TEXT,
  vulnerable_flag INTEGER NOT NULL DEFAULT 0, opened_on DATE, status TEXT);

CREATE TABLE IF NOT EXISTS meter_readings (
  reading_id INTEGER PRIMARY KEY, meter_id TEXT NOT NULL, read_on DATE NOT NULL,
  value_m3 REAL NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('customer','smart','visit','estimate')),
  quality TEXT NOT NULL DEFAULT 'ok');

CREATE TABLE IF NOT EXISTS bills (
  bill_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, period_start DATE, period_end DATE,
  consumption_m3 REAL, amount_gbp REAL NOT NULL, estimated INTEGER NOT NULL DEFAULT 0,
  issued_on DATE, status TEXT);

CREATE TABLE IF NOT EXISTS contacts (
  contact_id TEXT PRIMARY KEY, account_id TEXT, received_at TIMESTAMP NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('email','webform','phone_note')),
  subject TEXT, body TEXT, language TEXT, triage_label TEXT, priority INTEGER);

CREATE TABLE IF NOT EXISTS work_orders (
  order_id TEXT PRIMARY KEY, account_id TEXT, premise_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('leak','meter_read','meter_swap','pressure','safety')),
  priority INTEGER, raised_at TIMESTAMP, due_by DATE, crew TEXT, status TEXT, notes TEXT);

CREATE TABLE IF NOT EXISTS policy_rules (
  rule_id TEXT PRIMARY KEY, topic TEXT NOT NULL, text TEXT NOT NULL, effective_from DATE,
  max_refund_gbp REAL NOT NULL DEFAULT 0, requires_human INTEGER NOT NULL DEFAULT 1,
  source_doc TEXT);

CREATE INDEX IF NOT EXISTS ix_readings_meter ON meter_readings (meter_id, read_on);
CREATE INDEX IF NOT EXISTS ix_bills_account ON bills (account_id, period_start);
CREATE INDEX IF NOT EXISTS ix_contacts_received ON contacts (received_at);
"""


def connect(db_file: Path | str) -> sqlite3.Connection:
    """Open the client database. Rows come back addressable by column name."""
    conn = sqlite3.connect(str(db_file))
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def create_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(SCHEMA)
    conn.commit()


def table_counts(conn: sqlite3.Connection) -> dict[str, int]:
    return {t: conn.execute(f"SELECT count(*) AS n FROM {t}").fetchone()["n"] for t in TABLES}


def _insert(conn: sqlite3.Connection, table: str, rows: Iterable[Mapping[str, Any]]) -> int:
    rows = list(rows)
    if not rows:
        return 0
    columns = list(rows[0])
    sql = (
        f"INSERT OR REPLACE INTO {table} ({', '.join(columns)}) "
        f"VALUES ({', '.join(':' + c for c in columns)})"
    )
    conn.executemany(sql, rows)
    return len(rows)


def load_seeds(conn: sqlite3.Connection, seed_dir: Path) -> dict[str, int]:
    """Load the fictional Kestrel seed files. One JSON array per table."""
    loaded: dict[str, int] = {}
    for table in TABLES:
        path = Path(seed_dir) / f"{table}.json"
        if not path.exists():
            raise FileNotFoundError(f"seed file missing: {path}")
        rows = json.loads(path.read_text(encoding="utf-8"))
        loaded[table] = _insert(conn, table, rows)
    conn.commit()
    return loaded


def init_db(settings) -> sqlite3.Connection:
    """Connect, create the schema, and seed the database if it is empty."""
    conn = connect(settings.db_file)
    create_schema(conn)
    if sum(table_counts(conn).values()) == 0:
        load_seeds(conn, settings.seed_dir)
    return conn


# --- the handful of reads the staff screen and the service need ---------------

def open_contacts(conn: sqlite3.Connection, limit: int = 50) -> list[sqlite3.Row]:
    return conn.execute(
        "SELECT contact_id, account_id, received_at, channel, subject, triage_label "
        "FROM contacts WHERE triage_label IS NULL ORDER BY received_at LIMIT ?",
        (limit,),
    ).fetchall()


def get_contact(conn: sqlite3.Connection, contact_id: str) -> sqlite3.Row | None:
    return conn.execute(
        "SELECT * FROM contacts WHERE contact_id = ?", (contact_id,)
    ).fetchone()


def get_account(conn: sqlite3.Connection, account_id: str) -> sqlite3.Row | None:
    return conn.execute(
        "SELECT * FROM accounts WHERE account_id = ?", (account_id,)
    ).fetchone()


def bills_for(conn: sqlite3.Connection, account_id: str, limit: int = 4) -> list[sqlite3.Row]:
    return conn.execute(
        "SELECT * FROM bills WHERE account_id = ? ORDER BY period_start DESC LIMIT ?",
        (account_id, limit),
    ).fetchall()


def readings_for(conn: sqlite3.Connection, meter_id: str, limit: int = 4) -> list[sqlite3.Row]:
    return conn.execute(
        "SELECT * FROM meter_readings WHERE meter_id = ? ORDER BY read_on DESC LIMIT ?",
        (meter_id, limit),
    ).fetchall()


def rule_for_topic(conn: sqlite3.Connection, topic: str) -> sqlite3.Row | None:
    return conn.execute(
        "SELECT * FROM policy_rules WHERE topic = ? ORDER BY effective_from DESC LIMIT 1",
        (topic,),
    ).fetchone()


def pence(amount_gbp: float) -> int:
    """GBP arrives as REAL from the client's export. Compare in pence, never with ==."""
    return round(float(amount_gbp) * 100)


def refund_needs_human(rule: Mapping[str, Any], amount_gbp: float) -> bool:
    """Two independent gates: the flag, and then the ceiling. Either one is enough.

    Moves to waterline/policy.py in module 11, with the same signature.
    """
    if int(rule["requires_human"]):
        return True
    return pence(amount_gbp) > pence(rule["max_refund_gbp"])
```

### `waterline/data/*.json`

Six files, one array per table. All of it is fictional, and the postcodes use the `WX` area, which is not a real UK postcode area, so nothing here can collide with a real address.

**`waterline/data/accounts.json`**

```json
[
  {"account_id": "KW-100417", "premise_id": "PRM-88213", "holder_name": "H. Ferreira",
   "address": "14 Tallow Row", "postcode": "WX7 2QD", "tariff": "metered_standard",
   "meter_id": "MTR-4471902", "vulnerable_flag": 0, "opened_on": "2019-04-02", "status": "active"},
  {"account_id": "KW-100982", "premise_id": "PRM-90114", "holder_name": "R. Oyinlola",
   "address": "3 Cawdor Gardens", "postcode": "WX7 5HN", "tariff": "metered_standard",
   "meter_id": "MTR-4471955", "vulnerable_flag": 1, "opened_on": "2015-08-19", "status": "active"},
  {"account_id": "KW-101330", "premise_id": "PRM-91077", "holder_name": "T. Kaminska",
   "address": "41 Brackenhoe Way", "postcode": "WX8 1PR", "tariff": "metered_standard",
   "meter_id": "MTR-4472310", "vulnerable_flag": 0, "opened_on": "2022-11-30", "status": "active"}
]
```

**`waterline/data/meter_readings.json`**

```json
[
  {"reading_id": 9001, "meter_id": "MTR-4471902", "read_on": "2025-09-30", "value_m3": 412.0, "source": "estimate", "quality": "ok"},
  {"reading_id": 9002, "meter_id": "MTR-4471902", "read_on": "2026-01-05", "value_m3": 498.5, "source": "customer", "quality": "ok"},
  {"reading_id": 9003, "meter_id": "MTR-4471955", "read_on": "2025-10-02", "value_m3": 1180.0, "source": "visit", "quality": "ok"},
  {"reading_id": 9004, "meter_id": "MTR-4471955", "read_on": "2026-01-04", "value_m3": 1203.5, "source": "customer", "quality": "ok"},
  {"reading_id": 9005, "meter_id": "MTR-4472310", "read_on": "2025-09-28", "value_m3": 77.5, "source": "estimate", "quality": "suspect"},
  {"reading_id": 9006, "meter_id": "MTR-4472310", "read_on": "2026-01-06", "value_m3": 96.0, "source": "visit", "quality": "ok"}
]
```

**`waterline/data/bills.json`**

```json
[
  {"bill_id": "BIL-2025-00881", "account_id": "KW-100417", "period_start": "2025-07-01", "period_end": "2025-09-30",
   "consumption_m3": 18.0, "amount_gbp": 61.20, "estimated": 1, "issued_on": "2025-10-04", "status": "paid"},
  {"bill_id": "BIL-2026-00214", "account_id": "KW-100417", "period_start": "2025-10-01", "period_end": "2025-12-31",
   "consumption_m3": 86.5, "amount_gbp": 294.10, "estimated": 0, "issued_on": "2026-01-07", "status": "disputed"},
  {"bill_id": "BIL-2025-00904", "account_id": "KW-100982", "period_start": "2025-07-01", "period_end": "2025-09-30",
   "consumption_m3": 21.0, "amount_gbp": 70.45, "estimated": 0, "issued_on": "2025-10-04", "status": "paid"},
  {"bill_id": "BIL-2026-00237", "account_id": "KW-100982", "period_start": "2025-10-01", "period_end": "2025-12-31",
   "consumption_m3": 23.5, "amount_gbp": 78.90, "estimated": 0, "issued_on": "2026-01-07", "status": "issued"},
  {"bill_id": "BIL-2026-00251", "account_id": "KW-101330", "period_start": "2025-10-01", "period_end": "2025-12-31",
   "consumption_m3": 18.5, "amount_gbp": 63.75, "estimated": 0, "issued_on": "2026-01-07", "status": "issued"}
]
```

**`waterline/data/contacts.json`**

```json
[
  {"contact_id": "CNT-20260112-0831", "account_id": "KW-100417", "received_at": "2026-01-12 08:31",
   "channel": "email", "subject": "This bill cannot be right",
   "body": "My last bill was sixty pounds and this one is nearly three hundred. Nobody has read the meter in months. I want this looked at before I pay anything.",
   "language": "en", "triage_label": null, "priority": null},
  {"contact_id": "CNT-20260112-0906", "account_id": "KW-100982", "received_at": "2026-01-12 09:06",
   "channel": "webform", "subject": "Water coming up through the path",
   "body": "There is water surfacing on the path outside the front door and it has been running since Saturday. The path is slippery and my mother uses a frame.",
   "language": "en", "triage_label": null, "priority": null},
  {"contact_id": "CNT-20260112-0948", "account_id": "KW-101330", "received_at": "2026-01-12 09:48",
   "channel": "email", "subject": "Meter reading query",
   "body": "You have charged me for 18.5 m3 <- that is not what my meter says. Mine reads 94 & has done for a fortnight. Please check it.",
   "language": "en", "triage_label": null, "priority": null}
]
```

**`waterline/data/work_orders.json`**

```json
[
  {"order_id": "WO-10233", "account_id": "KW-100417", "premise_id": "PRM-88213", "kind": "meter_read",
   "priority": 3, "raised_at": "2026-01-12 09:05", "due_by": "2026-01-19", "crew": null,
   "status": "open", "notes": "verify read 498.5"},
  {"order_id": "WO-10241", "account_id": "KW-100982", "premise_id": "PRM-90114", "kind": "leak",
   "priority": 2, "raised_at": "2026-01-12 09:20", "due_by": "2026-01-14", "crew": "crew-north-2",
   "status": "open", "notes": "water surfacing on path, priority services account"}
]
```

**`waterline/data/policy_rules.json`**

```json
[
  {"rule_id": "POL-REF-02", "topic": "billing_dispute",
   "text": "Where an estimated bill is corrected by a verified reading, re-bill at the corrected consumption.",
   "effective_from": "2024-04-01", "max_refund_gbp": 75.00, "requires_human": 1,
   "source_doc": "kw-billing-policy-v4.pdf"},
  {"rule_id": "POL-LEAK-01", "topic": "leak_allowance",
   "text": "A customer may claim one leak allowance in any two-year period where the leak was on their supply pipe and was repaired within 30 days.",
   "effective_from": "2023-10-01", "max_refund_gbp": 250.00, "requires_human": 0,
   "source_doc": "kw-leakage-policy-v2.pdf"},
  {"rule_id": "POL-SAFE-01", "topic": "safety",
   "text": "Any contact reporting a risk to a person or to property is raised as a safety work order and reviewed by a person.",
   "effective_from": "2022-06-01", "max_refund_gbp": 0.00, "requires_human": 1,
   "source_doc": "kw-field-safety-v7.pdf"}
]
```

Three details in that data are load-bearing. `KW-100982` is on the priority services register (`vulnerable_flag` 1) and has the leak. `POL-LEAK-01` carries `requires_human = 0` with a £250 ceiling, which is what makes the two gates testable independently of `POL-REF-02`. And `CNT-20260112-0948` contains `<` and `&`, so the escaping boundary has something real to escape.

### `waterline/screen/__init__.py`

```python
"""Plain server-rendered HTML for Kestrel contact-centre staff. No build step."""
```

### `waterline/screen/render.py`

```python
"""Server-rendered HTML. Every value goes through escape() on the way in.

contacts.body is text written by a member of the public. It reaches this module
as a string and leaves it as HTML, so this is the boundary where it stops being
able to mean anything to a browser.
"""
from __future__ import annotations

from html import escape
from typing import Any, Iterable, Mapping

CSS = """
:root { --ink:#13202b; --mut:#5a6b78; --line:#d8e1e8; --bg:#f6f8fa; --warn:#8a4b00; }
* { box-sizing: border-box; }
body { margin:0; font:16px/1.5 system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
       color:var(--ink); background:var(--bg); }
header { background:#13202b; color:#fff; padding:14px 20px; }
header b { font-weight:700; }
header span { color:#9fb3c2; margin-left:10px; font-size:14px; }
main { max-width:900px; margin:0 auto; padding:20px; }
h2 { font-size:20px; margin:24px 0 8px; }
table { border-collapse:collapse; width:100%; background:#fff; margin:8px 0 20px; }
th, td { text-align:left; padding:9px 10px; border-bottom:1px solid var(--line); font-size:15px; }
th { background:#eef3f7; font-size:13px; text-transform:uppercase; letter-spacing:.04em; color:var(--mut); }
a { color:#14527a; }
.flag { color:var(--warn); font-weight:700; }
.body { background:#fff; border:1px solid var(--line); padding:12px; white-space:pre-wrap; }
.note { color:var(--mut); font-size:14px; }
@media (max-width:420px) { main { padding:12px; } th, td { padding:7px 6px; font-size:14px; } }
"""


def page(title: str, body_html: str, env: str) -> str:
    """The one HTML skeleton. body_html is already escaped by its builder."""
    return (
        "<!doctype html>\n<html lang=\"en\">\n<head>\n"
        "<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
        f"<title>{escape(title)} - Waterline Assist</title>\n"
        "<link rel=\"stylesheet\" href=\"/static/staff.css\">\n"
        "</head>\n<body>\n"
        f"<header><b>Waterline Assist</b><span>{escape(env)} - fictional Kestrel Water data</span></header>\n"
        f"<main>\n{body_html}\n</main>\n</body>\n</html>\n"
    )


def _cell(value: Any) -> str:
    return escape("" if value is None else str(value))


def contact_list(rows: Iterable[Mapping[str, Any]]) -> str:
    cells = "".join(
        "<tr>"
        f"<td><a href=\"/contacts/{_cell(r['contact_id'])}\">{_cell(r['contact_id'])}</a></td>"
        f"<td>{_cell(r['received_at'])}</td>"
        f"<td>{_cell(r['channel'])}</td>"
        f"<td>{_cell(r['subject'])}</td>"
        f"<td>{_cell(r['account_id'])}</td>"
        "</tr>"
        for r in rows
    )
    return (
        "<h2>Contacts waiting</h2>\n"
        "<table><tr><th>Contact</th><th>Received</th><th>Channel</th>"
        "<th>Subject</th><th>Account</th></tr>\n" + cells + "</table>\n"
        "<p class=\"note\">Untriaged contacts only. Nothing on this screen has been "
        "read by a model; this release shows you the record, not an opinion.</p>"
    )


def contact_detail(
    contact: Mapping[str, Any],
    account: Mapping[str, Any] | None,
    bills: Iterable[Mapping[str, Any]],
    readings: Iterable[Mapping[str, Any]],
) -> str:
    out = [f"<p><a href=\"/\">&larr; contacts waiting</a></p><h2>{_cell(contact['subject'])}</h2>"]
    out.append(
        f"<p class=\"note\">{_cell(contact['contact_id'])} - {_cell(contact['received_at'])} "
        f"- {_cell(contact['channel'])}</p>"
    )
    out.append(f"<div class=\"body\">{_cell(contact['body'])}</div>")

    if account is None:
        out.append("<p class=\"flag\">No account is linked to this contact.</p>")
        return "\n".join(out)

    flag = " <span class=\"flag\">priority services</span>" if account["vulnerable_flag"] else ""
    out.append(
        "<h2>Account</h2><table>"
        f"<tr><th>Account</th><td>{_cell(account['account_id'])}{flag}</td></tr>"
        f"<tr><th>Holder</th><td>{_cell(account['holder_name'])}</td></tr>"
        f"<tr><th>Premise</th><td>{_cell(account['premise_id'])} - "
        f"{_cell(account['address'])}, {_cell(account['postcode'])}</td></tr>"
        f"<tr><th>Meter</th><td>{_cell(account['meter_id'])}</td></tr>"
        "</table>"
    )
    bill_rows = "".join(
        "<tr>"
        f"<td>{_cell(b['bill_id'])}</td>"
        f"<td>{_cell(b['period_start'])} to {_cell(b['period_end'])}</td>"
        f"<td>{float(b['consumption_m3']):.1f}</td>"
        f"<td>&pound;{float(b['amount_gbp']):.2f}</td>"
        f"<td>{'estimated' if b['estimated'] else 'measured'}</td>"
        f"<td>{_cell(b['status'])}</td>"
        "</tr>"
        for b in bills
    )
    out.append(
        "<h2>Bills</h2><table><tr><th>Bill</th><th>Period</th><th>m3</th>"
        "<th>Amount</th><th>Basis</th><th>Status</th></tr>" + bill_rows + "</table>"
    )
    reading_rows = "".join(
        "<tr>"
        f"<td>{_cell(r['read_on'])}</td>"
        f"<td>{float(r['value_m3']):.1f}</td>"
        f"<td>{_cell(r['source'])}</td>"
        f"<td>{_cell(r['quality'])}</td>"
        "</tr>"
        for r in readings
    )
    out.append(
        "<h2>Meter readings</h2><table><tr><th>Read on</th><th>Value m3 (cumulative)</th>"
        "<th>Source</th><th>Quality</th></tr>" + reading_rows + "</table>"
        "<p class=\"note\">value_m3 is the cumulative meter face. Consumption is the "
        "difference between two readings.</p>"
    )
    return "\n".join(out)
```

### `waterline/api.py`

```python
"""The service. One process, one port, one place where the client's rules are enforced.

Run it locally with:

    python -m uvicorn "waterline.api:create_app" --factory --port 8765

There is no module-level app object on purpose: importing this module must not
read the environment, create a database or choose a provider.
"""
from __future__ import annotations

from contextlib import contextmanager
from html import escape
from typing import Any, Iterator

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse, PlainTextResponse

from waterline import __version__, db
from waterline.config import Settings, load_settings
from waterline.models import ChatModel, Message, build_model
from waterline.screen import render

SELFTEST_PROMPT = "Reply with the single word READY."


def create_app(settings: Settings | None = None, model: ChatModel | None = None) -> FastAPI:
    """Build the app. Tests pass their own Settings and a ScriptedModel."""
    settings = settings or load_settings()
    model = model or build_model(settings, script=["READY"])

    app = FastAPI(title="Waterline Assist", version=__version__)
    app.state.settings = settings
    app.state.model = model

    # Create the schema and load the fictional seeds once, then let it go. A
    # SQLite connection belongs to the thread that opened it, so requests get
    # their own; sharing one is the bug that only appears under concurrency.
    db.init_db(settings).close()

    @contextmanager
    def session() -> Iterator[Any]:
        conn = db.connect(settings.db_file)
        try:
            yield conn
        finally:
            conn.close()

    def rows(result: Any) -> list[dict[str, Any]]:
        return [dict(r) for r in result]

    @app.get("/health")
    def health() -> dict[str, Any]:
        """What is running, against what, with what. No secret can appear here."""
        with session() as conn:
            counts = db.table_counts(conn)
        return {
            "status": "ok",
            "version": __version__,
            "env": settings.env,
            "provider": settings.provider,
            "model": model.name,
            "db_file": settings.db_file.name,
            "tables": counts,
        }

    @app.get("/api/contacts")
    def api_contacts() -> list[dict[str, Any]]:
        with session() as conn:
            return rows(db.open_contacts(conn))

    @app.get("/api/accounts/{account_id}")
    def api_account(account_id: str) -> dict[str, Any]:
        with session() as conn:
            account = db.get_account(conn, account_id)
            if account is None:
                raise HTTPException(status_code=404, detail="no such account")
            return {
                "account": dict(account),
                "bills": rows(db.bills_for(conn, account_id)),
                "readings": rows(db.readings_for(conn, account["meter_id"])),
            }

    @app.get("/api/model/selftest")
    def api_model_selftest() -> dict[str, Any]:
        """Proves the provider interface is wired. Not a feature; a wiring check."""
        return {
            "model": model.name,
            "provider": settings.provider,
            "reply": model.complete([Message("user", SELFTEST_PROMPT)]),
        }

    @app.get("/static/staff.css", response_class=PlainTextResponse)
    def staff_css() -> PlainTextResponse:
        return PlainTextResponse(render.CSS, media_type="text/css")

    @app.get("/", response_class=HTMLResponse)
    def screen_index() -> HTMLResponse:
        with session() as conn:
            body = render.contact_list(db.open_contacts(conn))
        return HTMLResponse(render.page("Contacts waiting", body, settings.env))

    @app.get("/contacts/{contact_id}", response_class=HTMLResponse)
    def screen_contact(contact_id: str) -> HTMLResponse:
        with session() as conn:
            contact = db.get_contact(conn, contact_id)
            if contact is None:
                raise HTTPException(status_code=404, detail="no such contact")
            account = db.get_account(conn, contact["account_id"]) if contact["account_id"] else None
            bills = db.bills_for(conn, account["account_id"]) if account else []
            readings = db.readings_for(conn, account["meter_id"]) if account else []
            body = render.contact_detail(contact, account, bills, readings)
        return HTMLResponse(render.page(contact["subject"] or contact_id, body, settings.env))

    @app.exception_handler(HTTPException)
    async def as_html_or_text(request: Request, exc: HTTPException) -> Any:
        """Staff get a page they can read; the API gets the status code and the reason."""
        if request.url.path.startswith("/api") or request.url.path == "/health":
            return PlainTextResponse(exc.detail, status_code=exc.status_code)
        body = f"<h2>{exc.status_code}</h2><p class=\"note\">{escape(str(exc.detail))}</p>"
        return HTMLResponse(
            render.page("Not found", body, settings.env), status_code=exc.status_code
        )

    return app
```

### `tests/_support.py`

```python
"""Shared helpers. No pytest fixtures, so every test file also runs as a script."""
from __future__ import annotations

import sys
from pathlib import Path
from tempfile import mkdtemp

from waterline.config import DEFAULT_SEED_DIR, Settings


def temp_settings(**overrides) -> Settings:
    """Settings pointing at a throwaway database, never the client's."""
    base = dict(
        env="local",
        db_file=Path(mkdtemp(prefix="waterline-")) / "kestrel.db",
        seed_dir=DEFAULT_SEED_DIR,
        provider="fake",
        model="scripted",
        timeout_s=5.0,
    )
    base.update(overrides)
    return Settings(**base)


def run_as_script(namespace: dict) -> None:
    """Run every test_* function in a module and print one line each."""
    failures = 0
    for name in sorted(n for n in namespace if n.startswith("test_")):
        fn = namespace[name]
        if not callable(fn):
            continue
        try:
            fn()
        except AssertionError as exc:
            failures += 1
            print("FAIL", name, "-", exc)
        else:
            print("ok", name)
    sys.exit(1 if failures else 0)
```

### `tests/test_config.py`

```python
"""Settings come from the environment, fail loudly, and carry no secret."""
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parent),
                str(Path(__file__).resolve().parents[1])]

from _support import run_as_script

from waterline.config import ConfigError, load_settings


def test_defaults_are_local_and_fake():
    settings = load_settings({})
    assert settings.env == "local"
    assert settings.provider == "fake"
    assert settings.timeout_s == 20.0


def test_every_problem_is_reported_in_one_go():
    try:
        load_settings({"WATERLINE_ENV": "uat", "WATERLINE_PROVIDER": "acme",
                       "WATERLINE_TIMEOUT_S": "soon"})
    except ConfigError as exc:
        text = str(exc)
        assert "WATERLINE_ENV" in text
        assert "WATERLINE_PROVIDER" in text
        assert "WATERLINE_TIMEOUT_S" in text
    else:
        raise AssertionError("bad settings were accepted")


def test_prod_refuses_the_fake_model():
    try:
        load_settings({"WATERLINE_ENV": "prod", "WATERLINE_PROVIDER": "fake",
                       "WATERLINE_DB": "/srv/waterline/kestrel.db"})
    except ConfigError as exc:
        assert "fake" in str(exc)
    else:
        raise AssertionError("prod accepted the fake model")


def test_a_key_is_not_a_setting():
    try:
        load_settings({"WATERLINE_API_KEY": "anything"})
    except ConfigError as exc:
        assert "read by the adapter" in str(exc)
    else:
        raise AssertionError("a key was accepted as a setting")


def test_settings_can_be_printed_safely():
    settings = load_settings({"WATERLINE_PROVIDER": "fake", "OPENAI_API_KEY": "unused-by-config"})
    rendered = repr(settings) + settings.summary()
    assert "unused-by-config" not in rendered
    assert "key" not in rendered.lower()


def test_the_proxy_is_read_from_the_standard_variable():
    settings = load_settings({"HTTPS_PROXY": "http://proxy.kestrel.invalid:8080"})
    assert settings.proxy_url == "http://proxy.kestrel.invalid:8080"
    assert "proxy=set" in settings.summary()


if __name__ == "__main__":
    run_as_script(dict(globals()))
```

### `tests/test_models.py`

```python
"""The provider interface, the scripted fake, and the adapters that need a key."""
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parent),
                str(Path(__file__).resolve().parents[1])]

import os
from contextlib import contextmanager

from _support import run_as_script, temp_settings

from waterline.models import (
    AnthropicAdapter,
    ChatModel,
    Message,
    MissingCredential,
    OpenAIAdapter,
    ScriptedModel,
    ScriptExhausted,
    build_model,
)

ASK = [Message("system", "You are the Waterline triage assistant."),
       Message("user", "This bill cannot be right.")]


def test_the_scripted_model_satisfies_the_protocol():
    assert isinstance(ScriptedModel(["one"]), ChatModel)


def test_replies_come_back_in_order():
    model = ScriptedModel(["first", "second"])
    assert model.complete(ASK) == "first"
    assert model.complete(ASK) == "second"
    assert model.spent == 2


def test_an_unscripted_call_fails_loudly():
    model = ScriptedModel(["only one"])
    model.complete(ASK)
    try:
        model.complete(ASK)
    except ScriptExhausted as exc:
        assert "call 2" in str(exc)
    else:
        raise AssertionError("the script did not run out")


def test_what_was_sent_is_recorded():
    model = ScriptedModel(["ok"])
    model.complete(ASK)
    assert model.calls[0][0].role == "system"
    assert model.calls[0][1].content == "This bill cannot be right."


def test_a_message_role_must_be_known():
    try:
        Message("customer", "hello")
    except ValueError as exc:
        assert "customer" in str(exc)
    else:
        raise AssertionError("an unknown role was accepted")


def test_build_model_returns_the_fake_for_local():
    model = build_model(temp_settings(), script=["READY"])
    assert isinstance(model, ScriptedModel)
    assert model.complete(ASK) == "READY"


@contextmanager
def without(env_var: str):
    """Run with that variable absent, whatever the learner has set."""
    held = os.environ.pop(env_var, None)
    try:
        yield
    finally:
        if held is not None:
            os.environ[env_var] = held


def test_adapters_refuse_to_exist_without_their_key():
    for adapter, env_var in ((OpenAIAdapter, "OPENAI_API_KEY"),
                             (AnthropicAdapter, "ANTHROPIC_API_KEY")):
        with without(env_var):
            try:
                adapter("some-model-id")
            except MissingCredential as exc:
                assert env_var in str(exc)
            else:
                raise AssertionError(f"{adapter.__name__} was built without {env_var}")


def test_no_test_in_this_suite_reaches_a_provider():
    model = build_model(temp_settings(provider="fake"), script=["READY"])
    assert type(model) is ScriptedModel


if __name__ == "__main__":
    run_as_script(dict(globals()))
```

### `tests/test_db.py`

```python
"""The six tables, the fictional seeds, and the two independent policy gates."""
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parent),
                str(Path(__file__).resolve().parents[1])]

import sqlite3

from _support import run_as_script, temp_settings

from waterline import db


def seeded():
    return db.init_db(temp_settings())


def test_the_schema_has_exactly_the_six_tables():
    conn = seeded()
    found = {r["name"] for r in conn.execute(
        "SELECT name FROM sqlite_master WHERE type='table'")}
    assert found == set(db.TABLES), found


def test_the_seeds_load_offline():
    counts = db.table_counts(seeded())
    assert counts == {"accounts": 3, "meter_readings": 6, "bills": 5,
                      "contacts": 3, "work_orders": 2, "policy_rules": 3}, counts


def test_seeding_twice_does_not_duplicate_rows():
    settings = temp_settings()
    db.init_db(settings)
    counts = db.table_counts(db.init_db(settings))
    assert counts["accounts"] == 3


def test_consumption_is_a_difference_of_cumulative_reads():
    conn = seeded()
    reads = db.readings_for(conn, "MTR-4471902")
    moved = round(reads[0]["value_m3"] - reads[-1]["value_m3"], 1)
    billed = conn.execute(
        "SELECT consumption_m3 FROM bills WHERE bill_id = 'BIL-2026-00214'").fetchone()
    assert moved == 86.5
    assert db.pence(moved * 10) == db.pence(billed["consumption_m3"] * 10)


def test_money_is_compared_in_pence_never_with_equals():
    assert db.pence(0.1 + 0.2) == db.pence(0.3)
    assert (0.1 + 0.2) != 0.3


def test_the_two_policy_gates_are_independent():
    conn = seeded()
    dispute = db.rule_for_topic(conn, "billing_dispute")
    leak = db.rule_for_topic(conn, "leak_allowance")
    assert db.refund_needs_human(dispute, 10.0) is True     # flag alone
    assert db.refund_needs_human(leak, 40.0) is False       # neither gate
    assert db.refund_needs_human(leak, 260.0) is True       # ceiling alone
    assert db.refund_needs_human(leak, 250.0) is False      # exactly at the ceiling


def test_the_channel_and_kind_checks_are_enforced_by_the_database():
    conn = seeded()
    try:
        conn.execute(
            "INSERT INTO contacts (contact_id, received_at, channel) VALUES (?,?,?)",
            ("CNT-20260112-9999", "2026-01-12 10:00", "carrier_pigeon"))
    except sqlite3.IntegrityError:
        pass
    else:
        raise AssertionError("an unknown channel was accepted")


def test_untriaged_contacts_are_what_the_screen_lists():
    conn = seeded()
    waiting = db.open_contacts(conn)
    assert [r["contact_id"] for r in waiting] == [
        "CNT-20260112-0831", "CNT-20260112-0906", "CNT-20260112-0948"]
    assert all(r["triage_label"] is None for r in waiting)


def test_the_priority_services_flag_survives_the_round_trip():
    conn = seeded()
    assert db.get_account(conn, "KW-100982")["vulnerable_flag"] == 1
    assert db.get_account(conn, "KW-100417")["vulnerable_flag"] == 0


if __name__ == "__main__":
    run_as_script(dict(globals()))
```

### `tests/test_api.py`

```python
"""The service and the staff screen, driven offline through the test client."""
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parent),
                str(Path(__file__).resolve().parents[1])]

from fastapi.testclient import TestClient

from _support import run_as_script, temp_settings

from waterline.api import create_app
from waterline.models import ScriptedModel


def client(script=None):
    settings = temp_settings()
    model = ScriptedModel(script or ["READY"])
    return TestClient(create_app(settings, model)), model


def test_health_reports_what_is_running():
    api, _ = client()
    body = api.get("/health").json()
    assert body["status"] == "ok"
    assert body["env"] == "local"
    assert body["provider"] == "fake"
    assert body["tables"]["contacts"] == 3


def test_health_leaks_nothing_that_looks_like_a_secret():
    api, _ = client()
    text = api.get("/health").text.lower()
    for word in ("key", "token", "secret", "password", "authorization"):
        assert word not in text


def test_the_contact_list_endpoint_returns_the_waiting_queue():
    api, _ = client()
    waiting = api.get("/api/contacts").json()
    assert len(waiting) == 3
    assert waiting[0]["contact_id"] == "CNT-20260112-0831"


def test_an_account_comes_back_with_its_bills_and_reads():
    api, _ = client()
    body = api.get("/api/accounts/KW-100417").json()
    assert body["account"]["premise_id"] == "PRM-88213"
    assert len(body["bills"]) == 2
    assert body["readings"][0]["source"] == "customer"


def test_an_unknown_account_is_a_404_not_a_500():
    api, _ = client()
    assert api.get("/api/accounts/KW-000000").status_code == 404


def test_the_model_is_wired_through_the_protocol():
    api, model = client(["READY"])
    body = api.get("/api/model/selftest").json()
    assert body["reply"] == "READY"
    assert model.spent == 1
    assert model.calls[0][0].content.endswith("READY.")


def test_the_staff_screen_lists_contacts_as_plain_html():
    api, _ = client()
    page = api.get("/")
    assert page.status_code == 200
    assert page.headers["content-type"].startswith("text/html")
    assert "CNT-20260112-0906" in page.text
    assert "<script" not in page.text


def test_customer_text_is_escaped_before_it_reaches_the_browser():
    api, _ = client()
    page = api.get("/contacts/CNT-20260112-0948").text
    assert "18.5 m3 &lt;- that is not what my meter says" in page
    assert "&amp; has done for a fortnight" in page
    assert "<- that is not" not in page


def test_the_detail_screen_shows_the_evidence_beside_the_contact():
    api, _ = client()
    page = api.get("/contacts/CNT-20260112-0831").text
    assert "BIL-2026-00214" in page
    assert "&pound;294.10" in page
    assert "estimated" in page
    assert "cumulative" in page


def test_a_priority_services_account_is_marked_on_the_screen():
    api, _ = client()
    assert "priority services" in api.get("/contacts/CNT-20260112-0906").text
    assert "priority services" not in api.get("/contacts/CNT-20260112-0831").text


def test_an_unknown_contact_gets_an_html_404():
    api, _ = client()
    page = api.get("/contacts/CNT-19990101-0000")
    assert page.status_code == 404
    assert page.headers["content-type"].startswith("text/html")


def test_the_stylesheet_is_served_by_the_same_process():
    api, _ = client()
    css = api.get("/static/staff.css")
    assert css.status_code == 200
    assert "font:16px" in css.text


if __name__ == "__main__":
    run_as_script(dict(globals()))
```

## Run the tests

```powershell
python -m pytest tests -q
python tests\test_config.py
python tests\test_models.py
python tests\test_db.py
python tests\test_api.py
```

Thirty-five tests, no key, no network, no client data. That is the floor the rest of this course is built on, and it is also the first honest answer you can give Noor Abubakar when they ask what your thing does when it is not being watched: nothing it has not been told to, and you can prove it in under two seconds.
