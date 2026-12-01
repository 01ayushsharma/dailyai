# Course pipeline: AI Product Management

> Start with: *"Run AIPM_COURSE_PIPELINE.md."*
> Resume with: *"Continue the course pipeline for ai-product-management."*

This brief adds a **course design** to the generic pipeline in `COURSE_PIPELINE_PROMPT.md`. Follow that file for the
mechanics (orchestrator, fresh subagent per unit of work, writer + independent reviewer per module, max 2 fix attempts,
state file `docs/content/ai-product-management-pipeline.json`, a commit after every stage, resume from the state file,
final report) and its safety rules. Where this file is more specific, this file wins.
`COURSE = ai-product-management`. Also read `AGENTIC_COURSE_PIPELINE.md` section 3 (originality checks) and
`FDE_COURSE_PIPELINE.md` (Field Kit unit type and field-lesson rules); they apply here with the changes below.

## 1. What we are building
An **intermediate course for product managers, founders, designers and engineers moving into product** who need to
decide what AI to build, specify it, measure it, ship it safely and make money from it. No coding required; light,
optional code appears only in clearly marked Deep Dives. It must be **better than the reference course**, which is
mostly theory and strategy: ours is practical, built around one product decision after another, with reusable
templates (PM Kits), real evaluation work a PM can do in a spreadsheet, honest economics, true case files and AI PM
interview preparation.

### Reference material (coverage checklist and blocklist only)
- Reference A (AIdemy): `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json`, handbook
  "Mastering AI Product Management".
- Also check titles against `reference-b-agentic.json` and `reference-c-fde.json` in the same folder.

We only have their titles; never imitate or reconstruct their lessons. **Never reuse** their titles or close
paraphrases (for example "Macro AI and Micro AI", "Growth Hacking and the Tech Stack", "AI-Native Products and Teams"),
module order, or the incident a reference pairs with a topic. Never copy the references into the repo.

## 2. Our course design (fixed; do not rename)

**Running product, our own:** *Pocketwise.* Pocketwise is a fictional personal-finance app with about a million users
in India (spending tracker, bill reminders, savings goals). You join as its first AI product manager. Across the course
you decide what to build and ship two AI features: **smart categorisation and spending insights** (low risk, high
volume) and **"Ask Pocketwise"**, a conversational assistant that answers questions about the user's own money (higher
risk: wrong answers, privacy, regulated advice). A later module evaluates an **agentic bill-payment helper** and decides
whether to build it at all. Invent our own team (engineering lead, data scientist, designer, compliance officer, head of
growth, CEO) and data: a small product analytics table, a support-ticket sample, user research notes, a cost sheet and an
eval sheet, all defined inline in module 1 and clearly labelled fictional.

**Unit types:**
- **Lesson** (`type: lesson`) - concept, explained simply, with a Pocketwise example and a "what good looks like /
  what bad looks like" comparison.
- **Case File** (`type: lesson`, title starts with `Case File:`) - a true, publicly reported AI product success or
  failure and the product lesson. Same accuracy rules as the other courses.
- **PM Kit** (`type: task`, title starts with `PM Kit:`) - a complete, filled-in Pocketwise artefact plus a blank
  reusable template, in markdown tables: opportunity scorecard, AI suitability checklist, data readiness audit,
  build/buy/fine-tune decision matrix, AI feature spec (PRD) with acceptance criteria and failure handling, eval rubric
  and golden-set sheet, launch and rollout plan, experiment design, unit economics and pricing sheet, risk register and
  model card, stakeholder and team plan, AI roadmap, agent go/no-go memo.
- **Check** (`type: quiz`, 6-8 questions, scenario-based) and **Interview Questions: <topic>** (8-12 Q&A, product
  sense and AI judgement).
- Optional **Deep Dive** lessons (`optional: true`), the only place code may appear (Python or a spreadsheet formula,
  runnable offline).

**Modules (ids and titles fixed; chapters and lessons are designed by the outline subagent):**

| # | id | Title | Must cover |
|---|---|---|---|
| 0 | `pm-placement` | Where Do You Stand? | Placement quiz (`placement: true`) mapping to modules 1-6 |
| 1 | `pm-foundations` | What Changes When the Product Thinks | AI, ML, deep learning and generative AI defined plainly; deterministic vs probabilistic products; AI products vs traditional software (uncertainty, profitability, timelines, QA, trust); the AI PM role, its variants (platform, applied, AI-first startup) and the skills it needs; the stages of building an AI product from idea to maintenance; Pocketwise, its team and data |
| 2 | `pm-model-lifecycle` | How Models Work, for Decision Makers | Learning types (supervised, unsupervised, semi-supervised, reinforcement) with product examples; common model types (regression, classification, clustering, recommendation, forecasting, anomaly detection); neural networks and the main families (CNN, RNN, transformer) and a short history of deep learning; generative AI, LLMs, tokens, context and cost; training, inference, fine-tuning, RAG, agents; why models are wrong in predictable ways; explainability vs accuracy; the model lifecycle: train, evaluate, deploy, monitor, retrain, drift - all at decision-maker depth |
| 3 | `pm-opportunities` | Spotting Problems Worth an AI Solution | The AI capability map beyond LLMs: computer vision, NLP, speech, recommendations and personalisation, forecasting, anomaly detection, optimisation, robotics and rule-based expert systems (briefly), with which problems each fits; platform-level AI vs feature-level AI; finding opportunities from user research and data; when not to use AI; feasibility, value and risk scoring; small wins vs big bets; assistive vs automated vs agentic |
| 4 | `pm-data` | Data as a Product Input | Data readiness; data sources, pipelines and storage (warehouse, lake) explained for PMs; labelling and feedback loops; privacy and consent (India's DPDP Act, GDPR at a high level); data moats and their limits |
| 5 | `pm-build-buy` | Choosing Build, Buy or Fine-Tune | The AI product stack a PM must understand: cloud (IaaS/PaaS), model APIs, ML platforms, MLOps and monitoring tools; API models vs open models vs fine-tuning vs custom; vendor evaluation; lock-in; total cost of ownership; working with the engineering lead on the decision |
| 6 | `pm-specs` | Specs for Probabilistic Features | Writing AI PRDs: behaviour examples instead of exact outputs, acceptance thresholds, failure modes and fallbacks, human-in-the-loop, guardrail requirements |
| 7 | `pm-ux` | Designing for Uncertainty | AI UX patterns: setting expectations, showing confidence and sources, correction and undo, feedback capture, onboarding, when chat is the wrong interface |
| 8 | `pm-evals` | Evals Are the PM's Job | Classic model metrics in plain words: accuracy, precision, recall, F1, confusion matrices, R-squared and error for predictions, and which matters for which product decision (using the categorisation feature); evaluating generative features: golden sets built with domain experts, rubrics, human review, LLM judges explained simply; offline vs online evaluation; deciding "good enough to ship"; doing it all in a spreadsheet |
| 9 | `pm-launch` | Shipping, Rollouts and Experiments | Deployment strategies (shadow, canary, staged rollout, feature flags); A/B tests for AI features and their pitfalls; MLOps for PMs: consistency, monitoring, testing and troubleshooting models after launch; feedback loops; incident handling; updating models responsibly when behaviour changes |
| 10 | `pm-metrics-growth` | Measuring Value and Growth | Value metrics, KPIs, north-star and guardrail metrics for AI features; OKRs tied to product strategy; adoption, retention and trust metrics; attributing impact; benchmarking; product-led growth and growth loops that use AI; the growth tool stack (product analytics, experimentation, CDPs, customer engagement platforms, data warehouse) and its cost; avoiding vanity metrics |
| 11 | `pm-go-to-market` | Pricing and Unit Economics of AI | Cost per request, margins and profitability under uncertainty; pricing models (seat, usage, outcome, bundled); B2B vs B2C strategy and go-to-market; selling AI products; competitive analysis and positioning (crowded vs uncontested markets); explaining AI to buyers honestly and avoiding "AI washing" |
| 12 | `pm-trust-risk` | Trust, Risk and Regulation | Responsible AI in practice; bias and fairness checks; safety reviews; regulated domains (finance, health); the EU AI Act and India's approach at a high level with official sources; model cards and risk registers; working with legal and compliance |
| 13 | `pm-ai-native` | Leading AI Teams and Stakeholders | Team shapes and roles (data scientist, ML engineer, data engineer, AI engineer, designer, domain expert); hiring and growing the team; working with data scientists; estimating uncertain work; communicating with executives; managing hype and expectations; using AI tools in a PM's own work; learning from peers and building a professional reputation |
| 14 | `pm-evolving` | Bringing AI into an Established Product | Adding AI to an existing product and a non-AI organisation; adoption teams, working with consultants and vendors; impact on jobs and change management; prioritising AI features by value, effort and customer impact; competitive landscape; red flags and green flags; an AI roadmap; a tour of AI across industries (finance, healthcare, retail and goods, government, security, AI for social good) and customising products for verticals and customer groups |
| 15 | `pm-agents` | Agents and the Next Wave of Products | What agents can and cannot do today; autonomy levels; when an agent is worth it; evaluating the bill-payment agent and writing the go/no-go memo; emerging areas (multimodal, on-device, creative and autonomous systems); reading trends and adoption data critically; staying current without chasing hype |
| 16 | `pm-interviews` | AI PM Interviews | Interview formats: product sense, AI judgement, metrics, execution, strategy, behavioural; worked answers and practice sets |
| 17 | `pm-capstone` | Capstone: Launch Plan for a Real Feature | A complete pack for "Ask Pocketwise": opportunity, spec, eval results, launch plan, economics, risk register, roadmap; a portfolio-ready write-up and how to present it |

Replace the module list in `content/courses/ai-product-management/course.json` with these (keep existing ids where
listed; drop `pm-ml-dl`, `pm-verticals`, `pm-adoption` and `pm-trends`, whose topics move into modules 2, 14 and 15,
and redirect their URLs). Update `title` (keep "AI Product Management"), `level: "Intermediate"`, `tagline`, `tags`,
`outcomes` (5-6) and prerequisites (Prompt & Context Engineering recommended; no coding needed).

**Size:** 3-5 Lessons per module + 1 Case File + 1 PM Kit + Check + Interview Questions (module 0: placement quiz only;
modules 16-17: no Case File required). Roughly 120-140 units.

## 3. Rules specific to this course
- **Coverage check in the outline stage (required):** list every lesson-type title in reference A's "Mastering AI
  Product Management" handbook (about 110 lessons) in `docs/content/ai-product-management-coverage.md` with the module
  and lesson of ours that covers its topic. Every topic must be covered or have a written reason for leaving it out
  (for example "dated" or "duplicate"). The orchestrator must not start module writing until no row is empty. Use the
  topics only; titles must still be our own.
- **Size check:** with the added topics, some modules may need 5-6 lessons; keep each lesson to one idea rather than
  cramming, and move extras into optional Deep Dives.
- **Audience:** assume no coding and no maths beyond percentages. Define every technical term in plain words the first
  time; use analogies from everyday products. Engineers should still learn something: add one "For technical readers"
  box per module where useful.
- **Decisions, not definitions:** every lesson ends with a decision the learner can make or a checklist they can use.
- **Originality:** `node scripts/check-originality.js --fuzzy "<reference A>" "<reference B>" "<reference C>" ai-product-management`
  must report nothing; rename every flagged title.
- **Numbers:** costs, prices, adoption statistics and market sizes go stale and are easy to invent. Use clearly
  labelled illustrative numbers for Pocketwise, show how to calculate, and tell learners how to look up current figures.
  Never present an invented statistic as fact.
- **Case Files** must be true, publicly reported product events (launches, recalls, regulatory actions, public
  postmortems) with the source type named and no invented details; otherwise a clearly labelled hypothetical.
- **Regulation** is described at a high level with the official source and a note to involve legal or compliance
  teams for real decisions. No legal advice.
- **Code** appears only in Deep Dives; it must run offline and is checked as in the other pipelines.
- Lesson length: 900-1400 words; PM Kits 800-1500 plus the template.

## 4. Other files to update
- `content/roadmap-topics.json`: link the AI Product Manager roadmap topics to the new modules and lessons. Check
  `content/roadmaps.json` still validates.
- Database rows referencing removed module ids are mapped to their new modules, never deleted.

## 5. Final report additions
In `docs/content/ai-product-management-REPORT.md` also include: the coverage checklist (every topic from reference A ->
where we cover it, or why we left it out), what our course has that the reference lacks, the originality check output,
Case Files with sources, and the list of PM Kits.
