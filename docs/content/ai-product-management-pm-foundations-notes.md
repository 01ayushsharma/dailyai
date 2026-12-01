# Module notes: `ai-product-management` / `pm-foundations`

Module 1, "What Changes When the Product Thinks". Written first, per the pipeline decision `module_order`, because
`pocketwise-and-its-numbers` fixes the canon every later module reuses.

## 1. Units written

| Unit | Type | Prose words (after review) |
|---|---|---|
| `ai-ml-deep-learning-plainly` | lesson | 1432 |
| `rules-versus-guesses` | lesson | 1540 |
| `what-breaks-in-the-old-playbook` | lesson | 1596 |
| `what-an-ai-pm-decides` | lesson | 1492 |
| `idea-to-retirement` | lesson | 1492 |
| `pocketwise-and-its-numbers` | lesson (canon) | 1557 |
| `case-the-algorithm-that-bought-too-many-houses` | Case File | 1894 |
| `kit-ai-suitability-checklist` | PM Kit (task) | 1142 + 1 template |
| `check-pm-foundations` | quiz | 8 questions |
| `interview-pm-foundations` | Interview Questions | 1776, 10 Q&A |

The writer's own table reported slightly higher figures from a different counter; the numbers above are the
reviewer's recount with the same exclusions. All units are inside the orchestrator's band (lessons 900-1600,
Case File up to 1900, PM Kit 800-1500 plus the template). The Interview lesson at 1776 is ten Q&A blocks of
3-8 sentences each, not lesson prose, and is treated as outside the band.

Counts exclude `<figure>` markup, fenced blocks, markdown tables, blockquoted dialogue and `##`/`###` heading text.

## 2. The Pocketwise canon fixed here (binding on modules 2-17)

**Product.** Fictional Indian personal-finance app, launched 2019. Spending tracker, bill reminders, savings goals.
No machine learning in the product today: categorisation is a table of about 4,000 merchant-name patterns maintained
by two support analysts. Paid tier **Pocketwise Plus, ₹149 per month**. You join in **December 2026** as its first
AI product manager. All figures are illustrative and are labelled as such in the lesson.

**Cast (names, pronouns and remits are now fixed; do not invent a seventh without raising it).**

- **Rukmini Deshpande** (she/her), co-founder and CEO. Asks for a date first, detail second. Accepts "not yet" with a reason and a number.
- **Arjun Velayudhan** (he/him), engineering lead. Refuses estimates he cannot defend: "a two-week answer or a six-week guess".
- **Tara Mukhopadhyay** (she/her), data scientist, the first and only one. Will not say "accuracy" until you say accuracy on what.
- **Felix Noronha** (they/them), product designer. Opens every review with the failure state.
- **Shalini Iyer** (she/her), compliance officer, twelve years in retail banking. Asks what the user will do after reading the answer. Polite, specific, immovable.
- **Dhruv Bhatia** (he/him), head of growth. Owns activation and Plus conversion. Ships fast unless given a visible guardrail.

**Features, in order:** smart categorisation and spending insights (first), Ask Pocketwise (second, needs the
first's corrections), agentic bill-payment helper (module 15 refuses it). Module 15 must not soften the two hard
stops recorded in the kit.

**The five data artefacts** (all in `pocketwise-and-its-numbers`, all cited by row later):

1. **Product analytics table**, Sep-Nov 2026. November: 1,014,000 registered, **412,000 MAU**, 24,300,000
   transactions, 19,800,000 categorised, **4,500,000 Uncategorised (18.5%)**, 74,000 users correcting, **541,000
   manual recategorisations**, 24,600 Plus subscribers (6.0% of MAU), 32% 30-day retention, **6,610 support tickets**.
   Internally consistent: 19.8m + 4.5m = 24.3m; ~59 transactions per MAU per month.
2. **Support-ticket sample**, ten themes with ids `PW-2026-11-####`, summing exactly to 6,610. Largest: wrong
   category 1,180; missing transactions 940; nothing categorised 870.
3. **User research notes**, six participants **R1-R6**, November 2026, run by Felix. R2 (business and personal on one
   card), R3 ("I trust the total, not the breakdown") and R6 (left over one wrong figure) are the ones later modules lean on.
4. **Cost sheet.** Small model ₹0.02/₹0.06 per 1,000 input/output tokens; large model ₹0.25/₹1.00.
   **Categorisation ₹0.0030 per transaction** (120 in, 10 out, small model) → ₹72,900/month for all transactions,
   ₹13,500/month for the 4.5m uncategorised only. **Ask Pocketwise ₹0.94 per answer** (₹0.82 model + ₹0.07 retries
   at 8% + ₹0.05 retrieval/serving; 2,400 in, 220 out, large model). At 12% of MAU asking 6 questions a month:
   296,600 answers, ~₹2.79 lakh/month, against Plus revenue of ~₹36.7 lakh/month. **Human review ₹22 per item**
   (analyst ₹330/hour, 15 items/hour). The sheet carries an explicit "look up current published prices" warning.
5. **Eval sheet**, the current rules over **500 hand-labelled November transactions**: **362 right, 45 wrong, 93
   left uncategorised**. Overall 72.4% right, 9.0% wrong, 18.6% uncategorised (matches the analytics table's 18.5%).
   Right **88.9%** of the 407 times a rule fires (362/407 = 88.94; the first draft said 89.0 and the reviewer corrected it in the lesson, the notes and the quiz). Worst rows: **Income 0 right of 20**, **Transfers to people 15 of 42**.
   Best: Bills 51/58, Transport 54/63. Per-category rows sum to 500/362/45/93 exactly.

Module 8 derives precision and recall from this table; module 11 uses the cost sheet; do not create a second
baseline or a second golden set.

## 3. Case File: decision and verification

**Case:** Zillow Group's wind-down of **Zillow Offers**, announced 2 November 2021.

**Overlap handled deliberately.** `forward-deployed-engineer/rapid-prototypes/case-pilot-scaled-too-fast.md` already
uses the same event. Per the brief I kept the company and took a **clearly different angle**:

- FDE's angle: a published postmortem names five causes and the popular retelling keeps one; scaling multiplies
  every weakness, including operational capacity.
- Ours: a **stated error tolerance versus a realised error** (publicly set guardrails of +/- 200 basis points
  against a reported ~1,200 basis point swing, with the company saying the error exceeded "what we modeled as
  possible"); the **self-amplifying loop** (mispricing high raised conversion, so being wrong increased the volume
  carrying the error); and the **2018 Form 10-K risk factor** that described the failure three and a half years
  early. None of these three appears in the FDE file.
- Quotations unique to ours: the "market maker, not a market risk taker" premise, the +/- 200 bp guardrail, the
  1,200 bp swing, "unintentionally purchasing homes", the Zestimate sentences, the 2018 10-K risk factor.

**Reviewer correction: the quotations are NOT disjoint, and the writer's claim that they were is withdrawn.** Both
files share the scale paragraph almost figure for figure ($304.4m, ~$1.2bn Homes revenue, $(422)m, $240-265m,
$175-230m, 9,680 / 3,032 / 9,790 / 8,172, "several quarters", ~25% workforce) and share at least five quotations:
"home pricing unpredictability, capacity constraints and other operational challenges"; "the unpredictability in
forecasting home prices far exceeds what we anticipated"; "unable to accurately forecast future home prices at
different times in both directions"; "too risky, too volatile to our earnings and operations"; "only about 10% of
the serious sellers who ask for a Zillow Offer". Those are the facts of the event and both lessons need the scale,
so they were kept. What the reviewer did remove was the duplicated *reading*: the paragraph restating the three
findings before `## Common mistakes`, and the bullet "Taking the first sentence of a postmortem as the finding",
which was FDE's thesis in FDE's words. **For the orchestrator:** the angles are genuinely different and the
distinctive quotations are genuinely ours, but any later Case File reusing Zillow would be the third pass over one
event, and should be refused.

**Verification.** An independent research pass retrieved the primary documents from SEC EDGAR directly (raw filing
text, not summaries) and confirmed every claim in the lesson:

- Form 8-K, 2 Nov 2021, accession 0001617640-21-000085 - board determination and date, "several quarters",
  ~25% workforce reduction, $304.4m write-down, $240-265m further charges, $175-230m wind-down charges,
  "home pricing unpredictability, capacity constraints and other operational challenges".
- Exhibit 99.1, Q3 2021 earnings press release - Homes revenue ~$1.2bn, segment loss before income taxes
  $(422)m (exact: $(421,604)k), the Rich Barton quotation.
- Exhibit 99.3, Q3 2021 shareholder letter - the market-maker premise, the +/- 200 bp guardrail, the 1,200 bp
  swing and "by much more than we modeled as possible", "unintentionally purchasing homes at higher prices",
  "higher conversion rates", the capacity/demand-planning sentence, "about 10% of the serious sellers",
  9,680 bought / 3,032 sold / 9,790 inventory / 8,172 under contract, both Zestimate mentions.
- FY2018 Form 10-K - the risk factor, and the April 2018 launch date.

**Corrections the verification forced, now reflected in the lesson.** The word "algorithm" appears in **none** of
the 8-K, press release or shareholder letter, and the primary record **never blames the Zestimate** - the Zestimate
is mentioned twice, both times favourably. The lesson states this explicitly in its own section rather than
implying a model failure. Nothing was left unconfirmed; no hypothetical fallback was needed.

One nuance recorded rather than used: the 8-K ties the $240-265m to homes under contract at 30 September, while the
two exhibits describe it as Q4 purchases. The lesson follows the 8-K's framing and does not quote both.

## 4. Decisions and departures from the outline

- **Check has 8 questions, not the outline's 7.** Within the brief's 6-8 band. Eight was needed to cover all six
  lessons plus the Case File plus the PM Kit; the outline's seven would have dropped the kit, which is the gap the
  FDE style file flags as a known failure. Answer indices after review: **2, 1, 3, 0, 2, 1, 2, 1** (this line previously printed a stale `3, 1` for
  Q3-Q4; the quiz file and the reviewer's independently derived key both read `3, 0`).
  **Reviewer change:** Q4 originally reproduced the Try it of `what-breaks-in-the-old-playbook` almost verbatim
  (same 1,180 to 1,520 scenario, same answer) and left `idea-to-retirement` as the only unit with no question.
  Q4 was rewritten as an eight-stage question that still turns on drift and monitoring, so every unit is now
  covered and no question is a lesson exercise repeated.
- **One "For technical readers" box per module**, placed in `rules-versus-guesses` (sampling, and why
  "temperature 0 means reproducible" is false in an acceptance criterion). A second draft box in
  `ai-ml-deep-learning-plainly` (generative vs discriminative) was removed to keep to one and folded into prose.
- **No code anywhere in the module**, per the brief. The `text` blocks are reusable cards and templates, not code.
- **Four diagrams** (`ai-ml-deep-learning-plainly`, `rules-versus-guesses`, `what-an-ai-pm-decides`,
  `idea-to-retirement`), each for a nesting, a flow, a boundary or a lifecycle. Classes only, no
  inline fills, `viewBox` width 760, `<title>` and `<desc>` on each, following the FDE conventions.
- **Every lesson ends with a reusable card** under `## Try it` (four-word triage card, promise card, six-habit
  audit, decision card, stage card, product card), per the brief's "decisions, not definitions" rule.
- **Felix's research participants are coded R1-R6** rather than named, so no fictional individual is quoted as a
  real user.

### Open question for the orchestrator: the lesson length band

**Lessons here run 1451-1634 prose words against the brief's 900-1400**, and the Case File 1858. This is raised,
not hidden. Each lesson carries the apparatus the course design requires - a what-good/what-bad table, a fictional
dialogue with pushback, and a reusable card - and prose counts here already exclude all tables, fenced blocks,
blockquoted dialogue and figures. The FDE course hit exactly this after its module 1 and the orchestrator widened
the band to 900-1800 for lessons carrying that apparatus (and to 1700 for multi-source Case Files). Two options:

1. Adopt the same widening for this course in `docs/content/ai-product-management-style.md` (recommended), or
2. Keep 900-1400 and drop one required element per lesson - which would mean losing either the good/bad table or
   the reusable card, both of which the brief mandates.

Two rounds of trimming were already applied; a further ~15% cut removes sourced or load-bearing material rather
than padding. The Case File in particular should not be trimmed further: everything left is primary-source
quotation plus the press-framing correction the style rules require.

## 5. Checks run

- **Originality:** `node scripts/check-originality.js --fuzzy <ref A> <ref B> <ref C> ai-product-management` -
  **"No matching titles."**
- **Quiz:** every `answer` index valid, four options each, every `explain` present and agreeing with its key;
  re-derived independently a second time; submitted over HTTP (8/8 correct with the intended keys, 1/8 with all
  zeros, explanations returned).
- **`npm test`:** 157 pass, 0 fail. Re-run after the `roadmap-topics.json` edit: 157 pass.
- **`node scripts/content-status.js`:** runs; `pm-foundations` now reads **written, 10/10**.
- **Server:** started on **port 4319** (non-default), `HOST=127.0.0.1`, `SHOW_DEV_OTP=true`, throwaway
  `DB_FILE=.tmp/aipm/t.db`. **PID 26228, recorded and stopped by id alone.** A second 20-second start on port 4321
  (PID 2572) confirmed `roadmap-topics.json` and `roadmaps.json` still validate at startup; also stopped by id.
  Two unrelated `node` processes belonging to the other pipelines were running throughout and were not touched.
  **No kill by name or pattern at any point.**
- **Rendering:** all ten units returned HTTP 200 with `access: granted` after a dev-OTP sign-in and an
  `entitlements(all, all)` row. Headings, tables and SVG diagrams all render; the interview lesson produces
  **10 flashcards** via `/api/practice/session`.
- **360 px:** Playwright chromium at 360x780 over `#/read/ai-product-management/<unit>` for
  `pocketwise-and-its-numbers` (7 tables), `kit-ai-suitability-checklist` and `rules-versus-guesses`:
  `scrollWidth === clientWidth` on all three, no horizontal overflow.

## 6. Roadmap links added (only added, none changed or removed)

| Topic | Link added |
|---|---|
| `pm-notai` | `ai-product-management/kit-ai-suitability-checklist` |
| `pm-feasible` | `ai-product-management/kit-ai-suitability-checklist` |
| `pm-failure` | `ai-product-management/rules-versus-guesses` |
| `pm-risks` | `ai-product-management/case-the-algorithm-that-bought-too-many-houses` |
| `pm-roadmap` | `ai-product-management/what-breaks-in-the-old-playbook` |
| `pm-eng` | `ai-product-management/what-an-ai-pm-decides` |
| `pm-monitor` | `ai-product-management/idea-to-retirement` |

`pm-what-ai` already carried the module link and `ai-ml-deep-learning-plainly` from the outline stage.
`pm-prototype` left unlinked on purpose, per the pipeline's `roadmaps` decision. The edit was made line by line so
the diff is seven lines; a whole-file JSON rewrite was reverted because it reformatted all 491 topic lines.

## 7. For the style file and later writers

- Spelling is **British**; no em or en dashes, spaced hyphen for parentheticals; straight quotes; no emojis.
- Money is `₹149`, `₹0.94`, `₹2.79 lakh`. Transaction counts in prose use thousands separators.
- Module cross-references name the **number** only ("module 8 does this properly"), never the title or a lesson id.
- Reuse the **cast and the five tables**, never module 1's sentences, cards or Case File framing.
- Terms bold-defined here and not to be re-defined or renamed: artificial intelligence, machine learning, deep
  learning, generative AI, large language model, deterministic, probabilistic, drift, the gate, the quality bar,
  the correction loop, hard stop.
- The boundary fixed here and not to be contradicted: the evaluation **method** belongs to data science; the
  evaluation **sample** and **bar** belong to the PM. And: you may promise the gate, never the model.

## 8. Independent review (reviewer subagent)

The module was reviewed by a subagent that did not write it. Everything was re-derived rather than trusted.

**Canon arithmetic, re-derived independently.** All of it checks out except one rounding error. Verified: the
categorised + uncategorised split in all three months (19.8m + 4.5m = 24.3m, and Sep/Oct likewise); the
uncategorised rate (4.5/24.3 = 18.52%, matching the eval sheet's 93/500 = 18.6%); Plus conversion (24,600/412,000
= 5.97%, shown as 6.0%); 24.3m/412,000 = 59 transactions per MAU; 74,000/412,000 = 18% of actives correcting;
the ten ticket themes summing to exactly 6,610, which equals the analytics table's November ticket count; every
eval row summing across (96 = 81+7+8, and so on for all ten) and every column summing to 500/362/45/93; 362/500 =
72.4%; 45/500 = 9.0%; the cost sheet multiplied out (120x0.02/1000 + 10x0.06/1000 = Rs 0.0030; 24.3m x 0.0030 =
Rs 72,900; 4.5m x 0.0030 = Rs 13,500; 2,400x0.25/1000 + 220x1.00/1000 = Rs 0.82; 8% = Rs 0.07; total Rs 0.94;
12% of 412,000 x 6 = 296,640 answers x 0.94 = Rs 2.79 lakh; 24,600 x 149 = Rs 36.65 lakh; Rs 330/15 = Rs 22;
Rs 72,900/412,000 = Rs 0.18 per MAU).

**Defects found and fixed.**

1. **362/407 is 88.9%, not 89.0%** (88.94). Wrong in the canon lesson, in two quiz options, in the quiz
   explanation and in these notes. Corrected everywhere. This is the one that mattered most: modules 2 and 8
   derive precision and recall from this table.
2. **The canon's "Try it" said the rules are "wrong about 9 per cent of the time when they fire".** 9 per cent is
   the share of the whole 500; of the 407 where a rule fires it is 11 per cent. Both numbers are now given with
   their denominators, which is the lesson's own rule.
3. **A garbled sentence** in the canon ("by asking her question rather than guessing at hers") rewritten.
4. **The eval sheet carried no "illustrative" label** while the other four tables did. Added.
5. **Quiz Q4 reproduced the Try it of `what-breaks-in-the-old-playbook` almost verbatim** and
   `idea-to-retirement` was the only unit with no question at all. Q4 rewritten as an eight-stage question that
   still turns on drift and monitoring. Every unit is now covered and the key again uses all four positions.
6. **The Case File's +/- 200 bp vs ~1,200 bp pairing was loose.** The 1,200 is a swing from Q2 to expected Q4;
   the figure that breaches the guardrail is the destination, -500 to -700 bp, two and a half to three and a half
   times outside the band. The lesson now says so and a Common-mistakes bullet teaches the distinction.
7. **The lesson's title asserts the myth it corrects** (the word "algorithm" appears in none of the filings). The
   title is fixed by the outline, so it was kept and flagged in the lesson's opening instead.
8. **$240-265m is not a wind-down charge** - only the $175-230m is. The 8-K ties the first to homes under
   contract at 30 September. Wording sharpened.
9. **The writer's claim of "disjoint quotations" against the FDE Zillow case was false**; see section 3.

**Case File verification.** Every claim was checked against the primary documents retrieved from SEC EDGAR, not
from memory or summaries: the 8-K (accession 0001617640-21-000085, filed and dated 2 November 2021), Exhibits
99.1 and 99.3, and the FY2018 10-K. Confirmed verbatim: the board-determination sentence, "several quarters",
~25% workforce reduction, the $304.4m write-down and its stated cause, Homes revenue ~$1.2bn and $(422)m segment
loss (exactly $(421,604)k), the $240-265m and $175-230m ranges, 9,680 / 3,032 / 9,790 / 8,172, the market-maker
premise, the +/-200 bp guardrail (and that it is a band around breakeven unit economics), the 1,200 bp swing
sentence, the Barton quotation (which is in Exhibit 99.1, as the lesson says, not the letter), "unintentionally
purchasing homes" and that "unintentionally" appears exactly twice, the capacity and demand-planning sentence,
the 2018 risk factor, the 8-K's three-reason list, the "too risky, too volatile" sentence, "about 10% of the
serious sellers", and the April 2018 launch. The two negative claims hold: "algorithm" appears **zero** times in
the 8-K, press release and shareholder letter, and "Zestimate" appears exactly twice in the letter, both times
favourably, including the quoted sentence. Nothing was unconfirmable; no hypothetical fallback was needed.

**Padding.** 93 words cut as restatement: a paragraph in the Case File restating its three findings immediately
before `## Common mistakes` (the Common mistakes and the Recap already say them), a Common-mistakes bullet that
was the FDE case's thesis in the FDE case's words, and two bullets in `what-breaks-in-the-old-playbook` whose
content appears in the numbered section above them, in the dialogue and again in the interview lesson. About 110
words were added back as substance (the basis-point correction and the title warning), so the Case File is close
to its ceiling. Kept as substance despite the length: every primary-source quotation, the five canon tables and
their readings, every good/bad table, every dialogue and every closing card.

**Checks re-run by the reviewer.** Fuzzy originality over all three reference files: "No matching titles."
`npm test`: 157 pass, 0 fail. `node scripts/content-status.js`: writes `CONTENT_PROGRESS.md` with no diff.
Server started on **port 4477, then 4478** after a content change; all ten units returned HTTP 200 with
`access: granted`; quiz submitted and scored **8/8 against the reviewer's independently derived key
(2, 1, 3, 0, 2, 1, 2, 1)** and 0/8 with all zeros; the interview lesson produced **10 flashcards**. 360 px pass
over all ten units in Playwright chromium: `scrollWidth === clientWidth` everywhere, and every element wider than
the viewport sits inside a horizontal scroller, so no page scrolls sideways. The two server processes were
located by the port they were listening on and stopped **by process id** (3756 and 29876); another pipeline's
node server (PID 24700) was running throughout and was not touched. No kill by name or pattern.

## 9. Style-check pass (subagent, after review)

Two defects the writer and the reviewer both missed, fixed directly:

1. **The AI suitability checklist's column C did not add up.** Idea C (Ask Pocketwise) scores
   1+2+0+0+1+1+1+0+1+0+1+1 = **9**, and the sheet printed **11** in both the score table and the decision table.
   Corrected to 9 in both places. The band (8-13, "not the answer yet") and every decision line are unchanged.
   C now ties D on nine with the opposite decision, which is correct behaviour for a sheet whose hard-stop row
   overrides the total, and one sentence was added saying so. The "an idea at 11 today can be at 18" line in
   `## How to use it` was generalised so it no longer reads as a claim about C. Columns A (23), B (13), D (9) and
   E (5) were re-added and are correct.
2. **Section 4 of these notes printed a stale quiz key** (`2, 1, 3, 1, ...`). The file and the reviewer's
   independent key are `2, 1, 3, 0, 2, 1, 2, 1`. Corrected.

The canon arithmetic in `pocketwise-and-its-numbers` was re-derived a third time and is correct throughout
(eval rows and columns, ticket themes, 362/407 = 88.9%, the cost sheet, 59 transactions per MAU, Plus revenue).

The style file derived from this module is `docs/content/ai-product-management-style.md`.
