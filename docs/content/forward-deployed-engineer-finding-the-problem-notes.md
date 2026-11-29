# Module 8 `finding-the-problem` - writer's notes

Course: `forward-deployed-engineer`. Module 8, "Finding the Real Problem". Field-skills module, 12 units,
the largest own module in the course. Written against `docs/content/forward-deployed-engineer-style.md`
(including the orchestrator rulings at the end), `FDE_COURSE_PIPELINE.md`, the engagement bible
(`docs/content/forward-deployed-engineer-outline-notes.md` sections 2-6) and module 1 as the exemplar.

## Files written

```
content/courses/forward-deployed-engineer/finding-the-problem/
  field-notes-model-and-retrieval.md
  field-notes-service-and-health.md
  field-notes-agents-on-site.md
  observe-before-you-build.md
  interviews-and-shadowing.md
  ask-need-and-the-gap.md
  baselines-before-metrics.md
  scope-with-non-goals.md
  case-signal-that-drifted.md
  kit-discovery-guide.md
  check-finding-the-problem.json
  interview-discovery.md
```

Nothing outside that directory and this notes file was written. `course.json` already carried all twelve ids
and titles and was not touched.

## Case File: source and verification

**Used the real incident, not a hypothetical.**

Subject: **Google Flu Trends**, the search-derived estimate of influenza-like illness prevalence in the United
States, and its drift away from the surveillance data of the **US Centers for Disease Control and Prevention**.

Primary source named in the body: the peer-reviewed policy forum analysis **"The Parable of Google Flu: Traps in
Big Data Analysis"**, published in **Science** (the journal of the American Association for the Advancement of
Science), **vol. 343, 14 March 2014, pp. 1203-1205**, by four researchers. No individual is named in the lesson.
The original method is attributed in the body to its 2009 publication in **Nature**, and the February 2013
"more than double" report is attributed to **Nature**, which is how the 2014 analysis itself attributes it.

Verification route: the publisher's text is paywalled and every open PDF mirror reached was a scanned image with
no extractable text (tried `cdanfort.w3.uvm.edu`, `dash.harvard.edu`, `gking.harvard.edu` x2; `dhi.ac.uk`
returned 403). The claims were confirmed against a lecture handout that quotes the paper passage by passage
(`cse.unl.edu/~lksoh/Classes/CSCE100_Fall21/handouts/11LectureBigData_GoogleFluTrend.pdf`, text extracted with
`pypdf`), cross-checked with a web search that independently returned the same phrases. **A reviewer should
obtain the Science article itself and re-check each claim**; the specific claims used are:

| Claim in the lesson | Confirmed wording |
|---|---|
| Launched 2008; estimates ILI from search volume; built to predict CDC reports | yes |
| Original method published in Nature, 2009 | yes |
| Feb 2013: Nature reported more than double the proportion of ILI doctor visits vs CDC | yes |
| Best matches among 50 million search terms fitted to 1152 data points | yes |
| Seasonal terms weeded out, high school basketball given as the example | yes |
| "part flu detector, part winter detector" | yes |
| Completely missed the non-seasonal 2009 influenza A-H1N1 pandemic | yes |
| Updated 2009; further changes announced October 2013 | yes |
| Missed high for 100 out of 108 weeks starting August 2011; large miss in 2011-2012 | yes |
| Errors show temporal autocorrelation and seasonality | yes |
| Even three-week-old CDC data projected current prevalence better | yes |
| Cause 1: "big data hubris" - big data as substitute rather than supplement | yes |
| Cause 2: "algorithm dynamics" - changes by engineers and by consumers | yes |
| 86 changes to Google search reported on the official search blog in June-July 2012 | yes |
| "blue team" dynamics (provider modifies the data-generating process) vs "red team" | yes |
| 45 search terms never documented; supporting materials did not meet replication standards | yes |
| Authors propose combining with other near-real-time data and with lagged CDC data, and dynamic recalibration | yes |

**Deliberately cut as unverified:** the date Google stopped publishing the estimates, any figure for how far the
2012-13 overestimate went beyond "more than double", and any claim about who used the indicator operationally.

**Both named causes are given**, as the style file requires, and the lesson has its own paragraph correcting the
popular framing ("big data does not work"), which the published analysis does not support.

`## Try it` applies to Kestrel: `contacts.triage_label` as a proxy whose data-generating process the pilot itself
changes. No real organisation appears in `Try it`.

## How the three Field Notes lessons avoid reteaching the shared modules

Each one opens with a `Before you start` line that states the shared module is assumed and names what the lesson
does **not** cover ("nothing here re-teaches a request, a chunk or an embedding" / "an endpoint, a metric or a
dashboard" / "a loop, a tool call or a planner"), then spends its whole body on constraints that only exist
inside someone else's organisation:

- **model and retrieval**: the approved provider list as a procurement artefact; egress and field-level data
  minimisation; a proxy with TLS inspection and hostname allowlists; an index as a second copy of a controlled
  document (location, flattened permissions, source version, re-index trigger, owner after handover). Fine-tuning
  is named once as a decision not to take, per the bible's "left out on purpose" line.
- **service and health**: four owners - platform, change (Ifeoma Vasquez), operations/on-call, and whoever signs
  for the running cost (Eleni) - plus agreeing what "up" means in the client's own tiers.
- **agents on site**: the action register, the three questions a risk function asks, blast radius, a four-rung
  autonomy ladder, throughput caps, and limits in code rather than in a prompt.

No model, framework, API or prompt technique is explained anywhere in the three lessons.

## Deviations from the outline, and why

1. **`scope-with-non-goals` does not say "the sentence that stops a scope dispute in week eight".** The outline's
   one-line plan uses that phrasing; naming week eight in a scope lesson telegraphs the beat module 17 owns.
   Generalised to "the sentence that settles the argument later", and a "by week eight" in the opening was
   changed to "some way into the engagement". Same teaching, no beat revealed.
2. **The Check has 8 questions covering 10 units.** The style file wants one question per Lesson plus the Case
   File plus the Field Kit, which is 10 minimum against an 8-question ceiling. Q7 covers `baselines-before-metrics`
   **and** the Case File; Q8 covers `scope-with-non-goals` **and** the Field Kit. Every other lesson has its own
   question. The Field Kit requirement (ruling 2) is met.
3. **`case-signal-that-drifted` has no diagram.** Permitted ("one at most"); the failure is a drifting
   correlation, which a box diagram would misrepresent.
4. **A fifth non-goal (NG5) in the filled scope note.** The lesson's dialogue produces Tomasz's dispatch-queue
   request, so the kit's worked example carries it. The prose still teaches "four is a good number".

## Devices and caps

- **Two new aphorisms, which is the cap.** "A number only you can reproduce is an opinion with decimal places"
  (`baselines-before-metrics`) and "Every scope dispute is an argument about a sentence that was never written"
  (`scope-with-non-goals`). Module 1's maxims are referenced by name rather than re-coined, in
  `field-notes-model-and-retrieval` (blockers are somebody else's queue), `baselines-before-metrics` (the
  difference is the clock) and `scope-with-non-goals` (the first ticket you take is a precedent).
- Diagrams: two in the module, `ob` (observe-before-you-build) and `an` (ask-need-and-the-gap). Both viewBox 760
  wide, classes only, `<title>` and `<desc>` present, no `figcaption`.
- British spelling, straight quotes, no em or en dashes (checked by grep). No emoji.

## Plot discipline

Module covers **weeks 1-2** only. Used: the ask is a chatbot and the need is fewer repeat contacts (this module
owns that beat); Gaurav as sponsor and champion, flagged as risk R1; the security questionnaire requested and a
week-6 slot booked; "ask who sets a column before you trust it", naming `meter_readings.source` and `quality` as
questions, never as answers.

Not revealed, and checked by grep: the string `source='smart'` or `smart` in that sense; Gaurav's resignation or
any departure; the week-eight scope dispute (Tomasz's week-two request in `scope-with-non-goals` is about
**sorting the dispatch queue**, deliberately not about automatic safety work orders); the `decisions` and
`audit_log` tables. Interview answers Q8 and Q11 were written generically for this reason.

## Code

**No code blocks in the module.** The twelve fenced blocks are all `text` templates. Nothing to run, nothing to
parse-check, no package needed, no `waterline/` directory created.

## Data and identifiers introduced

No new account, premise, meter, bill, contact, work order or policy rule identifiers were invented. The module
references `POL-REF-02`'s two gates and `kw-billing-policy-v4.pdf` as already fixed by module 1. New *definitions*
later modules may reuse:

- **Primary measure**: repeat billing-dispute contacts per 100 billing disputes opened, where a repeat is a
  billing-dispute contact from an account that contacted us about a billing dispute in the previous 30 days.
  Population: email and web-form only; `phone_note` and test accounts excluded.
- **Guardrails**: complaints upheld against Kestrel must not rise; work orders raised per dispute must not rise.
- **Baseline period**: 1 Oct - 31 Dec 2025, agreed between the engineer and Eleni Marchetti on 29 Jan 2026.
  Eleni's existing monthly report uses a different definition (contacts, classified by the agent's team code);
  both definitions are carried. **Module 18's value report should expect both numbers.**
- **Acceptance checks AC1-AC5** (dates 19 Mar, 26 Mar, 1 Apr 2026) in `kit-discovery-guide` and
  `scope-with-non-goals`. **Module 22's capstone is graded against these**; AC3 and AC4 are the load-bearing ones.
- **Non-goals NG1-NG5**, including NG4 (no automatic decision on an account on the priority services register)
  and NG5 (the dispatch queue is not re-sorted; raised by Tomasz Brennan, 22 Jan 2026).
- Risk R2: the measure depends on `contacts.triage_label`, typed by agents under time pressure; a hand-labelled
  sample in week 11 is booked as the drift check.

Ifeoma Vasquez appears for the first time in the course, in `field-notes-service-and-health` and as a verifier on
AC3, consistent with the orchestrator's ruling 5.

## Checks run

**The writer stalled before running any of these.** This section was a plan. It has been rewritten by the
independent reviewer with what was actually run; see
`docs/content/forward-deployed-engineer-finding-the-problem-review.md` for the full record.

1. Code blocks: confirmed there are none. All thirteen fenced blocks are `text` templates. Nothing to run and
   nothing to parse-check. No key, real or fake-looking, anywhere.
2. Quiz: the reviewer derived all eight answers from the lesson text before opening the key and matched
   2, 0, 3, 1, 3, 0, 2, 1 exactly. Every `explain` argues for the keyed option and against the other three.
   Field Kit coverage (ruling 2) is met by Q8.
3. Case File: the Science article itself was obtained (author copy at `gking.harvard.edu`, text extracted with
   `pypdf`) and every claim checked against it. All claims drawn from the analysis confirmed; the 2008 launch
   date was **not** in that source and has been re-attributed in the lesson to Google's own official blog
   (November 2008).
4. `npm test`: 157 pass, 0 fail.
5. Renders: server on port 3421 with `DB_FILE` at `.tmp/review-finding/review.db`; all 12 units opened, quiz
   submitted (8/8), 12 flashcards generated from `interview-discovery`, no unbreakable token over 24 characters
   outside `<pre>`/`<svg>` so 360 px is safe; server stopped and the port confirmed free. `data/dailyai.db` was
   never opened.

## Corrections applied by the reviewer

- `case-signal-that-drifted.md`: the launch year is now attributed to Google's own official blog rather than
  implied to come from the Science analysis, which does not give it; Recap trimmed from six bullets to five.
- `kit-discovery-guide.md`: the filled scope note now records the open question about the 30-day repeat window
  against quarterly billing, which the lesson's own email raises and the artefact had dropped; R2's
  "final week" / "wk 11" contradiction resolved to "final fortnight ... booked for wk 11".

## New engagement facts introduced here, for the bible

- **"the week of the pressure incident"**, December 2025, named in `baselines-before-metrics`'s email as an
  unusual week left inside the baseline period. Coherent with `work_orders.kind = 'pressure'`. No detail given.
- Ifeoma Vasquez's concrete numbers: change board sits Tuesdays, ten working days from a complete submission,
  freeze 23 March to the end of the financial year. Modules 12 and 17 should reuse these, not invent others.

## Roadmap links to add

Not applied (the writer must not edit `content/roadmap-topics.json`). Proposed, for the orchestrator:

| Roadmap topic (Forward Deployed Engineer roadmap) | Link to |
|---|---|
| Discovery and problem framing | `forward-deployed-engineer/finding-the-problem` |
| Requirements and scoping | `finding-the-problem/scope-with-non-goals` |
| Success metrics and baselines | `finding-the-problem/baselines-before-metrics` |
| Stakeholder interviews / user research | `finding-the-problem/interviews-and-shadowing` |
| Working on a client network | `finding-the-problem/field-notes-model-and-retrieval` |
| Deployment and operations in a client estate | `finding-the-problem/field-notes-service-and-health` |
| Agent autonomy and human approval | `finding-the-problem/field-notes-agents-on-site` |

## What a reviewer should check hardest

1. `case-signal-that-drifted` - every factual claim against the Science article itself, since the writer could
   only reach image-only PDFs of it (table above lists each claim).
2. `scope-with-non-goals` and `kit-discovery-guide` - the acceptance checks and non-goals, because module 22 is
   graded against them and module 18 reports from the same baseline.
3. `check-finding-the-problem.json` - answer every question before reading the key, and confirm Q7 and Q8 really
   do reach the Case File and the Field Kit respectively.
