> **Before you start:** this lesson assumes you have done the discovery in module 8, so you know the difference between what was asked for and what is needed. The Python here is ordinary dataclasses and arithmetic; if that is not comfortable yet, start with [Python for AI](#/item/python-for-ai). All Kestrel Water figures are **fictional** placeholders in a worked method.

## Why this matters

It is Monday of week three at Kestrel Water. Gaurav Lindqvist has asked for something to show on Thursday, and he has invited Priya Dalgleish and two of her senior agents. You have four days on site, because you are not there on Fridays.

The idea in the statement of work is an assistant that reads every inbound contact, decides disputes, raises work orders and learns from corrections. That is a year. The temptation is to build a thin version of all of it, which produces a demo where nothing works properly and every question is answered with "that part is not finished". The second temptation is to build one piece perfectly, which produces a demo of a parser.

Neither of those is a slice. A slice is one complete path from the thing that arrives to the thing a person uses, chosen so that finishing it tells you something you did not already know.

## The idea

### A slice is vertical, and it ends in somebody's hands

A **slice** is a single path through the whole system, end to end, for one kind of input, with everything else refused rather than faked. Vertical, not horizontal: it touches every layer the real thing will touch, for one narrow case, instead of building one layer for every case.

The test of a slice is where it ends. If it ends at a function that returns a dictionary, you have built a component. If it ends at something a named person at the client can look at and react to, you have built a slice. That reaction is the only thing you are actually buying with the week.

<figure class="diagram">
<svg viewBox="0 0 760 236" role="img" aria-labelledby="sl-t sl-d">
<title id="sl-t">A horizontal build against a vertical slice</title><desc id="sl-d">Two ways to spend four days. The horizontal build completes one layer across every case: all intake formats, then all evidence lookups, then all drafting, and at the end of the week nothing runs end to end, so there is nothing to show. The vertical slice takes one case, a billing dispute arriving by email or web form, through every layer in turn - intake, evidence from the client's tables, a drafted reply, a page an agent reads - and refuses every other case out loud, so at the end of the week one path works completely and a person can react to it.</desc>
<text class="d-label" x="20" y="20">HORIZONTAL: ONE LAYER, EVERY CASE</text>
<rect class="d-box warn" x="20" y="34" width="172" height="44" rx="8"/><text class="d-txt" x="106" y="54">all intake formats</text><text class="d-sub" x="106" y="71">email, form, phone, chat</text>
<rect class="d-box warn" x="208" y="34" width="172" height="44" rx="8"/><text class="d-txt" x="294" y="54">all lookups</text><text class="d-sub" x="294" y="71">six tables, every join</text>
<rect class="d-box warn" x="396" y="34" width="172" height="44" rx="8"/><text class="d-txt" x="482" y="54">all drafting</text><text class="d-sub" x="482" y="71">unfinished on Thursday</text>
<rect class="d-box" x="584" y="34" width="156" height="44" rx="8"/><text class="d-txt" x="662" y="54">nothing to show</text><text class="d-sub" x="662" y="71">no path runs</text>
<text class="d-label" x="20" y="116">VERTICAL: ONE CASE, EVERY LAYER</text>
<rect class="d-box alt" x="20" y="130" width="160" height="44" rx="8"/><text class="d-txt" x="100" y="150">one billing dispute</text><text class="d-sub" x="100" y="167">email or web form only</text>
<line class="d-line" x1="180" y1="152" x2="208" y2="152" marker-end="url(#sl-a)"/>
<rect class="d-box alt" x="208" y="130" width="160" height="44" rx="8"/><text class="d-txt" x="288" y="150">evidence</text><text class="d-sub" x="288" y="167">account, bills, reads, rule</text>
<line class="d-line" x1="368" y1="152" x2="396" y2="152" marker-end="url(#sl-a)"/>
<rect class="d-box alt" x="396" y="130" width="160" height="44" rx="8"/><text class="d-txt" x="476" y="150">drafted reply</text><text class="d-sub" x="476" y="167">plus its limits label</text>
<line class="d-line" x1="556" y1="152" x2="584" y2="152" marker-end="url(#sl-a)"/>
<rect class="d-box good" x="584" y="130" width="156" height="44" rx="8"/><text class="d-txt" x="662" y="150">an agent reacts</text><text class="d-sub" x="662" y="167">Thursday, in the room</text>
<rect class="d-box" x="20" y="186" width="720" height="38" rx="8"/><text class="d-txt" x="380" y="210">everything outside the slice is refused out loud, not faked quietly</text>
<defs><marker id="sl-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-line" d="M 0 0 L 10 5 L 0 10 z"/></marker></defs>
</svg>
</figure>

### Choose the path by what it would teach you, not by what is easiest

Three questions pick the slice, and they are asked in this order.

**Which path carries the most of the work?** The most common one, not the most impressive. Your discovery notes already contain this, because you counted what agents actually did in week two.

**Which path crosses the most unknown ground?** A slice that only touches systems you have already read teaches you nothing. The point of week three is to find out what the client's data does when you ask it a real question, while there is still time to change the plan.

**What must be real for the answer to mean anything?** This is the decision that separates an honest prototype from a demonstration video. Some things you may fake; some things you may not. The rule is that anything the demo is meant to prove must be real, and everything else may be a constant, a hard-coded list or a sentence saying you do not do it yet.

At Kestrel, the thing the demo is meant to prove is that a reply can be drafted from the client's own account, billing and meter data within a written policy rule. So the account lookup is real, the bills are real, the meter readings are real, the policy rule is read from the `policy_rules` table, and the reply is produced by a model through the real interface. The model is the deterministic `ScriptedModel` from module 2, which is faking, and it is faking the one thing nobody in the room is being asked to believe.

### What you are allowed to fake, written down

Keep the list of fakes as a file in the repository from the first hour, not as a memory. It becomes the limits label in two lessons' time, it becomes the migration list in four, and on Thursday it is the thing that stops you overclaiming when somebody is impressed.

| What | Real or faked in week three | Why |
|---|---|---|
| Account, bills, meter readings | Real, from the extract Maja Thornbury supplied | The demo is about the client's data |
| The policy rule applied | Real, read from `policy_rules` | The claim is "within policy", so the rule has to come from the policy table |
| The review gate | Real, in code | Module 1 fixed that it is checked in code, never in a prompt |
| The model | Faked, scripted and offline | No provider is approved yet, and determinism is worth more than novelty on a Thursday |
| Which topic a contact is about | Faked, keyword matching | Module 11 does this properly with an eval set; nobody is being asked to trust it today |
| Telephone notes, chat, work orders | Not built, and said out loud | Outside the slice |
| Sending anything to a customer | Not built, and will not be | A non-goal from the scope note, not a gap |

### Four days, and the fourth one is not a build day

The plan that works has a shape, and the shape is that the slice is finished on day three.

**Day one: the end of the path.** Build the thing the person will look at, with constants in it. A printed block, a page, whatever it is. Doing this first means you have something on Thursday whatever else happens, and that you find out on Monday what the output should contain rather than on Wednesday night.

**Day two: the real data.** Replace the constants with reads from the client's tables. This is the day that generates the surprises, which is why it is not day three.

**Day three: the failure path and the tests.** One case that goes wrong, handled visibly. At Kestrel it is a contact naming an account the extract does not contain, which is the thing a senior agent will try within ten seconds of being given the keyboard.

**Day four: nobody writes code.** Write the limits label, rehearse the demo out loud at least twice, and spend the remaining hours on the list of what you learned. Engineers hate this day and it is the day the week is paid for.

## Example

Here is the first question, answered with arithmetic rather than instinct. The counts are a fictional tally from the contact-centre floor in week two.

```python
"""Score candidate slices against one week of contacts. Fictional Kestrel tally."""
from dataclasses import dataclass

# What agents actually did, over one week of billing-related contacts.
# Fictional placeholder counts from week two's tally on the contact-centre floor.
WORK = {
    "quote the last real meter read": 61,
    "explain a re-billed estimate": 44,
    "record a reading the customer gives": 23,
    "book a meter visit": 12,
    "chase a field crew": 9,
    "set up a payment plan": 7,
}
TOTAL = sum(WORK.values())


@dataclass(frozen=True)
class Slice:
    """One candidate path through the system, with what it would cost to build."""

    name: str
    covers: tuple[str, ...]
    systems: tuple[str, ...]
    build_days: int

    @property
    def contacts(self) -> int:
        return sum(WORK[step] for step in self.covers)

    @property
    def per_day(self) -> float:
        return round(self.contacts / self.build_days, 1)


CANDIDATES = (
    Slice("draft a reply from account, bill and rule",
          ("quote the last real meter read", "explain a re-billed estimate"),
          ("contacts export", "accounts", "bills", "meter_readings", "policy_rules"), 4),
    Slice("the chatbot that was asked for",
          tuple(WORK),
          ("contacts export", "accounts", "bills", "meter_readings", "policy_rules",
           "work orders", "payments", "web chat", "single sign-on"), 40),
    Slice("auto-book a meter visit",
          ("book a meter visit", "chase a field crew"),
          ("accounts", "work orders", "crew scheduling"), 6),
)

print(f"{TOTAL} billing contacts in the week\n")
print(f"{'slice':<44}{'covers':>8}{'share':>8}{'systems':>9}{'days':>6}{'/day':>7}")
for slice_ in sorted(CANDIDATES, key=lambda s: -s.per_day):
    share = f"{100 * slice_.contacts // TOTAL}%"
    print(f"{slice_.name:<44}{slice_.contacts:>8}{share:>8}"
          f"{len(slice_.systems):>9}{slice_.build_days:>6}{slice_.per_day:>7}")
```

Output:

```text
156 billing contacts in the week

slice                                         covers   share  systems  days   /day
draft a reply from account, bill and rule        105     67%        5     4   26.2
the chatbot that was asked for                   156    100%        9    40    3.9
auto-book a meter visit                           21     13%        3     6    3.5
```

Three things to notice. The chatbot covers everything and is still the worst choice this week, because the column that decides is contacts per build day and not coverage. The drafting slice touches five of the client's tables and none of their other systems, which means it needs no single sign-on, no write access and no change window, and that is why four days is a believable number rather than a hopeful one. And the meter-visit slice is the one a field engineer finds most interesting, which is exactly why writing the arithmetic down matters: it loses on every column, and without the table you would have argued for it.

The third column is the one to show the client. "Two thirds of last week's billing contacts" is a sentence Priya can check against her own experience, and a sentence she can check is a sentence she can disagree with, which is what you want on Monday rather than on Thursday.

## Common mistakes

- **Building a thin layer of everything.** On Thursday nothing runs end to end, every question lands on an unfinished part, and the room concludes the whole idea is further away than it is. Pick one path and refuse the rest out loud.
- **Choosing the path that is technically interesting.** The crew-scheduling integration is more fun and teaches you about a system that is not in this engagement's scope. Score the candidates and take the boring winner.
- **Faking the thing the demo is supposed to prove.** A hard-coded reply shown as if the data produced it is not a prototype. It is a mock-up, and when somebody asks it to run against a different account you will have to say so in front of everyone.
- **Leaving the output until last.** If the thing a person looks at is built on day three, you discover on day three what it needed to contain. Build it on day one with constants in it and let the constants embarrass you.
- **Planning four build days.** Demo preparation, the limits label and writing up what you learned take most of a day, and if that day is not in the plan it comes out of the testing.
- **Treating the slice as a down payment on the full system.** It is a question you are asking the client's data and the client's people. Some of what you build will be thrown away, and the next lesson but two is about being deliberate about which parts.
- **Not writing down what you faked.** By Wednesday you will not remember, and on Thursday somebody will ask.

## Try it

Take the largest thing you have been asked to build and write down three candidate slices for it, with the three columns from the example: how much of the real work each one covers, how many systems it touches, and how many build days it needs. Then write one sentence per slice naming the single thing that must be real for the result to mean anything.

**Expected result:** the slice with the best coverage per build day is usually not the one you were going to pick, and the usual reason is that your first instinct was the path with the most interesting engineering in it. If all three of your candidates touch the same number of systems, you have written three features rather than three slices; go back and make at least one of them end somewhere different. If you cannot name the one thing that must be real, you do not yet know what the demo is for, and that question belongs to the sponsor, not to you.

## Recap

- A slice is one complete path from input to a person, with everything else refused rather than faked; it is vertical, and it ends in somebody's hands.
- Choose it by coverage per build day and by how much unknown ground it crosses, not by what is interesting to build.
- Anything the demo is meant to prove must be real; everything else may be faked, and every fake goes on a written list from the first hour.
- Four days means three build days: build the output first with constants, put the real data behind it second, handle one failure path third, and leave the fourth day for the limits label, the rehearsal and the write-up.
- All Kestrel names, counts and data in this lesson are fictional.
