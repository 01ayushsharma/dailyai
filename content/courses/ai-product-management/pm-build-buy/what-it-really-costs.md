> **Before you start:** read "Four roads to a model, and what each one buys you" first. Everything here is arithmetic on the course cost sheet, and Pocketwise and its figures are **fictional and illustrative**. What you then charge users, and what margin it leaves, belongs to module 11.

## Why this matters

Somebody will ask what the feature costs, and the answer that arrives will be a per-request number: ₹0.0030 to categorise a transaction. It is a true number, it is easy to get, and it is the smallest line on the bill.

The lines that are not in it are the engineer who builds the glue, the engineer who is paged when it breaks, the sample that has to be re-labelled every month for the eval to keep meaning anything, the machine that runs whether or not anyone uses the feature, and the rebuild that happens in year two when the model underneath moves. On the Pocketwise sheet below, roughly half of each road's three-year cost is engineering time, and the per-request line is about a quarter of one road and absent from the other.

Get this wrong in the cheap direction and you commit to a feature the company cannot afford to run. Get it wrong in the expensive direction and you refuse one it could.

## The idea

**Total cost of ownership** is what a feature costs from the first commit to the day it is switched off, counted on every line rather than the one with a price list. You build it with your engineering lead, not at them, because four of the seven lines are estimates only he can defend and one of them is an estimate only you can.

### Seven lines, and who gives you each one

1. **Build.** Engineer-weeks to first launch, including the glue. From Arjun Velayudhan.
2. **Inference.** The per-request price times the volume, or the hourly machine price times the hours. From the cost sheet and your own volume.
3. **Running it.** The hours a month somebody spends on monitoring, upgrades, incidents and the on-call rota. From Arjun, and this is the line that is always missing.
4. **Labelling and eval upkeep.** The sample that has to be re-labelled so the eval still describes this month. From Tara Mukhopadhyay and the two support analysts.
5. **Human review.** What it costs when a person checks a flagged item. From the cost sheet, times the share you flag.
6. **Incidents.** What a bad week costs in attention, not just in engineering. Nobody gives you this one; you estimate it and say so.
7. **The year-two rebuild.** The base model moves, the provider deprecates a version, or the feature is good enough that it gets rewritten properly. It is not a risk; it is a line.

### The same feature, two roads, three years

Categorising the 4.5 million transactions a month the pattern table leaves uncategorised. Road A calls a hosted small model at the cost sheet's prices. Road B serves open weights on one rented machine with a graphics processor. All figures illustrative, from the course cost sheet.

| Line | Road A: hosted API | Road B: self-run |
|---|---|---|
| Build | 1 engineer-month, ₹1.92 lakh | 3 engineer-months, ₹5.76 lakh |
| Inference | ₹13,500 a month, ₹4.86 lakh over 3 years | ₹80,300 a month, ₹28.91 lakh over 3 years |
| Running it | 10 engineer-hours a month, ₹4.32 lakh | 160 hours a month for six months, then 32, ₹23.04 lakh |
| Eval upkeep | 500 rows re-labelled a month at ₹22, ₹3.96 lakh | same, ₹3.96 lakh |
| Human review | n/a at launch - nothing is flagged for review | n/a at launch |
| Incidents | inside the running-it hours, stated | inside the running-it hours, stated |
| Year-two rebuild | 6 engineer-weeks, ₹2.88 lakh | 6 engineer-weeks, ₹2.88 lakh |
| **Three-year total** | **₹17.94 lakh** | **₹64.55 lakh** |

Three readings of that table, all true at once. **Road A costs about a third of road B** over three years at today's volume. **About half of each total is engineering time** - ₹9.12 lakh of road A and ₹31.68 lakh of road B, before the analyst hours in the eval-upkeep line - which is why a comparison built from price lists gets the shape wrong even when it gets the winner right. And **the per-request line that everyone quotes is ₹4.86 lakh of road A's ₹17.94 lakh**, a bit over a quarter, while road B has no per-request number at all and is still the expensive one.

### The crossover, which is the only number that can change this

Road B's premium is fixed: ₹80,300 for the machine plus the extra engineer hours. At 32 hours a month against road A's 10, that is ₹26,400 more in people, so ₹1,06,700 a month in all. Road A's cost rises with volume at ₹0.0030 a transaction, so the two roads meet at about **35.6 million requests a month**. Read the unit of that number carefully: it is requests sent to the model, and this comparison sends it only the uncategorised transactions, which is **4.5 million a month today**. Even if the model took over all 24.3 million transactions Pocketwise sees, the crossover would still be about half as much again as that.

That is the sentence to carry out of the lesson: self-hosting does not become right when it feels right, it becomes right at a volume, and you can write the volume down today. One honest caveat belongs next to it - the sheet assumes one machine is enough all the way to the crossover. Past some request rate it is not, and road B's line steps up rather than staying flat. That is a question for your engineering lead, not an assumption for you.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Rukmini asks what the feature costs | "₹0.0030 a transaction" | "₹17.94 lakh over three years, about half of it people, here are the seven lines" |
| Arjun has no number for running it | Leave the line out | Put a number in with his name against it and let him correct it |
| Estimating incidents | Omit it as unknowable | Put a stated guess in, labelled as a guess, so it is visible and arguable |
| The volume forecast doubles | Re-run the whole comparison | Check the crossover number, because that is the only thing the doubling can change |
| A cheaper provider appears | Switch to it | Price the switch in engineer-weeks from the exit sheet and compare that to the saving |
| Year two arrives and nothing broke | Note that the rebuild line was wasted | Ask what it was spent on instead, because it rarely goes unspent |

The row to argue about is the third. Omitting a line you genuinely cannot estimate is intellectually honest and it is still the wrong move, because a line that is absent from the sheet gets treated as zero by everyone who reads it. A stated guess, labelled as a guess, gets argued down by the person who knows better, which is the outcome you wanted.

## Example

This fictional exchange is the costing session for the categorisation feature, with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** Your sheet says eighty hours a month to run the self-hosted road. Where did eighty come from?
>
> **You:** From me. It is half an engineer, and I would rather have a wrong number you can correct than a blank.
>
> **Arjun:** It is wrong in both directions. The first six months are a whole engineer - model upgrades, serving bugs, capacity, the on-call rota that does not exist yet. After that it is maybe thirty-two hours.
>
> **You:** So a hundred and sixty for six months, then thirty-two. That makes year one worse than my sheet and years two and three better.
>
> **Arjun:** Which is the honest shape of it. Does it change the answer?
>
> **You:** No. Road B goes from about seventy-six lakh to about sixty-five, and road A is still under eighteen.
>
> **Arjun:** Then why did we spend forty minutes on it?
>
> **You:** Because the crossover moved. At eighty hours we needed fifty-five million model requests a month to justify the machine. At thirty-two we need about thirty-six, and this feature sends four and a half million.
>
> **Arjun:** Twenty-four million if it ever categorises everything. That is within sight.
>
> **You:** Of the wider version, and only if volume grows again on top of it. Which is why the trigger goes in the ticket with a number, a unit and a review date, instead of us having this argument again in April with no new evidence.

Arjun's correction made the sheet worse in year one and did not change the decision, and that is exactly when you should trust a comparison: the answer survived being told it was wrong. The useful output was not the total. It was the crossover becoming a number with a unit and a scope attached, which turns a settled question into a dated one.

## Common mistakes

- **Quoting the per-request price as the cost of the feature.** It is one of seven lines and usually a minority of the bill. Say the three-year number and offer the lines behind it.
- **Leaving out the hours spent running it.** This is the single most common omission and it is the largest line on any self-hosted road. Ask for it by name and put a number in even if it is yours.
- **Omitting a line because you cannot estimate it.** An absent line is read as zero. A labelled guess gets corrected by whoever knows better.
- **Forgetting that an eval decays.** A sample labelled in November describes November. Re-labelling is a monthly cost on every road, and it is what keeps every other number meaningful.
- **Treating the year-two rebuild as a risk rather than a line.** Base models move and providers retire versions. Budget it and be pleasantly surprised, rather than the reverse.
- **Comparing two roads at today's volume only.** Compute the crossover, write it down, and name who watches the metric that would cross it.

## Try it

Dhruv Bhatia wants categorisation extended from the 4.5 million uncategorised transactions to all 24.3 million, so that every category shown is the model's rather than the pattern table's. He argues the model cost is small.

On road A, decide what that change does to the three-year number, and name the line he has not mentioned.

**Expected result:** the inference line multiplies by 5.4, from ₹13,500 a month to ₹72,900, which over three years is ₹26.24 lakh instead of ₹4.86 lakh. The three-year total goes from ₹17.94 lakh to about ₹39.32 lakh, so the feature roughly doubles in cost and the per-request line goes from a quarter of the bill to two thirds of it - the only line here that behaves the way Dhruv assumed. The line he has not mentioned is the one that decides whether this is a good idea at all: the 19.8 million transactions the pattern table already categorises are mostly right today, so you are paying ₹21.38 lakh over three years to replace answers that are not wrong, and every one you get wrong is a correction a user did not previously have to make. If you reached "yes, because ₹0.0030 is tiny", you have correctly priced the cheapest line in the sheet and skipped the question of what is being bought with it.

### The three-year bill

One page, seven lines, two columns per road. It exists so that the first number anyone hears about a feature is a three-year total with a shape, rather than a price per request.

```text
THREE-YEAR BILL                        <feature>, <date>, prices as of <date>
================================================================================
VOLUME ASSUMED    <n> per month     source <where>    grows <how>
ROADS COMPARED    A <...>           B <...>
--------------------------------------------------------------------------------
LINE                   WHO GIVES IT       ROAD A        ROAD B
1 BUILD                <eng lead>         <amount>      <amount>
2 INFERENCE            price list x vol   <amount>      <amount>
3 RUNNING IT           <eng lead>         <hrs/mo>      <hrs/mo>
4 EVAL UPKEEP          <data person>      <amount>      <amount>
5 HUMAN REVIEW         <share flagged>    <amount>      <amount>
6 INCIDENTS            <PM - a guess>     <amount>      <amount>
7 YEAR-TWO REBUILD     <eng lead>         <amount>      <amount>
================================================================================
THREE-YEAR TOTAL                          <amount>      <amount>
  of which people                         <amount>      <amount>   <- say this
  of which per-request                    <amount>      <amount>
================================================================================
THE CROSSOVER
  fixed premium of the flat road per month      <amount>
  divided by the per-request price              <amount>
  = <n> requests per month      we do <n> today      ratio <n>x
  who watches that metric <name>       review on <date>
================================================================================
RULES FOR THIS SHEET
  no line is left out; a line you cannot estimate carries a GUESS, labelled
  every line names the person who gave it
  prices carry the date they were looked up; they move
  what we CHARGE for this is a different sheet
```

## Recap

- Total cost of ownership has seven lines - build, inference, running it, eval upkeep, human review, incidents and the year-two rebuild - and the per-request price is one of them.
- On the illustrative Pocketwise comparison, three years of the hosted road is ₹17.94 lakh against ₹64.55 lakh self-run, and about half of each is engineering time rather than machines.
- A line you cannot estimate goes in as a labelled guess, because an absent line is read as zero by everyone who sees the sheet.
- Self-hosting becomes right at a volume you can calculate today: here, about 35.6 million requests a month against the 4.5 million this feature would send, or 24.3 million if the model took every transaction. Write the number down with its unit, and name who watches it.
- Every figure here is illustrative and comes from the course cost sheet. Real model and machine prices change often and vary by provider, so look up the current published price list, and date the sheet you build.
