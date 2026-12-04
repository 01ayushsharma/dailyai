> **Before you start:** the previous lesson, where retrying in code made a read safe to repeat. This lesson makes a write safe to repeat.

## Why this matters

`record_claim` is the first Delay Desk tool that changes something. Run a read twice and you get the same answer twice; run this write twice and Rina Odell is paid twice for one late train. Writes get repeated far more often than anyone plans for:

- the retry wrapper from the last lesson retries after a timeout, but the first attempt had already succeeded and only the reply was lost;
- the model asks for the same tool twice in one reply, or again two steps later because it lost track;
- a run that crashed is resumed and replays its last step;
- the passenger sends the same message twice, and two runs start.

None of these is exotic. Each one is a duplicate payment unless the write itself refuses to happen twice.

## The idea

**Idempotent** means that doing it twice has the same effect as doing it once. Reads are idempotent by nature. Writes have to be made so, and the standard tool is an **idempotency key**: a name for the *effect*, sent with every attempt, so the system can recognise "this has already happened".

**Derive the key from the business event, not from the attempt.** The desk pays one Delay Repay claim per booking per disruption, so the key is `claim:TP-4417:DSR-2026-03-11-01`. Not a fresh UUID per call, and not the tool-call id: the model issues a new id every time it asks, which makes every repeat look new.

**Normalise before you build the key.** `tp-4417` and `TP-4417 ` are the same booking. A key built from raw input treats them as two.

**Same key, same request: return the original result.** The second call does not fail. It reports what already happened - the same claim id, with `already_recorded: true` - so the model can tell the passenger the claim is in hand instead of announcing a second one.

**Same key, different request: refuse.** If the key exists but the request differs - a voucher the first time, a bank transfer now - something changed that a person should look at. Overwriting would quietly replace a recorded decision; a conflict keeps both versions visible.

**Keep the decision inside the key's reach.** The model never sends the amount. `record_claim` computes it from the policy, so the key covers everything that matters about the claim, and a model cannot make "the same" claim twice with two different figures.

**In production, the store enforces it.** A dictionary is fine for a lesson. A real ledger needs a unique constraint on the key, written in the same transaction as the claim, so that two parallel calls cannot both see "not recorded yet" and both write. Payment providers commonly accept an idempotency key with each request for the same reason; pass yours through, so the protection reaches the money itself.

## Example

A claim ledger keyed by booking and disruption, and five ways a claim can arrive.

```python
# idempotent_claims.py - a write tool that cannot pay twice.
from dataclasses import dataclass, field


class Conflict(Exception):
    """The key exists, but the request is different."""


@dataclass
class ClaimLedger:
    claims: dict[str, dict] = field(default_factory=dict)

    def record(self, key: str, request: dict) -> tuple[dict, bool]:
        """Return (claim, created). The key names the effect, not the attempt."""
        existing = self.claims.get(key)
        if existing is not None:
            if existing["request"] != request:
                raise Conflict(key)
            return existing, False
        claim = {"claim_id": f"CLM-{len(self.claims) + 1:04d}", "request": request}
        self.claims[key] = claim
        return claim, True


ledger = ClaimLedger()


def record_claim(booking_ref: str, disruption_id: str, payout: str) -> dict:
    ref = booking_ref.strip().upper()  # normalise first, or "tp-4417" becomes a second claim
    key = f"claim:{ref}:{disruption_id}"  # one claim per booking per disruption
    try:
        claim, created = ledger.record(key, {"payout": payout})
    except Conflict:
        return {"error": "idempotency_conflict", "message": "a different claim exists for this journey; a colleague will review it"}
    return {"claim_id": claim["claim_id"], "already_recorded": not created}


calls = [
    ("first attempt", "TP-4417", "voucher"),
    ("retry after a timeout", "TP-4417", "voucher"),
    ("the model asks again", "tp-4417 ", "voucher"),
    ("payout changed", "TP-4417", "bank_transfer"),
    ("another passenger", "TP-4418", "bank_transfer"),
]
for why, ref, payout in calls:
    print(f"{why:<22} {record_claim(ref, 'DSR-2026-03-11-01', payout)}")
print("claims recorded:", len(ledger.claims))
```

Output:

```text
first attempt          {'claim_id': 'CLM-0001', 'already_recorded': False}
retry after a timeout  {'claim_id': 'CLM-0001', 'already_recorded': True}
the model asks again   {'claim_id': 'CLM-0001', 'already_recorded': True}
payout changed         {'error': 'idempotency_conflict', 'message': 'a different claim exists for this journey; a colleague will review it'}
another passenger      {'claim_id': 'CLM-0002', 'already_recorded': False}
claims recorded: 2
```

Three things to notice. Four calls for TP-4417 produced one claim: the retry and the repeat got the original back, and so did the lowercase reference with a trailing space, because the key was built after normalising. The change of payout became a conflict, not a silent edit. And Samuel Breck's claim, a different booking on the same delayed train, got its own key and its own claim.

## Common mistakes

- **Keying on the attempt.** A tool-call id or a fresh UUID makes every retry a new write.
- **Check, then write, as two separate steps.** Two parallel calls both pass the check; use a unique constraint or a transaction.
- **Last write wins.** Overwriting on conflict changes a recorded decision without anyone noticing.
- **Letting the model send the amount.** Then "the same claim" can carry two different figures.
- **Forgetting to normalise the parts of the key.** Case and whitespace become duplicate payments.
- **Wrapping a write that is not idempotent in a retry loop.** Retries are safe only for writes built like this one.

## Try it

Add `reverse_claim(claim_id)`, which marks a claim as reversed - for example after the passenger was refunded the whole fare instead. Make it idempotent: the first call reverses, every later call reports `already_reversed: True`, and reversing an unknown claim returns a `claim_not_found` error value.

**Expected result:** `reverse_claim("CLM-0001")` returns `{'claim_id': 'CLM-0001', 'already_reversed': False}`, a second call returns the same with `already_reversed: True`, `reverse_claim("CLM-9999")` returns the error value, and the ledger shows exactly one reversal. If your reversal is keyed on anything other than the claim id, run it twice and count.

## Recap

- A write will be repeated: by retries, by the model, by resumed runs and by passengers.
- An idempotency key names the business effect - here, booking plus disruption - never the attempt.
- The same key with the same request returns the original result; the same key with a different request is a conflict for a person.
- Compute commitments inside the tool, so the key covers the whole decision.
- In production, enforce the key with a unique constraint and pass it through to the payment provider.
