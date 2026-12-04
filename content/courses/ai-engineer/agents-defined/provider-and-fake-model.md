> **Before you start:** you need Python 3.11 or newer and the previous two lessons. API keys are optional for this entire course - that is the point of this lesson.

## Why this matters

A test suite that calls a hosted model has four problems, and you meet all four in the same week.

It is **slow**: thirty tests at two seconds each is a minute you will not wait for, so you stop running them. It is **flaky**: the same input gives a different answer on Tuesday, so a red build tells you nothing. It **costs money**: a loop with a bug can spend a surprising amount before anyone notices. And it **needs a key**, so a colleague cannot clone the repository and run anything.

Agent code makes all four worse, because one test is not one call, it is twelve.

The fix is older than agents: put a **seam** between your program and the outside world, and in tests push something predictable through it. For us that is `delaydesk.models`: one interface, a **scripted fake model** that replays fixed replies, and three thin adapters for real providers. Every exercise and test in this course runs against the fake one. No keys, no network, no bill.

## The idea

**A provider interface.** One Python protocol that says what a model is to the rest of our code: given a list of messages, return one reply. Everything else - which company, which endpoint, which header carries the key - lives behind it. Three consequences follow immediately:

- Tests get a fake implementation and run offline.
- Swapping providers is a one-line change at the edge of the program, not a rewrite.
- The differences between providers get written down once, in the adapter, instead of leaking into every file.

**The scripted fake model.** A `ScriptedModel` holds a list of replies and returns them in order. Call it a fourth time with three replies and it raises, loudly, rather than inventing a fourth. It also records every call it received, so a test can assert on what the agent *asked*, not only on what it did with the answer.

That second half matters more than it sounds. "Did the agent send the policy in the system prompt?" and "did it include the booking record before asking for a decision?" are exactly the questions that break in production, and a scripted model answers them for free.

**Keys from the environment, never in code.** An **environment variable** is a named value the operating system hands to your process. Read `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` or `GOOGLE_API_KEY` at call time, and fail with a clear message when it is missing. A key in a source file ends up in git history, in a screenshot, or in a pull request. There is no safe way to put one there.

<figure class="diagram">
<svg viewBox="0 0 760 210" role="img" aria-labelledby="pfm-t pfm-d">
<title id="pfm-t">One interface, four implementations</title><desc id="pfm-d">The Delay Desk agent code talks to a single ChatModel interface. Behind it sit four implementations: a scripted fake model used by every test and exercise, and three adapters for OpenAI, Anthropic and Gemini, each reading its key from an environment variable. Only the three adapters reach the network.</desc>
<defs><marker id="ah-pfm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">THE SEAM</text>
<rect class="d-box" x="40" y="36" width="170" height="52" rx="8"/><text class="d-txt" x="125" y="58">Delay Desk code</text><text class="d-sub" x="125" y="77">runner, tools</text>
<rect class="d-box alt" x="270" y="36" width="170" height="52" rx="8"/><text class="d-txt" x="355" y="58">ChatModel</text><text class="d-sub" x="355" y="77">complete(messages)</text>
<path class="d-line" d="M210 62H268" marker-end="url(#ah-pfm)"/>
<rect class="d-box good" x="520" y="16" width="210" height="44" rx="8"/><text class="d-txt" x="625" y="34">ScriptedModel</text><text class="d-sub" x="625" y="51">offline, deterministic, free</text>
<rect class="d-box warn" x="520" y="74" width="210" height="36" rx="8"/><text class="d-sub" x="625" y="96">OpenAIModel - OPENAI_API_KEY</text>
<rect class="d-box warn" x="520" y="118" width="210" height="36" rx="8"/><text class="d-sub" x="625" y="140">AnthropicModel - ANTHROPIC_API_KEY</text>
<rect class="d-box warn" x="520" y="162" width="210" height="36" rx="8"/><text class="d-sub" x="625" y="184">GeminiModel - GOOGLE_API_KEY</text>
<path class="d-line" d="M440 62H518" marker-end="url(#ah-pfm)"/>
<path class="d-line dash" d="M440 62H480V92H518" marker-end="url(#ah-pfm)"/>
<path class="d-line dash" d="M480 92V136H518" marker-end="url(#ah-pfm)"/>
<path class="d-line dash" d="M480 136V180H518" marker-end="url(#ah-pfm)"/>
<text class="d-sub" x="250" y="182" style="text-anchor:start">solid line: the path every test takes</text>
</svg>
</figure>

### Choosing a provider

For this course it genuinely does not matter: everything runs on the fake model, and the adapters exist so you can plug in whatever you have. When you do choose, the questions that actually decide it are:

- **Does it support tool calling and some form of structured output?** All three majors do. A model that cannot call tools cannot drive an agent.
- **What is the smallest model that passes your tests?** Agents make many calls, so the cost difference between tiers multiplies. Start small, measure, move up only where it fails.
- **Where may the data go?** Region, retention and contractual terms often decide this before engineering does.
- **How stable is the API?** You will be writing against it for a year.

Do not pick on benchmark tables. Module 2 builds a harness that runs your own twelve fixed requests through two providers and compares the parsed decisions, which is worth more than any public leaderboard.

### Setting up, locally or in Colab

**Locally** (recommended for this course, because you will build a package across twenty modules):

```powershell
python -m venv .venv
.venv\Scripts\activate
python -m pip install "pydantic==2.10.6" "httpx==0.28.1" "pytest==8.3.5"
```

On macOS or Linux the middle line is `source .venv/bin/activate`, and `python3` may be the command.

**In Colab**, each notebook starts empty, so install at the top of the notebook and keep the whole package in one cell or in files you write from the notebook. Set a key, if you use one, through the secrets panel rather than typing it into a cell - a key pasted into a cell is a key in the notebook's output history.

Nothing in this module needs a key. The three adapters are written and tested for the shape of their failure (missing key, bad status), and verified against each provider's published documentation, but the course's checks never call them.

## Example

The seam in miniature, with a test for behaviour that would be awkward to check against a real model.

```python
# seam.py - one interface, a scripted fake, and a test of what the agent asked.
import os
from dataclasses import dataclass, field
from typing import Protocol


@dataclass(frozen=True)
class ChatMessage:
    role: str
    content: str


@dataclass(frozen=True)
class ModelReply:
    text: str
    model: str


class ChatModel(Protocol):
    name: str

    def complete(self, messages: list[ChatMessage]) -> ModelReply: ...


class ScriptExhausted(RuntimeError):
    """Called more times than the script allows."""


@dataclass
class ScriptedModel:
    script: list[str]
    name: str = "scripted"
    calls: list[list[ChatMessage]] = field(default_factory=list)
    # The position in the script is its own variable, not len(calls): the log
    # is for inspecting, and clearing it must not rewind the script.
    _index: int = field(default=0, init=False, repr=False)

    def complete(self, messages: list[ChatMessage]) -> ModelReply:
        if self._index >= len(self.script):
            raise ScriptExhausted(
                f"script has {len(self.script)} replies, call {self._index + 1} asked for more"
            )
        reply = self.script[self._index]
        self._index += 1
        self.calls.append(list(messages))
        return ModelReply(text=reply, model=self.name)


@dataclass
class OpenAIModel:
    name: str = "gpt-6-luna"

    def complete(self, messages: list[ChatMessage]) -> ModelReply:
        key = os.environ.get("OPENAI_API_KEY")
        if not key:
            raise RuntimeError("set OPENAI_API_KEY, or use ScriptedModel offline")
        raise NotImplementedError("the real adapter is built in the Build for this module")


def triage(message: str, model: ChatModel) -> str:
    """One tiny agent step: ask the model to label the request."""
    reply = model.complete(
        [
            ChatMessage("system", "You are Tallypath Rail's Delay Desk. Reply with one word."),
            ChatMessage("user", message),
        ]
    )
    return reply.text.strip().lower()


model = ScriptedModel(script=["compensation", "rebooking"])
print(triage("TP-4417 arrived 74 minutes late, what am I owed?", model))
print(triage("Can you move me to the 18:40 instead?", model))

# The scripted model also lets us test what the agent *asked*, not just the answer.
assert model.calls[0][0].role == "system"
assert "Delay Desk" in model.calls[0][0].content, "the policy identity must be sent"
print("sent system prompt on every call:", all(c[0].role == "system" for c in model.calls))

try:
    triage("a third request", model)
except ScriptExhausted as error:
    print("ScriptExhausted:", error)

try:
    OpenAIModel().complete([ChatMessage("user", "hello")])
except RuntimeError as error:
    print("no key:", error)
```

Output (assuming `OPENAI_API_KEY` is not set in your shell):

```text
compensation
rebooking
sent system prompt on every call: True
ScriptExhausted: script has 2 replies, call 3 asked for more
no key: set OPENAI_API_KEY, or use ScriptedModel offline
```

Three things to notice. The two assertions test the *prompt*, which is the part that silently rots when someone edits a template. The exhausted script is an error rather than a shrug, so a loop that runs more steps than the test expected fails instead of hanging. And the provider adapter refuses to run without a key rather than sending an unauthenticated request and surfacing a confusing 401 three layers up.

## Common mistakes

- **Writing a key into a file "just for now".** It reaches git history immediately and stays there. Use the environment, from the first line.
- **Letting the fake model return a generic reply forever.** An inexhaustible fake hides loops that never terminate. A finite script is a test of step count as well as behaviour.
- **Making the fake smart.** If the fake parses the prompt and decides what to answer, you are testing the fake. Keep it a tape recorder.
- **Mocking the HTTP layer instead of the model.** Patching `httpx` ties your tests to one provider's wire format; the seam belongs at your own interface.
- **Only asserting on the final answer.** Assert on what was sent too, or prompt regressions pass silently.
- **Pinning nothing.** Pin versions in install lines so a colleague six months later gets the behaviour the lesson describes.

## Try it

Extend `ScriptedModel` with a `replies_for` mapping so a reply can be chosen by a keyword in the last user message, falling back to the ordered script when nothing matches. Then write one assertion that proves the fallback still works.

Keep the exhaustion rule intact.

**Expected result:** `triage("Can you move me to the 18:40 instead?", model)` returns `"rebooking"` when `replies_for={"move me": "rebooking"}`, without consuming the ordered script, while a message matching nothing still takes the next scripted reply and still raises `ScriptExhausted` once the list is spent. Stop at keyword matching - if you find yourself writing branching logic over the prompt's meaning, you are building a second model, and the thing you are testing will quietly become the fake.

## Recap

- Put a seam between your agent and any provider: one interface, several implementations, the differences written down once.
- The scripted fake model makes tests fast, free, deterministic and key-free, and that is why every exercise in this course runs offline.
- A finite script is a feature: running out is an error that catches loops which take more steps than you expected.
- Assert on what the agent sent, not only on what it returned; the system prompt is the thing that breaks silently.
- Read keys from environment variables and fail with a clear message when one is missing; never put a key in a file, a notebook cell or a commit.
