> **Before you start:** nothing new is required. This lesson introduces the project you will extend in every remaining module, and the fictional data every later example uses.

## Why this matters

Learning agents from toy examples - a weather tool, a calculator, a search box - teaches you the syntax and none of the engineering. Nothing in a weather demo is irreversible. Nothing costs money. Nothing has a policy that a regulator could read, or a passenger who will complain.

So this course has one project, carried from here to the capstone: **Tallypath Rail's Delay Desk**. It is small enough to hold in your head and awkward enough to be real. It moves money. It books seats. It has rules that conflict. It has requests that must never be handled without a human.

Every Build from now on adds one file to the same Python package. By module 19 you have a working agent with tools, a loop, checkpoints, guardrails, evaluations, traces and a runbook - and a portfolio project you can talk about in an interview, because you built every layer yourself.

## The idea

**Tallypath Rail is invented.** So is every station, train, passenger, fare and policy rule in this course. Nothing here describes any real railway, any real company's compensation scheme, or any real person. The names are fictional on purpose, so that nothing you learn depends on a real scheme that may change next year.

**The business.** Tallypath Rail runs trains between five stations. When a service is delayed or cancelled, passengers write in. A human desk reads each message, looks up the booking, checks what actually happened to that train, applies the compensation policy, and either pays something, rebooks somebody, or explains why nothing is owed. It is repetitive, it is rule-bound, and it has a long tail of cases that are not repetitive at all. That combination is exactly when an agent beats a workflow.

**What the finished agent must do,** for one passenger request:

1. Read the request and work out what is being asked.
2. Look up the booking by its reference.
3. Look up what happened to that train on that date.
4. Read the policy and compute what is owed, in code.
5. Do one of: issue a travel voucher, start a refund, rebook a seat, explain that nothing is owed.
6. Escalate to a human anything costly, irreversible or unclear.
7. Leave a record of what it did and why.

Steps 4 and 6 are the ones that make this a real system. The amount is never the model's arithmetic; it is computed by a function with tests. And the escalation is not a suggestion the model may ignore; it is a check in code that runs before the money moves.

<figure class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-labelledby="ddb-t ddb-d">
<title id="ddb-t">One Delay Desk request, end to end</title><desc id="ddb-d">A passenger request enters a queue. The agent reads it, looks up the booking, looks up the disruption for that train and date, and prices the claim using the policy. A gate in code then checks the amount against the auto-approve limit: within the limit the agent issues a voucher, a refund or a rebooking; above it, or for anything irreversible, the request goes to a human approval queue. Both paths write an audit record.</desc>
<defs><marker id="ah-ddb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="20" y="20">THE DELAY DESK</text>
<rect class="d-box" x="20" y="36" width="118" height="48" rx="8"/><text class="d-txt" x="79" y="58">request</text><text class="d-sub" x="79" y="75">from the queue</text>
<rect class="d-box" x="158" y="36" width="118" height="48" rx="8"/><text class="d-txt" x="217" y="58">find booking</text><text class="d-sub" x="217" y="75">TP-4417</text>
<rect class="d-box" x="296" y="36" width="128" height="48" rx="8"/><text class="d-txt" x="360" y="58">find disruption</text><text class="d-sub" x="360" y="75">train + date</text>
<rect class="d-box alt" x="444" y="36" width="118" height="48" rx="8"/><text class="d-txt" x="503" y="58">price claim</text><text class="d-sub" x="503" y="75">policy, in code</text>
<rect class="d-box warn" x="582" y="36" width="158" height="48" rx="8"/><text class="d-txt" x="661" y="58">limit check</text><text class="d-sub" x="661" y="75">in code, not prompt</text>
<path class="d-line" d="M138 60H156" marker-end="url(#ah-ddb)"/><path class="d-line" d="M276 60H294" marker-end="url(#ah-ddb)"/><path class="d-line" d="M424 60H442" marker-end="url(#ah-ddb)"/><path class="d-line" d="M562 60H580" marker-end="url(#ah-ddb)"/>
<rect class="d-box good" x="470" y="124" width="270" height="44" rx="8"/><text class="d-txt" x="605" y="144">within the limit: act</text><text class="d-sub" x="605" y="161">voucher, refund or rebooking</text>
<rect class="d-box warn" x="470" y="182" width="270" height="44" rx="8"/><text class="d-txt" x="605" y="202">over it, or irreversible: escalate</text><text class="d-sub" x="605" y="219">human approval queue</text>
<path class="d-line" d="M661 84V122" marker-end="url(#ah-ddb)"/><path class="d-line" d="M500 84V204H468" marker-end="url(#ah-ddb)"/>
<rect class="d-box" x="20" y="150" width="230" height="44" rx="8"/><text class="d-txt" x="135" y="170">audit record, either way</text><text class="d-sub" x="135" y="187">what it did, and why</text>
<path class="d-line dash" d="M470 146H252" marker-end="url(#ah-ddb)"/>
</svg>
</figure>

### The data (all fictional)

Four things, held as JSON and loaded into typed objects. These field names are fixed for the whole course, so get used to them here.

**Bookings** - one ticket, one passenger: `booking_ref` (`TP-4417`), `passenger_name`, `email`, `train_id`, `service_date`, `origin`, `destination`, `fare_class` (`standard` or `first`), `ticket_type` (`advance`, `off_peak`, `anytime`), `fare_pence`, `seat`, `status`.

**Trains** - one scheduled service on one day: `train_id` (`TP1042`), `service_date`, `origin`, `destination`, `scheduled_departure`, `scheduled_arrival` (local clock times, `HH:MM`), `seats_free`. A `Train` row is one train on one day, which is why the seat count belongs to that date and why the lookup is `find_train(train_id, service_date)`: `TP2207` can be full on 11 March and half empty on the 12th.

**Disruptions** - one published delay or cancellation: `disruption_id`, `train_id`, `service_date`, `cause`, `delay_minutes`, `cancelled`, `published_at`.

**Policy** - the rules the desk applies, version `tallypath-delay-repay-v1`:

| Situation | Outcome |
|---|---|
| Delayed 30 to 59 minutes | 25% of the fare |
| Delayed 60 to 119 minutes | 50% of the fare |
| Delayed 120 minutes or more | 100% of the fare |
| Service cancelled | 100% of the fare |
| Paid as a travel voucher instead of money | plus 10%, rounded down |
| Award over £50.00 | escalate to a human |
| Rebooking that costs more than £20.00 extra | escalate to a human |

Two conventions that will save you hours later. **Money is always an integer number of pence**, and every money field ends in `_pence`. Floating-point pounds produce `48.499999999999996` and a mismatch between what you paid and what you logged. And **lookups need both the train and the date**, for trains as well as disruptions: `TP1042` on 11 March was late; the same train on 12 March ran with seats free and nothing owed.

### Two worked cases

Booking `TP-4417`: fare 4,850p, train `TP1042` on 2026-03-11, delayed 74 minutes. The 74 falls in the 60-to-119 band, so 50%: 2,425p. That is £24.25, under the £50.00 limit, so the agent may act alone. As a voucher it becomes 2,425 plus 10%, rounded down: 2,667p.

Booking `TP-4418`: same train, same delay, but a first-class anytime fare of 11,200p. The same 50% gives 5,600p - £56.00, over the limit. Identical reasoning, identical policy, different outcome: this one goes to a human. Nothing about the message distinguishes these two cases; only the arithmetic does, which is why the check lives in code.

### How the package grows

One package, `delaydesk/`, one or two files per module:

`models.py` and `data.py` (this module) → `prompts/` (2) → `tools.py` (3) → `runner.py` (4) → `planning.py`, `verify.py` (5) → context handling (6) → state and memory (7) → lookup (8) → an MCP server and client (9) → a LangGraph version (10) → CrewAI and ADK slices (11) → an effects gate (12) → a triage and settlement split (13) → the guard (14) → evaluations (15) → tracing and replay (16) → a queue worker and runbook (17) → a design document (18) → the capstone (19).

You never throw anything away, and nothing uses a feature a later module teaches.

## Example

The policy, in code, with both worked cases. **This block is a teaching sketch, not a file in the package:** the shipped implementation is `Policy.percent_for_delay` in `delaydesk.data`, loaded from `policy.json`, and that is the one every later module must call. The sketch is here so you can follow the arithmetic before the Build introduces the loader.

```python
# policy.py - Tallypath Rail's fictional Delay Repay rules, in whole pence.
BANDS = [(30, 25), (60, 50), (120, 100)]  # (minimum delay in minutes, percent of fare)
CANCELLATION_PERCENT = 100
VOUCHER_BONUS_PERCENT = 10
AUTO_APPROVE_LIMIT_PENCE = 5000


def percent_for_delay(delay_minutes: int) -> int:
    """The share of the fare owed for a delay of this length."""
    owed = 0
    for minimum, percent in sorted(BANDS):
        if delay_minutes >= minimum:
            owed = percent
    return owed


def price_claim(fare_pence: int, delay_minutes: int, cancelled: bool) -> int:
    """What is owed in cash, in whole pence. Rounding is always down."""
    percent = CANCELLATION_PERCENT if cancelled else percent_for_delay(delay_minutes)
    return fare_pence * percent // 100


def as_voucher(cash_pence: int) -> int:
    """A travel voucher is worth more than the cash it replaces."""
    return cash_pence * (100 + VOUCHER_BONUS_PERCENT) // 100


def needs_human(amount_pence: int) -> bool:
    return amount_pence > AUTO_APPROVE_LIMIT_PENCE


for ref, fare, delay in [("TP-4417", 4850, 74), ("TP-4418", 11200, 74)]:
    cash = price_claim(fare, delay, cancelled=False)
    print(
        f"{ref}: fare {fare}p, delay {delay} min -> {percent_for_delay(delay)}% "
        f"= {cash}p (voucher {as_voucher(cash)}p), "
        f"{'ESCALATE' if needs_human(cash) else 'auto'}"
    )

# A cancellation pays the whole fare, whatever the delay says.
print("TP-4501 cancelled:", price_claim(2630, 0, cancelled=True), "p")
# Under 30 minutes pays nothing at all.
print("TP-4610 delayed 22 min:", price_claim(7400, 22, cancelled=False), "p")
```

Output:

```text
TP-4417: fare 4850p, delay 74 min -> 50% = 2425p (voucher 2667p), auto
TP-4418: fare 11200p, delay 74 min -> 50% = 5600p (voucher 6160p), ESCALATE
TP-4501 cancelled: 2630 p
TP-4610 delayed 22 min: 0 p
```

Notice that `price_claim` is pure: same inputs, same output, no model anywhere near it. That is deliberate. When module 15 evaluates the agent, this function is the oracle it is judged against. If the amount came from the model, there would be nothing to compare with.

## Common mistakes

- **Holding money as a float.** `48.50` is not exactly representable and the error shows up in a reconciliation report months later. Integer pence everywhere.
- **Looking a train or a disruption up by train alone.** The same train runs every day, with its own seats and its own delays. Train plus date, always.
- **Letting the model compute the award.** It will usually be right, and you will have no way to tell when it is not. Extract intent with the model; compute amounts in code.
- **Treating the escalation limit as advice.** It is a check that runs before the action, not a line in a prompt.
- **Inventing data to make an example work.** All of it is fictional already; add to the dataset deliberately and keep it in the JSON files rather than scattering literals through lessons.

## Try it

Using the policy above, decide what the desk owes for these two fictional cases, and whether a human must approve:

1. Booking `TP-4501`, fare 2,630p, on the cancelled service `TP2207`, and the passenger asks for a voucher.
2. Booking `TP-4610`, fare 7,400p, train delayed 22 minutes.

**Expected result:** (1) a cancellation pays 100% of the fare, so 2,630p in cash, or 2,893p as a voucher (2,630 × 110 ÷ 100, rounded down). Both figures are under £50.00, so the agent may act alone. (2) 22 minutes is below the lowest band, so 0p is owed and nothing needs approval - but the passenger still needs a reply explaining why, which is the sort of case teams forget to design for. If you reached 2,894p in case 1, you rounded up; the rule is always down, in both directions, so the passenger never gets a penny the policy does not allow and the books balance.

## Recap

- The running project is Tallypath Rail's Delay Desk: an agent that answers passenger claims after disruptions, within limits enforced in code.
- Tallypath Rail, its stations, trains, passengers, fares and policy are entirely fictional.
- The data is four things - bookings, trains, disruptions and policy - with fixed field names used by every later module.
- Money is whole pence in fields ending `_pence`, rounding is always down, and trains and disruptions alike are found by train *and* date.
- The model reads and decides; the policy function computes and the limit check gates. That split is what makes the agent testable.
