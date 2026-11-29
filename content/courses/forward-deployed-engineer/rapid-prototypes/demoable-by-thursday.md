> **Before you start:** this lesson follows on from the slice you cut in the previous one. The code here is standard library only and runs offline; if the provider interface and the scripted model are not familiar, they are module 2's. All Kestrel Water data is **fictional**.

## Why this matters

A demo inside a client's organisation is not a product launch. The room on Thursday 29 January contains Gaurav Lindqvist, who brought your company in and needs this to work; Priya Dalgleish, who owns the contact centre and has not decided about you yet; and Dev Okonjo, who has been answering these emails for fourteen years and is being shown software that drafts the replies they write.

Dev is the person in the room whose opinion matters most and who has the least reason to be generous. They will not ask whether the architecture is sound. They will ask you to run it on a contact they choose, and the contact they choose will be the awkward one, because that is the one they remember from Tuesday.

Everything in this lesson exists to make that moment go well rather than to avoid it.

## The idea

### Demo-able means four properties, and none of them is "finished"

A prototype is **demo-able** when four things are true of it. They are worth naming, because a prototype can be substantially complete and fail all four.

**It runs on your machine, from a clean state, with nothing installed on anyone else's.** No client laptop, no account created for anyone, no browser extension, no VPN. On a client site you are a guest on a network you do not control, so a demo that depends on their environment depends on something you cannot test in advance.

**It uses the client's own data, named.** The demo opens on an account number and a bill reference they recognise. "I have made up an example customer" loses the room in one sentence, because the question everybody is actually asking is whether this works on their mess, not on yours.

**It produces the same output every time.** A demo whose words change between the rehearsal and the room is a demo you cannot rehearse. Run it against the deterministic scripted model, and say out loud that you have done so.

**It has a failure path you show on purpose.** Not a bug you hope nobody finds: a case you built, chose and rehearsed, where the prototype declines to answer and says why. Showing it yourself converts the room's main unasked question, "what happens when it is wrong", from a suspicion into a feature.

### Two paths, and you drive one of them

The demo has exactly two prepared paths, and the whole thing takes under ten minutes.

The **happy path** is the most common contact in the tally you built last lesson. At Kestrel that is `CNT-20260112-0831`, a disputed bill on account `KW-100417` where an estimated bill was followed by a measured one. Everyone in the room has argued about a bill like it.

The **failure path** is one case where the prototype refuses. At Kestrel it is a contact naming an account the extract does not contain. The prototype stops before it calls the model, says which account it could not find, and produces no draft at all. The sentence you say over it is the one that does the work: "it would rather give an agent nothing than give them something confident and wrong."

Then you stop talking and hand over the keyboard. Let Dev pick a contact. If the prototype refuses, that is the failure path working in public, which is worth more than two successes.

### What you say, in order, before anyone asks

Rehearse this out loud. Not in your head, out loud, twice, including the sentences about what it does not do, because those are the ones people soften when they are nervous.

1. What this is, in one sentence, and what it is not. "This drafts a reply to one kind of billing contact for an agent to approve. It does not send anything and it does not decide a refund."
2. Where the data came from, and its date. "Maja's extract from the twenty-second, three accounts."
3. The happy path, run live, in silence while it prints.
4. The evidence beside the draft: the account, the two bills, the two meter readings, the policy rule by its identifier. This is the part that persuades operations people, because it is the same evidence they would have gathered by hand.
5. The failure path, run live.
6. The limits label, read out, not pointed at.
7. The keyboard, to whoever wants it.
8. The two questions you want answered: what did it get wrong, and what would you have done differently with this contact.

Steps seven and eight are the reason the demo exists. Everything before them is the price of admission.

### A demo is a measurement, so write down what it measured

Within an hour of the room emptying, while you can still remember who said what, write a short note to the people who were there: what you showed, what they tried, what it got wrong, and what you are doing about each one. One page, no adjectives, same day.

The people who were not in the room will hear about the demo from the people who were, and the version that circulates is whichever one got written down. Writing it yourself the same afternoon makes that version accurate and attributed, including the parts that went badly.

## Example

The preflight that decides whether a demo path is safe to show. It runs the path twice with the network closed and compares the two runs byte for byte.

```python
"""Demo preflight: the four checks that decide whether a demo survives a room.

Run the demo path twice, with the network closed, and compare the two runs
byte for byte. Fictional Kestrel data, inline, so this file runs on its own.
"""
import random
import socket
import time

BUDGET_S = 2.0
EXTRACT = "the extract dated 2026-01-22"
ACCOUNTS = {
    "KW-100417": {"holder": "H. Ferreira", "amount_gbp": 294.10, "basis": "measured"},
}
PHRASINGS = (
    "Your latest bill was calculated from a meter reading rather than an estimate.",
    "This bill is based on an actual reading, not an estimated one.",
    "The charge reflects a real meter reading instead of an estimate.",
)


class NetworkIsClosed(RuntimeError):
    """Something in the demo path tried to open a socket."""


def close_the_network() -> None:
    """Make any socket call fail loudly here, rather than quietly on the day."""
    def refuse(*args: object, **kwargs: object) -> None:
        raise NetworkIsClosed("the demo path tried to open a socket")

    socket.socket = refuse             # type: ignore[assignment]
    socket.create_connection = refuse  # type: ignore[assignment]


def draft_from_a_sampling_model(account_id: str) -> str:
    """Stands in for a provider called live: same input, different words."""
    account = ACCOUNTS[account_id]
    sentence = random.choice(PHRASINGS)
    return (f"Drafted from {EXTRACT} (confidence {random.random():.3f})\n"
            f"{account['holder']}: GBP {account['amount_gbp']:.2f}, {account['basis']}.\n"
            f"{sentence}")


def draft_from_a_scripted_model(account_id: str) -> str:
    """The same path with every source of variation taken out of it."""
    account = ACCOUNTS[account_id]
    return (f"Drafted from {EXTRACT}\n"
            f"{account['holder']}: GBP {account['amount_gbp']:.2f}, {account['basis']}.\n"
            f"{PHRASINGS[0]}")


def preflight(name: str, demo, account_id: str) -> bool:
    """Four checks, each of which has ruined somebody's Thursday."""
    close_the_network()
    started = time.perf_counter()
    try:
        first = demo(account_id)
        reached_nothing = True
    except NetworkIsClosed:
        first, reached_nothing = "", False
    second = demo(account_id) if reached_nothing else ""
    elapsed = time.perf_counter() - started

    checks = (
        ("reaches no network", reached_nothing),
        ("runs twice identically", bool(first) and first == second),
        (f"finishes inside {BUDGET_S:.0f}s", elapsed < BUDGET_S),
        ("output names its data source", EXTRACT in first),
    )
    print(f"demo path: {name}")
    for label, passed in checks:
        print(f"  [{'ok' if passed else 'XX'}] {label}")
    return all(passed for _, passed in checks)


ready = [preflight("draft_from_a_sampling_model", draft_from_a_sampling_model, "KW-100417"),
         preflight("draft_from_a_scripted_model", draft_from_a_scripted_model, "KW-100417")]
print(f"\ndemo paths ready to show: {sum(ready)} of {len(ready)}")
```

Output:

```text
demo path: draft_from_a_sampling_model
  [ok] reaches no network
  [XX] runs twice identically
  [ok] finishes inside 2s
  [ok] output names its data source
demo path: draft_from_a_scripted_model
  [ok] reaches no network
  [ok] runs twice identically
  [ok] finishes inside 2s
  [ok] output names its data source

demo paths ready to show: 1 of 2
```

Three things to notice. The sampling path passes three checks out of four and would look entirely healthy in a rehearsal, because the failure is only visible when you compare two runs; this is why the comparison is mechanical rather than a judgement you make while tired on Wednesday night. Closing the network before the path runs turns a hidden dependency into an exception at your desk, which is the only place you want to meet it. And the fourth check is not about correctness at all: it asserts that the output carries the date of the extract it was built from, because a printed page with no provenance on it will be forwarded to somebody who was not in the room.

Two of these checks belong in your test suite rather than in a script you remember to run, and the Build later in this module puts them there.

## Common mistakes

- **Demoing from a notebook.** Cells run out of order, the state is invisible, and the first thing an operations manager sees is a tool they associate with experiments. Print a block or serve a page.
- **Live model calls in the room.** The words change, the latency is somebody else's, and if the client's proxy blocks the endpoint you are explaining a network error instead of your work. Use the scripted model and say so.
- **A demo that needs the client's environment.** Their single sign-on, their VPN, a seat in a tool you do not administer. Every one of those is a dependency you cannot rehearse.
- **Hiding the failure case.** It will be found inside a minute by the person who knows the work. Choosing it, building it and showing it yourself is the difference between a limitation and a surprise.
- **Talking over the run.** Let it print in silence. Filling the pause with explanation reads as covering for something, and the output is more persuasive than you are.
- **Taking the keyboard back.** The most valuable ninety seconds of the week are the ones where somebody who does the job for a living drives it badly on purpose.
- **No note afterwards.** The version of your demo that spreads through the organisation is the one somebody wrote down. Make that yours, the same afternoon, including what went wrong.

## Try it

Take whatever you can currently run of your own project and put it through the four properties. Specifically: unplug the network, delete your local database or cache, and run the demo path twice from a clean state, comparing the two outputs with a diff rather than by eye.

**Expected result:** most prototypes fail on the clean state rather than on the network, and the usual cause is a file that was created by hand weeks ago and is not produced by any code you still have. If both runs are identical and the network is off, check the fourth property: open the output and see whether a person who was not in the room could tell which data it came from and when. If not, add that line before you add anything else, because that is the line that keeps the page honest after it leaves your hands.

## Recap

- A prototype is demo-able when it runs from a clean state on your machine alone, uses the client's own named data, produces identical output every run, and has a failure path you chose and rehearsed.
- Prepare exactly two paths, the most common contact and one refusal, and keep the whole thing under ten minutes so there is time for the part that matters.
- Hand over the keyboard to the person who does the job, and ask what it got wrong and what they would have done differently.
- Run a mechanical preflight rather than trusting a rehearsal: network closed, two runs compared byte for byte, and the data source printed in the output.
- Write the one-page note the same afternoon, including what went badly, because the written version is the one that circulates; all Kestrel data here is fictional.
