> **Before you start:** read "Five questions that decide whether your data can carry the feature" first. No code and no maths here - this lesson is vocabulary you will use in an architecture meeting. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

Spending insights is specified: when your food spend is well above your own three-month average, the app says so. Arjun Velayudhan reads the spec and asks one question. Which merchant category are you using - the one on the transaction record, or the one in the analytics tables?

They are different, and the difference is a day. The analytics copy is rebuilt by a job that runs at 2 a.m., so a transaction from this afternoon is not in it. The product's own record has the category immediately and does not have the three-month history conveniently attached. Nobody did anything wrong. The spec was written by someone who thought of the data as one thing.

That is the usual shape of this failure: not a missing field, but a field that exists somewhere other than where the feature needs it, at a time other than when the feature needs it.

## The idea

You are not going to build any of this. What you need is enough vocabulary to ask three questions in a room full of engineers and understand the answers, and enough of a picture to know when a feature is cheap and when it is a pipeline project in disguise.

### One transaction, end to end

<figure class="diagram">
<svg viewBox="0 0 760 248" role="img" aria-labelledby="dj-t dj-d">
<title id="dj-t">Where one Pocketwise transaction lives</title><desc id="dj-d">A left-to-right flow along the top. A box labelled source, the bank and card feeds, connects to a box labelled ingestion, which connects to a box labelled the product database, described as the live record the app reads, which the app serves from. Below and to the right, a line runs from the product database down to a box labelled the pipeline, a scheduled job, which feeds two boxes side by side: the warehouse, holding tidy tables shaped for questions and rebuilt at two in the morning, and the lake, holding raw files kept cheaply in case they are needed. A dashed line separates the top row, labelled live, answers in milliseconds, from the bottom row, labelled copies, hours behind. A caption notes that a model is usually trained from the bottom row and has to answer from the top one.</desc>
<rect class="d-box" x="24" y="20" width="200" height="54" rx="8"/>
<text class="d-txt" x="124" y="42">SOURCE</text>
<text class="d-sub" x="124" y="60">bank and card feeds</text>
<rect class="d-box" x="256" y="20" width="180" height="54" rx="8"/>
<text class="d-txt" x="346" y="42">INGESTION</text>
<text class="d-sub" x="346" y="60">cleaned, stored</text>
<rect class="d-box good" x="468" y="20" width="268" height="54" rx="8"/>
<text class="d-txt" x="602" y="42">THE PRODUCT DATABASE</text>
<text class="d-sub" x="602" y="60">the live record the app reads</text>
<line class="d-line" x1="224" y1="47" x2="256" y2="47"/>
<line class="d-line" x1="436" y1="47" x2="468" y2="47"/>
<line class="d-line dash" x1="24" y1="100" x2="736" y2="100"/>
<text class="d-label" x="24" y="94">LIVE - answers in milliseconds</text>
<text class="d-label" x="24" y="118">COPIES - hours behind</text>
<line class="d-line" x1="602" y1="74" x2="602" y2="134"/>
<rect class="d-box alt" x="468" y="134" width="268" height="48" rx="8"/>
<text class="d-txt" x="602" y="162">THE PIPELINE - a scheduled job</text>
<rect class="d-box alt" x="24" y="192" width="340" height="48" rx="8"/>
<text class="d-txt" x="194" y="214">THE WAREHOUSE</text>
<text class="d-sub" x="194" y="232">tidy tables, rebuilt at 2 a.m.</text>
<rect class="d-box alt" x="396" y="192" width="340" height="48" rx="8"/>
<text class="d-txt" x="566" y="214">THE LAKE</text>
<text class="d-sub" x="566" y="232">raw files, kept cheaply</text>
<line class="d-line" x1="602" y1="182" x2="602" y2="192"/>
<line class="d-line" x1="194" y1="182" x2="194" y2="192"/>
<line class="d-line" x1="194" y1="182" x2="602" y2="182"/>
</svg>
</figure>

A **data source** is wherever data first reaches you from outside - for Pocketwise, the bank and card feeds, plus whatever the user types. **Ingestion** is the code that accepts it, cleans the obvious problems and writes it down. The **product database** is the live record the app itself reads: it holds what one user needs right now and is tuned to answer in milliseconds.

A **pipeline** is a job that moves and reshapes data on a schedule. It is the most consequential word in this lesson, because a pipeline has an owner, a frequency and a day on which it does not run. A **data warehouse** is a second copy of your data, reorganised so that questions about many users over long periods are fast: it is where "the average Food and dining spend per user over three months" is cheap, and it is behind by however often the pipeline runs. A **data lake** holds raw files in their original shape, cheaply, on the theory that you may want them later. The lake is where things go when nobody has decided what they are for yet, which is a fair description of most data a company keeps.

### Three questions that tell you whether a feature can reach its data

Ask these in the architecture meeting, in this order. They take ten minutes and they have ended more feature arguments than any diagram.

**One: at the moment the answer is needed, does this field exist yet?** Not "do we have it" - do we have it by then. A category computed overnight cannot explain a transaction the user is looking at now. If the answer is no, you are choosing between a slower feature, a faster pipeline and a different field.

**Two: who owns the job that produces it, and what does the feature show on a day it does not run?** Pipelines fail. The answer "it would show stale numbers" is acceptable if a user can tell; the answer "it would show a confident number computed from Tuesday's data" is the one you write a requirement against.

**Three: is the value we would train on the same value that will be there at prediction time?** This is the one PMs never ask and should.

> **For technical readers.** The third question is the backfill trap, and it is a product decision rather than a modelling one. Pocketwise's warehouse holds a merchant category per transaction, and some of those values were written **after** the fact - by a user correcting the category three days later, or by an analyst adding a pattern. Train on that column and the model learns from an answer that was not available at the moment it will be asked to produce one, so it scores well in the sheet and worse in the product. The fix is not clever modelling: it is that every input in an acceptance criterion carries an **as-of time** - the value as it stood when the prediction had to be made - and somebody checks that the training extract honours it.

### Four places the same number can live, and what each is good for

| Where | What it is good at | What it cannot do |
|---|---|---|
| The product database | one user, right now, in milliseconds | answer "across 412,000 users over three months" without hurting the app |
| The warehouse | questions over many users and long periods | tell you anything about the last few hours |
| The lake | keeping everything cheaply in case it matters | be queried by anyone who has not been told its shape |
| What the model is handed at answer time | the only version the user experiences | contain anything the pipeline has not delivered yet |

The last row is the one that gets left off architecture diagrams, and it is the only one a user ever meets.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Writing the insights spec | "uses the merchant category" | "uses the category as it stood when the transaction was first shown, from the live record" |
| Arjun says the field is in the warehouse | Treat the feature as unblocked | Ask when it gets there and what the user sees before it does |
| The nightly job fails | Find out from a support ticket | The feature shows its as-of time, and the spec says what it does when the data is older than that |
| A new input is proposed mid-build | Add it to the spec | Ask who produces it, how often, and whether it existed historically at all |
| The data is described as "in the lake" | Count it as available | Ask who has read it, in what shape, and how long it took them |
| Someone proposes a faster pipeline | Approve it as a technical detail | Price it as a feature, because it is one, and decide whether the product need justifies it |

The uncomfortable row is the sixth. Making a pipeline run hourly instead of nightly is genuinely a technical change, it is usually requested by an engineer, and waving it through looks like trusting your team. It is still yours to decide, because the cost lands on your roadmap and the benefit is a product benefit: users see today's spending today. Approving it silently means nobody ever weighed the two, and refusing it silently means the feature you specified quietly cannot work.

## Example

This fictional exchange is the architecture review for spending insights, with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** Insights needs a three-month average per user per category. That lives in the warehouse. Two days of work.

> **You:** And the transaction the user has just tapped on, from this morning?

> **Arjun:** Not in the warehouse until tomorrow at 2 a.m. The average is still right. It just will not include today.

> **You:** So a user who spends four thousand rupees on lunch this morning, opens the app at noon and sees nothing unusual.

> **Arjun:** Correct. Which is fine, because the insight is about a monthly pattern.

> **You:** It is fine until they correct a category. They move a 4,000 rupee transaction out of Food and dining, come back, and the insight still says their food spend is high.

> **Arjun:** That one I had not thought about. The correction lands in the live record immediately and reaches the warehouse at 2 a.m.

> **You:** How expensive is it to apply today's corrections to the average at read time?

> **Arjun:** Cheap, if you accept that it only covers corrections and not new transactions. A day, maybe.

> **You:** Take it. A stale number is survivable. A number that contradicts something the user just did themselves is the one that costs us trust.

The decision moved because the question stopped being about freshness in general and became about one specific sequence a real user performs. Arjun's objection was also correct - the monthly pattern genuinely does not need this morning's lunch - and the plan changed anyway, because the case that mattered was not the one either of us started with. Note the shape of the compromise. Nobody rebuilt the pipeline; one cheap correction gets applied at the moment of reading, and the nightly job carries on as it was.

## Common mistakes

- **Writing a spec that names a field without naming where and when.** "The merchant category" is three different values at three different times. Name the copy and the as-of time.
- **Believing that data in the lake is data you have.** Raw files nobody has read are a project with an unknown size. Ask who has opened them and how long it took.
- **Treating pipeline frequency as an engineering detail.** It decides what the user can see, so it is a product decision with a cost you own.
- **Having no answer for the day the job does not run.** Decide in the spec whether the feature degrades visibly, hides itself, or serves a stale number with its date attached.
- **Training on columns that were filled in later.** The model learns from information it will not have when it answers. Every training extract needs its as-of times checked by somebody.
- **Asking for a new input without asking for its history.** A field that starts being collected next month cannot be learned from this month, and the gap is the real lead time on the feature.

## Try it

Ask Pocketwise is being scoped. Rukmini Deshpande wants it to answer "how much did I spend on groceries last month?" and Dhruv Bhatia points out that the warehouse already computes monthly totals per category for the analytics dashboard, so the answer is a lookup.

Decide whether the warehouse is the right source for this answer, and name the condition you would put in the spec.

**Expected result:** the warehouse is the right source for the arithmetic and the wrong source for the user's trust, and the condition is about the gap between them. "Last month" is a closed period, so staleness is not the problem - the warehouse has every day of it. The problem is that the user has been correcting categories all along, and a correction made this morning changes last month's grocery total. If the answer is served from a copy rebuilt at 2 a.m., a user can correct a transaction, ask the question, and be told a number that disagrees with the screen they just fixed. The condition for the spec: **the answer states the data it was computed from and the time it was current as of, and any user correction made since then either updates the answer or is named in it.** If you decided the warehouse is fine because the period is closed, you reached a defensible answer by the wrong route - the risk here was never the calendar, it was the loop in which users change the underlying data, which is the same loop you are relying on for labels.

### The reachability check

Fill this in for every input a feature needs, before the build is estimated. One line per field. An input with three blanks is not an input yet.

```text
REACHABILITY CHECK                               <feature>, <date>
================================================================================
FIELD            <the name an engineer would recognise>
WHAT IT MEANS    <one sentence a user would accept>
LIVES IN         product database / warehouse / lake / computed at read time
                 /  does not exist yet
AVAILABLE BY     <when, relative to the moment the answer is needed>
                 immediately  /  <n> hours behind  /  next <job> at <time>
PRODUCED BY      job <name>   owner <person>   runs <how often>
ON A DAY IT FAILS   the feature  <shows stale with its date / hides / blocks>
                    the user can tell: yes / no      <- "no" needs a reason
AS-OF RULE       the value as it stood at <moment>, not the value as corrected
                 later          backfilled values in this column: yes / no / ?
HISTORY          collected since <date>; <n> rows before <feature needs it>
================================================================================
WHEN ALL FIELDS ARE LISTED
  inputs that do not exist yet        <n>   <- these are the real lead time
  inputs behind a pipeline we own     <n>   owner of the slowest: <name>
  inputs behind someone else's job    <n>   <- named person, agreed by <date>
THE SENTENCE FOR THE SPEC
  "<feature> reads <field> from <where>, current as of <when>, and when it is
   older than <limit> it <behaviour>"
```

## Recap

- A source feeds ingestion, which writes the live product record; a pipeline copies and reshapes that into a warehouse for questions across many users, and a lake holds raw files nobody has decided about yet.
- The question is never "do we have the data" but "do we have it where the feature reads, by the time the feature answers", and that is three questions you can ask in ten minutes.
- Pipeline frequency is a product decision. It sets what a user can see, it costs roadmap, and every feature needs a stated behaviour for the day the job does not run.
- Values that were filled in after the fact make a model look better in a sheet than in the product. Every input in a spec carries an as-of time, and somebody checks the training extract against it.
- The copy a user actually meets is whatever the model was handed at the moment it answered, which is the row most architecture diagrams leave out.
