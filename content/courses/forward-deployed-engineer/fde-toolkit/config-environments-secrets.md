> **Before you start:** this lesson sets rules the rest of the course obeys without re-explaining them. Every unit from here runs offline against a fake model, and **no key, real or fake-looking, appears anywhere in this course**. All Kestrel Water data and correspondence is **fictional**.

## Why this matters

Configuration is the least interesting thing in this course and the one most likely to end an engagement badly. The pattern is always the same: something that worked in the demo reaches somewhere real with the wrong setting, or a credential that was only ever meant to live in one place ends up in four.

You are unusually exposed to both. You do not own the environments - the client does, and may not be able to tell you how many there are. You do not own the secrets - they arrive from people who are helping you, by whatever route was convenient. And you leave in twelve weeks, so anything held together by your memory of which terminal had which settings is a handover failure waiting to happen.

## The idea

### One settings object, read once, from the environment only

Everything the service needs to start comes from environment variables, is read in one place at start-up, and is turned into one frozen object. Not `os.environ.get` scattered through twenty modules; not a `config.yaml` whose production copy lives somewhere nobody can name.

Three properties matter.

**It fails at start-up, not at request time.** A service that boots happily and then fails on the one request that needed `WATERLINE_DB` is a service that fails at the demo.

**It reports every problem at once.** Three wrong variables should produce one message listing three problems, not three deployments - on site, the difference between one round trip to the client's platform team and three.

**It is safe to print.** This is the part people get wrong. If the settings object can hold a key, then one day a log line, a traceback, a `/health` response or a screenshot in a status report will contain it. So the settings object has **no key field at all** - and that constraint is what makes the next rule enforceable.

### Secrets are not settings

A provider key is read from the environment by the adapter that needs it, **at the moment it is used**, and is never stored on an object, never copied into a dictionary, never logged, never defaulted. `waterline.models` follows this rule: the adapters raise if their variable is missing, and the key itself only ever exists in a local variable inside the one function that builds the request header.

That gives you a sentence you can say in a security review and have it be true: *"there is no code path in this package that can print a credential, because no object holds one."*

The rest is hygiene you already know but will be tested on in the field. A secret that has been committed is **rotated, not deleted** - rewriting git history does not un-leak it. Nothing goes in a `.env` that is not in `.gitignore`. A key does not go in a prompt, a ticket, a chat message, a notebook or a screenshot. And ask for the **rotation date and the owner** at the same time as the credential, because a credential with no owner is an outage scheduled for a date nobody will tell you.

### Three environments, and what actually differs

| | local | staging (theirs) | production (theirs) |
|---|---|---|---|
| Data | fictional seeds in the repo | a copy of their data, agreed in writing | live customer data |
| Model | the scripted fake | the fake, or a real provider with its own key | a real provider |
| Who can reach it | you | the project team | the contact centre |
| Who is paged | nobody | nobody | their on-call, not you |
| What a mistake costs | a restart | an awkward meeting | a customer |

Two rows are easy to get wrong on a client site. **Staging is not automatically safe**: if the client populated it from a production export it holds real customer data, so ask in writing where it came from. And **production is paged by them, not by you**, which is a handover statement as much as a configuration one.

The useful question is not "how many environments are there" but "what is *different* between them, and is that difference written down anywhere I can check?" Keep that list short: every difference between local and production is a bug that only appears in production.

### When the client emails you a credential

It will happen, usually from someone helpful and senior. Here is what to do, in order, without making them feel told off:

1. **Do not reply to all**, and do not quote it in your reply.
2. **Use it, then ask for it to be placed properly** - their secret store, their vault, their deployment configuration.
3. **Say plainly that the email copy is now the exposure**, ask for the thread to be cleared, and ask whether it should be rotated. The security team decides; your job is to raise it the same day.
4. **Record it on the risk log** with the date, so the rotation actually happens.
5. **Ask who else has it and when it expires.** Both answers change your design.

The tone that works is *"thank you - this unblocks me today; can we get it into the vault so it is not in my inbox?"* You are not correcting them; you are moving a credential out of a place neither of you wants it.

> **From:** You (Ostrava Analytics)
> **To:** Noor Abubakar, IT Security Lead, Kestrel Water
> **Subject:** Read-only export credential - placing it properly
>
> Thanks for the read-only credential for the nightly export. I have used it to confirm I can read the six tables and nothing else.
>
> Two small asks. Can it go into Kestrel's secret store, so my service reads it at start-up rather than me holding a copy? And can it be rotated once placed, and Monday's thread cleared - I have not used it anywhere else, but an email thread is a place neither of us wants it to live.
>
> It is on the risk log as R4 with today's date so the rotation does not get lost. Happy to do the placing myself if that beats raising a ticket.

That note confirms least privilege, moves the secret, asks for rotation without implying fault, and leaves a written record. You will write a version of it on every engagement.

## Example

One settings object, three environments as three dictionaries, two rejections and an adapter that refuses to exist without its variable. Standard library only, and no key appears in the file.

```python
"""One settings object, three environments, and a provider that reads its key
from the environment at call time. Python 3.11, stdlib only. Runs offline.
No key appears anywhere in this file."""
import os
from dataclasses import dataclass
from pathlib import Path

ENVIRONMENTS = ("local", "staging", "prod")
PROVIDERS = ("fake", "openai", "anthropic")


class ConfigError(RuntimeError):
    """Raised once, at start-up, listing every problem at once."""


@dataclass(frozen=True)
class Settings:
    """Deliberately printable. There is no key field, so nothing here can leak one."""
    env: str
    db_file: Path
    provider: str
    model: str
    timeout_s: float

    def summary(self) -> str:
        return (f"env={self.env} provider={self.provider} model={self.model} "
                f"db={self.db_file.as_posix()} timeout={self.timeout_s}s")


def load_settings(environ: dict) -> Settings:
    problems = []
    env = environ.get("WATERLINE_ENV", "local").strip().lower()
    if env not in ENVIRONMENTS:
        problems.append(f"WATERLINE_ENV must be one of {ENVIRONMENTS}, got {env!r}")
    provider = environ.get("WATERLINE_PROVIDER", "fake").strip().lower()
    if provider not in PROVIDERS:
        problems.append(f"WATERLINE_PROVIDER must be one of {PROVIDERS}, got {provider!r}")
    raw = environ.get("WATERLINE_TIMEOUT_S", "20")
    try:
        timeout_s = float(raw)
        if timeout_s <= 0:
            raise ValueError
    except ValueError:
        timeout_s, _ = 20.0, problems.append(
            f"WATERLINE_TIMEOUT_S must be a positive number, got {raw!r}")
    if env == "prod" and provider == "fake":
        problems.append("WATERLINE_PROVIDER=fake is refused when WATERLINE_ENV=prod")
    if any(k.startswith("WATERLINE_") and "KEY" in k for k in environ):
        problems.append("a provider key is not a setting; the adapter reads it, config does not")
    if problems:
        raise ConfigError("settings rejected:\n  - " + "\n  - ".join(problems))
    return Settings(env, Path(environ.get("WATERLINE_DB", "kestrel.db")), provider,
                    environ.get("WATERLINE_MODEL", "scripted"), timeout_s)


class MissingCredential(RuntimeError):
    pass


class OpenAIAdapter:
    """Reads its key from the environment at call time and never stores it."""
    env_var = "OPENAI_API_KEY"

    def __init__(self, model: str):
        if not os.environ.get(self.env_var):
            raise MissingCredential(f"set {self.env_var} in the environment, nowhere else")
        self.model = model


# Three environments, as three dictionaries. Nothing is read from a file.
LOCAL = {"WATERLINE_ENV": "local"}
STAGING = {"WATERLINE_ENV": "staging", "WATERLINE_DB": "/srv/waterline/staging/kestrel.db",
           "WATERLINE_PROVIDER": "fake"}
PROD = {"WATERLINE_ENV": "prod", "WATERLINE_DB": "/srv/waterline/kestrel.db",
        "WATERLINE_PROVIDER": "openai", "WATERLINE_MODEL": "a-model-id",
        "WATERLINE_TIMEOUT_S": "30"}

for name, environ in (("local", LOCAL), ("staging", STAGING), ("prod", PROD)):
    print(f"{name:8} {load_settings(environ).summary()}")

# A settings object is safe to log, because a key could never get into one.
print("repr contains no key:", "KEY" not in repr(load_settings(PROD)).upper())

# Two rejections, each listing everything that is wrong, at start-up.
for broken in ({"WATERLINE_ENV": "uat", "WATERLINE_TIMEOUT_S": "soon"},
               {"WATERLINE_ENV": "prod", "WATERLINE_PROVIDER": "fake",
                "WATERLINE_API_KEY": "placed-here-by-mistake"}):
    try:
        load_settings(broken)
    except ConfigError as exc:
        print(exc)

# And the adapter, with the variable absent, which is how the course runs.
held = os.environ.pop("OPENAI_API_KEY", None)
try:
    OpenAIAdapter("a-model-id")
except MissingCredential as exc:
    print("adapter:", exc)
finally:
    if held is not None:
        os.environ["OPENAI_API_KEY"] = held
```

Output:

```text
local    env=local provider=fake model=scripted db=kestrel.db timeout=20.0s
staging  env=staging provider=fake model=scripted db=/srv/waterline/staging/kestrel.db timeout=20.0s
prod     env=prod provider=openai model=a-model-id db=/srv/waterline/kestrel.db timeout=30.0s
repr contains no key: True
settings rejected:
  - WATERLINE_ENV must be one of ('local', 'staging', 'prod'), got 'uat'
  - WATERLINE_TIMEOUT_S must be a positive number, got 'soon'
settings rejected:
  - WATERLINE_PROVIDER=fake is refused when WATERLINE_ENV=prod
  - a provider key is not a setting; the adapter reads it, config does not
adapter: set OPENAI_API_KEY in the environment, nowhere else
```

Note the second rejection. `WATERLINE_API_KEY` is not a typo in the example - it is the mistake this design is built to catch. Somebody, eventually, will try to add a key to the settings object because it is the obvious place for it, and the obvious place is the one place it must never be.

## Common mistakes

- **A key on the settings object.** One traceback, one `/health` response or one screenshot and it is somewhere else. Keep keys out of every object that can be rendered.
- **Reading the environment in twenty modules.** Then nobody can answer "what does this service need to start?" - including you, in week eleven.
- **One problem per deployment.** Report all of them in one message; on a client site each round trip is a day.
- **Assuming staging is not real data.** Ask where it came from, in writing, before you treat it casually.
- **Deleting a committed secret instead of rotating it.** History is not the only copy.
- **Keeping the credential someone emailed you and moving on.** It costs ten minutes to place it properly and record the rotation, and it is the exact failure the security review will look for.
- **Letting local and production differ in ways nobody wrote down.** Every undocumented difference is a bug that only exists in production.

## Try it

Write down the environment variables Waterline Assist will need at Kestrel by week six, split into two lists: those that belong in the settings object, and those that must never appear in it. Then, for each item on the second list, name who at Kestrel owns it.

**Expected result:** the first list is small and dull - environment name, database path, seed directory, provider name, model id, a timeout, maybe the proxy URL. The second is the provider key, any credential for Kestrel's own systems, and anything that identifies a person. The owner column is the part worth doing: if you cannot name a person for a credential, that is the finding, not the configuration. The common result is a line like "nobody is sure who owns the export account", and discovering that in week two rather than week eleven is worth more than the rest of the list.

## Recap

- One frozen settings object, built once at start-up from environment variables, validating everything and listing every problem in a single message.
- Secrets are never settings: the adapter reads its key from the environment at call time and no object in `waterline/` holds one, which is what makes the service safe to log.
- Three environments differ in data, model, reach, who is paged and what a mistake costs - and staging is only safe if someone tells you in writing where its data came from.
- A credential arriving by email is used, placed properly, rotated, recorded on the risk log, and never quoted in a reply.
- A committed secret is rotated, not deleted; every undocumented difference between local and production is a bug reserved for production.
