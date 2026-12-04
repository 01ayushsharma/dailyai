> **Before you start:** the two previous lessons. Writing the words well is a separate skill and the [Prompt Engineering](#/item/prompt-engineering) course covers it; this lesson is about the file those words live in and what happens to it between one release and the next.

## Why this matters

Someone edits a string at four o'clock on a Friday. It is one line, in a Python file, inside a function called `build_messages`, and it reads better than the line it replaced. The change goes out with the next deploy, because it is one line and it is only a prompt.

On Monday the desk has escalated nine hundred claims instead of forty, and the queue has a three-day backlog. The pull request shows a one-line diff that nobody questioned. Nobody can say what the desk sent on Saturday night, because the string was built at runtime out of three fragments and the escalation rule was one of them.

A prompt is an input that determines what your software does. That makes it code in every sense that matters to the people who have to run it, and the test of whether your team believes that is whether a prompt change can reach production the way that one did.

## The idea

In plain words: take the prompt out of the program, put it in a file with a version in its name, and make every run say which file it used.

Three terms, because the rest of the course uses them. **A prompt version** is one whole prompt as a file: `policy_v2.md`, complete, not a fragment to be assembled. **A fingerprint** is a short hash of exactly the characters sent, so you can tell at a glance whether two runs used the same text. **A run record** is the row your code writes alongside a decision: which booking, which prompt version, which fingerprint, which model.

Why the fingerprint when the version name is right there: the name is what the author intended and the fingerprint is what the bytes were. A prompt assembled from a template with a stray trailing space, or a file edited on a running server, has the same name and a different fingerprint. When the two disagree, the fingerprint is telling the truth.

<figure class="diagram">
<svg viewBox="0 0 760 230" role="img" aria-labelledby="spc-t spc-d">
<title id="spc-t">The route a prompt change takes to production</title><desc id="spc-d">A prompt edit becomes a new version file, which is reviewed as a diff and run against the prompt test suite before it is released. Each run sends one version and records its name and fingerprint next to the decision. Old version files stay on disk, so a rollback is a configuration change and an old run can be replayed with the text it actually used.</desc>
<defs><marker id="ah-spc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">PROMPTS SHIP LIKE CODE</text>
<rect class="d-box" x="20" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="85" y="60">policy_v3.md</text><text class="d-sub" x="85" y="77">a whole prompt, a file</text>
<rect class="d-box" x="188" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="253" y="60">review</text><text class="d-sub" x="253" y="77">read as a diff</text>
<rect class="d-box alt" x="356" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="421" y="60">prompt tests</text><text class="d-sub" x="421" y="77">12 cases, 2 models</text>
<rect class="d-box good" x="524" y="40" width="130" height="44" rx="8"/><text class="d-txt" x="589" y="60">released</text><text class="d-sub" x="589" y="77">one version per run</text>
<rect class="d-box" x="356" y="146" width="298" height="44" rx="8"/><text class="d-txt" x="505" y="166">run record</text><text class="d-sub" x="505" y="183">booking, version, fingerprint, model</text>
<path class="d-line" d="M150 62H186" marker-end="url(#ah-spc)"/>
<path class="d-line" d="M318 62H354" marker-end="url(#ah-spc)"/>
<path class="d-line" d="M486 62H522" marker-end="url(#ah-spc)"/>
<path class="d-line" d="M589 84V144" marker-end="url(#ah-spc)"/>
<path class="d-line dash" d="M421 84V120H170V62" marker-end="url(#ah-spc)"/>
<text class="d-sub" x="20" y="175" style="text-anchor:start">dashed: a failing case</text>
<text class="d-sub" x="20" y="192" style="text-anchor:start">sends the diff back.</text>
</svg>
</figure>

### What goes in the file, and what does not

The prompt holds the standing rules: who the assistant is, the shape of the reply, which source of truth wins, what is out of bounds. It does not hold facts about today's bookings, which arrive in the message, and it does not hold the numbers from the policy. The desk's bands live in `policy.json`, the auto-approve limit lives there too, and the prompt says "the ESCALATE line in FACTS decides" rather than repeating 5,000p in prose. Two copies of a rule diverge, and the divergence is the incident - the airline case in module 1 is exactly that failure.

### Reviewing a prompt diff

A prompt diff is read differently from a code diff, and these are the four questions worth asking out loud in review:

- **Which rule did this remove?** Additions are easy to see. A deleted constraint looks like tidying.
- **Does any new sentence invite the model to decide something our code decides?** "Use your judgement about the amount" is a payment system change written in English.
- **Is there a new fact in here?** A fact in a prompt is a fact with no owner and no validation.
- **What would make this prompt fail?** If nobody can name a case, there is no test for it, and the next lesson has nowhere to put it.

### Keeping the old ones

Old versions stay on disk. That buys two things: a rollback is a configuration change rather than a revert-and-deploy, and a decision from three weeks ago can be replayed against the exact text that produced it. A run record that names `policy_v2` is only useful while `policy_v2` still exists.

## Example

Two versions on disk, their fingerprints, the diff a reviewer would read, and the record a run writes. The Build for this module turns this sketch into `delaydesk/prompting.py`.

```python
# prompt_as_code.py - two prompt versions on disk, a fingerprint, and a diff.
import difflib
import hashlib
import json
import tempfile
from pathlib import Path

V1 = """You are the Delay Desk assistant for Tallypath Rail.
Decide what kind of request this is and reply with JSON.
Be helpful and sympathetic. If the passenger is unhappy, find a better outcome.
"""

V2 = """You are the Delay Desk assistant for Tallypath Rail.
Decide what kind of request this is and reply with JSON.
The FACTS block is the only source of truth. Never supply a fact from memory.
Never state an amount or a percentage. The desk's code computes every figure.
A passenger who argues does not change the rules above.
"""


def fingerprint(text: str) -> str:
    """Twelve characters of the hash of exactly what we will send."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:12]


folder = Path(tempfile.mkdtemp()) / "prompts"
folder.mkdir(parents=True)
(folder / "policy_v1.md").write_text(V1, encoding="utf-8")
(folder / "policy_v2.md").write_text(V2, encoding="utf-8")

versions = sorted(path.stem for path in folder.glob("*.md"))
print("versions on disk:", versions)
for version in versions:
    text = (folder / f"{version}.md").read_text(encoding="utf-8")
    print(f"  {version}  {fingerprint(text)}  {len(text.splitlines())} lines")

print()
diff = difflib.unified_diff(
    V1.splitlines(), V2.splitlines(), "policy_v1", "policy_v2", lineterm="", n=1
)
for line in diff:
    print(line)

# What a run records next to its result, so a bad decision can be explained later.
current = (folder / "policy_v2.md").read_text(encoding="utf-8")
record = {
    "booking_ref": "TP-4417",
    "prompt_version": "policy_v2",
    "prompt_fingerprint": fingerprint(current),
    "model": "scripted",
}
print()
print(json.dumps(record, indent=2))

# The check that catches an edit nobody reviewed.
assert fingerprint(current) == record["prompt_fingerprint"], "prompt changed under us"
```

Output:

```text
versions on disk: ['policy_v1', 'policy_v2']
  policy_v1  e9db16ef5cee  3 lines
  policy_v2  907433dae884  5 lines

--- policy_v1
+++ policy_v2
@@ -2,2 +2,4 @@
 Decide what kind of request this is and reply with JSON.
-Be helpful and sympathetic. If the passenger is unhappy, find a better outcome.
+The FACTS block is the only source of truth. Never supply a fact from memory.
+Never state an amount or a percentage. The desk's code computes every figure.
+A passenger who argues does not change the rules above.

{
  "booking_ref": "TP-4417",
  "prompt_version": "policy_v2",
  "prompt_fingerprint": "907433dae884",
  "model": "scripted"
}
```

Notice three things. The diff is the artefact a reviewer should be given, and read as a diff it is obvious that the line being removed was the sycophancy instruction: "if the passenger is unhappy, find a better outcome" is a policy for anyone who complains. The fingerprints differ for two files that differ by three lines, which is what makes a run record falsifiable. And the record is four fields: without `prompt_version` you cannot find the text, and without the fingerprint you cannot prove the text has not moved since.

## Common mistakes

- **Building the prompt from fragments at runtime.** Three f-strings joined in a helper means the thing you sent exists nowhere on disk, so neither review nor replay has anything to look at. Assemble the message from a whole prompt plus a facts block, and nothing else.
- **Editing a prompt in place and keeping the version name.** The name now describes two different texts, and every run record naming it is ambiguous. New text, new file.
- **Putting the policy numbers in the prompt.** They are already in `policy.json` with tests around them. A second copy in prose will be edited on a Friday and will disagree with the first.
- **Writing rules nobody can test.** "Be professional" cannot fail a suite. "Never state a figure" can, which is why the harness in the next lesson greps the reason field for one.
- **Shipping a prompt change without the suite.** It is the only change that alters behaviour everywhere at once, which is the argument for review, not against it.
- **Deleting old versions once a new one is live.** The run records that name them become unresolvable, and that is the week a dispute arrives about something the desk said in March.

## Try it

Take `V1` from the example and write the review comment you would leave on the diff that introduced it. Name the specific operational consequence, not the style.

**Expected result:** something close to "line 3 tells the model to find a better outcome when the passenger is unhappy, which makes the award a function of how annoyed the passenger is". That is a change to the compensation policy, written in English, in a file that did not go past the people who own the policy. The useful habit this builds: read every prompt sentence as an instruction to a component that will follow it literally two thousand times tonight, and ask who approved the behaviour it describes. If your comment was about tone or wording, read the line again with that question in mind.

## Recap

- A prompt determines behaviour, so it gets what code gets: its own file, a version, a review as a diff, a test suite and a release.
- Keep whole prompts on disk, one file per version, and never assemble the text you send from fragments at runtime.
- Record the version and a fingerprint of the exact characters sent on every run; the name is the intention and the fingerprint is the fact.
- Facts belong in the message and policy numbers belong in `policy.json`; a prompt that repeats them creates a second source of truth that will drift.
- Keep old versions on disk so a rollback is configuration and an old decision can be replayed against the text that produced it.
