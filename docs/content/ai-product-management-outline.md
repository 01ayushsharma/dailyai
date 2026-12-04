# AI Product Management: outline for review

Stage 1 of the course pipeline: structure only, no lesson text. Generated together with
`content/courses/ai-product-management/course.json`. The 18 module ids and titles are fixed by
`AIPM_COURSE_PIPELINE.md` section 2; chapters, unit titles, ids, plans, PM Kit scenarios and Case File
candidates are ours. Decisions are in `docs/content/ai-product-management-outline-notes.md`; the reference
coverage table is in `docs/content/ai-product-management-coverage.md`.

## Course totals

- Modules: **18** - module 0 is the placement check, module 17 the capstone
- Units: **145** (142 required, 3 optional Deep Dives)
- Lessons 75 + 3 Deep Dives, Case Files 15, PM Kits 16, Checks 17, Interview lessons 17, placement quizzes 1, capstone tasks 1
- Per module (1-15): 4-7 Lessons + 1 Case File + 1 PM Kit + 1 Check + 1 Interview Questions lesson
- Estimated reading and working time: about **28.3 h** (Lesson and Case File 9 min, Check 6, Interview 10, PM Kit 25, capstone 180)

| module | id | units | optional | time |
|---|---|---|---|---|
| Where Do You Stand? | `pm-placement` | 1 | 0 | 0.1 h |
| What Changes When the Product Thinks | `pm-foundations` | 10 | 0 | 1.7 h |
| How Models Work, for Decision Makers | `pm-model-lifecycle` | 12 | 1 | 2.0 h |
| Spotting Problems Worth an AI Solution | `pm-opportunities` | 9 | 0 | 1.6 h |
| Data as a Product Input | `pm-data` | 8 | 0 | 1.4 h |
| Choosing Build, Buy or Fine-Tune | `pm-build-buy` | 8 | 0 | 1.4 h |
| Specs for Probabilistic Features | `pm-specs` | 8 | 0 | 1.4 h |
| Designing for Uncertainty | `pm-ux` | 8 | 0 | 1.4 h |
| Evals Are the PM's Job | `pm-evals` | 10 | 1 | 1.7 h |
| Shipping, Rollouts and Experiments | `pm-launch` | 8 | 0 | 1.4 h |
| Measuring Value and Growth | `pm-metrics-growth` | 9 | 0 | 1.6 h |
| Pricing and Unit Economics of AI | `pm-go-to-market` | 9 | 1 | 1.6 h |
| Trust, Risk and Regulation | `pm-trust-risk` | 8 | 0 | 1.4 h |
| Leading AI Teams and Stakeholders | `pm-ai-native` | 8 | 0 | 1.4 h |
| Bringing AI into an Established Product | `pm-evolving` | 8 | 0 | 1.4 h |
| Agents and the Next Wave of Products | `pm-agents` | 8 | 0 | 1.4 h |
| AI PM Interviews | `pm-interviews` | 7 | 0 | 1.3 h |
| Capstone: Launch Plan for a Real Feature | `pm-capstone` | 6 | 0 | 3.7 h |

**All thirteen PM Kits named in the brief have a home:** opportunity scorecard (3), AI suitability checklist (1), data readiness audit (4), build/buy/fine-tune matrix (5), AI feature spec (6), eval rubric and golden set (8), launch and rollout plan (9), experiment design (10), unit economics and pricing sheet (11), risk register and model card (12), stakeholder and team plan (13), AI roadmap (14), agent go/no-go memo (15). Modules 2, 7, 16 and 17 add a kit each (model briefing sheet, interaction spec, interview prep pack, capstone pack).

All people, teams, tables and figures for Pocketwise are fictional and labelled illustrative. Every Case File is a publicly reported event with the source type named; no invented detail.

---

## Where Do You Stand? (`pm-placement`)

A short check that names the module to open first, from the basics through to evals.

**Chapter: Find your starting point** (`find-your-start`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `pm-placement-check` | Placement check: how much AI product judgement do you already have? | quiz (placement) | intermediate |  | Fourteen scenario questions, each tagged with one of modules 1-6, so the result names the first module to open; no maths, no code. | new |

**PM Kit:** none - module 0 is the placement check only.

**Case File:** none (brief, section 2: modules 0, 16 and 17 need no Case File).

**Totals:** 1 units (0 Lessons, 0 optional), about 0.1 h.

## What Changes When the Product Thinks (`pm-foundations`)

Why a product that guesses needs a different playbook, what the job is, and the product you will work on all course.

**Chapter: The words, and what they cost you** (`the-words`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `ai-ml-deep-learning-plainly` | Four words you will be asked to define in your first week | lesson | beginner |  | AI, machine learning, deep learning and generative AI told apart with one everyday example each, and the one-sentence answer to give a CEO who uses them interchangeably. | new |
| 2 | `rules-versus-guesses` | The day the same input stops giving the same answer | lesson | beginner |  | Deterministic software versus probabilistic software: what a spending-category rule guarantees that a model never will, and what you must therefore promise differently. | new |
| 3 | `what-breaks-in-the-old-playbook` | Six habits of a software PM that quietly stop working | lesson | intermediate |  | Estimates, QA sign-off, "done", gross margin, roadmap commitments and user trust: what each one becomes when the feature is probabilistic, with the replacement habit for each. | new |

**Chapter: The job and the journey** (`the-job`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `what-an-ai-pm-decides` | What an AI product manager actually decides | lesson | intermediate |  | The decisions that are yours and not engineering's; the three common shapes of the role (platform, applied, AI-first startup) and the skills each one leans on. | new |
| 5 | `idea-to-retirement` | The life of an AI feature, from idea to the day you switch it off | lesson | intermediate |  | Eight stages - opportunity, data check, build-or-buy, spec, eval, launch, monitor, retire - with the decision that ends each one, and a map of which module teaches it. | new |

**Chapter: Meet Pocketwise** (`meet-pocketwise`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `pocketwise-and-its-numbers` | Pocketwise: a million wallets, one team and no AI yet | lesson | intermediate |  | The fictional Indian personal-finance app, the six people you will argue with, the two features you will ship, and the analytics table, ticket sample, research notes, cost sheet and eval sheet every later module reuses. All figures clearly labelled illustrative. | new |

**Chapter: Apply it** (`foundations-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 7 | `case-the-forecast-that-missed-the-plan` | Case File: the forecast that missed by more than the plan allowed | lesson (Case File) | intermediate |  | A home-buying business shut down after a price model it depended on drifted, taking a large write-down with it; what the public filings and company statement say about betting the balance sheet on a prediction. Source type: company earnings release and press coverage. | new |
| 8 | `kit-ai-suitability-checklist` | PM Kit: the AI suitability checklist | task (PM Kit) | intermediate |  | A twelve-question checklist run against five Pocketwise ideas, scored and decided, plus a blank template. | new |
| 9 | `check-pm-foundations` | Check: what changes when the product thinks | quiz | intermediate |  | Seven scenario questions on probabilistic behaviour, the role, the stages and the Pocketwise setup. | new |
| 10 | `interview-pm-foundations` | Interview Questions: the AI PM role and what makes AI products different | lesson (Interview) | intermediate |  | Ten Q&A blocks: why AI PM, how you would explain a model to a CEO, what you would change about your old process, how you handle a feature that is right 88 per cent of the time. | new |

**PM Kit scenario (ours):** AI suitability checklist. A twelve-question checklist run against five Pocketwise ideas, scored and decided, plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-forecast-that-missed-the-plan` - A home-buying business shut down after a price model it depended on drifted, taking a large write-down with it; what the public filings and company statement say about betting the balance sheet on a prediction. Source type: company earnings release and press coverage.

**Totals:** 10 units (6 Lessons, 0 optional), about 1.7 h.

## How Models Work, for Decision Makers (`pm-model-lifecycle`)

Enough of the machinery to ask good questions, challenge an estimate and read an eval report - with no maths.

**Chapter: How machines learn** (`how-machines-learn`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `four-ways-a-machine-learns` | Four ways a machine learns, and the product each one suits | lesson | beginner |  | Supervised, unsupervised, semi-supervised and reinforcement learning, each with one Pocketwise example and the data bill it sends you. | new |
| 2 | `which-model-shape-fits-the-question` | Six model shapes and the questions they answer | lesson | intermediate |  | Regression, classification, clustering, recommendation, forecasting and anomaly detection, matched to the product question each one can actually answer. | new |

**Chapter: The neural turn** (`the-neural-turn`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `neural-networks-and-how-we-got-here` | Neural networks without the maths, and the three families worth naming | lesson | intermediate |  | What a layer does in plain words; convolutional, recurrent and transformer families, what each was built for, and the short history that explains why transformers took over. | new |
| 4 | `language-models-tokens-and-the-bill` | Tokens, context windows and why the invoice grows | lesson | intermediate |  | What a language model is doing when it answers, what a token is, what a context window limits, and the three levers that move cost per request. | new |
| 5 | `five-ways-to-point-a-model-at-your-problem` | Five ways to point a model at your problem | lesson | intermediate |  | Prompting, retrieval, fine-tuning, training from scratch and agents compared on cost, time, data needed and who owns the result - with the one Pocketwise question each would answer. | new |

**Chapter: Living with a model** (`living-with-a-model`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `wrong-in-predictable-ways` | Models are wrong in patterns, not at random | lesson | intermediate |  | Where errors cluster (rare categories, new merchants, edge users), why that is good news, and the explainability-versus-accuracy trade you will be asked to make. | new |
| 7 | `the-loop-from-training-to-drift` | The loop that never ends: train, evaluate, deploy, monitor, retrain | lesson | intermediate |  | The lifecycle as a PM owns it, what drift looks like in a spending tracker, and the three triggers that should start a retrain. | new |
| 8 | `deep-dive-a-classifier-in-twenty-lines` | Deep Dive: a classifier you can read in twenty lines | lesson | advanced | optional | Pure-Python nearest-neighbour over twelve labelled Pocketwise transactions, run offline with no installs, so supervised learning stops being abstract. | new |

**Chapter: Apply it** (`lifecycle-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 9 | `case-the-grading-model-that-predicted-the-centre` | Case File: the grading model that predicted the centre, not the candidate | lesson (Case File) | intermediate |  | A national grading model that standardised teacher-submitted grades against each school's historical results, withdrawn four days after results day; what it says about the unit of prediction and about testing fairness on the wrong axis. Source type: regulator's own published design documents, public statement and retrospective research report. Title and source changed from the outline's recruiting-model plan - see the module notes. | new |
| 10 | `kit-model-briefing-sheet` | PM Kit: the model briefing sheet | task (PM Kit) | intermediate |  | The one page you fill in with your data scientist before any model is built - question, label, data, baseline, error cost, retrain trigger - filled in for Pocketwise categorisation, plus a blank template. | new |
| 11 | `check-pm-model-lifecycle` | Check: reading a model like a decision maker | quiz | intermediate |  | Eight questions on learning types, model shapes, tokens and cost, adaptation routes, error patterns and drift. | new |
| 12 | `interview-pm-model-lifecycle` | Interview Questions: model judgement without the maths | lesson (Interview) | intermediate |  | Ten Q&A blocks: when would you fine-tune, what would you ask before approving a retrain, how do you explain a confidence score to a customer. | new |

**PM Kit scenario (ours):** model briefing sheet (course addition). The one page you fill in with your data scientist before any model is built - question, label, data, baseline, error cost, retrain trigger - filled in for Pocketwise categorisation, plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-grading-model-that-predicted-the-centre` - "Case File: the grading model that predicted the centre, not the candidate". A national grading model that standardised teacher-submitted grades against each school's historical results, withdrawn four days after results day; what it says about the unit of prediction and about testing fairness on the wrong axis. Source type: regulator's own published design documents, public statement and retrospective research report. Title and source changed from the outline's recruiting-model plan - see the module notes.

**Totals:** 12 units (8 Lessons, 1 optional), about 2.0 h.

## Spotting Problems Worth an AI Solution (`pm-opportunities`)

Where AI ideas actually come from, which capability fits which problem, and how to rank them honestly.

**Chapter: What AI can do** (`what-ai-can-do`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-capability-map` | Nine capabilities, and the problem shape each one fits | lesson | intermediate |  | Vision, language, speech, recommendation and personalisation, forecasting, anomaly detection, optimisation, robotics and rule-based expert systems: what each is good at, what it needs, and the Pocketwise problem it would fit. | new |
| 2 | `whole-platform-or-one-feature` | A feature that uses AI, or a product built on it | lesson | intermediate |  | Feature-level AI versus platform-level AI: the different bets, team sizes, moats and failure modes, and how to tell which one your idea really is. | new |

**Chapter: Finding the problem** (`finding-the-problem`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `mining-tickets-and-sessions-for-ideas` | Where AI ideas actually come from: tickets, sessions and the data you already have | lesson | intermediate |  | A repeatable sweep across support tickets, session recordings, research notes and product analytics that produces candidate problems rather than feature wishes. | new |
| 4 | `the-cases-where-a-rule-wins` | The cases where a rule, a form or a sort beats a model | lesson | intermediate |  | Six problem shapes that should never get a model, the cost of finding out late, and the question that settles it in one meeting. | new |

**Chapter: Choosing between them** (`choosing`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `scoring-value-feasibility-and-risk` | Scoring value, feasibility and risk without fooling yourself | lesson | intermediate |  | A three-axis score you can defend; small wins versus big bets and why your first AI feature should be boring; the assistive, automated and agentic ladder and what each rung costs in trust. | new |

**Chapter: Apply it** (`opportunities-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-the-face-matching-system-stopped` | Case File: the face-matching system a court order stopped for five years | lesson (Case File) | intermediate |  | A retailer deployed a face-matching capability to serve a wish, across hundreds of stores, and settled with a regulator on a five-year prohibition; what the filed documents say about choosing a capability without a defined input, an outcome record or a denominator. Source type: a regulator's complaint and a court's stipulated order. Title and source changed from the outline's newspaper-reported plan - see the module notes. | new |
| 7 | `kit-opportunity-scorecard` | PM Kit: the opportunity scorecard | task (PM Kit) | intermediate |  | Eight Pocketwise ideas scored on value, feasibility, risk and data readiness, ranked, with the two chosen and the six rejected in writing; plus a blank template. | new |
| 8 | `check-pm-opportunities` | Check: picking the right problem | quiz | intermediate |  | Seven questions matching problems to capabilities, spotting the ones that need a rule, and reading a scorecard. | new |
| 9 | `interview-pm-opportunities` | Interview Questions: finding and ranking AI opportunities | lesson (Interview) | intermediate |  | Ten Q&A blocks: how would you find the first AI feature for this app, how do you say no to the CEO's idea, when is AI the wrong tool. | new |

**PM Kit scenario (ours):** opportunity scorecard. Eight Pocketwise ideas scored on value, feasibility, risk and data readiness, ranked, with the two chosen and the six rejected in writing; plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-face-matching-system-stopped` - "Case File: the face-matching system a court order stopped for five years". A retailer deployed a face-matching capability to serve a wish, across hundreds of stores, and settled with a regulator on a five-year prohibition; what the filed documents say about choosing a capability without a defined input, an outcome record or a denominator. Source type: a regulator's complaint and a court's stipulated order. Title and source changed from the outline's newspaper-reported plan - see the module notes.

**Totals:** 9 units (5 Lessons, 0 optional), about 1.6 h.

## Data as a Product Input (`pm-data`)

Whether the data you have can carry the feature you want, who says what is correct, and what the law expects.

**Chapter: Do you actually have the data?** (`do-you-have-it`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `is-your-data-ready` | Five questions that decide whether your data can carry the feature | lesson | intermediate |  | Coverage, labels, freshness, consistency and permission, scored on a simple scale; and why a data moat is thinner than the pitch deck says once the model is a commodity. | new |
| 2 | `where-data-lives` | Where your data lives, in words a PM can use in a meeting | lesson | intermediate |  | Sources, pipelines, warehouse and lake explained through one Pocketwise transaction's journey, and the three questions that tell you whether a feature can reach the data it needs. | new |

**Chapter: Who decides what is correct** (`who-says-whats-right`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `who-decides-what-is-correct` | Labels, labellers and the arguments between them | lesson | intermediate |  | Writing labelling guidelines, measuring agreement between labellers, what to do when two experts disagree, and how in-product feedback becomes tomorrow's labels. | new |
| 4 | `consent-retention-and-the-law` | Consent, retention and the sentence in your privacy notice | lesson | intermediate |  | India's DPDP Act and the GDPR at the level a PM needs, with official sources; what consent for model training actually requires, and the four retention decisions you will be asked to sign. | new |

**Chapter: Apply it** (`data-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-database-access-never-checked` | Case File: the database access that was never checked | lesson (Case File) | intermediate |  | An organisation that granted a third party access to a 28-million-record database and did not check what the access was used for; what the regulator's published reprimand says about purpose, oversight and consent as a product input. Source type: published data-protection authority decision. Retitled and re-id-ed by the module 4 writer (facial recognition and the FTC are spent). | new |
| 6 | `kit-data-readiness-audit` | PM Kit: the data readiness audit | task (PM Kit) | intermediate |  | A filled-in audit of the Pocketwise transaction table and ticket sample - coverage, labels, freshness, consistency, permission - with a go/fix/stop verdict per feature, plus a blank template. | new |
| 7 | `check-pm-data` | Check: data as a product input | quiz | intermediate |  | Seven questions on readiness, pipelines, labelling quality and consent. | new |
| 8 | `interview-pm-data` | Interview Questions: data readiness and privacy | lesson (Interview) | intermediate |  | Ten Q&A blocks: how would you check whether we can build this, who labels, what would you tell legal, how do you get labels cheaply without cheating. | new |

**PM Kit scenario (ours):** data readiness audit. A filled-in audit of the Pocketwise transaction table and ticket sample - coverage, labels, freshness, consistency, permission - with a go/fix/stop verdict per feature, plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-database-access-never-checked` - An organisation that granted a third party access to a 28-million-record database and did not check what the access was used for; what the regulator's published reprimand says about purpose, oversight and consent as a product input. Source type: published data-protection authority decision.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Choosing Build, Buy or Fine-Tune (`pm-build-buy`)

The stack under your feature, the four routes to a model, and the decision you make jointly with engineering.

**Chapter: The stack under your feature** (`the-stack`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-stack-under-your-feature` | Everything between your user and the model, in one page | lesson | intermediate |  | Cloud infrastructure and platform services, model APIs, ML platforms, and the monitoring and operations tools; what each layer costs, who owns it, and which ones a PM must have an opinion about. | new |
| 2 | `four-roads-to-a-model` | Four roads to a model, and what each one buys you | lesson | intermediate |  | A hosted model API, an open-weights model you run, a fine-tune of either, or training your own: compared on time to first demo, cost curve, control, privacy and the day the vendor changes something. | new |

**Chapter: Choosing a partner you can leave** (`choosing-a-partner`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `evaluating-a-vendor` | Evaluating a vendor, and planning your exit on day one | lesson | intermediate |  | The questions that separate a demo from a dependency - data handling, versioning policy, deprecation notice, support, pricing changes - and what lock-in really costs when you try to leave. | new |
| 4 | `what-it-really-costs` | The three-year number, not the per-request one | lesson | intermediate |  | Total cost of ownership for an AI feature: inference, people, labelling, monitoring, incidents and the rebuild you will do in year two; how to build it with your engineering lead rather than at them. | new |

**Chapter: Apply it** (`build-buy-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-implemented-at-hundreds-measured-at-one` | Case File: implemented at hundreds of hospitals, measured at one | lesson (Case File) | intermediate |  | A proprietary clinical prediction model already deployed at hundreds of hospitals, measured externally at one of them against its own patients; what the published validation says about buying a number you cannot reproduce. Source type: peer-reviewed external validation study. | new |
| 6 | `kit-build-buy-matrix` | PM Kit: the build, buy or fine-tune matrix | task (PM Kit) | intermediate |  | The four routes scored for Pocketwise categorisation and again for Ask Pocketwise, showing how the same matrix gives two different answers; plus a blank template and the joint decision meeting agenda. | new |
| 7 | `check-pm-build-buy` | Check: build, buy or fine-tune | quiz | intermediate |  | Seven questions on stack layers, route trade-offs, vendor risk and total cost. | new |
| 8 | `interview-pm-build-buy` | Interview Questions: build versus buy for AI features | lesson (Interview) | intermediate |  | Ten Q&A blocks: when would you fine-tune rather than prompt, how do you evaluate a vendor, what is your exit plan, how do you cost a feature nobody has built yet. | new |

**PM Kit scenario (ours):** build/buy/fine-tune decision matrix. The four routes scored for Pocketwise categorisation and again for Ask Pocketwise, showing how the same matrix gives two different answers; plus a blank template and the joint decision meeting agenda. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-implemented-at-hundreds-measured-at-one` - A proprietary clinical prediction model already deployed at hundreds of hospitals, measured externally at one of them against its own patients; what the published validation says about buying a number you cannot reproduce. Source type: peer-reviewed external validation study. (Retitled and re-id-ed by the module 5 writer under rulings `case_file_titles_rule` and `case_file_ids_rule`; the planned subject could not be confirmed from a retrievable primary record.)

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Specs for Probabilistic Features (`pm-specs`)

How to write a requirement for a feature whose output you cannot predict, and have engineering, design and legal all sign it.

**Chapter: A different kind of document** (`a-different-document`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `specs-that-survive-a-model-swap` | A spec that still holds after the model is replaced | lesson | intermediate |  | What an AI PRD contains that a normal one does not, what it must stop containing, and the test: would this document still be correct if engineering swapped the model tomorrow? | new |
| 2 | `examples-are-the-specification` | When you cannot describe the output, show twenty of them | lesson | intermediate |  | Specifying behaviour with input/output example tables, including the awkward cases, and why the examples are the contract rather than the prose above them. | new |

**Chapter: Writing down what happens when it is wrong** (`when-it-goes-wrong`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `thresholds-and-what-happens-below-them` | Acceptance thresholds, and the fallback under each one | lesson | intermediate |  | Setting a number you would ship at, naming the failure modes before launch, and writing the fallback behaviour for each - including the fallback for "the model is unavailable". | new |
| 4 | `where-a-human-stays-in-the-loop` | Where a human stays in the loop, and what they are actually checking | lesson | intermediate |  | Review queues, confirmation steps, sampling and escalation as spec clauses rather than good intentions; plus the guardrail requirements that belong in the document. | new |

**Chapter: Apply it** (`specs-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-explanation-no-law-required` | Case File: the credit limit no law required anyone to explain | lesson (Case File) | intermediate |  | A financial regulator's published report on a card product: the statistical review found no discrimination, and what it did find was a six-month appeal window and an explanation path that stopped at refusals. Source type: published regulator report. | new |
| 6 | `kit-ai-feature-spec` | PM Kit: the AI feature spec for smart categorisation | task (PM Kit) | intermediate |  | A complete PRD for the Pocketwise categorisation feature - problem, behaviour examples, acceptance thresholds, failure modes and fallbacks, human review, guardrails, out of scope - plus a blank template. | new |
| 7 | `check-pm-specs` | Check: specifying a feature that guesses | quiz | intermediate |  | Seven questions on acceptance criteria, example tables, fallbacks and review clauses. | new |
| 8 | `interview-pm-specs` | Interview Questions: writing AI requirements | lesson (Interview) | intermediate |  | Ten Q&A blocks: write the acceptance criteria for this feature, what is your fallback, how do you handle "it depends" from engineering. | new |

**PM Kit scenario (ours):** AI feature spec (PRD) with acceptance criteria and failure handling. A complete PRD for the Pocketwise categorisation feature - problem, behaviour examples, acceptance thresholds, failure modes and fallbacks, human review, guardrails, out of scope - plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-explanation-no-law-required` - A financial regulator's published report on a card product: the statistical review found no discrimination, and what it did find was a six-month appeal window and an explanation path that stopped at refusals. Source type: published regulator report.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Designing for Uncertainty (`pm-ux`)

Interface decisions that keep users in control when the product is sometimes wrong.

**Chapter: Setting the frame** (`setting-the-frame`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `promising-only-what-the-model-can-keep` | Promise less in the copy and you can ship sooner | lesson | intermediate |  | Naming, microcopy, empty states and first-run framing that set an honest expectation; and the onboarding that teaches a user what the feature can and cannot do in under a minute. | new |
| 2 | `showing-the-working` | Confidence, sources, and when showing them makes things worse | lesson | intermediate |  | Ways to show how sure the product is - wording, ranges, citations, "I could not find this" - and the cases where a confidence number only transfers your problem to the user. | new |

**Chapter: When it is wrong in front of the user** (`when-it-is-wrong`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `making-it-easy-to-be-wrong` | Correction, undo, and turning both into training data | lesson | intermediate |  | Edit, undo, reject and re-ask patterns; capturing the correction as a signal without nagging; what a thumbs-down actually tells you and what it does not. | new |
| 4 | `when-chat-is-the-wrong-answer` | The cases where a chat box is the wrong interface | lesson | intermediate |  | Five alternatives - a button, a form, an inline suggestion, a background job, a notification - and the test for which one your feature wants. | new |

**Chapter: Apply it** (`ux-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-gap-between-invited-and-capable` | Case File: the gap between what the feature invited and what it could do | lesson (Case File) | intermediate |  | A driver-assistance feature recalled in over two million vehicles for a defect filed as insufficient controls rather than as a wrong output; what the filing and the regulator's investigation resumes say about an interface inviting more confidence than the system could support. Source type: manufacturer safety recall filing and regulator investigation resumes. | new |
| 6 | `kit-interaction-spec` | PM Kit: the AI interaction spec and copy sheet | task (PM Kit) | intermediate |  | Every state of Ask Pocketwise written out - confident answer, unsure answer, refusal, no data, outage - with the exact copy, the correction path and the feedback capture; plus a blank template. | new |
| 7 | `check-pm-ux` | Check: designing for uncertainty | quiz | intermediate |  | Seven questions on expectation setting, confidence display, correction patterns and interface choice. | new |
| 8 | `interview-pm-ux` | Interview Questions: AI interaction design | lesson (Interview) | intermediate |  | Ten Q&A blocks: how would you show the user this might be wrong, when is chat wrong, design the correction flow, what do you do with thumbs-down data. | new |

**PM Kit scenario (ours):** AI interaction spec and copy sheet (course addition). Every state of Ask Pocketwise written out - confident answer, unsure answer, refusal, no data, outage - with the exact copy, the correction path and the feedback capture; plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-gap-between-invited-and-capable` - A driver-assistance feature recalled in over two million vehicles for a defect filed as insufficient controls rather than as a wrong output; what the filing and the regulator's investigation resumes say about an interface inviting more confidence than the system could support. Source type: manufacturer safety recall filing and regulator investigation resumes.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Evals Are the PM's Job (`pm-evals`)

Measuring quality yourself, in a spreadsheet, for both a classifier and an assistant - and deciding what is good enough to ship.

**Chapter: The classic numbers, in plain words** (`the-classic-numbers`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-four-boxes` | The four boxes every quality argument comes back to | lesson | intermediate |  | True and false positives and negatives on the Pocketwise categorisation feature; accuracy, precision, recall and F1 derived from them with nothing but counting. | new |
| 2 | `choosing-the-metric-that-matches-the-cost` | Which number to argue from, and why accuracy is usually the wrong one | lesson | intermediate |  | Matching the metric to the cost of each error type; R-squared and average error for the spend-forecast feature; the class-imbalance trap in one table. | new |

**Chapter: Judging answers that have no single right answer** (`judging-open-answers`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `building-a-golden-set` | Building a golden set with people who know the answer | lesson | intermediate |  | Choosing 100 to 300 real cases, writing the expected answer with a domain expert, covering the awkward tail, and keeping the set honest over time. | new |
| 4 | `judging-answers-with-rubrics-and-judges` | Rubrics, human review and letting a model mark the homework | lesson | intermediate |  | A four-criterion rubric for Ask Pocketwise, how to run human review so two reviewers agree, and how an LLM judge works, where it is useful and where it quietly lies. | new |

**Chapter: Good enough to ship** (`good-enough`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `offline-online-and-good-enough` | Offline scores, online reality, and the bar you ship at | lesson | intermediate |  | Why an offline score always flatters you, which online signals confirm it, and how to set and defend a ship bar before you see the result. | new |
| 6 | `deep-dive-precision-and-recall-in-a-spreadsheet` | Deep Dive: precision, recall and reviewer agreement in a spreadsheet | lesson | intermediate | optional | The exact formulas - COUNTIFS for the four boxes, a percentage-agreement column, a weighted rubric score - over a 40-row sample. No code, no installs. | new |

**Chapter: Apply it** (`evals-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 7 | `case-the-alert-that-looked-good-until-measured` | Case File: the scores that looked better before anyone else measured them | lesson (Case File) | intermediate |  | A widely deployed clinical prediction tool whose independent external validation found far weaker performance than the vendor reported; what it says about trusting a supplier's own numbers. Source type: peer-reviewed journal study. | new |
| 8 | `kit-eval-rubric-and-golden-set` | PM Kit: the eval rubric and golden-set sheet | task (PM Kit) | intermediate |  | A 40-row Pocketwise golden set with expected answers, a four-criterion rubric with scoring guidance, the computed scores and the ship decision; plus blank templates for both. | new |
| 9 | `check-pm-evals` | Check: measuring quality yourself | quiz | intermediate |  | Eight questions on the four boxes, metric choice, golden sets, rubrics, judges and ship bars. | new |
| 10 | `interview-pm-evals` | Interview Questions: evaluation and quality bars | lesson (Interview) | intermediate |  | Twelve Q&A blocks: precision or recall for this feature, how would you build a golden set, how do you know it is good enough, how do you evaluate an assistant. | new |

**PM Kit scenario (ours):** eval rubric and golden-set sheet. A 40-row Pocketwise golden set with expected answers, a four-criterion rubric with scoring guidance, the computed scores and the ship decision; plus blank templates for both. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-alert-that-looked-good-until-measured` - A widely deployed clinical prediction tool whose independent external validation found far weaker performance than the vendor reported; what it says about trusting a supplier's own numbers. Source type: peer-reviewed journal study.

**Totals:** 10 units (6 Lessons, 1 optional), about 1.7 h.

## Shipping, Rollouts and Experiments (`pm-launch`)

Getting a probabilistic feature in front of real users without betting the product on it.

**Chapter: Letting users in** (`letting-users-in`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `four-ways-to-let-users-in` | Shadow, canary, staged and flagged: four ways to let users in | lesson | intermediate |  | What each release shape protects you from, what it costs, and the order to use them in for Pocketwise categorisation. | new |
| 2 | `ab-tests-when-the-treatment-drifts` | A/B tests when the treatment changes under you | lesson | intermediate |  | Running an experiment on a feature whose behaviour moves: what to randomise, how long to run, novelty and learning effects, and the five ways AI A/B tests mislead. | new |

**Chapter: After the launch** (`after-launch`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `watching-a-model-in-production` | The dashboard you check on a Monday morning | lesson | intermediate |  | Monitoring for PMs: quality, cost, latency, coverage, fallback rate and complaint rate; consistency checks; how to troubleshoot with engineering without guessing. | new |
| 4 | `incidents-and-model-updates` | The Tuesday it goes wrong, and the Thursday you change the model | lesson | intermediate |  | An incident path for AI features - detect, contain, communicate, fix, review - and the gate that stops a model or prompt change shipping without a regression run. | new |

**Chapter: Apply it** (`launch-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-assistant-taken-offline-in-a-day` | Case File: the chatbot attacked in its first day online | lesson (Case File) | intermediate |  | A public assistant withdrawn hours after release once real users found its weakness; what the company post-mortem says about launching wide with no staged rollout. Source type: company blog post and press coverage. | new |
| 6 | `kit-launch-and-rollout-plan` | PM Kit: the launch and rollout plan | task (PM Kit) | intermediate |  | The full plan for shipping Pocketwise categorisation - shadow week, 1/10/50/100 per cent gates with entry and exit criteria, kill switch, comms, on-call - plus a blank template. | new |
| 7 | `check-pm-launch` | Check: shipping and rolling out | quiz | intermediate |  | Seven questions on release shapes, experiment pitfalls, monitoring and incident handling. | new |
| 8 | `interview-pm-launch` | Interview Questions: launching AI features | lesson (Interview) | intermediate |  | Ten Q&A blocks: how would you roll this out, what is your kill switch, the model changed and quality dropped - what now, how do you A/B test an assistant. | new |

**PM Kit scenario (ours):** launch and rollout plan. The full plan for shipping Pocketwise categorisation - shadow week, 1/10/50/100 per cent gates with entry and exit criteria, kill switch, comms, on-call - plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-assistant-taken-offline-in-a-day` - A public assistant withdrawn hours after release once real users found its weakness; what the company post-mortem says about launching wide with no staged rollout. Source type: company blog post and press coverage.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Measuring Value and Growth (`pm-metrics-growth`)

Proving the feature was worth building, and growing it without the vanity numbers.

**Chapter: The numbers that matter** (`the-numbers-that-matter`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-metric-tree` | One north star, four KPIs, three guardrails | lesson | intermediate |  | Building a metric tree for an AI feature, with the value metric at the top and the guardrails that stop you winning the wrong way. | new |
| 2 | `adoption-retention-and-trust` | Adoption, retention and trust - and the numbers that only look like progress | lesson | intermediate |  | The three families that matter for AI features, how to measure trust without a survey, and six vanity metrics to refuse out loud. | new |
| 3 | `proving-it-was-you` | Proving the feature caused it | lesson | intermediate |  | Attributing impact when everything moved at once: holdouts, difference-in-differences in plain words, benchmarking against your own baseline, and what to say when you genuinely cannot attribute. | new |

**Chapter: Growing it** (`growing-it`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `okrs-and-growth-loops` | OKRs that survive a model change, and loops that run on AI | lesson | intermediate |  | Writing outcome OKRs that a model swap does not invalidate; product-led growth and the three growth loops an AI feature can power, with the one Pocketwise should try. | new |
| 5 | `the-measurement-stack-and-its-bill` | The measurement stack, and what it costs before you have measured anything | lesson | intermediate |  | Product analytics, experimentation, customer data and engagement platforms, and the warehouse: what each is for, which you can skip at your size, and the bill at a million users. | new |

**Chapter: Apply it** (`metrics-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-the-growth-metric-that-turned-overnight` | Case File: the new-customer growth that changed after March | lesson (Case File) | intermediate |  | A listed education company whose growth reversed after a free assistant reached its users, disclosed on its own earnings call; what it says about benchmarking against a world that moved. Source type: company earnings call and filings. | new |
| 7 | `kit-experiment-design` | PM Kit: the experiment design | task (PM Kit) | intermediate |  | A complete experiment plan for the Pocketwise insights feature - hypothesis, unit, metric, guardrails, sample size reasoning, duration, decision rule written before the data - plus a blank template. | new |
| 8 | `check-pm-metrics-growth` | Check: measuring value and growth | quiz | intermediate |  | Eight questions on metric trees, attribution, OKRs, loops and stack cost. | new |
| 9 | `interview-pm-metrics-growth` | Interview Questions: metrics for AI products | lesson (Interview) | intermediate |  | Twelve Q&A blocks: what is your north star for this, how do you measure trust, the metric went up but support tickets did too, how do you know it was the model. | new |

**PM Kit scenario (ours):** experiment design. A complete experiment plan for the Pocketwise insights feature - hypothesis, unit, metric, guardrails, sample size reasoning, duration, decision rule written before the data - plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-growth-metric-that-turned-overnight` - A listed education company whose growth reversed after a free assistant reached its users, disclosed on its own earnings call; what it says about benchmarking against a world that moved. Source type: company earnings call and filings.

**Totals:** 9 units (5 Lessons, 0 optional), about 1.6 h.

## Pricing and Unit Economics of AI (`pm-go-to-market`)

What an answer costs, what to charge for it, and how to sell it without overclaiming.

**Chapter: The economics of an answer** (`the-economics`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `what-one-answer-costs` | What one answer costs, and what that does to your margin | lesson | intermediate |  | Building cost per request from tokens, retries, retrieval and review; gross margin when the cost of goods moves with usage; and profitability planning when quality is uncertain. | new |
| 2 | `four-ways-to-charge` | Seats, usage, outcomes or bundled: four ways to charge for AI | lesson | intermediate |  | Each pricing model with the margin risk it carries, the customer behaviour it creates, and the one that fits a consumer app with a per-request cost. | new |
| 3 | `deep-dive-the-cost-model-in-a-spreadsheet` | Deep Dive: the cost and margin model in a spreadsheet | lesson | intermediate | optional | Formulas for tokens per request, cost per active user per month, contribution margin and the break-even price, over the Pocketwise cost sheet. No code. | new |

**Chapter: Taking it to market** (`taking-it-to-market`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `selling-to-a-company-versus-a-person` | Selling to a company and selling to a person are different jobs | lesson | intermediate |  | B2B and B2C go-to-market for AI features compared on buyer, proof, sales cycle, security review and support; what a PM owns in each. | new |
| 5 | `crowded-market-or-empty-one` | A crowded market, an empty one, and saying only what is true | lesson | intermediate |  | Competitive analysis and positioning when everyone ships the same model; why an empty market is often empty for a reason; and the line between a confident claim and AI washing, with what regulators have actually acted on. | new |

**Chapter: Apply it** (`gtm-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-the-robot-lawyer-and-the-regulator` | Case File: the "robot lawyer" and the regulator | lesson (Case File) | intermediate |  | A consumer AI service that settled with a regulator over what it claimed its product could do; what the published complaint and order say about marketing copy as a product risk. Source type: regulator press release and settlement order. | new |
| 7 | `kit-unit-economics-and-pricing` | PM Kit: the unit economics and pricing sheet | task (PM Kit) | intermediate |  | Pocketwise cost per answer, cost per active user, contribution margin at three usage levels, and a priced recommendation with the free-tier limit; plus a blank template. | new |
| 8 | `check-pm-go-to-market` | Check: pricing and economics | quiz | intermediate |  | Seven questions on cost per request, pricing models, positioning and honest claims. | new |
| 9 | `interview-pm-go-to-market` | Interview Questions: AI pricing and go-to-market | lesson (Interview) | intermediate |  | Ten Q&A blocks: how would you price this, the feature is margin-negative - what do you do, how do you position against a competitor with the same model. | new |

**PM Kit scenario (ours):** unit economics and pricing sheet. Pocketwise cost per answer, cost per active user, contribution margin at three usage levels, and a priced recommendation with the free-tier limit; plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-robot-lawyer-and-the-regulator` - A consumer AI service that settled with a regulator over what it claimed its product could do; what the published complaint and order say about marketing copy as a product risk. Source type: regulator press release and settlement order.

**Totals:** 9 units (5 Lessons, 1 optional), about 1.6 h.

## Trust, Risk and Regulation (`pm-trust-risk`)

Turning responsible-AI principles into work items, and knowing which rules apply before legal tells you.

**Chapter: Doing it, not saying it** (`doing-it-not-saying-it`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `responsible-ai-as-a-work-item` | Responsible AI, as tickets rather than principles | lesson | intermediate |  | Turning four common principles into things that appear in a sprint: a check, an owner, a document, a test; and what to drop when the principle cannot be made concrete. | new |
| 2 | `checking-for-bias-without-a-data-science-degree` | Checking for bias with a spreadsheet and a question | lesson | intermediate |  | Choosing the groups to compare, slicing your eval results by them, reading the gap, and the three fixes available to a PM when a gap appears. | new |

**Chapter: Reviews and rules** (`reviews-and-rules`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `safety-reviews-in-a-regulated-domain` | The safety review before you ship, and what changes when money or health is involved | lesson | intermediate |  | A workable red-team and safety-review agenda; the extra constraints in finance and health; why Ask Pocketwise must not give regulated financial advice, and how to work with legal and compliance so the review is not a surprise. | new |
| 4 | `what-the-rules-ask-of-you` | What the rules actually ask a product team to do | lesson | intermediate |  | The EU AI Act risk tiers and India's current approach at a high level, with the official sources to read; the obligations that land on a PM; and the standing instruction to involve legal for any real decision. | new |

**Chapter: Apply it** (`risk-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-risk-flag-that-used-nationality` | Case File: the risk flag that used nationality | lesson (Case File) | intermediate |  | A tax authority used nationality as an indicator in a benefits risk-classification model; what the data protection regulator's report and fine decision found, and what a PM risk register would have caught. Source type: data protection authority report and fine decision (replaced the planned subject, already spent by module 6). | new |
| 6 | `kit-risk-register-and-model-card` | PM Kit: the risk register and model card | task (PM Kit) | intermediate |  | A filled risk register for Ask Pocketwise with likelihood, impact, owner and mitigation, and a one-page model card covering intended use, limits, data and evaluation; plus blank templates. | new |
| 7 | `check-pm-trust-risk` | Check: trust, risk and regulation | quiz | intermediate |  | Seven questions on bias checks, safety reviews, regulated domains and obligations. | new |
| 8 | `interview-pm-trust-risk` | Interview Questions: responsible AI in practice | lesson (Interview) | intermediate |  | Ten Q&A blocks: how would you check this for bias, what goes in a model card, legal says no - what now, how do you handle a regulated domain. | new |

**PM Kit scenario (ours):** risk register and model card. A filled risk register for Ask Pocketwise with likelihood, impact, owner and mitigation, and a one-page model card covering intended use, limits, data and evaluation; plus blank templates. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-risk-flag-that-used-nationality` - A tax authority used nationality as an indicator in a benefits risk-classification model; what the data protection regulator's report and fine decision found, and what a PM risk register would have caught. Source type: data protection authority report and fine decision (replaced the planned subject, already spent by module 6).

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Leading AI Teams and Stakeholders (`pm-ai-native`)

Who you need, how to estimate work that might not work, and how to keep executives calm.

**Chapter: The team** (`the-team`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `who-you-need-and-when` | Who you need, in what order, and who you do not yet | lesson | intermediate |  | Data scientist, ML engineer, data engineer, AI engineer, designer and domain expert: what each actually does, the three team shapes, the hiring order for a first AI feature, and how to grow people already inside. | new |
| 2 | `estimating-work-that-might-not-work` | Estimating work that might not work | lesson | intermediate |  | Asking a data scientist a question they can answer; spikes, time-boxes and decision gates instead of dates; and the two-week experiment that replaces a six-week estimate. | new |

**Chapter: The stakeholders** (`the-stakeholders`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `one-page-for-the-executive` | One page for the executive, and the hype that arrives with it | lesson | intermediate |  | The update format that survives a board meeting; how to present uncertainty without losing funding; and how to answer "why can we not just use the new model everyone is posting about". | new |
| 4 | `your-own-tools-and-your-own-network` | Using AI in your own work, and learning from people who do this job | lesson | intermediate |  | Where AI tools genuinely help a PM (research synthesis, first-draft specs, eval labelling) and where they waste your week; plus a realistic routine for learning from peers and being known for something. | new |

**Chapter: Apply it** (`teams-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-launch-that-left-disclosure-for-later` | Case File: the launch posts that left disclosure for later | lesson (Case File) | intermediate |  | A famous assistant demo that drew immediate criticism and led the company to commit publicly to disclosure; what it says about what a launch demo promises on your behalf. Source type: conference keynote, company statements and press coverage. | new |
| 6 | `kit-stakeholder-and-team-plan` | PM Kit: the stakeholder and team plan | task (PM Kit) | intermediate |  | The Pocketwise stakeholder map with what each person needs and fears, the escalation path, the team plan for the next two quarters, and the weekly update template; plus blanks. | new |
| 7 | `check-pm-ai-native` | Check: teams and stakeholders | quiz | intermediate |  | Seven questions on roles, estimation, executive communication and hype management. | new |
| 8 | `interview-pm-ai-native` | Interview Questions: leading AI teams | lesson (Interview) | intermediate |  | Ten Q&A blocks: who would you hire first, how do you estimate an AI project, the CEO wants it in six weeks, how do you work with a data scientist who disagrees. | new |

**PM Kit scenario (ours):** stakeholder and team plan. The Pocketwise stakeholder map with what each person needs and fears, the escalation path, the team plan for the next two quarters, and the weekly update template; plus blanks. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-launch-that-left-disclosure-for-later` - A famous assistant demo that drew immediate criticism and led the company to commit publicly to disclosure; what it says about what a launch demo promises on your behalf. Source type: conference keynote, company statements and press coverage.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Bringing AI into an Established Product (`pm-evolving`)

Adding AI to a product and an organisation that have done fine without it.

**Chapter: The first one** (`the-first-one`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-first-ai-feature-in-a-product-that-works` | Adding AI to a product that already works | lesson | intermediate |  | Choosing a first feature that cannot damage the core job, the sequencing that buys you permission for the second, and the three mistakes that make a company swear off AI for a year. | new |
| 2 | `who-drives-it-and-who-it-disrupts` | Who drives it inside the company, and whose job it changes | lesson | intermediate |  | Adoption teams, internal champions, consultants and vendors - who to use for what; and honest change management for the people whose work the feature absorbs. | new |

**Chapter: Choosing and shaping the programme** (`choosing-and-shaping`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `ranking-the-shortlist` | Ranking the shortlist: value, effort, customer impact - and the flags | lesson | intermediate |  | A ranking you can show a steering committee, read alongside the competitive landscape; plus the red flags that should stop a project and the green flags worth doubling. | new |
| 4 | `the-same-model-in-six-industries` | The same model in six industries, and the customer groups inside each | lesson | intermediate |  | What changes across finance, healthcare, retail and goods, government, security and social-impact work - data, approval, error cost, buyer - and how to customise one product for several verticals and customer groups without forking it. | new |

**Chapter: Apply it** (`evolving-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-parcel-firm-that-disabled-its-chatbots-ai-element` | Case File: the parcel firm that switched off its chatbot's AI element | lesson (Case File) | intermediate |  | A delivery company that disabled its customer assistant within a day after a customer made it misbehave publicly; what it says about bolting an assistant onto an existing support flow. Source type: press coverage and company statement. | new |
| 6 | `kit-ai-roadmap` | PM Kit: the AI roadmap | task (PM Kit) | intermediate |  | A four-quarter Pocketwise AI roadmap with outcomes rather than model versions, dependencies, decision gates, and what is deliberately not on it; plus a blank template. | new |
| 7 | `check-pm-evolving` | Check: bringing AI into an established product | quiz | intermediate |  | Seven questions on sequencing, change management, ranking and vertical differences. | new |
| 8 | `interview-pm-evolving` | Interview Questions: giving a grown-up product its first model | lesson (Interview) | intermediate |  | Ten Q&A blocks: where would you start in this product, how do you get a sceptical org to try it, how do you build an AI roadmap, what would make you stop. | new |

**PM Kit scenario (ours):** AI roadmap. A four-quarter Pocketwise AI roadmap with outcomes rather than model versions, dependencies, decision gates, and what is deliberately not on it; plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-parcel-firm-that-disabled-its-chatbots-ai-element` - A delivery company that disabled its customer assistant within a day after a customer made it misbehave publicly; what it says about bolting an assistant onto an existing support flow. Source type: press coverage and company statement.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## Agents and the Next Wave of Products (`pm-agents`)

What an agent can really do, how much autonomy to give it, and how to read the next wave without chasing it.

**Chapter: Agents, today** (`agents-today`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `what-an-agent-can-actually-do-today` | What an agent can actually do today, and what it cannot | lesson | intermediate |  | Tools, memory and multi-step work explained without jargon; the four failure modes that show up in every agent pilot; and the honest success rate to plan around. Depth on building them belongs to the Agentic AI Engineer course. | new |
| 2 | `the-autonomy-dial` | The autonomy dial, and the rung your product has earned | lesson | intermediate |  | Five rungs from suggestion to unattended action, what each demands in eval, logging, reversibility and consent, and the test for whether an agent is worth it at all. | new |

**Chapter: What is arriving, and what is noise** (`whats-next`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `what-is-arriving-next` | Multimodal, on-device, creative and autonomous: what is arriving next | lesson | intermediate |  | Four directions that will change product choices, what each one makes newly possible and newly expensive, and the question to ask before building on any of them. | new |
| 4 | `reading-the-hype-curve` | Reading adoption numbers and trend reports critically | lesson | intermediate |  | Who published it, who paid for it, what was measured, who answered; plus a half-hour-a-week routine for staying current that does not involve a feed. | new |

**Chapter: Apply it** (`agents-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-the-driverless-permits-a-regulator-suspended` | Case File: the driverless permits a regulator suspended | lesson (Case File) | intermediate |  | An autonomous service suspended by its regulator after an incident and what followed about disclosure; what it says about autonomy without a reporting path. Source type: state regulator order and company statements. | new |
| 6 | `kit-agent-go-no-go-memo` | PM Kit: the agent go/no-go memo | task (PM Kit) | intermediate |  | The decision memo on the Pocketwise bill-payment agent - what it would do, the autonomy rung, the eval it would have to pass, the money at risk, the reversal path, and a recommendation with conditions; plus a blank template. | new |
| 7 | `check-pm-agents` | Check: agents and what comes next | quiz | intermediate |  | Seven questions on agent limits, autonomy rungs, emerging areas and reading trend data. | new |
| 8 | `interview-pm-agents` | Interview Questions: agents and emerging AI products | lesson (Interview) | intermediate |  | Ten Q&A blocks: would you build an agent for this, how much autonomy, what would make you stop it, how do you stay current. | new |

**PM Kit scenario (ours):** agent go/no-go memo. The decision memo on the Pocketwise bill-payment agent - what it would do, the autonomy rung, the eval it would have to pass, the money at risk, the reversal path, and a recommendation with conditions; plus a blank template. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** `case-the-driverless-permits-a-regulator-suspended` - An autonomous service suspended by its regulator after an incident and what followed about disclosure; what it says about autonomy without a reporting path. Source type: state regulator order and company statements.

**Totals:** 8 units (4 Lessons, 0 optional), about 1.4 h.

## AI PM Interviews (`pm-interviews`)

Every round of an AI product manager loop, with worked answers and practice sets.

**Chapter: The loop** (`the-loop`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-shape-of-an-ai-pm-loop` | The six rounds, and what each interviewer is actually testing | lesson | intermediate |  | Product sense, AI judgement, metrics, execution, strategy and behavioural: the signal each round looks for and the mistake that fails it. | new |

**Chapter: Worked rounds** (`worked-rounds`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 2 | `answering-a-product-sense-question-about-ai` | A product sense question, answered out loud | lesson | intermediate |  | A full worked answer to "design an AI feature for a bank app", with the structure, the moment to mention evals, and the weaker answer alongside for comparison. | new |
| 3 | `the-ai-judgement-round` | The AI judgement round, answered out loud | lesson | intermediate |  | A worked answer to "how would you know this is good enough to ship", showing feasibility, data, eval and risk thinking at the depth an interviewer wants. | new |
| 4 | `metrics-and-execution-rounds` | The metrics and execution rounds, answered out loud | lesson | intermediate |  | A worked answer to a metric-definition question and to a "it launched and quality dropped" execution question, with the trade-offs said aloud. | new |

**Chapter: Apply it** (`interviews-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `kit-interview-prep-pack` | PM Kit: the story bank and four-week practice plan | task (PM Kit) | intermediate |  | Eight story slots filled from the course work, a one-page answer skeleton per round, and a four-week practice schedule; plus blank templates. | new |
| 6 | `check-pm-interviews` | Check: reading an interview question correctly | quiz | intermediate |  | Seven questions on what each round tests and which structure to reach for. | new |
| 7 | `interview-pm-full-loop` | Interview Questions: a full AI PM loop | lesson (Interview) | intermediate |  | Twelve Q&A blocks spanning all six rounds, usable as a mock loop in one sitting. | new |

**PM Kit scenario (ours):** interview prep pack (course addition). Eight story slots filled from the course work, a one-page answer skeleton per round, and a four-week practice schedule; plus blank templates. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** none (brief, section 2: modules 0, 16 and 17 need no Case File).

**Totals:** 7 units (4 Lessons, 0 optional), about 1.3 h.

## Capstone: Launch Plan for a Real Feature (`pm-capstone`)

Assemble everything into one launch pack for Ask Pocketwise, and make it presentable.

**Chapter: The brief** (`the-brief`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `the-capstone-brief` | The brief: one feature, one pack, one decision meeting | lesson | advanced |  | What Ask Pocketwise must do at launch, the constraints carried over from modules 4, 8 and 12, and exactly what the pack has to contain. | new |
| 2 | `assembling-the-pack` | Assembling twelve artefacts into one argument | lesson | advanced |  | How the opportunity scorecard, spec, eval results, launch plan, economics, risk register and roadmap fit together, what to cut, and the order a reader needs them in. | new |

**Chapter: Presenting it** (`presenting-it`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `presenting-it-and-putting-it-in-a-portfolio` | The six-minute version, and the portfolio write-up | lesson | intermediate |  | How to present the pack to a sceptical leadership team, what to lead with, and how to turn it into a portfolio piece a hiring manager will read to the end. | new |

**Chapter: Deliver** (`capstone-deliver`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `capstone-ask-pocketwise-pack` | Capstone: the Ask Pocketwise launch pack | task (Capstone) | advanced |  | Produce the full pack - opportunity, spec with acceptance criteria, 40-case eval with results and a ship decision, rollout plan, unit economics, risk register and model card, four-quarter roadmap, and a one-page recommendation - using only the templates from this course. | new |
| 5 | `check-pm-capstone` | Check: the whole course | quiz | advanced |  | Eight questions spanning opportunity, data, specs, evals, launch, economics and risk. | new |
| 6 | `interview-pm-capstone` | Interview Questions: presenting an AI product case study | lesson (Interview) | intermediate |  | Ten Q&A blocks on walking an interviewer through the pack: the decision, the trade-off, the number you would defend, what you would do differently. | new |

**PM Kit scenario (ours):** the complete Ask Pocketwise launch pack (the capstone task). Produce the full pack - opportunity, spec with acceptance criteria, 40-case eval with results and a ship decision, rollout plan, unit economics, risk register and model card, four-quarter roadmap, and a one-page recommendation - using only the templates from this course. Learners get the filled-in Pocketwise version and a blank template they can take to their own product.

**Case File:** none (brief, section 2: modules 0, 16 and 17 need no Case File).

**Totals:** 6 units (3 Lessons, 0 optional), about 3.7 h.

