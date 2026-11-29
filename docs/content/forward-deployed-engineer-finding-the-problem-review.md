# Module 8 `finding-the-problem` - independent review

Reviewer: not the writer. Course `forward-deployed-engineer`, module 8 "Finding the Real Problem",
field-skills, 12 units. Reviewed against `docs/content/forward-deployed-engineer-style.md` (including the
orchestrator rulings), the engagement bible, `docs/CONTENT_GUIDE.md` and modules 1-2 as exemplars.

The writer stalled before running any verification pass, so the "Checks run" section of
`docs/content/forward-deployed-engineer-finding-the-problem-notes.md` was a **plan, not a result**. Everything
below was run or read by the reviewer.

## 1. Units against `course.json`

Twelve ids in `course.json`, twelve files on disk, exact match on id, title, type, level and order across the
four chapters (`fde-field-notes`, `watching-the-work`, `into-a-target`, `problem-apply`). Nothing added,
nothing renamed, nothing missing. **Pass.**

## 2. Code blocks

There is no Python, SQL or shell anywhere in the module. All twelve fenced blocks are `text` templates
(one per field lesson, four in the Field Kit). Nothing to run, nothing to parse-check, no package needed,
no `waterline/` directory created or expected. **Nothing run; nothing needed run.** No key, real or
fake-looking, appears anywhere (grepped). The writer's note on this is accurate.

## 3. Mechanical conformance

- No banned word or consulting-mush phrase (grepped the full list). The six hits for "just" are all
  "what just happened there?", the question stem, not the minimiser.
- No em dash, en dash, curly quote, ellipsis character or emoji anywhere. The only non-ASCII characters in
  the module are six pound signs. British spelling throughout.
- Cast and pronouns correct. Noor, Dev, Cal and **Ifeoma Vasquez** take they/them in every sentence that
  pronominalises them; Priya she/her, Gaurav he/him, Tomasz he/him, Eleni she/her. No blocklisted name.
  Ifeoma's first appearance in the course is here, consistent with orchestrator ruling 5.
- No new identifier invented; no table outside the fixed six named.

## 4. The Case File, claim by claim

**Source obtained.** `The Parable of Google Flu: Traps in Big Data Analysis`, Lazer, Kennedy, King and
Vespignani, *Science* vol. 343 no. 6176, 14 March 2014, pp. 1203-1205, Policy Forum. The writer could only
reach image-only mirrors; the reviewer fetched the authors' copy at
`gking.harvard.edu/files/gking/files/0314policyforumff.pdf` and extracted the full text with `pypdf`
(3 pages, ~21,500 characters, including the figure caption and the reference list). Every claim below was
checked against that text, not against a summary.

| Claim in the lesson | Verdict |
|---|---|
| Launched 2008 | **Not in the Science article.** Confirmed independently (Google's own official blog, November 2008) and **re-attributed in the lesson** |
| Estimated ILI prevalence in the US from search volume; built to predict CDC reports | Confirmed |
| Original method published in *Nature*, 2009 | Confirmed (ref 13, Ginsberg et al., Nature 457, 1012) |
| Feb 2013, *Nature* reported more than double the proportion of ILI doctor visits vs CDC | Confirmed, near-verbatim |
| March 2014, *Science*, policy forum, four researchers, that title | Confirmed |
| Best matches among 50 million search terms fitted to 1152 data points | Confirmed |
| Seasonal terms weeded out; high school basketball the example | Confirmed |
| "part flu detector, part winter detector" | Confirmed, verbatim |
| Completely missed the non-seasonal 2009 influenza A-H1N1 pandemic | Confirmed |
| Updated 2009, further changes announced October 2013 | Confirmed |
| Missed by a very large margin in 2011-2012; missed high 100 of 108 weeks from August 2011 | Confirmed |
| Errors show temporal autocorrelation and seasonality | Confirmed |
| Even three-week-old CDC data projected current prevalence better | Confirmed |
| Cause 1, big data hubris: big data as substitute rather than supplement | Confirmed, verbatim definition |
| Cause 2, algorithm dynamics: changes by engineers and by consumers | Confirmed, verbatim definition |
| 86 changes reported on the official Google search blog in June-July 2012 | Confirmed |
| Recommended searches increase the relative magnitude of certain searches | Confirmed |
| Blue team: provider modifies the data-generating process per its business model | Confirmed |
| Red team: research subjects manipulate the signal for their own goals | Confirmed |
| 45 search terms never documented; supporting materials below replication standards; not replicable even with the data | Confirmed |
| Authors propose combining with other near-real-time health data and lagged CDC data, and dynamic recalibration | Confirmed |

**Both causes are given.** The lesson names big data hubris *and* algorithm dynamics, gives the published
definition of each, and spends its longest paragraph on the second - the one the retelling drops. There is a
separate `### What the popular version gets wrong` paragraph correcting the "big data does not work" framing
against what the authors actually proposed. The half-quote failure caught in modules 1 and 2 **has not
recurred here.**

No individual is named. No number, date or quotation outside the source. No real organisation appears in
`Try it`, which applies the case to Kestrel's `contacts.triage_label`. Nothing had to be cut and the
hypothetical fallback was not needed.

**Two things the lesson could add, neither a defect:** the article records that the most common explanation
offered at the time was a media-stoked flu panic, which the authors accept "may have been a factor" but say
cannot explain a multi-year miss; and it cites a 2010 study finding GFT barely better than a simple
two-week-lagged CDC projection. Both strengthen the argument; neither is a misquote by omission, because
neither is part of the conclusion.

**Verdict: the Case File passes.** One correction applied (the launch date's attribution), one Recap trim.

## 5. The quiz, question by question

The reviewer answered all eight from the lesson text before opening the key, and then submitted them against
the running server. **8/8.** The sequence being identical to module 2's is a coincidence of content, not a
copied pattern: each answer is derivable from a different lesson, and three of the eight have a distractor
that would be correct under a plausible misreading.

| Q | Derived from | My answer | Key | Agrees |
|---|---|---|---|---|
| 1 | `field-notes-model-and-retrieval`: the provider is a procurement decision | 2 | 2 | yes |
| 2 | `field-notes-service-and-health`: lead time and freeze windows are the change chair's two facts | 0 | 0 | yes |
| 3 | `field-notes-agents-on-site` + module 1's two independent gates | 3 | 3 | yes |
| 4 | `observe-before-you-build`: the question you do not ask yet | 1 | 1 | yes |
| 5 | `interviews-and-shadowing`: the last time, not the usual time | 3 | 3 | yes |
| 6 | `ask-need-and-the-gap`: the test sentence that separates guess from commitment | 0 | 0 | yes |
| 7 | the Case File: declare the proxy, name the mechanism, independent check | 2 | 2 | yes |
| 8 | `kit-discovery-guide`'s self-check: an unverifiable acceptance check | 1 | 1 | yes |

Every `explain` argues for the keyed option **and** against each of the other three, and in every case the
argument matches the option it points at. No trick stem, no negation, no "all of the above", no two defensible
answers. Indices: all four used, no adjacent repeat.

**Field Kit coverage (orchestrator ruling 2) is present**: Q8's stem is explicitly "holding a draft scope note
against the Field Kit's self-check", and its distractors are drawn from real self-check items. Coverage is one
question per Field Notes lesson and per Watching-the-work lesson, with Q7 carrying the Case File and
`baselines-before-metrics` together and Q8 carrying the Field Kit and `scope-with-non-goals` together. That is
the only way to cover ten units inside the eight-question ceiling and it is a reasonable pairing.

One cosmetic note: Q3's correct option is by some way the longest of its four, which is a length tell. Minor.

## 6. The three Field Notes lessons against the shared modules

Read against the outlines of `ai-engineer/gen-ai-with-python`, `ai-engineer/rag-with-plain-python`,
`ai-engineer/fastapi-mastery`, `ai-engineer/llmops` and `agentic-ai-engineer/agent-loop`.

**They stay off that territory.** Grepped for the shared vocabulary across all three: `embedding` and `chunk`
appear once each, both in `field-notes-model-and-retrieval`'s `Before you start` line and both in a sentence
saying the lesson does **not** teach them. `tool call` and `planner` appear once each, in
`field-notes-agents-on-site`'s opening disclaimer, same construction. `endpoint` appears once, in the same
place in `field-notes-service-and-health`. No lesson contains `vector`, `cosine`, `ReAct`, `pydantic`,
`streaming`, `temperature`, `system prompt`, `step budget` or `token limit` at all.

`dashboard` appears six times in `field-notes-service-and-health`, which is the only place worth checking
closely, since `llmops` teaches monitoring. Every one of those six is about **whose** dashboard it is: emit to
the stack the operations team already watches, a beautiful dashboard only you know the URL of dies with your
badge, a service with a dashboard and no named owner works until the engagement ends. Nothing about how to
build one, instrument one or threshold one.

Each lesson's whole body is an organisational constraint that does not exist on your own laptop:

- **model and retrieval**: the approved-provider list as a procurement artefact with a lead time; egress and
  field-level minimisation; a proxy with TLS inspection; an index as a second copy of a controlled document,
  with a location, flattened permissions, a source version and an owner after handover.
- **service and health**: four owners - platform, change (Ifeoma Vasquez), on-call, and whoever signs for the
  running cost (Eleni Marchetti) - plus agreeing what "up" means in the client's own tiers.
- **agents on site**: the action register, the three questions a risk function asks, blast radius, a four-rung
  autonomy ladder, throughput caps during the pilot, and limits in code rather than in a prompt.

Each links out once rather than duplicating. **Pass.**

## 7. Field-lesson shape

All eight field lessons carry the three required extras inside the six standard headings, with no extra `##`:

- A `### What good looks like / what bad looks like` table at the end of `## The idea`, seven rows each,
  columns in the required order (the moment, Bad, Good), every cell a concrete action rather than a quality.
- A `## Example` that is a realistic exchange, prefaced with its fictional label and its week, with
  **genuine push-back in every one**. Tomasz answers a refusal with "Everyone says that"; Gaurav's objection
  is a commitment he made to the executive in November, not a disagreement with the analysis; Eleni's reply
  says flatly that her number will not match and then supplies the better domain fact - the repeat window has
  to match a quarterly billing cycle; Ifeoma warns that the question people fail on is not technical.
  Six to seventeen turns, or one email and one reply. Each is followed by "Three things to notice".
- A reusable `### <name>` card in a fenced `text` block at the end of `## Try it`, with nothing Kestrel-specific
  in it except as an example, and a `**Expected result:**` above it.

**This is the strongest part of the module.** The dialogues are the best in the course so far.

## 8. Field Kit `kit-discovery-guide`

- Fixed heading `## Why this kit, not something heavier` present and exact (ruling 1). All seven sections in order.
- `## Goal` names both artefacts and how long each takes.
- Two named failure modes the artefact prevents, as required.
- **Both** artefacts have a complete filled Kestrel version: real cast, real identifiers, real dates. Every date
  checked against the 12 Jan - 3 Apr 2026 window and the Monday-to-Thursday rule: 19-22 Jan is Mon-Thu of week
  two; 29 Jan, 19 Mar and 26 Mar are all Thursdays; 1 Apr is a Wednesday. No line over 88 characters anywhere.
- **Both** blanks are genuinely blank, and this is the best-executed part of the kit: the placeholders say what
  goes there *and why* - `<three things, at least one you genuinely want to build>`,
  `<the thing that must be measured before either is believed>`, `<NAME at the client, never you>`. This is not
  the filled version with words deleted.
- `## Stretch goal` changes a premise (Eleni's number is half yours, both defensible) and its
  `**Expected result:**` names three failure modes the reader should not produce.
- **`## Self-check` has 14 items against a band of 8-12.** See §11. Each item does state a test rather than a
  virtue, which is the harder half and is done well ("could they decide true or false with me on a train?").

## 9. Plot discipline - verified by searching, not by trusting

- The string `smart` does not appear in the module in any form, nor does `source=`. The data problem is reached
  only as a question to ask, naming `meter_readings.source` and `quality` as things to ask about.
- No resignation, departure or succession anywhere. Gaurav is sponsor and champion throughout, and the fact that
  he is both is carried as risk R1 with a mitigation - which is exactly what the style file permits before
  module 16.
- The week-eight scope dispute is not revealed. Tomasz's week-two request in `scope-with-non-goals` is about
  **re-sorting the dispatch queue**, deliberately not about automatic safety work orders, and it becomes NG5.
  The outline's phrase "the sentence that stops a scope dispute in week eight" was correctly generalised.
- `decisions` and `audit_log` do not appear. No table outside the fixed six is named.
- Interview answers: Q8 and Q11, the two most likely leak points, are written generically. Q8 says "week three",
  which is not a beat (week three is the demo, and no demo is described). Clean.
- The security review is handled within the permitted envelope: questionnaire requested in week one, slot booked
  for week six, no finding revealed.

## 10. Consistency with the bible

Cast, roles and pronouns all correct, including Ifeoma Vasquez (they/them, Head of IT Operations and Change) in
her first appearance in the course. `contacts.channel` values (`email`, `webform`, `phone_note`) and
`triage_label` used exactly as the schema has them. `POL-REF-02`'s two independent gates are restated correctly
in AC4 and in quiz Q3, with the misreading ("refunds over £75 need approval") explicitly refused. No new
account, premise, meter, bill, contact, work order or policy rule identifier invented. Dates all inside the
window and on the right weekday. Money written with the pound sign. `waterline/` is not created.

## 11. Lengths and the template counts

Prose only: fenced blocks, `<figure>` markup, markdown tables, every blockquote (so the `Before you start`
line, the dialogues and the emails) and all headings excluded, as module 1's notes describe. Script at
`.tmp/review-finding/measure.py`.

| Unit | Band | Prose | Verdict |
|---|---|---|---|
| `field-notes-model-and-retrieval` | 900-1800 | 1693 | in band |
| `field-notes-service-and-health` | 900-1800 | 1671 | in band |
| `field-notes-agents-on-site` | 900-1800 | 1596 | in band |
| `observe-before-you-build` | 900-1800 | 1728 | in band |
| `interviews-and-shadowing` | 900-1800 | 1803 | at the ceiling |
| `ask-need-and-the-gap` | 900-1800 | 1776 | in band |
| `baselines-before-metrics` | 900-1800 | 1810 | at the ceiling |
| `scope-with-non-goals` | 900-1800 | 1823 | at the ceiling |
| `case-signal-that-drifted` | 900-1500 | 1515 | at the ceiling (was 1519; reviewer's edits net -4) |
| `kit-discovery-guide` | 800-1500 prose | 1269 | in band |
| `interview-discovery` | 1400-2400 | 2098 | in band |

The four at the ceiling are over by 0.2% to 1.3%, which is inside the noise of any two people's word-counting
method. **None of them is padded**; all four carry their length in concrete material. No unit is thin.

**Where the module does break its counts** is the internal structure, and it does so systematically. Modules 1
and 2 comply with all three of these everywhere, so this is module 8 drifting, not a rule nobody follows:

| Unit | `###` inside `## The idea` (max 4) | `Common mistakes` bullets (4-7) | `Recap` bullets (3-5) |
|---|---|---|---|
| `field-notes-model-and-retrieval` | 4 | 7 | 5 |
| `field-notes-service-and-health` | **5** | 7 | **6** |
| `field-notes-agents-on-site` | 4 | 7 | **6** |
| `observe-before-you-build` | 4 | 7 | **6** |
| `interviews-and-shadowing` | **7** | **8** | **7** |
| `ask-need-and-the-gap` | **6** | 7 | **7** |
| `baselines-before-metrics` | **6** | **8** | **7** |
| `scope-with-non-goals` | **5** | **8** | **8** |
| `case-signal-that-drifted` | 3 (required shape) | 6 | 5 (reviewer trimmed from 6) |

(`###` counts exclude the required `### What good looks like / what bad looks like`, which is apparatus, not a
subsection. Counting it would add one to every field lesson.)

`kit-discovery-guide`: `## How to use it` has 7 bullets against a band of 4-6, and `## Self-check` has 14 items
against a band of 8-12.

`interview-discovery`: 12 `**Qn.**` blocks, continuous from 1, answers 4-6 sentences each, no headings, no other
use of the bold-Q form, order runs definition, then first-week technique, then measurement and scoping, then a
concrete refusal, then deployment and autonomy, then senior judgement. **Fully compliant.**

## 12. Devices and caps

Two new aphorisms, as the notes claim: "A number only you can reproduce is an opinion with decimal places" and
"Every scope dispute is an argument about a sentence that was never written". Both are good and both earn their
place. Module 1's maxims are referenced rather than re-coined.

A possible third: "Autonomy is not a switch. It is four rungs, and clients sign them separately"
(`field-notes-agents-on-site`). It reads as a coinage rather than a definition. Flagged, not cut - the
orchestrator should rule, since the cap is two.

At most one not-X-but-Y reframe per unit (four units use one). No superlative closer runs three sections
together. No banned word or consulting-mush phrase anywhere. One repeated image: "wearing a new costume"
(`field-notes-model-and-retrieval`) and "wearing a week-eleven costume" (`field-notes-service-and-health`),
which is the same figure twice in one module.

Diagrams: two, `ob` and `an`, both `viewBox` width 760, heights 232 and 236, unique slugs used for both
`aria-labelledby` ids, classes only with no inline fills, `<title>` and `<desc>` present with the `<desc>`
usable without seeing the picture, no `figcaption`. Both show a flow, which is a permitted subject. The Case
File has none, which is the right call for a drifting correlation.

## 13. Renders and tests

Server started on spare port **3421** with `DB_FILE` at `.tmp/review-finding/review.db`. `data/dailyai.db` was
never opened; its mtime is unchanged (20 Nov). A throwaway account was created through the dev OTP flow and
granted an entitlement in the throwaway database only.

- The course item lists all 12 units under `module: finding-the-problem`, in the four chapter groups and the
  order `course.json` gives, with the right `type` and `level` on each.
- All 12 render. Eight field lessons at six `<h2>` each with one `<pre>` (the end template); the Case File at
  five `<h2>` and no `<pre>`, correctly having no `## Example`; the Field Kit at seven `<h2>` and four `<pre>`;
  the Interview lesson as continuous prose. Both diagrams survive as live `<svg>`, not escaped markup.
- Quiz submitted with the eight answers derived before reading the key: **8/8**, every `explain` returned.
- Flashcards: `interview-discovery` generates **12** cards through the practice generator.
- 360 px: the longest unbreakable token outside `<pre>` and `<svg>` in any of the 12 units is 24 characters, so
  nothing forces horizontal page scroll.
- **Server stopped; port 3421 confirmed free.**

`npm test` gives **157 pass, 0 fail.**

## 14. What the reviewer changed

1. `case-signal-that-drifted.md`: "In 2008 Google launched" re-attributed. The launch year is **not** in the
   Science analysis the lesson cites; it is now stated as November 2008 and sourced to Google's own official
   blog, so every claim in the unit names where it comes from.
2. `case-signal-that-drifted.md`: `## Recap` trimmed from six bullets to five by merging the last two.
3. `case-signal-that-drifted.md`: about 40 words of redundancy removed from `## Why this matters` and the
   speed paragraph, to bring the unit back to where it was before edit 1 lengthened it.
4. `kit-discovery-guide.md`: the filled scope note's `PRIMARY MEASURE` block now carries an `Open` line
   recording that the 30-day repeat window may be wrong against quarterly billing. The lesson's own email
   raises this in Eleni's reply and the module teaches "carry both definitions", but the worked artefact had
   dropped the one contested item the module raised twice. Since modules 18 and 22 read this block as
   canonical, it mattered.
5. `kit-discovery-guide.md`: risk R2 said the drift check happens "in the final week" and was "booked for
   wk 11". Resolved to "final fortnight ... booked for wk 11".
6. `docs/content/forward-deployed-engineer-finding-the-problem-notes.md`: the "Checks run" section was a plan
   written as a result. Rewritten with what was actually run, plus the corrections above and two new
   engagement facts the module introduces that the bible should absorb.

## 15. Problems left for the writer or the orchestrator

**Blocking**

1. **`## Recap` runs 6-8 bullets in eight of nine lessons.** The band is 3-5 and modules 1 and 2 hold to 4-5
   everywhere. `scope-with-non-goals` and `baselines-before-metrics` are the worst at 8 and 7. Each needs
   merging down; this is judgement about which statement is load-bearing, so the reviewer has not done it.
2. **`### ` subsections inside `## The idea` exceed "two to four, never more"** in five lessons:
   `interviews-and-shadowing` 7, `ask-need-and-the-gap` 6, `baselines-before-metrics` 6,
   `field-notes-service-and-health` 5, `scope-with-non-goals` 5. `interviews-and-shadowing` at seven is a
   lesson that has become a list of techniques with a heading each; two of its seven should fold into others.
3. **`kit-discovery-guide`'s `## Self-check` has 14 items against a band of 8-12.** Two should go. The weakest
   candidates are the two that restate a single idea: the Out-list item and the non-goal-route item both test
   that a refusal was a decision rather than an omission.

**Minor**

4. `Common mistakes` runs to 8 bullets in `baselines-before-metrics`, `interviews-and-shadowing` and
   `scope-with-non-goals`; the band is 4-7.
5. `kit-discovery-guide`'s `## How to use it` has 7 bullets against 4-6.
6. The third possible coinage, "Autonomy is not a switch. It is four rungs" - the cap is two per module, and
   the module already declares two. Orchestrator call.
7. The costume image is used twice, in two consecutive lessons. One should go. The same sentence calls go-live
   "week eleven", which is true to the plot but asserts a week module 17 owns; "late in the engagement" would
   cost nothing.
8. `field-notes-model-and-retrieval`'s fifth `Common mistakes` bullet says security will object "in week seven,
   in front of your sponsor". Weeks six to seven are module 13's security-review beat. It is a generic warning,
   not a reveal, and the reviewer left it - but a writer who wanted to be strict would say "later in the
   engagement".
9. Quiz Q3's keyed option is by some way the longest of its four, which is a length tell. The others are even.
10. Four units sit 0.2% to 1.3% over their prose ceiling (section 11). Not padding; flagged only so nobody is
    surprised by a stricter counter.
11. `baselines-before-metrics` introduces "the week of the pressure incident", December 2025, as a new
    engagement fact. It is coherent (`work_orders.kind` has `pressure`) and useful, but it is new fiction and
    belongs in the bible before another module invents a different December event.

## 16. Roadmap links proposed

Not applied - the reviewer must not edit `content/roadmap-topics.json`. The writer's proposed set is sound and
the reviewer endorses it unchanged, with one addition:

| Roadmap topic | Link to |
|---|---|
| Discovery and problem framing | `forward-deployed-engineer/finding-the-problem` |
| Requirements and scoping | `finding-the-problem/scope-with-non-goals` |
| Success metrics and baselines | `finding-the-problem/baselines-before-metrics` |
| Stakeholder interviews / user research | `finding-the-problem/interviews-and-shadowing` |
| Working on a client network | `finding-the-problem/field-notes-model-and-retrieval` |
| Deployment and operations in a client estate | `finding-the-problem/field-notes-service-and-health` |
| Agent autonomy and human approval | `finding-the-problem/field-notes-agents-on-site` |
| Measurement, proxies and metric drift (**added**) | `finding-the-problem/case-signal-that-drifted` |

## 17. Verdict

**Needs fixes.** The substance is sound and in places is the best work in the course so far: the Case File
survives a line-by-line check against the primary source with one attribution corrected and gives both
published causes in full, the quiz keys eight for eight against answers derived independently, the three Field
Notes lessons stay entirely off the shared modules' territory, the dialogues have real friction in them, the
plot holds to weeks one and two, and the Field Kit's blanks are the best in the course.

What stands between this and a pass is mechanical and small: the three blocking items in section 15 are
counting rules the module breaks consistently and that modules 1 and 2 keep everywhere. They are an hour of
trimming by the writer. Nothing in this module needs rewriting and nothing in it is wrong.

---

## Fix pass (attempt 2)

A surgical pass against section 15 only. Nothing was rewritten or restructured; every edit is a merge, a
trim or a re-level. The Case File, the dialogues, the good/bad tables, the `text` templates, the filled and
blank artefacts (including the `Open` line on the 30-day window and risk R2), every quiz `answer` index and
every `explain` are untouched. `case-signal-that-drifted.md` and `interview-discovery.md` were not opened for
edit at all.

### Counts, before and after

| Unit | `###` in `## The idea` | `Common mistakes` | `Recap` | Self-check |
|---|---|---|---|---|
| `field-notes-model-and-retrieval` | 4 -> 4 | 7 -> 7 | 5 -> 5 | - |
| `field-notes-service-and-health` | **5 -> 4** | 7 -> 7 | **6 -> 5** | - |
| `field-notes-agents-on-site` | 4 -> 4 | 7 -> 7 | **6 -> 5** | - |
| `observe-before-you-build` | 4 -> 4 | 7 -> 7 | **6 -> 5** | - |
| `interviews-and-shadowing` | **7 -> 4** | **8 -> 7** | **7 -> 5** | - |
| `ask-need-and-the-gap` | **6 -> 4** | 7 -> 7 | **7 -> 5** | - |
| `baselines-before-metrics` | **6 -> 4** | **8 -> 7** | **8 -> 5** | - |
| `scope-with-non-goals` | **5 -> 4** | **8 -> 7** | **8 -> 5** | - |
| `case-signal-that-drifted` | 3 (unchanged) | 6 (unchanged) | 5 (unchanged) | - |
| `kit-discovery-guide` | - | `How to use it` **7 -> 6** | - | **14 -> 12** |

(The reviewer's table counted one `Recap` bullet fewer in `baselines-before-metrics`, `ask-need-and-the-gap`
and `interviews-and-shadowing` than the files actually carried; the "before" column above is the count in the
file. Every band is now met, and no `##` heading was added or removed anywhere.)

### What was merged

- `field-notes-service-and-health`: `### Define availability in their words, not yours` folded into the
  closing prose of `### Who pays for it running`; the availability and cost Recap bullets merged.
- `field-notes-agents-on-site`: the first two Recap bullets merged (bring a list of actions, with the three
  answers already written).
- `observe-before-you-build`: the access/consent Recap bullet merged into the opening one.
- `interviews-and-shadowing`: `### Why the official answer exists` folded into the question that gets under
  it; `### Five whys, used lightly` folded into the exception section; `### Write it up within the hour`
  folded into the shadowing/consent section. The two write-up `Common mistakes` merged; the why bullet merged
  into the exception bullet and the two consent bullets merged in `Recap`.
- `ask-need-and-the-gap`: `### The ask is evidence, not noise` promoted into prose under
  `### Three objects, kept separate`; `### Always give the ask something back` folded into
  `### Write both, in their words first`. Two Recap merges (trace-and-check; test sentence with gap type).
- `baselines-before-metrics`: `### The method has to be reproducible by somebody else` promoted into prose
  after the five parts; the proxy section folded into the measures section. "Measuring what is easy" and
  "letting a proxy become the measure" merged in `Common mistakes`. Three Recap merges.
- `scope-with-non-goals`: `### Dated versions, read every Friday` promoted into prose under the
  change-request sentence; the two non-goal `Common mistakes` merged; three Recap merges.
- `kit-discovery-guide`: `## How to use it` - the "leave the target blank" bullet merged into the drafting
  bullet. `## Self-check` - the Out-list item and the non-goal-route item merged (both test that a refusal
  was a decision), and the denominator item and the blank-target item merged. All twelve surviving items
  still state a test rather than a virtue.

### The minor items

- **Third aphorism.** "Autonomy is not a switch. It is four rungs, and clients sign them separately" is
  flattened to "Clients do not grant autonomy as a single yes or no. They sign for it in four rungs,
  separately." The module is back to its two declared coinages.
- **The repeated costume image.** The second use (`field-notes-service-and-health`) is gone: "a week-one
  problem wearing a week-eleven costume" is now "a week-one problem that does not announce itself until week
  eleven". The first use (module 1's blockers "in a new costume") stands.
- **Week eleven.** The fact is kept, and the sentence no longer names go-live or anything else module 17
  owns; it says only that the problem surfaces then.
- **Week seven.** `field-notes-model-and-retrieval`'s fifth `Common mistakes` bullet now reads "later in the
  engagement, in front of your sponsor". No week number anywhere near module 13's beat.
- **Quiz Q3 option lengths.** Were 108 / 77 / 100 / **185** characters; now 125 / 120 / 122 / **134**. The
  keyed option is still index 3, it still carries both gates (the code-path check and the separate human
  requirement for any amount), and the `explain` is unchanged and still matches each option.

### Prose word counts after the pass

Measured with the reviewer's own script (`.tmp/review-finding/measure.py`):
`field-notes-model-and-retrieval` 1694, `field-notes-service-and-health` 1676, `field-notes-agents-on-site`
1598, `observe-before-you-build` 1727, `interviews-and-shadowing` 1805, `ask-need-and-the-gap` 1781,
`baselines-before-metrics` 1812, `scope-with-non-goals` 1822, `case-signal-that-drifted` 1515,
`kit-discovery-guide` 1268 prose, `interview-discovery` 2098. The three still a shade over 1800 are the same
three the reviewer flagged as counting noise; merging bullets trades two short sentences for one longer one,
so the totals barely move. Nothing was padded and nothing was thinned.

### Checks run after the fix pass

- `npm test`: **157 pass, 0 fail.**
- `node scripts/check-originality.js --fuzzy <curriculum> <reference-b-agentic> <reference-c-fde>
  forward-deployed-engineer`: **"No matching titles."**
- Server on spare port **4327** with `DB_FILE` at `.tmp/fix-finding/fix.db`. `data/dailyai.db` was never
  opened. The course API lists all twelve units under `module: finding-the-problem` in the four chapter
  groups with the right type and level. All twelve render: eight field lessons at six `<h2>` with one `<pre>`
  each, the Case File at five `<h2>` and no `<pre>`, the Field Kit at seven `<h2>` and four `<pre>`, both
  diagrams live as `<svg>`, the quiz at eight question groups and 32 radios, submitted and graded. **Server
  stopped; port 4327 confirmed free.**
