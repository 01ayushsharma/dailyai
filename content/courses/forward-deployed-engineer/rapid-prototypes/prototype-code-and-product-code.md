> **Before you start:** this lesson assumes you have shipped something to production before and know what it cost. The code is standard library only. Kestrel Water is **fictional**; the judgement in this lesson is not, and it is the one that most often goes wrong between week three and go-live.

## Why this matters

The demo went well. Within a fortnight somebody asks the question in its friendliest possible form: "could we just point it at the live queue for one team, while we wait for the proper version?"

The honest answer is almost never yes and almost never a flat no. It is a list, and if you did not keep the list while you were building, you will answer from memory in a meeting, under social pressure from people who liked your work. That is how a four-day prototype acquires real customers.

A prototype and a product are different products with different customers. The prototype's customer is you and the three people in the room, and its job is to answer a question this week. The product's customer is a contact-centre agent at half past four on a Friday with eleven contacts waiting, and its job is to be boring for two years after you have left.

## The idea

### The same code, judged against different standards

The difference is not quality. A prototype can be well written, and most of the good ones are. The difference is which properties are required, and that difference is large enough that "harden the prototype" is sometimes more work than starting again.

| Concern | Prototype standard | Product standard |
|---|---|---|
| Tests | The happy path and the one failure you demo | Every branch that can reach a customer, plus the regression you found in UAT |
| Errors | Raise and stop, visibly | Classified: retry, route to a person, or fail the request with a reason staff can read |
| Data | One dated extract on your laptop | Their source of record, with freshness, access control and retention agreed |
| Personal data | Whatever the extract contained | The smallest set that works, with retention and deletion (module 10) |
| Config | Constants in a module | Environment, validated at start-up, three environments (module 2) |
| Logging | `print` | Structured, with a correlation id, and no customer text in it |
| Identity | Nobody logs in | Their single sign-on, roles, deny by default (module 12) |
| Who may run it | You, on your laptop | A release through a change gate, with a rollback (modules 12 and 17) |
| Model calls | Scripted and offline | A provider with a budget, a timeout, a cap and a fallback |
| Correctness | It looked right in the room | Scored against a labelled set built with their experts (module 11) |

Read the right-hand column as a whole and the shape of the engagement becomes visible: most of those rows are other people's work, not yours, and most of them have a lead time. That is the real reason the two are different products, and it is also why the prototype is worth building anyway. It buys the right conversations early.

### Keep the migration list from the first hour

The useful artefact is not a refactoring plan. It is a list of every place where you knowingly did the prototype thing, written at the moment you did it, with what the product version would need.

Keep it as markers in the code rather than as a document, because a document drifts and a marker cannot: it sits on the line it describes, moves when the line moves, and disappears when the shortcut does. Walking the code to produce the list takes seconds and the list is always current.

Each marker carries a kind, and the kinds are not decoration. Something is **blocking** when it would put a customer, their data or their money at risk, or when nobody has measured whether the thing is right. Something is **speed-only** when the product version is better but the prototype version is merely slower, uglier or more awkward. The distinction is what lets you answer the friendly question with a sentence rather than a feeling: "there are five blocking items, two of them are about personal data, and the smallest of them is about ten days of somebody else's work."

### When to throw it away, and saying so out loud

Three signals, and if two of them hold, rewrite.

**The shape was chosen for the demo.** Prototypes are optimised for one path, so they often have no seams where a product needs them. If the thing a product must vary is baked into the control flow, you are not hardening, you are excavating.

**The blocking list is longer than the original build.** When the migration list would take four weeks against four days of original work, the prototype has told you what to build and its remaining value is as a specification.

**It is carrying a decision you now know is wrong.** The keyword topic matcher at Kestrel is the clearest case. It is not a weak version of the real thing; it is a different thing that happens to produce output of the same shape, and module 11 replaces it rather than improving it.

Against that, two honest reasons to keep prototype code. The data access layer usually survives, because reading a client's tables correctly is knowledge rather than scaffolding. And anything with tests around it has already paid for itself and can be moved.

The part engineers skip is saying which it is. When you recommend a rewrite, say the number: "about three of the four days are reusable, the topic matcher is not, and I would rather spend a week rebuilding it than six weeks explaining its behaviour." A sponsor who hears a number can make a decision. A sponsor who hears that the code is "a bit rough" hears an engineer wanting time to tidy up, and will say no, politely, and be right to.

### The one rule that does not relax

Everything above is a sliding scale except for one thing. A prototype may have no tests, no logging, no identity and no error handling, and it still may not do anything irreversible to a real person. No message to a customer, no row written into a system of record, no money moved, no work order sent to a crew.

That is why the Kestrel slice reads and drafts and nothing else, and why "send anything to a customer" sits in the "what it does not" field of the limits label as a permanent refusal rather than a current limitation. Read-only is what makes it safe to be rough.

## Example

The migration list, generated from the markers rather than remembered.

```python
"""The migration list, generated from markers left in the prototype as you write it.

Fictional Kestrel Water engagement. SOURCE stands in for the files you would
actually walk; the point is that the list comes from the code, not from memory.
"""
import re
from collections import defaultdict

MARKER = re.compile(
    r"#\s*PROTOTYPE\[(?P<kind>[A-Z-]+)\]:\s*(?P<now>.+?)\s*->\s*(?P<needs>.+?)\s*$")

# Blocking kinds cannot ship to a real customer whatever the schedule says.
KINDS = {"SAFETY": True, "DATA": True, "CORRECTNESS": True, "SPEED-ONLY": False}

SOURCE = '''
def topic_for(contact):
    # PROTOTYPE[CORRECTNESS]: keyword matching -> labelled eval set, scored
    return "billing_dispute"

def load_extract(path):
    # PROTOTYPE[DATA]: one CSV copied to my laptop -> read from their warehouse
    # PROTOTYPE[DATA]: holder names kept in full -> take the smallest set that works
    return []

def draft_reply(contact):
    # PROTOTYPE[SAFETY]: no rate limit on the provider -> budget and a cap
    # PROTOTYPE[SPEED-ONLY]: evidence rebuilt per call -> cache it per contact
    return ""

def save(draft):
    # PROTOTYPE[SPEED-ONLY]: f-string SQL on my own constants -> parameters anyway
    # PROTOTYPE[SAFETY]: failures swallowed -> raise, and record what failed
    return None
'''


def migration_list(source: str) -> dict[str, list[tuple[str, str]]]:
    """Every marker in the source, grouped by kind. Nothing is inferred."""
    found: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for line in source.splitlines():
        match = MARKER.search(line)
        if match is None:
            continue
        if match["kind"] not in KINDS:
            raise ValueError(f"unknown marker kind {match['kind']!r}")
        found[match["kind"]].append((match["now"], match["needs"]))
    return dict(found)


found = migration_list(SOURCE)
blocking = sum(len(found.get(kind, [])) for kind, blocks in KINDS.items() if blocks)
total = sum(len(items) for items in found.values())

for kind, blocks in KINDS.items():
    items = found.get(kind, [])
    if not items:
        continue
    print(f"{kind}  ({len(items)}, {'blocks promotion' if blocks else 'does not block'})")
    for now, needs in items:
        print(f"  now:   {now}")
        print(f"  needs: {needs}")
    print()

print(f"{total} items, {blocking} of them blocking.")
print("Promote this prototype to a product: "
      + ("no, and the list says which items to argue about." if blocking else "yes."))
```

Output:

```text
SAFETY  (2, blocks promotion)
  now:   no rate limit on the provider
  needs: budget and a cap
  now:   failures swallowed
  needs: raise, and record what failed

DATA  (2, blocks promotion)
  now:   one CSV copied to my laptop
  needs: read from their warehouse
  now:   holder names kept in full
  needs: take the smallest set that works

CORRECTNESS  (1, blocks promotion)
  now:   keyword matching
  needs: labelled eval set, scored

SPEED-ONLY  (2, does not block)
  now:   evidence rebuilt per call
  needs: cache it per contact
  now:   f-string SQL on my own constants
  needs: parameters anyway

7 items, 5 of them blocking.
Promote this prototype to a product: no, and the list says which items to argue about.
```

Three things to notice. The unknown-kind check means a marker with a kind nobody agreed cannot sit silently in the code being counted as nothing, which is how a list like this normally rots. The parameterised-SQL item is marked speed-only on purpose, because in this prototype the only values reaching it are constants you wrote; the moment a contact body reaches that function the same line becomes a SAFETY item, and the honest thing is to re-read the kinds whenever the inputs change rather than to pretend you classified it correctly in advance. And the summary line is the sentence you say in the meeting. "It is not production ready" is an opinion. Five blocking items with names is a decision somebody else can take.

## Common mistakes

- **Promising a path from the prototype to production because the code is tidy.** Tidiness is not the gap. Identity, data access, retention, evaluation and a change window are the gap, and most of them are other people's queues.
- **Keeping the migration list in your head.** By week six you will have forgotten the three shortcuts that matter and will remember the one that embarrasses you. Markers in the code, walked on demand.
- **Treating every shortcut as equal.** A missing cache and an unmeasured classifier are not the same kind of debt. Without the blocking distinction, the list is either ignored for being long or treated as a veto.
- **Hardening something whose shape was chosen for a demo.** If the thing the product must vary is baked into the control flow, a rewrite with the prototype as the specification is faster and you should say so with a number.
- **Rewriting the data access layer.** Reading a client's tables correctly took you two days of asking people questions. That knowledge is the valuable part and it transfers.
- **Letting a prototype do something irreversible.** No message to a customer, no row in a system of record, no money, no work order to a crew. Read-only is what buys you the right to be rough everywhere else.
- **Saying "it is not production ready" and stopping there.** That sentence sounds like caution and contains no information. Give the count, the kinds and the longest lead time.

## Try it

Take the last prototype you built and go through it with the four marker kinds, adding a marker on every line where you knowingly did the fast thing. Then produce the list and write the one sentence you would say to a sponsor who asks to put it in front of real users next month.

**Expected result:** most engineers find between five and fifteen markers and are surprised by the split rather than by the count, because the blocking items are usually about data and evaluation rather than about code quality. If every one of your markers is speed-only, you have either built something genuinely safe or you have classified by how embarrassing the shortcut is rather than by what it risks; check specifically for personal data, for anything that writes, and for anything whose correctness nobody has measured. If your sentence to the sponsor contains the words "technical debt", rewrite it with the count and the longest lead time instead.

## Recap

- A prototype and a product are different products: the prototype answers a question this week, the product is operated by somebody else for years, and the gap is mostly other people's work with lead times attached.
- Keep the migration list as markers in the code from the first hour, classified as blocking or speed-only, so the list is current and the conversation is about counts rather than feelings.
- Rewrite rather than harden when the shape was chosen for the demo, when the blocking list exceeds the original build, or when the prototype carries a decision you now know is wrong; the data access layer usually survives either way.
- A prototype may be rough in every dimension except one: it may not do anything irreversible to a real person, which is why the Kestrel slice reads and drafts and nothing else.
- Kestrel, its data and its people are fictional throughout.
