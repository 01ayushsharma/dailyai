> **Before you start:** this lesson describes privacy law and security standards at a high level and names the official source for each. It is not legal advice, and every real decision on an engagement goes to the client's legal team. All Kestrel Water data is **fictional**.

## Why this matters

The export Maja sent you has thirteen fields on `accounts`. Four of them do what your code actually needs. The other nine are there because the table has them, and every one of them is now on an Ostrava laptop in a landing folder, in somebody else's regulated organisation, under your name.

The cost of that is not mainly about fines. In week six, when Noor Abubakar asks you to list what you hold and why, every field you cannot justify in a clause becomes a question, a follow-up and a delay. At the end you have to prove you deleted something whose extent you were never sure of. And if the laptop is lost, the difference between an awkward week and a reportable incident is which columns were on it.

## The idea

### Four moves, in this order

**Minimise** - take the smallest set of fields that lets the task work. This is a projection, decided before the export is requested, written as a list per purpose. If a field is not on a purpose's list it does not reach your machine at all.

**Substitute** - replace a direct identifier with a reference, where the mapping stays on the client's side. **Pseudonymisation** means the data can still be traced back to a person, but only by someone who holds the extra information; it reduces risk and it does not make the data anonymous. The other common shape is a keyed hash, where the key is held in the client's secret store, rotated, and destroyed at the end; the same caution applies, because anyone with the key can reproduce the mapping.

**Mask** - shorten a value for display only. Masking is a screen control, not a storage control. A masked postcode on a page is useful; a masked postcode in a database is a column you cannot use and still have to protect.

**Expire** - give every copy a deletion date on the day you take it, with a reason for the length. "The engagement" is not a date, and the end of one is exactly when nobody is looking.

### Minimisation is a request-time decision, not a clean-up

The reason to decide the field list before asking is that deleting a column from a file you already received does not undo having received it. It was transmitted, it sat in a folder, and it is in whatever backup your machine makes. The only field you definitely never lose is the one you never asked for.

This is also why the purpose clause on the data request matters so much. The three fields Maja declined to send without going to Noor - `email`, `phone` and `date_of_birth` - turn out not to appear in any purpose's list in this lesson's example. She was right, and she saved you a conversation you would have lost.

### The frameworks, at the depth an engineer needs

In the United Kingdom, data protection is governed by the UK General Data Protection Regulation and the Data Protection Act 2018; the official guidance is published by the **Information Commissioner's Office**, the UK's data protection regulator, on its own website. In the European Union the equivalent is the EU General Data Protection Regulation, with guidance from the **European Data Protection Board** and the text published by the EU. India's **Digital Personal Data Protection Act 2023** is published by the Government of India, and its rules and commencement have their own timetable. Sector rules sit on top: in the United States the Health Insurance Portability and Accountability Act, administered by the **Department of Health and Human Services**, covers health information.

Clients also ask about security standards, which are not privacy law. **ISO/IEC 27001**, published by the International Organization for Standardization, specifies requirements for an information security management system; **SOC 2** reports are produced under the attestation standards of the **American Institute of Certified Public Accountants**. A client asking "are you GDPR compliant" is often asking about one of these instead.

An engineer is expected to know the vocabulary and the shape: that these regimes distinguish the organisation deciding why data is processed from the organisation processing it on their behalf, that they expect data to be limited to what is necessary and kept no longer than necessary, that individuals have rights over it, and that moving data between countries has its own rules. Which of those applies to this dataset, in this country, under this contract is not yours to decide. That is a question for the client's legal team, and the professional answer in a meeting is "I will not guess at that; who owns it here?"

Three things you can do without a lawyer, because they are good practice under every one of these regimes. Hold less. Write down why you hold each field. Give every copy an expiry date.

## Example

One account record, four purposes, and the fields each one actually needs.

```python
"""Take the smallest set that works: project, substitute, mask, and set a date to delete.
Python 3.11, standard library only, runs offline. All Kestrel data is fictional."""
from dataclasses import dataclass
from datetime import date, timedelta

# What the client's export offers for one account. Everything here is fictional.
DELIVERED = {
    "account_id": "KW-100417",
    "premise_id": "PRM-88213",
    "holder_name": "H. Ferreira",
    "address": "14 Tallow Row",
    "postcode": "WX7 2QD",
    "email": "h.ferreira@example.invalid",
    "phone": "01632 960115",
    "date_of_birth": "1974-03-11",
    "tariff": "metered_standard",
    "meter_id": "MTR-4471902",
    "vulnerable_flag": 1,
    "opened_on": "2019-04-02",
    "status": "active",
}

# What each job actually needs. Written down before the export is requested, not
# after it arrives, because a field you did not ask for is a field you cannot lose.
NEEDED = {
    "draft_a_reply": ("account_id", "tariff", "meter_id", "vulnerable_flag"),
    "profile_the_export": ("account_id", "premise_id", "meter_id", "opened_on", "status"),
    "show_an_agent_the_account": ("account_id", "holder_name", "address", "postcode",
                                  "meter_id", "vulnerable_flag"),
}


@dataclass(frozen=True)
class Retention:
    """How long one purpose may hold a copy, and why that is the number."""

    purpose: str
    days: int
    reason: str

    def delete_on(self, received_on: date) -> date:
        return received_on + timedelta(days=self.days)


RETENTION = (
    Retention("draft_a_reply", 30, "a draft is reviewed or discarded within a month"),
    Retention("profile_the_export", 90, "the profile is re-run each month of the engagement"),
    Retention("show_an_agent_the_account", 0, "read live from the client, never copied"),
)


def minimise(record: dict, purpose: str) -> dict:
    """Keep only the fields this purpose needs. Everything else never leaves the client."""
    if purpose not in NEEDED:
        raise KeyError(f"no field list agreed for purpose {purpose!r}")
    return {field: record[field] for field in NEEDED[purpose] if field in record}


def substitute(record: dict, lookup: dict[str, str], fields=("account_id",)) -> dict:
    """Replace an identifier with a reference held in a mapping the client keeps.

    The mapping lives on Kestrel's side. Anyone holding only the substituted copy
    cannot get back to the person; anyone holding both has the original record.
    """
    out = dict(record)
    for field in fields:
        value = out.get(field)
        if value is not None:
            out[field] = lookup.setdefault(value, f"SUB-{len(lookup) + 1:04d}")
    return out


def mask(value: str, *, keep: int = 2) -> str:
    """For a screen a person reads over somebody's shoulder, not for storage."""
    text = str(value)
    return text if len(text) <= keep else text[:keep] + "*" * (len(text) - keep)


print("delivered fields:", len(DELIVERED))
for purpose in NEEDED:
    kept = minimise(DELIVERED, purpose)
    dropped = sorted(set(DELIVERED) - set(kept))
    print(f"\n{purpose}: keep {len(kept)}, drop {len(dropped)}")
    print("  keep   ", kept)
    print("  dropped", ", ".join(dropped))

print("\nnot needed by any purpose we agreed:",
      sorted(set(DELIVERED) - {f for fields in NEEDED.values() for f in fields}))

lookup: dict[str, str] = {}
for purpose in ("draft_a_reply", "profile_the_export"):
    print(f"\n{purpose}, substituted:", substitute(minimise(DELIVERED, purpose), lookup))
print("the mapping Kestrel holds:", lookup)

print("\nmasked for a screen:", mask(DELIVERED["postcode"], keep=3),
      mask(DELIVERED["holder_name"], keep=2), mask(DELIVERED["meter_id"], keep=8))

received_on = date(2026, 2, 2)
print("\npurpose                    days  delete on")
for rule in RETENTION:
    when = "no copy taken" if rule.days == 0 else rule.delete_on(received_on).isoformat()
    print(f"{rule.purpose:<26}{rule.days:>5}  {when}")
    print(f"    because {rule.reason}")
```

Output:

```text
delivered fields: 13

draft_a_reply: keep 4, drop 9
  keep    {'account_id': 'KW-100417', 'tariff': 'metered_standard', 'meter_id': 'MTR-4471902', 'vulnerable_flag': 1}
  dropped address, date_of_birth, email, holder_name, opened_on, phone, postcode, premise_id, status

profile_the_export: keep 5, drop 8
  keep    {'account_id': 'KW-100417', 'premise_id': 'PRM-88213', 'meter_id': 'MTR-4471902', 'opened_on': '2019-04-02', 'status': 'active'}
  dropped address, date_of_birth, email, holder_name, phone, postcode, tariff, vulnerable_flag

show_an_agent_the_account: keep 6, drop 7
  keep    {'account_id': 'KW-100417', 'holder_name': 'H. Ferreira', 'address': '14 Tallow Row', 'postcode': 'WX7 2QD', 'meter_id': 'MTR-4471902', 'vulnerable_flag': 1}
  dropped date_of_birth, email, opened_on, phone, premise_id, status, tariff

not needed by any purpose we agreed: ['date_of_birth', 'email', 'phone']

draft_a_reply, substituted: {'account_id': 'SUB-0001', 'tariff': 'metered_standard', 'meter_id': 'MTR-4471902', 'vulnerable_flag': 1}

profile_the_export, substituted: {'account_id': 'SUB-0001', 'premise_id': 'PRM-88213', 'meter_id': 'MTR-4471902', 'opened_on': '2019-04-02', 'status': 'active'}
the mapping Kestrel holds: {'KW-100417': 'SUB-0001'}

masked for a screen: WX7**** H.********* MTR-4471***

purpose                    days  delete on
draft_a_reply                30  2026-03-04
    because a draft is reviewed or discarded within a month
profile_the_export           90  2026-05-03
    because the profile is re-run each month of the engagement
show_an_agent_the_account     0  no copy taken
    because read live from the client, never copied
```

Four things to notice. **Drafting a reply needs four of thirteen fields.** It does not need the holder's name, because the draft is approved by an agent who has the account open in front of them, and the name reaches the customer from Kestrel's own template rather than from your model.

**Three fields are needed by nothing.** `date_of_birth`, `email` and `phone` appear in no purpose's list, and they are exactly the three Maja declined to send without a separate approval. The refusal that felt like an obstacle on Monday was the correct answer.

**The substituted copy is pseudonymised, not anonymous.** `SUB-0001` is useless on its own and completely reversible to anyone holding the mapping, which Kestrel holds and you do not. Say so in writing: calling pseudonymised data anonymous in a security questionnaire is a sentence that gets read twice.

**The screen purpose takes no copy at all.** Its retention is zero days, because the staff page reads from the client's database when a page is requested and keeps nothing. That is the cheapest privacy control available and the one most often skipped, since copying is more convenient than not copying.

## Common mistakes

- **Minimising after the file arrives.** Deleting a column from an export you already hold does not undo receiving it. The decision belongs in the data request, before anything moves.
- **Taking a field because it might be useful later.** Later is a different request, with a different justification, and asking twice is cheaper than holding something for eight weeks that you used twice.
- **Calling pseudonymised data anonymous.** If anyone can reverse it with information that exists, it is still personal data. Write "pseudonymised, mapping held by the client" and let their legal team classify it.
- **Masking as a storage control.** Masking is for screens. A masked value in a table is a column you cannot query and must still protect.
- **Retention expressed as "the duration of the engagement".** Put a date on it, put the reason beside it, and send a short written confirmation when you delete.
- **Answering a legal question yourself.** "Does that count as a transfer?" is not yours to answer. Name the question, say who owns it at the client, and put it in writing. Guessing correctly is almost as bad as guessing wrongly, because it establishes that you guess.
- **Copying the export to a second machine for convenience.** Every copy needs its own deletion date and its own answer in the security review, and the second one is what nobody remembers.

## Try it

Take the data request you wrote in the first lesson of this module and add a third column: not what the field is for, but which single task would stop working if the field were absent. Then remove every field where you cannot name the task.

**Expected result:** you will remove two or three, and at least one of them will be a field you were sure you needed. The common survivor that should not survive is a name or an email address carried "for context", where the actual task is performed by an identifier and a person already has the name on their screen. If you removed nothing, either the request was already tight or you answered the question with "it would be harder", which is not the same as "it would stop working". Where the removal changes what the client can be shown, that is a conversation with the data owner and, if a real decision follows, with their legal team.

## Recap

- Four moves in order: minimise to the fields a named purpose needs, substitute identifiers with references whose mapping stays with the client, mask only for display, and give every copy a deletion date with a reason.
- Minimisation is decided in the data request, because a field you never asked for is the only field you definitely never lose.
- Pseudonymised is not anonymous; say so in writing, and let the client's legal team classify the data.
- Know the vocabulary and the official sources - the Information Commissioner's Office for the UK, the European Data Protection Board for the EU, the Government of India for the Digital Personal Data Protection Act 2023, ISO for ISO/IEC 27001 and the AICPA for SOC 2 - and send every real decision to the client's legal team rather than answering it yourself.
- All Kestrel Water data in this lesson is fictional, and nothing here is legal advice.
