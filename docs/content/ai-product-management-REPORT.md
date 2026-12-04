# AI Product Management - final report

Course `ai-product-management`: 18 modules (placement + 17), 145 units (142 required + 3 optional Deep Dives),
15 Case Files, 16 PM Kits plus the capstone pack, 18 quizzes. Generated 4 Dec 2026 at the close of the pipeline.

## 1. Module status

Modules 1-7 were written and independently reviewed. Under owner ruling `owner_skip_review`, modules from
`pm-evals` onward (and placement) were written and self-checked (quiz key scored 8/8 over HTTP, originality
clean, npm test green) but **not independently reviewed** - except `pm-trust-risk`, whose independent review had
already run (see its review notes). The table reads each module's status from the state file. The closing whole-course check was light and mechanical
(see `ai-product-management-course-review-notes.md`).

| Module | Title | Units | Status |
|---|---|---|---|
| pm-placement | Where Do You Stand? | 1 | written, UNREVIEWED (owner_skip_review) |
| pm-foundations | What Changes When the Product Thinks | 10 | reviewed (writer + independent reviewer) |
| pm-model-lifecycle | How Models Work, for Decision Makers | 12 | reviewed (writer + independent reviewer) |
| pm-opportunities | Spotting Problems Worth an AI Solution | 9 | reviewed (writer + independent reviewer) |
| pm-data | Data as a Product Input | 8 | reviewed (writer + independent reviewer) |
| pm-build-buy | Choosing Build, Buy or Fine-Tune | 8 | reviewed (writer + independent reviewer) |
| pm-specs | Specs for Probabilistic Features | 8 | reviewed (writer + independent reviewer) |
| pm-ux | Designing for Uncertainty | 8 | reviewed (writer + independent reviewer) |
| pm-evals | Evals Are the PM's Job | 10 | written, UNREVIEWED (owner_skip_review) |
| pm-launch | Shipping, Rollouts and Experiments | 8 | written, UNREVIEWED (owner_skip_review) |
| pm-metrics-growth | Measuring Value and Growth | 9 | written, UNREVIEWED (owner_skip_review) |
| pm-go-to-market | Pricing and Unit Economics of AI | 9 | written, UNREVIEWED (owner_skip_review) |
| pm-trust-risk | Trust, Risk and Regulation | 8 | reviewed (writer + independent reviewer) |
| pm-ai-native | Leading AI Teams and Stakeholders | 8 | written, UNREVIEWED (owner_skip_review) |
| pm-evolving | Bringing AI into an Established Product | 8 | written, UNREVIEWED (owner_skip_review) |
| pm-agents | Agents and the Next Wave of Products | 8 | written, UNREVIEWED (owner_skip_review) |
| pm-interviews | AI PM Interviews | 7 | written, UNREVIEWED (owner_skip_review) |
| pm-capstone | Capstone: Launch Plan for a Real Feature | 6 | written, UNREVIEWED (owner_skip_review) |

## 2. What this course has that the reference lacks

- **One running product, end to end.** Every module works on Pocketwise, a personal-finance app with a million
  users, with five canon tables (analytics, tickets, cost, eval sheet, labelling agreement) that every later number
  cites by row. The reference has no shared case.
- **Evaluation a PM can do in a spreadsheet.** Precision, recall, confusion matrices, a 40-row golden set (G01-G40),
  rubrics and LLM judges, all with percentages-only maths; the capstone reuses that same golden set.
- **Fifteen sourced Case Files** built on regulator filings, court/agency orders, peer-reviewed studies and company
  filings, each verified against its source (section 4), with myth-debunking titles avoided.
- **Sixteen PM Kits** - fill-in artefacts (spec, interaction spec, eval sheet, rollout plan, experiment design,
  unit-economics sheet, risk register and model card, roadmap, agent go/no-go memo, interview prep pack) that
  assemble into the capstone pack.
- **Unit economics derived, not asserted** (cost per answer, free-tier caps, break-even per paid seat) from canon.
- **Open decisions kept open.** Consent for training on corrections stays scoped and conditional; Ask Pocketwise
  stays at "no road, this quarter" - the course teaches deciding under unresolved conditions instead of a tidy ending.
- **Good/bad comparisons, dialogues with real pushback and a decision card in every lesson**; a placement check that
  routes learners into modules 1-6; an interview module with answers worked out loud; optional runnable stdlib-only
  Deep Dives.
- **Current material the reference predates or lacks:** agents and autonomy levels, model-swap-proof specs,
  disclosure of AI agents, India's DPDP Act 2023 alongside GDPR and the EU AI Act.

## 3. Originality check output

```
> node scripts/check-originality.js --fuzzy "<ref A curriculum.json>" "<ref B reference-b-agentic.json>" "<ref C reference-c-fde.json>" ai-product-management
No matching titles.
```

Reference paths are those in `AIPM_COURSE_PIPELINE.md` (folder `fetch course` on the owner's desktop); no
reference file was copied into the repo.

## 4. Case Files and their sources

| Module | Lesson id | Title | Source |
|---|---|---|---|
| pm-foundations | `case-the-forecast-that-missed-the-plan` | the forecast that missed by more than the plan allowed | Zillow Offers: SEC EDGAR 8-K 0001617640-21-000085 with Exhibits 99.1/99.3 (Nov 2021) and the FY2018 10-K risk factor. |
| pm-model-lifecycle | `case-the-grading-model-that-predicted-the-centre` | the grading model that predicted the centre, not the candidate | Ofqual summer 2020 A level standardisation: three GOV.UK primary documents (Ofqual technical report and statements). |
| pm-opportunities | `case-the-face-matching-system-stopped` | the face-matching system a court order stopped for five years | FTC v. Rite Aid: complaint 19 Dec 2023 and stipulated order 23 Feb 2024 (ftc.gov). |
| pm-data | `case-the-database-access-never-checked` | the database access that was never checked | ICO reprimand to the UK Department for Education, 2 Nov 2022, ref INV/0538/2020, plus ICO Annual Report 2022/23. |
| pm-build-buy | `case-implemented-at-hundreds-measured-at-one` | implemented at hundreds of hospitals, measured at one | Wong et al., "External Validation of a Widely Implemented Proprietary Sepsis Prediction Model", JAMA Internal Medicine 2021;181(8):1065-1070. |
| pm-specs | `case-the-explanation-no-law-required` | the credit limit no law required anyone to explain | NY State Department of Financial Services, Report on Apple Card Investigation, March 2021. |
| pm-ux | `case-the-gap-between-invited-and-capable` | the gap between what the feature invited and what it could do | Tesla Part 573 Safety Recall Report 23V-838 (12 Dec 2023); NHTSA ODI resumes EA22-002 (closed 25 Apr 2024) and RQ24-009 (opened 25 Apr 2024). |
| pm-evals | `case-the-alert-that-looked-good-until-measured` | the scores that looked better before anyone else measured them | Wynants et al., covid-PRECISE living systematic review, BMJ 2020;369:m1328. |
| pm-launch | `case-the-assistant-taken-offline-in-a-day` | the chatbot attacked in its first day online | Microsoft Tay: Official Microsoft Blog, "Learning from Tay's introduction" (Peter Lee, 25 Mar 2016) - sole source. |
| pm-metrics-growth | `case-the-growth-metric-that-turned-overnight` | the new-customer growth that changed after March | Chegg, Inc. Q1 2023: SEC Form 8-K, 1 May 2023 (0001364954-23-000067), Exhibit 99.01. |
| pm-go-to-market | `case-the-robot-lawyer-and-the-regulator` | the "robot lawyer" and the regulator | DoNotPay, Inc. / US FTC File No. 232-3042: complaint, Decision and Order, releases 25 Sep 2024 and 11 Feb 2025. |
| pm-trust-risk | `case-the-risk-flag-that-used-nationality` | the risk flag that used nationality | Dutch Data Protection Authority (AP) on the Tax Administration's use of nationality in childcare-benefit risk classification: statements 17 Jul 2020 and 7 Dec 2021. |
| pm-ai-native | `case-the-launch-that-left-disclosure-for-later` | the launch posts that left disclosure for later | Google Duplex: Google Research blog (Leviathan & Matias) and Google company blog (Huffman), both 8 May 2018. Press and later disclosure statements not used. |
| pm-evolving | `case-the-parcel-firm-that-disabled-its-chatbots-ai-element` | the parcel firm that switched off its chatbot's AI element | DPD support chatbot, Jan 2024: BBC News (19 Jan 2024) and The Guardian (20 Jan 2024), each quoting DPD's statement. PRESS ONLY - residual. |
| pm-agents | `case-the-driverless-permits-a-regulator-suspended` | the driverless permits a regulator suspended | California DMV statement suspending Cruise LLC driverless permits (24 Oct 2023); NHTSA Part 573 recall 23E-086 and Cruise's report of 2 Nov 2023. |

## 5. PM Kits

- pm-foundations - `kit-ai-suitability-checklist` - the AI suitability checklist
- pm-model-lifecycle - `kit-model-briefing-sheet` - the model briefing sheet
- pm-opportunities - `kit-opportunity-scorecard` - the opportunity scorecard
- pm-data - `kit-data-readiness-audit` - the data readiness audit
- pm-build-buy - `kit-build-buy-matrix` - the build, buy or fine-tune matrix
- pm-specs - `kit-ai-feature-spec` - the AI feature spec for smart categorisation
- pm-ux - `kit-interaction-spec` - the AI interaction spec and copy sheet
- pm-evals - `kit-eval-rubric-and-golden-set` - the eval rubric and golden-set sheet
- pm-launch - `kit-launch-and-rollout-plan` - the launch and rollout plan
- pm-metrics-growth - `kit-experiment-design` - the experiment design
- pm-go-to-market - `kit-unit-economics-and-pricing` - the unit economics and pricing sheet
- pm-trust-risk - `kit-risk-register-and-model-card` - the risk register and model card
- pm-ai-native - `kit-stakeholder-and-team-plan` - the stakeholder and team plan
- pm-evolving - `kit-ai-roadmap` - the AI roadmap
- pm-agents - `kit-agent-go-no-go-memo` - the agent go/no-go memo
- pm-interviews - `kit-interview-prep-pack` - the story bank and four-week practice plan
- pm-capstone - `capstone-ask-pocketwise-pack` - the assembled capstone pack (not titled as a PM Kit)

## 6. Residuals for the owner

1. **DPD Case File is press-sourced** (pm-evolving): BBC and Guardian quoting DPD's statement; no copy on DPD's own
   site was found. Below the style file's primary/near-primary rule; accepted for speed. Owner to accept or replace.
2. **Unapplied optional canon additions**: pm-evals (Table 5 "system said" column, spend-forecast table, golden-set
   pointer); pm-metrics-growth (split manual recategorisations; gross sign-ups row); pm-go-to-market derived rows
   (Rs 0.9356/answer, 46,488 free askers, usage scenarios, ~158 answers break-even) - the capstone cites the kit
   instead; pm-trust-risk slice counts; style-file spent-subject rows proposed by modules 8-15 not added.
3. **node_modules incident**: removing a pm-interviews writer's temporary git worktree followed a node_modules
   junction and emptied node_modules; restored with `npm ci` from the unchanged package-lock.json. Package files
   unchanged. Worktrees/junctions are now banned in this pipeline.
4. **Placement perfect score routes to pm-capstone** (app behaviour, not content); owner to decide whether that is
   wanted.
5. **Capstone prototype interpretation**: the March prototype is read as a knowledge-only spike on a synthetic
   account, which reconciles "none built" with a scored prototype; not recorded in canon.
6. **Overdue road question**: the question to Shalini (due 15 Jan 2027) about putting Ask Pocketwise on the road is
   unanswered/overdue as of the capstone, and deliberately left open.
7. **Modules 8-17 (except pm-trust-risk) and placement are unreviewed** (section 1). Every earlier module's review found real defects; an
   independent review pass remains the main quality risk.
8. **Case File id drift**: `case-the-alert-that-looked-good-until-measured` (source is covid prediction models),
   `case-the-assistant-taken-offline-in-a-day` and `case-the-growth-metric-that-turned-overnight` keep ids their
   corrected titles no longer support. Titles are accurate; ids are not learner-visible and are now frozen.
9. Earlier residuals in the state file (pm-model-lifecycle notes stale "hiring" id; pm-opportunities unreachable
   feasibility 2; pm-specs "no road at all" phrasing).
10. **Shared tree**: another pipeline's uncommitted changes break catalogue loading in the working tree; this
    pipeline's tests and progress regeneration ran from a `git archive HEAD` export (npm test 157/157).

## 7. Coverage checklist against reference A

Blocking check from `AIPM_COURSE_PIPELINE.md` section 3. Every lesson-type title in reference A's handbook
"Mastering AI Product Management" (120 lessons across 13 of its courses) is listed below, in the
reference's own order, with the module and lesson of ours that covers the **topic**, or a written reason for
leaving it out. Reference titles are quoted only to identify the topic; our titles, framing, examples, order and
incidents are our own, and the originality check (`scripts/check-originality.js --fuzzy`) reports nothing.

**No row is empty.** Rows are covered: **107**. Deliberately left out: **13** (1 dated, 12 duplicate section recaps).

Module numbers refer to `AIPM_COURSE_PIPELINE.md` section 2: 1 `pm-foundations`, 2 `pm-model-lifecycle`,
3 `pm-opportunities`, 4 `pm-data`, 5 `pm-build-buy`, 6 `pm-specs`, 7 `pm-ux`, 8 `pm-evals`, 9 `pm-launch`,
10 `pm-metrics-growth`, 11 `pm-go-to-market`, 12 `pm-trust-risk`, 13 `pm-ai-native`, 14 `pm-evolving`,
15 `pm-agents`, 16 `pm-interviews`, 17 `pm-capstone`.


### Reference course: AI Product Management Foundations: Responsible Adoption, Tools and Infrastructure

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 1 | Introduction to AI Product Management and Responsible Adoption | module 1 | `what-an-ai-pm-decides` | The role and what responsible adoption means in practice; the responsible-AI work itself is module 12. |
| 2 | Essential Infrastructure and Tools for AI Product Success | module 5 | `the-stack-under-your-feature` | Cloud, model APIs, ML platforms and monitoring tools, as one page a PM can use. |
| 3 | Understanding AI and Machine Learning Definitions | module 1 | `ai-ml-deep-learning-plainly` | AI, ML, deep learning and generative AI defined plainly with everyday examples. |
| 4 | Understanding Machine Learning and Deep Learning Differences | module 2 | `neural-networks-and-how-we-got-here` | Where deep learning sits inside machine learning, and why it took over. |
| 5 | Understanding Learning Types and Supervised Learning Models | module 2 | `four-ways-a-machine-learns` | Supervised learning with its product examples. |
| 6 | Semi-supervised Unsupervised and Reinforcement Learning Models Explained | module 2 | `four-ways-a-machine-learns` | Unsupervised, semi-supervised and reinforcement learning in the same lesson. |
| 7 | AI Product Management Process Flow and Infrastructure | module 1 | `idea-to-retirement` | The stages of building an AI product, from opportunity to retirement. |
| 8 | Understanding Data Containers and Pipelines in AI Products | module 4 | `where-data-lives` | Sources, pipelines, warehouse and lake explained for PMs. |
| 9 | Understanding IaaS for AI Product Infrastructure and Management | module 5 | `the-stack-under-your-feature` | Infrastructure and platform services at the depth a PM needs. |
| 10 | Effective Deployment Strategies for AI Product Management | module 9 | `four-ways-to-let-users-in` | Shadow, canary, staged and flagged rollouts. |
| 11 | Core Tools and Infrastructure for Building AI Products | module 5 | `the-stack-under-your-feature` | Same topic as the two rows above; one lesson covers all three. |
| 12 | Understanding the Promise and Impact of AI in Industry | module 14 | `the-same-model-in-six-industries` | What AI is doing across six industries, told through what changes for the PM. |
| 13 | Core Infrastructure and Tools for AI Product Development | - | - | Left out: duplicate. A third recap of the same tools-and-infrastructure topic covered by `the-stack-under-your-feature`. |

### Reference course: AI Model Development and Maintenance for Product Managers

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 14 | Introduction to AI Model Development and Maintenance Basics | module 2 | `the-loop-from-training-to-drift` | The train, evaluate, deploy, monitor, retrain loop as a PM owns it. |
| 15 | Stages of New Product Development for AI and ML Products | module 1 | `idea-to-retirement` | New-product-development stages for an AI feature. |
| 16 | Common Model Types in AI and Machine Learning Development | module 2 | `which-model-shape-fits-the-question` | Regression, classification, clustering, recommendation, forecasting, anomaly detection. |
| 17 | Effective Model Training for AI Product Development | module 2 | `five-ways-to-point-a-model-at-your-problem` | Training compared with prompting, retrieval, fine-tuning and agents. |
| 18 | Understanding R-Squared Performance Metric for AI Models | module 8 | `choosing-the-metric-that-matches-the-cost` | R-squared and average error for the spend-forecast feature. |
| 19 | Effective AI Model Deployment for Production and Users | module 9 | `four-ways-to-let-users-in` | Getting a model in front of real users safely. |
| 20 | Testing and Troubleshooting AI Models for Continuous Maintenance | module 9 | `watching-a-model-in-production` | Testing, troubleshooting and monitoring after launch. |
| 21 | Updating AI Models with Ethical Considerations and Maintenance | module 9 | `incidents-and-model-updates` | Updating a model responsibly, with a regression gate and user comms. |
| 22 | Model Development and Maintenance in AI Product Management | - | - | Left out: duplicate. Section recap of the same course; no topic that is not already in rows above. |

### Reference course: Machine Learning and Deep Learning for Product Managers

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 23 | Introduction to Machine Learning and Deep Learning Technologies | module 2 | `neural-networks-and-how-we-got-here` | ML and deep learning introduced together. |
| 24 | Foundations of Traditional Machine Learning Models | module 2 | `which-model-shape-fits-the-question` | Traditional (non-neural) model families. |
| 25 | Understanding Deep Learning and Neural Networks in AI | module 2 | `neural-networks-and-how-we-got-here` | What a neural network is, without the maths. |
| 26 | History and Evolution of Deep Learning in AI | module 2 | `neural-networks-and-how-we-got-here` | The short history of deep learning, inside the same lesson. |
| 27 | Types and Use Cases of Popular Neural Networks in Deep Learning | module 2 | `neural-networks-and-how-we-got-here` | CNN, RNN and transformer families with their use cases. |
| 28 | Understand Key Types of Neural Networks in Deep Learning | module 2 | `neural-networks-and-how-we-got-here` | Duplicate of the row above in the reference; one lesson of ours covers both. |
| 29 | Emerging AI Technologies in Machine Learning and Deep Learning | module 15 | `what-is-arriving-next` | Emerging directions: multimodal, on-device, creative and autonomous systems. |
| 30 | Understanding Explainability and Accuracy in Deep Learning | module 2 | `wrong-in-predictable-ways` | The explainability-versus-accuracy trade a PM is asked to make. |
| 31 | Deep Dive into Machine Learning and Deep Learning Fundamentals | module 2 | `deep-dive-a-classifier-in-twenty-lines` | Our optional Deep Dive: a readable classifier instead of more theory. |

### Reference course: Commercializing AI Products: B2B, B2C and Market Strategy

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 32 | Overview of AI Product Commercialization Strategies | module 11 | `selling-to-a-company-versus-a-person` | Commercialisation strategy overall. |
| 33 | Understanding AI Products in the B2B Market | module 11 | `selling-to-a-company-versus-a-person` | B2B specifics: buyer, proof, sales cycle, security review. |
| 34 | AI Products in the B2C Market and Commercializing Strategies | module 11 | `selling-to-a-company-versus-a-person` | B2C specifics, in the same comparison. |
| 35 | Understanding Blue Ocean Strategies for AI Product Success | module 11 | `crowded-market-or-empty-one` | Uncontested markets and why they are often empty for a reason. We do not reuse the reference's ocean metaphor. |
| 36 | Understanding Red Ocean AI Products in Competitive Markets | module 11 | `crowded-market-or-empty-one` | Competing in a crowded market where everyone ships the same model. |
| 37 | Marketing and Explainability Strategies for AI Product Success | module 11 | `crowded-market-or-empty-one` | Explaining AI honestly to buyers, and the AI-washing line. |
| 38 | Commercializing AI Products with Effective Market Strategies | - | - | Left out: duplicate. Course recap of the six commercialisation rows above. |

### Reference course: AI Transformation Across Industries

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 39 | AI Transformation and Its Impact on Product Management | module 14 | `the-first-ai-feature-in-a-product-that-works` | What AI transformation means for a PM in an existing product. |
| 40 | AI Impact on Money Value and Financial Product Management | module 14 | `the-same-model-in-six-industries` | Finance, including the regulated-advice limits picked up in module 12. |
| 41 | AI Commercialization in Goods and Services Product Management | module 14 | `the-same-model-in-six-industries` | Retail and goods, in the same industry tour. |
| 42 | AI's Role in Government Autonomy and Ethical Policy Making | module 14 | `the-same-model-in-six-industries` | Government and public-sector use, in the same tour. |
| 43 | AI Innovations Transforming Healthcare and Product Management | module 14 | `the-same-model-in-six-industries` | Healthcare, in the same tour. |
| 44 | AI for Good Impact on Product Management and Innovation | module 14 | `the-same-model-in-six-industries` | Social-impact work, in the same tour. |
| 45 | AI Transformation Impact on Product Management Overview | - | - | Left out: duplicate. Course recap of the six industry rows above. |

### Reference course: Building AI-Native Products and Teams

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 46 | Introduction to Developing AI-Native Products and Strategies | module 1 | `what-breaks-in-the-old-playbook` | What is different about building a product around a model. |
| 47 | Key Stages of AI Product Development for AI Product Managers | module 1 | `idea-to-retirement` | The development stages, as our eight-stage map. |
| 48 | Building an Effective AI ML Product Team and Key Roles | module 13 | `who-you-need-and-when` | Roles on an AI product team and what each actually does. |
| 49 | Building the AI ML Product Dream Team for Success | module 13 | `who-you-need-and-when` | Duplicate of the row above in the reference; same lesson covers hiring order and growing the team. |
| 50 | Investing in Tech Stack for AI Product Success | module 5 | `what-it-really-costs` | What investing in the stack costs over three years. |
| 51 | Productizing AI Outputs for Effective AI Product Management | module 6 | `specs-that-survive-a-model-swap` | Turning model output into a product behaviour you can specify. |
| 52 | AI Product Customization Strategies for Diverse Markets | module 14 | `the-same-model-in-six-industries` | Customising one product for several markets without forking it. |
| 53 | Selling AI Products with Effective Product Management Skills | module 11 | `selling-to-a-company-versus-a-person` | Selling AI products and what a PM owns in the sale. |
| 54 | Key Insights on Building and Managing AI-Native Products | - | - | Left out: duplicate. Course recap of the AI-native rows above. |

### Reference course: Productizing Machine Learning Services

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 55 | Introduction to Productizing Machine Learning Services | module 6 | `specs-that-survive-a-model-swap` | Turning an ML service into a product with a written contract. |
| 56 | Comparing AI and Traditional Software Products in Management | module 1 | `what-breaks-in-the-old-playbook` | AI versus traditional software products compared. |
| 57 | Key Differences Between AI and Traditional Software Products | module 1 | `what-breaks-in-the-old-playbook` | Duplicate of the row above in the reference; one lesson covers both. |
| 58 | Understanding Profitability and Uncertainty in AI Products | module 11 | `what-one-answer-costs` | Profitability and margin when the cost of goods moves with usage. |
| 59 | Differences Between B2B and B2C in AI Product Management | module 11 | `selling-to-a-company-versus-a-person` | B2B versus B2C differences. |
| 60 | Understanding B2B and B2C Strategies for AI Product Management | module 11 | `selling-to-a-company-versus-a-person` | Duplicate of the row above in the reference. |
| 61 | Consistency and MLOps for Reliable AI Product Management | module 9 | `watching-a-model-in-production` | MLOps for PMs: consistency, monitoring, troubleshooting. |
| 62 | Performance Evaluation in AI Product Management | module 8 | `the-four-boxes` | Performance evaluation, taught as work the PM does rather than reads. |
| 63 | Understanding the Feedback Loop in AI Product Management | module 7 | `making-it-easy-to-be-wrong` | The feedback loop: corrections and in-product signals becoming data. |
| 64 | Productizing AI and Machine Learning Services for Commercial Success | - | - | Left out: duplicate. Course recap of the productising rows above. |

### Reference course: Customizing AI Products for Verticals and Customers

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 65 | Customizing AI Products for Verticals and Customer Groups | module 14 | `the-same-model-in-six-industries` | Customising for verticals and customer groups. |
| 66 | Customizing AI Products for Specific Verticals and Markets | module 14 | `the-same-model-in-six-industries` | Duplicate of the row above in the reference. |
| 67 | Understanding Market Benefits of AI Product Customization | module 11 | `crowded-market-or-empty-one` | The market benefit of customisation, as positioning. |
| 68 | Building Effective AI Product Strategies for Market Success | module 14 | `ranking-the-shortlist` | Building the product strategy behind the shortlist. |
| 69 | AI Customization Strategies in FinTech Healthcare and Cybersecurity | module 14 | `the-same-model-in-six-industries` | Fintech, healthcare and security differences, in the industry tour. |
| 70 | Anomaly Detection and User Entity Behavior Analytics in AI | module 3 | `the-capability-map` | Anomaly detection as a capability and the problems it fits. Entity-behaviour analytics is named as one of its uses. |
| 71 | Understanding Value Metrics and KPIs in AI Product Management | module 10 | `the-metric-tree` | Value metrics and KPIs for an AI feature. |
| 72 | Thought Leadership and Peer Group Learning in AI Product Management | module 13 | `your-own-tools-and-your-own-network` | Learning from peers and being known for something, as a routine rather than advice. |
| 73 | Customizing AI Products for Verticals and Market Needs | - | - | Left out: duplicate. Course recap of the verticals rows above. |

### Reference course: Macro AI and Micro AI in Product Management

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 74 | Understanding Macro and Micro AI in Product Management | module 3 | `whole-platform-or-one-feature` | Platform-level versus feature-level AI. We do not reuse the reference's macro/micro naming. |
| 75 | Macro AI Foundations and Key Domains Beyond Machine Learning | module 3 | `the-capability-map` | The AI domains beyond machine learning. |
| 76 | Understanding Machine Learning in AI Product Management | module 2 | `four-ways-a-machine-learns` | Machine learning as a capability, at decision-maker depth. |
| 77 | Understanding Computer Vision and Natural Language Processing in AI | module 3 | `the-capability-map` | Computer vision and natural language, in the capability map. |
| 78 | Understanding Deep Learning in AI Product Management | module 2 | `neural-networks-and-how-we-got-here` | Deep learning in the same capability framing. |
| 79 | Robotics and Expert Systems in Macro AI Applications | module 3 | `the-capability-map` | Robotics and rule-based expert systems, briefly, in the capability map. |
| 80 | Understanding Micro AI and Feature-Level Models in AI Products | module 3 | `whole-platform-or-one-feature` | Feature-level models, in the same lesson. |
| 81 | Robotics, Expert Systems, and Fuzzy Logic in Micro AI | module 3 | `the-capability-map` | Robotics and expert systems covered; fuzzy logic is left out as dated and not a decision a PM makes today. |
| 82 | Inspiring AI Product Success Stories in Macro and Micro AI | module 3 | `case-the-face-matching-system-stopped` | Success and failure stories are our Case File strand - fifteen publicly reported events, one per module 1-15. |
| 83 | Common Pitfalls in AI Product Management Challenges | module 3 | `the-cases-where-a-rule-wins` | The common pitfalls, framed as the problem shapes that should never get a model. |
| 84 | Overview of Macro and Micro AI in Product Development | - | - | Left out: duplicate. Course recap of the capability rows above. |

### Reference course: AI Product Metrics, Growth Hacking and the Tech Stack

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 85 | Benchmarking Metrics and Growth Hacking for AI Products | module 10 | `proving-it-was-you` | Benchmarking against your own baseline and against the market. |
| 86 | Understanding Value Metrics for AI Product Success | module 10 | `the-metric-tree` | Value metrics at the top of the metric tree. |
| 87 | Understanding North Star Metrics for AI Product Growth | module 10 | `the-metric-tree` | North-star metrics, in the same lesson. |
| 88 | KPIs and Metrics for AI Product Performance Tracking | module 10 | `the-metric-tree` | KPIs and guardrails, in the same lesson. |
| 89 | Aligning OKRs with Product Strategy for AI Success | module 10 | `okrs-and-growth-loops` | OKRs tied to product strategy. |
| 90 | Driving AI Product Success with Product-Led Growth Strategies | module 10 | `okrs-and-growth-loops` | Product-led growth and the loops an AI feature can power. |
| 91 | Tech Stack Essentials for AI Product Growth and Cost Management | module 10 | `the-measurement-stack-and-its-bill` | The growth and measurement stack and what it costs. |
| 92 | Using CDPs and CEPs to Enhance Customer Success in AI Products | module 10 | `the-measurement-stack-and-its-bill` | Customer data and customer engagement platforms, in the same lesson. |
| 93 | Essential Tools for Communication Analytics Testing and Data Warehousing | module 10 | `the-measurement-stack-and-its-bill` | Analytics, experimentation and warehousing tools, in the same lesson. |
| 94 | Growth Hacking Tools and Cost Management for AI Products | module 10 | `the-measurement-stack-and-its-bill` | Tool cost management, in the same lesson. We do not reuse the reference's growth-hacking framing. |
| 95 | Benchmarking and Growth Hacking in AI Product Management | - | - | Left out: duplicate. Course recap of the metrics rows above. |

### Reference course: Adopting AI in Non-ML-Native Products and Organizations

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 96 | Adopting AI for Non-ML Native Products in Industry | module 14 | `the-first-ai-feature-in-a-product-that-works` | Adopting AI in a product and an organisation that have done fine without it. |
| 97 | Adapting to AI's Impact on Jobs and Industries | module 14 | `who-drives-it-and-who-it-disrupts` | Impact on jobs, and honest change management for the people affected. |
| 98 | Understanding AI's Role in the Fourth Industrial Revolution | - | - | Left out: dated framing. "Fourth industrial revolution" is commentary, not a decision a PM makes; the industry tour in module 14 carries anything actionable. |
| 99 | Building AI Adoption Teams and Working with Consultants | module 14 | `who-drives-it-and-who-it-disrupts` | Adoption teams, internal champions, consultants and vendors. |
| 100 | Challenges and Skills for AI Product Management Success | module 1 | `what-an-ai-pm-decides` | The skills the role leans on and where it is hard. |
| 101 | Managing Risks and Responsibility in AI Product Management | module 12 | `responsible-ai-as-a-work-item` | Managing risk and responsibility, as tickets with owners. |
| 102 | AI Adoption and Product Management Strategies Overview | - | - | Left out: duplicate. Course recap of the adoption rows above. |

### Reference course: AI Trends and Industry Insights for Product Managers

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 103 | Understanding AI Trends and Insights Across Industries | module 15 | `reading-the-hype-curve` | Reading trend reports and adoption claims critically. |
| 104 | AI Growth Trends Ethics and Strategic AI Applications | module 15 | `reading-the-hype-curve` | Growth trend claims; the ethics side sits in module 12. |
| 105 | Exploring AI Growth and Creative Applications in Industry Trends | module 15 | `what-is-arriving-next` | Creative applications, in the four emerging directions. |
| 106 | Key Trends in AI Adoption and Industry Growth Areas | module 15 | `reading-the-hype-curve` | Adoption data: who published it, who paid, what was measured. |
| 107 | AI Revolution in Creative and Autonomous Development | module 15 | `what-is-arriving-next` | Creative and autonomous development, in the same lesson. |
| 108 | Successful AI Adoption Strategies for AI Product Managers | module 14 | `the-first-ai-feature-in-a-product-that-works` | Adoption strategies that actually land. |
| 109 | AI Adoption Trends and Insights for Product Managers | - | - | Left out: duplicate. Course recap of the trends rows above. |

### Reference course: Evolving Existing Products with AI

| # | reference topic | our module | our lesson id | note |
|---|---|---|---|---|
| 110 | Evolving Existing Products with AI Integration Strategies | module 14 | `the-first-ai-feature-in-a-product-that-works` | Integrating AI into a product that already works. |
| 111 | Balancing AI Opportunities and Realities for Long-Term Product Value | module 3 | `scoring-value-feasibility-and-risk` | Balancing the opportunity against what is really feasible. |
| 112 | Prioritizing AI Features by Value Scope and Customer Impact | module 14 | `ranking-the-shortlist` | Prioritising by value, effort and customer impact. |
| 113 | Understanding Data's Role in AI Product Transformation | module 4 | `is-your-data-ready` | Whether the data you have can carry the feature. |
| 114 | Using Data to Drive AI Product Success and Strategy | module 4 | `where-data-lives` | Getting at the data and using it, in practice. |
| 115 | Analyzing Competitive Landscape for AI Product Integration | module 14 | `ranking-the-shortlist` | The competitive landscape, read alongside the ranking. |
| 116 | Strategic Roadmap for Integrating AI into Products | module 14 | `kit-ai-roadmap` | The AI roadmap is our module 14 PM Kit, with outcomes rather than model versions. |
| 117 | Refining the AI Product Roadmap for Strategic Integration | module 14 | `kit-ai-roadmap` | Duplicate of the row above in the reference; the same kit covers refining it. |
| 118 | Navigating AI Transformation with Key Red Flags and Green Flags | module 14 | `ranking-the-shortlist` | Red flags and green flags, at the end of the ranking lesson. |
| 119 | Evolving Existing Products with AI for Long-Term Success | - | - | Left out: duplicate. Course recap of the evolving rows above. |
| 120 | AI Product Management Wrap Up and Strategic Summary | module 17 | `the-capstone-brief` | The reference ends with a summary; ours ends with a capstone pack the learner produces. |

### What our course has that reference A does not

- A running product with real decisions: Pocketwise, two features shipped and one agent refused.
- Seventeen reusable PM Kits (filled in plus a blank template), including every one named in the brief.
- Evaluation as work the PM does: golden sets, rubrics, precision and recall, all in a spreadsheet (module 8).
- Specs for probabilistic features (module 6) and interaction design for uncertainty (module 7) - the reference has neither.
- Honest unit economics: cost per answer, margin and pricing (module 11).
- Trust, risk and regulation as a module with official sources (module 12), not a paragraph.
- Agents and a written go/no-go memo (module 15).
- Fifteen Case Files, each a publicly reported event with its source type named.
- A placement check, a Check and an Interview Questions lesson per module, and a full interview module plus a capstone.

