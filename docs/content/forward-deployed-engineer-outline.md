# Forward Deployed Engineer: outline for review

Stage 1 of the course pipeline: structure only, no lesson text. Generated together with
`content/courses/forward-deployed-engineer/course.json`. The 23 module ids and titles are fixed by
`FDE_COURSE_PIPELINE.md` section 2; chapters, unit titles, ids, plans, Build and Field Kit scenarios and Case File
candidates are ours. Decisions, the engagement bible and the coverage check are in
`docs/content/forward-deployed-engineer-outline-notes.md`.

## Course totals

- Modules: **23** - module 0 is the placement check, modules 3-7 are shared, module 22 the capstone
- Own units: **142** (139 required, 3 optional deep dives), plus the five shared modules
- Per own module: 3-5 Lessons + 1 Case File + 1 Build or Field Kit + 1 Check + 1 Interview Questions lesson
- Builds: 7, Field Kits: 10, Checks: 18, Interview lessons: 16, Case Files: 15, Lessons: 76
- Estimated time for the own units: about **27.8 h** (Lesson and Case File 9 min, Check 6,
  Interview 10, Field Kit 25, Build 30, capstone Build 150)

All code runs offline against the scripted fake model in `waterline.models`. Every Build extends the same
`waterline/` package and may only use what earlier modules taught. All organisations, people and data are fictional.

## Is the Field Role Right for You? (`fde-placement`)

A short check that says which module to open first, across engineering and field skills.

**Chapter: Find your starting point** (`placement-check`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `fde-placement-check` | Placement check: engineering floor and field skills | quiz (placement) | intermediate |  | 14 questions, each tagged with one of modules 1-8, so the result names the module to start from; half engineering, half field judgement. | new |

**Totals:** 1 units, about 0.1 h.

## Inside the Forward Deployed Role (`fde-role`)

What the job is day to day, how it differs from the roles it is confused with, and the engagement you will work on all course.

**Chapter: What the job is** (`what-the-job-is`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `a-week-in-the-field` | A week in the field, hour by hour | lesson | intermediate |  | Monday on site to Friday write-up: where the hours actually go, and how little of the week is typing code. | new |
| 2 | `role-boundaries` | Consultant, solutions engineer, support: where the lines fall | lesson | intermediate |  | Four neighbouring roles compared on the same client request, then the three shapes clients buy you in - embedded, project, pooled - and what each does to your loyalties and your calendar. | new |

**Chapter: The engagement you will work on** (`the-kestrel-engagement`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `kestrel-water-brief` | Twelve weeks at Kestrel Water | lesson | intermediate |  | The fictional utility, the contact backlog, Waterline Assist, the cast you will meet, and what must be true by week twelve. | new |
| 4 | `engagement-data-model` | The six tables you are handed on day one | lesson | intermediate |  | Accounts, meter readings, bills, contacts, work orders and policy rules defined field by field; the shared data every later module uses. | new |

**Chapter: Apply it** (`role-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-alert-sent-to-everyone` | Case File: The alert that went to a whole state | lesson (Case File) | intermediate |  | A public emergency alert sent by mistake during a routine drill; what the official review said about a screen designed without the operator in mind. | new |
| 6 | `kit-engagement-one-pager` | Field Kit: the engagement one-pager and first-week plan | task (Field Kit) | intermediate |  | A filled-in one-pager for Kestrel plus a blank template: sponsor, problem, success measure, scope line, risks, week-one meetings and access asks. | new |
| 7 | `check-fde-role` | Check: the role and the engagement | quiz | intermediate |  | Seven questions on role boundaries, engagement shapes, the Kestrel brief and the shared tables. | new |
| 8 | `interview-fde-role` | Interview Questions: the role and what it is not | lesson (Interview) | intermediate |  | Ten Q&A blocks: why this role, how it differs from consulting, who you report to, what you do when the client is wrong. | new |

**Field Kit scenario (ours):** Field Kit: write the one-page engagement summary you would pin above your desk at Kestrel Water - sponsor, the problem in one sentence, the measure that decides success, the scope line, the three biggest risks - plus the week-one plan listing every meeting to book and every access request to raise on day one. Learners get the filled-in Kestrel version and a blank template they can use on a real engagement.

**Case File candidate:** A statewide emergency alert sent in error during a shift drill - REAL; the national communications regulator's published investigation and the state agency's own review. Chosen because the official finding is about a screen and a procedure designed without the operator's work in mind, which is what module 1 asks learners to go and watch.

**Totals:** 8 units, about 1.4 h.

## The Field Engineer's Toolkit (`fde-toolkit`)

The full-stack minimum you carry on site, and the waterline package standing up end to end on your laptop.

**Chapter: The minimum stack you carry** (`the-minimum-stack`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `python-sql-http-floor` | Python, SQL and HTTP: the floor under everything | lesson | intermediate |  | The narrow slice of each you use daily on site, with a Kestrel query and a Kestrel request; links out to python-for-ai for the language itself. | new |
| 2 | `service-and-staff-screen` | A small service and a screen staff will actually open | lesson | intermediate |  | One FastAPI service and one plain HTML page; why a staff screen beats a notebook on a client site. Links to the shared FastAPI module for the framework. | new |
| 3 | `config-environments-secrets` | Three environments, one settings object, zero committed secrets | lesson | intermediate |  | Environment variables, a settings object, three environments, and what to do when the client hands you a credential in an email. | new |
| 4 | `containers-and-cloud-floor` | Containers and cloud, at the depth a client will ask | lesson | advanced | yes | What an image, a registry and a managed runtime are, and the four questions a client architect will ask you about them. | new |

**Chapter: Apply it** (`toolkit-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-deploy-missed-one-server` | Case File: The release that reached seven servers out of eight | lesson (Case File) | advanced |  | A trading firm whose deployment left one machine on old code; from the regulator's published administrative proceeding. Why environments and release checklists are field skills. | new |
| 6 | `build-waterline-skeleton` | Build: the waterline package, running end to end | task (Build) | advanced |  | Create waterline/ with config, a model provider interface, a deterministic scripted fake model, SQLite schema and seeds, a health endpoint and a staff page, with tests that run offline. | new |
| 7 | `check-fde-toolkit` | Check: the on-site toolkit | quiz | intermediate |  | Seven questions on secrets, environments, the provider interface and the package skeleton. | new |
| 8 | `interview-fde-toolkit` | Interview Questions: the engineering floor | lesson (Interview) | intermediate |  | Ten Q&A blocks: pick a stack for a two-week pilot, explain containers to a sceptic, how you handle a client credential. | new |

**Build scenario (ours):** Build: stand up waterline/ end to end on a laptop. config.py reads settings from environment variables; models.py defines a ChatModel protocol, a deterministic ScriptedModel and thin provider adapters that read their key from the environment; db.py creates the six-table SQLite schema and loads the fictional Kestrel seed data; api.py serves /health and one staff page of plain HTML. Tests prove the scripted model replays its script and the database loads offline.

**Case File candidate:** A trading firm whose release reached seven of eight servers, from the securities regulator's published administrative proceeding - REAL. Not an AI incident, deliberately: module 2 is about environments, releases and configuration, and this is the clearest public record of a partial deployment.

**Totals:** 8 units, about 1.5 h.

## Model Calls for Client Work (`fde-llm-apis`)

Calling models from Python: messages, streaming, structured output and errors. Shared with the AI Engineer course.

**Shared module.** Reads the chapters and files of `ai-engineer/gen-ai-with-python`; only `title` and `description` are overridden. No own units, no lesson files. What these modules mean on a client site is taught in the **Field Notes** chapter at the start of module 8.

**Totals:** 0 own units.

## Retrieval over Client Documents (`fde-rag-basics`)

Retrieval-augmented generation built from plain Python, the way you will build it over a client's documents. Shared with the AI Engineer course.

**Shared module.** Reads the chapters and files of `ai-engineer/rag-with-plain-python`; only `title` and `description` are overridden. No own units, no lesson files. What these modules mean on a client site is taught in the **Field Notes** chapter at the start of module 8.

**Totals:** 0 own units.

## Service APIs with FastAPI (`fde-fastapi`)

The service layer your client-side features are served from. Shared with the AI Engineer course.

**Shared module.** Reads the chapters and files of `ai-engineer/fastapi-mastery`; only `title` and `description` are overridden. No own units, no lesson files. What these modules mean on a client site is taught in the **Field Notes** chapter at the start of module 8.

**Totals:** 0 own units.

## Keeping LLM Apps Healthy (`fde-operating-llm-apps`)

Monitoring, cost, evaluation and incident work for a running LLM application. Shared with the AI Engineer course.

**Shared module.** Reads the chapters and files of `ai-engineer/llmops`; only `title` and `description` are overridden. No own units, no lesson files. What these modules mean on a client site is taught in the **Field Notes** chapter at the start of module 8.

**Totals:** 0 own units.

## Agents in Client Systems (`fde-agents`)

The agent loop, tools, budgets and stop conditions. Shared with the Agentic AI Engineer course.

**Shared module.** Reads the chapters and files of `agentic-ai-engineer/agent-loop`; only `title` and `description` are overridden. No own units, no lesson files. What these modules mean on a client site is taught in the **Field Notes** chapter at the start of module 8.

**Totals:** 0 own units.

## Finding the Real Problem (`finding-the-problem`)

What the shared engineering modules mean inside someone else's organisation, then how to find the problem worth solving before you build.

**Chapter: Field Notes on the shared modules** (`fde-field-notes`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `field-notes-model-and-retrieval` | Field Notes: model calls and retrieval behind a client firewall | lesson | intermediate |  | What changes about modules 3 and 4 on site: approved providers, data leaving the estate, documents you may not copy, and who owns the index. | new |
| 2 | `field-notes-service-and-health` | Field Notes: your service, their uptime | lesson | intermediate |  | What changes about modules 5 and 6 on site: their deployment gates, their monitoring stack, their on-call rota, and a budget somebody else signs. | new |
| 3 | `field-notes-agents-on-site` | Field Notes: how much autonomy a client will sign | lesson | intermediate |  | What changes about module 7 on site: blast radius inside a real business, approval limits, and the conversation that sets them. | new |

**Chapter: Watching the work** (`watching-the-work`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `observe-before-you-build` | Sit with the work before you open an editor | lesson | intermediate |  | Two days on the contact-centre floor at Kestrel: what you count, what you time, what you write down, and the questions you do not ask yet. | new |
| 5 | `interviews-and-shadowing` | Interviews that get past the official answer | lesson | intermediate |  | Open questions, the five-why habit used lightly, shadowing etiquette, and recording consent; a short transcript with Dev Okonjo annotated. | new |
| 6 | `ask-need-and-the-gap` | The ask, the need, and the gap between them | lesson | intermediate |  | Priya asks for a chatbot; the need is fewer repeat contacts about estimated bills. A technique for separating the two in writing. | new |

**Chapter: Turning it into a target** (`into-a-target`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 7 | `baselines-before-metrics` | Measure the present before you promise a future | lesson | intermediate |  | Taking a baseline nobody disputes: sample size, period, owner, and the trap of a number only you can reproduce. | new |
| 8 | `scope-with-non-goals` | Scope that names what you will not do | lesson | intermediate |  | Acceptance criteria written as checks, explicit non-goals, and the sentence that stops a scope dispute in week eight. | new |

**Chapter: Apply it** (`problem-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 9 | `case-signal-that-drifted` | Case File: The health signal that drifted away from reality | lesson (Case File) | intermediate |  | A widely used predictive indicator that tracked searches rather than the thing itself; from the peer-reviewed analysis that examined it. Why a proxy measure decays. | new |
| 10 | `kit-discovery-guide` | Field Kit: the discovery interview guide and scope note | task (Field Kit) | intermediate |  | A filled-in interview guide for the Kestrel contact centre plus the scope note it produced (goal, baseline, acceptance checks, non-goals), and blank versions of both. | new |
| 11 | `check-finding-the-problem` | Check: finding the real problem | quiz | intermediate |  | Eight questions on baselines, acceptance criteria, shadowing, non-goals and the field notes. | new |
| 12 | `interview-discovery` | Interview Questions: discovery and framing | lesson (Interview) | intermediate |  | Ten Q&A blocks: your discovery process, a time the ask was wrong, how you set a baseline, how you write a non-goal. | new |

**Field Kit scenario (ours):** Field Kit: the discovery interview guide used on the Kestrel contact-centre floor - the warm-up, the eight open questions, the three things to count, the consent wording - and the scope note it produced, with a baseline, acceptance checks written as tests, and four named non-goals. Blank versions of both are included.

**Case File candidate:** A widely used search-derived health indicator that drifted away from the thing it was meant to track - REAL; the peer-reviewed analysis published in a scientific journal. It fits "measuring the right thing" without reusing an incident about a misreported statistic.

**Totals:** 12 units, about 2.0 h.

## Prototypes in Days, Not Months (`rapid-prototypes`)

Cutting a week-sized slice out of a year-sized idea, showing it honestly, and knowing when to throw it away.

**Chapter: Slices, not projects** (`slices-not-projects`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `week-sized-slice` | Cutting a week-sized slice out of a year-sized idea | lesson | intermediate |  | Choosing the one path through the system that proves the idea; what you fake, what you must do for real, and the day-by-day plan. | new |
| 2 | `demoable-by-thursday` | What makes a prototype demo-able | lesson | intermediate |  | Real client data, one happy path, one failure path, no setup on the viewer's machine, and a script you have rehearsed. | new |
| 3 | `limits-label` | The limits label you attach to every demo | lesson | intermediate |  | A short, standard block stating what the prototype does not do, what data it used and what would break it; how to say it out loud before anyone asks. | new |
| 4 | `prototype-code-and-product-code` | Prototype code and product code are different products | lesson | advanced |  | Different standards for tests, errors, logging and data handling; the migration list you keep from day one, and when to rewrite instead of harden. | new |

**Chapter: Apply it** (`prototypes-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-pilot-scaled-too-fast` | Case File: The programme that was scaled before it was understood | lesson (Case File) | advanced |  | A company that moved an algorithmic pricing programme from pilot to full operation and then wound it down; from the company's own public results statement. | new |
| 6 | `build-four-day-slice` | Build: four days to a drafted reply | task (Build) | advanced |  | Add waterline/intake.py and waterline/draft.py: read one contact from SQLite, pull the account and last bill, draft a reply with the scripted model, print it with a limits label, and test the happy and failure paths. | new |
| 7 | `check-rapid-prototypes` | Check: prototypes that earn trust | quiz | intermediate |  | Seven questions on slicing, demo preparation, limits labels and prototype-to-production decisions. | new |
| 8 | `interview-prototypes` | Interview Questions: speed without lying | lesson (Interview) | intermediate |  | Ten Q&A blocks: your fastest useful demo, what you fake, how you resist a prototype going live, how you time-box. | new |

**Build scenario (ours):** Build: four days of work. intake.py parses one email or web form into a Contact record; draft.py pulls the account, the last bill and the matching policy rule, then asks the scripted model for a reply. The output is printed with a standard limits label. Tests cover the happy path and a contact whose account number does not exist.

**Case File candidate:** An algorithmic home-buying programme scaled from pilot to full operation and then wound down - REAL; the company's own published quarterly results and public statement. No invented numbers; the write-up quotes only what the company itself published.

**Totals:** 8 units, about 1.5 h.

## Working with the Client's Data (`client-data`)

Getting access, finding out what the data really says, keeping personal data small, and defending every number you quote.

**Chapter: Getting hold of it** (`getting-the-data`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `asking-for-access` | Asking for access, and what you will actually get | lesson | intermediate |  | A written data request that names tables, fields, volume, period and purpose; then the three ways data reaches you - one-off export, nightly extract, live connector - and what each costs in freshness, load and permission. | new |

**Chapter: Deciding whether to trust it** (`trusting-the-data`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 2 | `profile-before-you-clean` | Profile a table before you clean anything | lesson | intermediate |  | Row counts, null rates, distinct values, ranges, duplicates and dates that cannot be; the Kestrel meter_readings profile and the surprise in it. | new |
| 3 | `checks-that-run-nightly` | Quality checks that run every night | lesson | intermediate |  | Turning the surprises into assertions with thresholds and an owner; what a failing check must do at 3am on a client system. | new |
| 4 | `where-this-number-came-from` | Where this number came from | lesson | advanced |  | Lineage you can show: source table, filters, period, code version. Defending a figure to a finance controller who has a different one. | new |
| 5 | `personal-data-smallest-set` | Personal data: take the smallest set that works | lesson | advanced |  | Minimisation, masking, pseudonymisation, retention and deletion on a client dataset; name the official source and send real decisions to their legal team. | new |

**Chapter: Apply it** (`client-data-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-records-lost-in-a-file-format` | Case File: The records lost to a file format limit | lesson (Case File) | advanced |  | A national health body whose case records were silently truncated by a legacy spreadsheet format; from the government's own statements and the subsequent public review. | new |
| 7 | `build-export-checks` | Build: loading and checking the Kestrel export | task (Build) | advanced |  | Add waterline/profile.py, waterline/quality.py and a data request document; load a deliberately dirty export, profile it, run the checks, and prove the estimated-reading defect is caught. | new |
| 8 | `check-client-data` | Check: the client's data | quiz | intermediate |  | Eight questions on profiling, quality checks, lineage, minimisation and access requests. | new |
| 9 | `interview-client-data` | Interview Questions: working with their data | lesson (Interview) | intermediate |  | Ten Q&A blocks: your first hour with an unknown table, a time the data was wrong, how you handle personal data, how you defend a number. | new |

**Build scenario (ours):** Build: profile.py reports row counts, null rates, ranges and duplicates for every Kestrel table; quality.py turns the findings into named assertions with thresholds and owners; docs/data-request.md is the written request that got the export. The supplied export is deliberately dirty - estimated meter readings are recorded with source "smart" - and the checks must catch it.

**Case File candidate:** A national public health body whose case records were silently truncated by a legacy spreadsheet file format - REAL; the government's own statements and the subsequent public review. FLAG: a reference course also pairs a spreadsheet incident with its data module, though a different one (a hidden worksheet). Writers should confirm the facts from the official review and, if in doubt, use the labelled hypothetical alternative.

**Totals:** 9 units, about 1.7 h.

## AI Features Clients Can Trust (`trusted-ai-features`)

Reading untrusted customer text, proving quality with the client's own experts, and putting a person where a person belongs.

**Chapter: Text you did not write** (`untrusted-text`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `triage-and-extraction` | Triage and extraction on text from strangers | lesson | advanced |  | Labelling a contact and pulling out account number, meter reading and claim; schemas, confidence, and the unknown label that saves you. | new |
| 2 | `injection-from-customers` | When the customer email is the attack | lesson | advanced |  | Indirect prompt injection through a web form and an attached PDF; separation of data from instructions, allow-lists and output checks. Links to prompt-engineering for the attack catalogue. | new |

**Chapter: Proving it works** (`proving-it-works`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `evals-by-the-people-who-do-the-job` | Evals written by the people who do the job | lesson | advanced |  | Running a labelling session with two senior agents, turning disagreements into rules, and the 60-case set that becomes your regression gate. | new |
| 4 | `who-approves-what` | Who approves what, and above which amount | lesson | advanced |  | Designing the review queue: confidence thresholds, money limits, safety topics, and what the reviewer sees in order to decide in forty seconds. | new |
| 5 | `cost-and-latency-on-site` | Cost and latency somebody else is billed for | lesson | advanced | yes | Per-contact cost, batch versus interactive, caching, and the monthly figure you must be able to forecast for a finance controller. | new |

**Chapter: Apply it** (`trusted-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-public-assistant-wrong-advice` | Case File: The public assistant that gave unlawful advice | lesson (Case File) | advanced |  | A government-run business assistant found to be telling businesses they could do illegal things; from investigative reporting and the authority's own public response. | new |
| 7 | `build-triage-and-review` | Build: triage, a policy decision and a review queue | task (Build) | advanced |  | Add waterline/triage.py, waterline/policy.py, waterline/decide.py, waterline/review.py and an evals/ set of 60 labelled contacts with a runner; injection fixtures must be caught. | new |
| 8 | `check-trusted-ai-features` | Check: features clients can trust | quiz | advanced |  | Eight questions on extraction schemas, injection, eval sets, thresholds and review queues. | new |
| 9 | `interview-trusted-features` | Interview Questions: trustworthy AI features | lesson (Interview) | advanced |  | Ten Q&A blocks: how you evaluate, what you do about injection, where you put a human, how you explain a wrong answer to a client. | new |

**Build scenario (ours):** Build: triage.py labels a contact and extracts account number, meter reading and claimed amount into a validated schema; policy.py loads the rules table from module 14's kit; decide.py produces a dispute outcome with a refund figure, a confidence and the rule ids it used; review.py queues anything above the money limit, below the confidence threshold, or touching safety. evals/ holds 60 labelled contacts, including eight injection attempts, and a runner that fails the build if any injection reaches the decision.

**Case File candidate:** A government-run business assistant found to be giving advice that would have broken the law - REAL; investigative reporting together with the authority's own public response. FLAG: verify the facts from the authority's statement before writing; the labelled-hypothetical fallback is a utility assistant that approves a refund the policy forbids.

**Totals:** 9 units, about 1.7 h.

## Fitting into Their Systems (`fitting-their-systems`)

Identity, permissions, networks you do not control, the systems you now depend on, and the gates every change must pass.

**Chapter: Who is asking** (`who-is-asking`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `sso-and-who-the-user-is` | SSO, directories and who the request really is | lesson | advanced |  | How a staff member arrives at your page already signed in, what the token carries, and what you must never decide from a display name. | new |
| 2 | `mirroring-their-permissions` | Mirroring the permissions their systems already enforce | lesson | advanced |  | Roles that match the client's own, deny by default, and the test that proves a read-only agent cannot approve a refund. | new |

**Chapter: Networks and neighbours** (`networks-and-neighbours`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `networks-you-do-not-control` | Proxies, firewalls and the on-premises question | lesson | advanced |  | Outbound allow-lists, inspected TLS, private endpoints and air-gapped estates; what to ask their network team in week one. | new |
| 4 | `systems-you-now-depend-on` | The systems you now depend on | lesson | advanced |  | Drawing a dependency sheet for billing, CRM, ticketing and the directory: owner, interface, hours, failure behaviour, and your fallback. | new |
| 5 | `change-gates-and-rotation` | Change windows, approvals and rotating credentials | lesson | advanced |  | Their change board, freeze periods, emergency routes, and a rotation plan for every key you were given. | new |

**Chapter: Apply it** (`systems-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-outage-locked-out-responders` | Case File: The outage that locked out the people fixing it | lesson (Case File) | advanced |  | A global service failure caused by a configuration change, where internal tools and building access depended on the same network; from the company's own engineering postmortem. | new |
| 7 | `build-identity-and-dependencies` | Build: signed-in staff, roles and a dependency sheet | task (Build) | advanced |  | Add waterline/identity.py and waterline/deps.py, guard the API routes by role, and produce a dependency sheet for Kestrel's four systems; tests prove least privilege. | new |
| 8 | `check-fitting-their-systems` | Check: fitting into their systems | quiz | advanced |  | Eight questions on SSO, roles, network constraints, dependency mapping and change gates. | new |
| 9 | `interview-integration` | Interview Questions: enterprise integration | lesson (Interview) | advanced |  | Ten Q&A blocks: SSO in your own words, least privilege, a locked-down network, what you do when a dependency is down. | new |

**Build scenario (ours):** Build: identity.py models Kestrel staff, their roles (agent, senior agent, finance approver, read-only auditor) and a permission check that denies by default; the API routes are guarded by role; deps.py produces a dependency sheet for billing, CRM, ticketing and the directory with owner, interface, hours and failure behaviour. Tests prove a read-only auditor cannot approve a refund and that a missing dependency degrades rather than crashes.

**Case File candidate:** A global service outage caused by a configuration change where internal tools and physical access depended on the same network - REAL; the company's own engineering postmortem. Fits "the systems you now depend on" exactly and is not a security incident, so it does not collide with module 13.

**Totals:** 9 units, about 1.7 h.

## Passing Security Review (`security-review`)

Threat modelling one request, answering the questionnaire honestly, and leaving an audit trail that answers questions a year later.

**Chapter: Thinking like the reviewer** (`thinking-like-the-reviewer`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `threat-model-one-request` | Threat modelling a single request, end to end | lesson | advanced |  | One customer email through intake, model, policy, database and reply: assets, trust boundaries, what an attacker gains at each hop, and the control that stops it. | new |
| 2 | `your-dependencies-their-risk` | Your dependencies are now their risk | lesson | advanced | yes | Pinning versions, lockfiles, provenance, and what to say when asked how you know a package is safe. | new |
| 3 | `audit-logs-that-answer` | Audit logs that answer the question asked a year later | lesson | advanced |  | What to record for every decision and approval, what never to record, retention, and proving a log was not edited. | new |

**Chapter: The paperwork** (`the-paperwork`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `filling-in-the-questionnaire` | What to write in the boxes, and what to refuse to write | lesson | advanced |  | Reading a security questionnaire as evidence requests; answering with facts, marking partials, and the cost of one overclaim. | new |
| 5 | `compliance-at-engineer-depth` | Privacy laws and security standards, at the depth an engineer needs | lesson | advanced |  | What each is, who it binds, what it asks of your code, the official source for each, and where to stop and ask the client's legal team. | new |

**Chapter: Apply it** (`security-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-unpatched-component` | Case File: The unpatched component and the records that left | lesson (Case File) | advanced |  | A credit bureau breach traced to a known, unpatched web framework flaw; from the national audit office report and the company's own disclosures. | new |
| 7 | `build-audit-and-threat-sheet` | Build: an audit trail and a request-level threat sheet | task (Build) | advanced |  | Add waterline/audit.py with tamper-evident entries, write docs/threat-sheet.md for one request, and a filled-in security answer set; tests prove every decision writes exactly one audit row. | new |
| 8 | `check-security-review` | Check: passing security review | quiz | advanced |  | Eight questions on trust boundaries, audit records, questionnaires and what each framework actually requires. | new |
| 9 | `interview-security` | Interview Questions: security review and compliance | lesson (Interview) | advanced |  | Ten Q&A blocks: threat model an AI feature, explain least privilege, how you answer a questionnaire, what you log and what you do not. | new |

**Build scenario (ours):** Build: audit.py writes one tamper-evident entry per decision and per approval, with actor, action, subject, rule ids and a hash chain; docs/threat-sheet.md walks one customer email through every hop with assets, trust boundaries and controls; docs/security-answers.md is a filled-in answer set for Kestrel's questionnaire, with partial answers marked as partial. Tests prove every decision writes exactly one audit row and that the chain detects an edit.

**Case File candidate:** A credit bureau breach traced to a known, unpatched web framework component - REAL; the national audit office report and the company's own disclosures. Alternative if a writer prefers a supply-chain angle: the Orion software build compromise, from the national cyber agency's advisories - FLAG, a reference course may pair a similar incident with its security module.

**Totals:** 9 units, about 1.7 h.

## Learning the Client's Business Fast (`client-business`)

How the client earns and loses money, the words they use, and the rules behind every decision your software makes.

**Chapter: How the money moves** (`how-the-money-moves`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `follow-the-money` | Follow the money through a water utility | lesson | intermediate |  | Where Kestrel's revenue comes from, what a dispute costs, what a missed leak costs, and why the finance controller cares about your confidence threshold. | new |
| 2 | `glossary-nobody-wrote-down` | Building the glossary nobody wrote down | lesson | intermediate |  | Collecting terms from three departments, finding the two definitions of "estimated", and publishing a glossary people actually correct. | new |

**Chapter: Rules and exceptions** (`rules-and-exceptions`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `policy-as-tested-code` | Turning policy into tested code | lesson | advanced |  | Reading the dispute policy, writing each clause as a function with a reference to its source paragraph, and a test per clause with a named example. | new |
| 4 | `exceptions-only-the-floor-knows` | The exceptions only the front desk knows | lesson | intermediate |  | Harvesting edge cases from senior agents, deciding which become rules and which become escalations, and keeping a register of the ones you refused. | new |

**Chapter: Apply it** (`business-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-rule-encoded-wrongly` | Case File: The risk rule that was wrong in the spreadsheet | lesson (Case File) | advanced |  | A bank whose risk model was transcribed incorrectly into a spreadsheet and went unchecked; from the public legislative subcommittee report. | new |
| 6 | `kit-glossary-and-rules` | Field Kit: the domain glossary and rules table | task (Field Kit) | intermediate |  | A filled-in Kestrel glossary and a rules table (rule id, source paragraph, plain wording, test example, owner, open question) plus blank versions. | new |
| 7 | `check-client-business` | Check: learning the business | quiz | intermediate |  | Seven questions on revenue, glossaries, policy-as-code and edge-case handling. | new |
| 8 | `interview-domain` | Interview Questions: learning a business fast | lesson (Interview) | intermediate |  | Ten Q&A blocks: how you learn an industry in a week, a rule you got wrong, how you check your understanding with an expert. | new |

**Field Kit scenario (ours):** Field Kit: the Kestrel glossary (term, who uses it, what it means to them, what it means in the database, the disagreement) and the rules table (rule id, source paragraph, plain wording, worked example, test example, owner, open question). The rules table is the input to waterline/policy.py in module 11, so it must be complete and machine-readable. Blanks included.

**Case File candidate:** A bank whose risk model was transcribed incorrectly into a spreadsheet and went unchecked for months - REAL; the public legislative subcommittee report. Chosen for "business rules as tested code" rather than a case about a rule applied rigidly to people, which a reference course pairs with the same topic.

**Totals:** 8 units, about 1.4 h.

## Writing, Demos and Hard Conversations (`communication`)

Updates people act on, demos that survive the hard question, and bad news delivered while it is still cheap.

**Chapter: Writing people act on** (`writing-people-act-on`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `update-someone-can-act-on` | A status update someone can act on | lesson | intermediate |  | Decision first, then evidence, then the ask with a name and a date; the same week written badly and well, side by side. | new |
| 2 | `bad-news-while-it-is-cheap` | Bad news while it is still cheap | lesson | intermediate |  | The week-four data defect told on day one versus day twelve; what to say, to whom, in what order, and what never to attach to it. | new |

**Chapter: In the room** (`in-the-room`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `demos-that-survive-questions` | Demos that survive the hard question | lesson | intermediate |  | Rehearsal, the failure you show on purpose, answering "I do not know" without losing the room, and what the silence after a demo usually means. | new |
| 4 | `escalating-without-burning-it` | Escalating without burning the relationship | lesson | intermediate |  | When to escalate, the ladder at Kestrel and at Ostrava, warning the person first, and what an escalation note contains. | new |

**Chapter: Apply it** (`communication-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-known-risk-not-disclosed` | Case File: The known behaviour that was not explained to the people flying it | lesson (Case File) | advanced |  | An aircraft control system whose behaviour was not communicated to operators or fully disclosed to the regulator; from the legislative committee report and the regulator's published review. | new |
| 6 | `kit-status-report` | Field Kit: the weekly status report and a bad-news note | task (Field Kit) | intermediate |  | A filled-in week-four Kestrel status report plus the note telling Priya about the estimated-reading defect, with blank templates for both. | new |
| 7 | `check-communication` | Check: writing, demos and hard conversations | quiz | intermediate |  | Seven questions on update structure, demo preparation, escalation and bad news. | new |
| 8 | `interview-communication` | Interview Questions: communication under pressure | lesson (Interview) | intermediate |  | Ten Q&A blocks: explain a technical trade-off to a non-technical sponsor, a demo that went wrong, how you deliver a slip. | new |

**Field Kit scenario (ours):** Field Kit: the week-four Kestrel status report - decision, evidence, the ask with a name and a date, RAID changes, next week - and the separate note that told Priya about the estimated-reading defect the morning it was found. Blank templates for both, plus a "what good looks like / what bad looks like" pair of the same week written two ways.

**Case File candidate:** An aircraft flight-control behaviour that was not explained to the people operating the aircraft and not fully disclosed to the regulator - REAL; the legislative committee report and the regulator-commissioned technical review. Deliberately not the two canonical spaceflight cases, which reference courses are likely to pair with communication and stakeholders.

**Totals:** 8 units, about 1.4 h.

## Navigating People and Decisions (`people-decisions`)

Who decides, who blocks, what to do when two people want different things, and the week your champion resigns.

**Chapter: Who decides** (`who-decides`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `sponsors-champions-blockers` | Sponsors, champions and blockers: a map you keep updating | lesson | intermediate |  | The Kestrel map at week one and week six: interest, influence, what each person needs from the project, and what would make them say no. | new |
| 2 | `two-people-one-build` | Two people, two answers, one build | lesson | intermediate |  | Tomasz wants automatic safety work orders, Eleni wants everything capped; surfacing the conflict, forcing a decision, and recording who made it. | new |

**Chapter: Keeping the engagement alive** (`keeping-it-alive`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `small-promises-kept-visibly` | Small promises, kept visibly | lesson | intermediate |  | The commitment log, why the five-minute favour matters more than the roadmap, and the cost of one quietly missed date. | new |
| 4 | `when-the-champion-leaves` | The week your champion resigns | lesson | intermediate |  | Gaurav leaves in week five: the 48-hour plan, re-establishing the mandate, and what to do when the replacement did not choose you. | new |

**Chapter: Apply it** (`people-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `case-concerns-and-incentives` | Case File: The concerns that lost to the schedule | lesson (Case File) | advanced |  | An offshore drilling disaster where raised concerns met time and cost pressure across several organisations; from the presidential commission report. | new |
| 6 | `kit-stakeholder-map` | Field Kit: the stakeholder map and a champion-handover plan | task (Field Kit) | intermediate |  | A filled-in Kestrel map and the plan used the week Gaurav left, plus blank templates and the questions to ask a new sponsor. | new |
| 7 | `check-people-decisions` | Check: people and decisions | quiz | intermediate |  | Seven questions on mapping, conflicting requests, commitment logs and sponsor changes. | new |
| 8 | `interview-stakeholders` | Interview Questions: stakeholders and politics | lesson (Interview) | intermediate |  | Ten Q&A blocks: a difficult stakeholder, a conflict you resolved, how you handle a blocker, what you do when your sponsor leaves. | new |

**Field Kit scenario (ours):** Field Kit: the Kestrel stakeholder map at week one and again at week six (interest, influence, what they need, what makes them say no, who they listen to) and the champion-handover plan used the week Gaurav Lindqvist resigned - the 48 hours, the re-mandate meeting, the questions for a sponsor who did not choose you. Blanks included.

**Case File candidate:** An offshore drilling disaster in which raised concerns met schedule and cost pressure across several organisations - REAL; the presidential commission report. Fits "conflicting requests and who decides" and avoids the warning-never-reached-the-decider incident a reference pairs with stakeholders.

**Totals:** 8 units, about 1.4 h.

## Steering Delivery to Handover (`delivery-handover`)

Kickoff, cadence, risks, change requests, a go-live with a way back, and leaving a system that runs without you.

**Chapter: Running the engagement** (`running-the-engagement`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `kickoff-and-cadence` | Kickoff and the meetings worth keeping | lesson | intermediate |  | What a kickoff must settle in ninety minutes, the weekly rhythm at Kestrel, and the three meetings to cancel in week three. | new |
| 2 | `raid-log-one-page` | Risks, assumptions, issues, dependencies: one page | lesson | intermediate |  | A RAID log that is actually read: wording, owners, review cadence, and closing an item properly. | new |
| 3 | `scope-moves-write-it-down` | When the scope moves, write it down | lesson | intermediate |  | The week-eight change request: impact on dates, cost and risk, who signs, and how to say yes without giving the work away. | new |

**Chapter: Leaving well** (`leaving-well`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `go-live-with-a-way-back` | A go-live plan with a way back | lesson | advanced |  | Phasing to one team first, entry and exit criteria, the rollback, the communications, and who may stop the launch. | new |
| 5 | `training-and-the-runbook` | Training the team and the runbook they will actually use | lesson | intermediate |  | Teaching three audiences differently, the runbook sections that get read at 7am, and the thirty-day check after you leave. | new |

**Chapter: Apply it** (`delivery-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `case-automation-not-ready-at-opening` | Case File: The automated system that was not ready on opening day | lesson (Case File) | advanced |  | A major airport whose automated baggage handling was commissioned on a fixed opening date before it worked; from the national audit office report. | new |
| 7 | `kit-handover-pack` | Field Kit: the RAID log, change request and handover runbook | task (Field Kit) | intermediate |  | Three filled-in Kestrel artefacts (RAID log, the week-eight change request, the handover runbook) plus blanks, and the go-live checklist. | new |
| 8 | `check-delivery-handover` | Check: delivery and handover | quiz | intermediate |  | Eight questions on kickoff, RAID, change control, go-live criteria and handover. | new |
| 9 | `interview-delivery` | Interview Questions: running a delivery | lesson (Interview) | intermediate |  | Ten Q&A blocks: how you run a twelve-week engagement, a slipped date, a go-live you stopped, how you hand over. | new |

**Field Kit scenario (ours):** Field Kit: three filled-in Kestrel artefacts and their blanks - the RAID log at week eight, the change request covering automatic safety work orders (impact on date, cost and risk, who signs), and the handover runbook with the sections a duty manager reads at 7am - plus the go-live checklist with entry criteria, exit criteria, rollback and who may stop the launch.

**Case File candidate:** A major airport whose automated baggage system was commissioned against a fixed opening date before it worked - REAL; the national audit office report. A classic fixed-date delivery failure with an official public source.

**Totals:** 9 units, about 1.6 h.

## The Commercial Side of Delivery (`commercial-side`)

Reading the contract you must deliver, promising carefully, measuring value you can defend, and knowing why margin is your problem too.

**Chapter: Before the signature** (`before-the-signature`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `reading-the-statement-of-work` | Reading a statement of work as the person who must deliver it | lesson | intermediate |  | Deliverables, assumptions, dependencies, acceptance and the clause that quietly makes you responsible for their data quality. | new |
| 2 | `pricing-shapes-and-promises` | Time and materials, fixed price, outcome: what each does to you | lesson | intermediate |  | How each pricing shape changes your incentives, and the five sentences never to say in a pre-sales meeting. | new |

**Chapter: After the signature** (`after-the-signature`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `value-you-can-defend` | Measuring value you can defend | lesson | intermediate |  | Comparing to the baseline you took in week two, attribution honesty, the figure Eleni will check, and refusing a number you cannot source. | new |

**Chapter: Apply it** (`commercial-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `case-programme-contracts-unravelled` | Case File: The national programme whose contracts unravelled | lesson (Case File) | advanced |  | A large public health IT programme where contracted deliverables, costs and benefits diverged over years; from the national audit office reports and the public accounts committee. | new |
| 5 | `kit-value-report` | Field Kit: the value report and renewal brief | task (Field Kit) | intermediate |  | A filled-in Kestrel value report (baseline, result, method, caveats) and the renewal brief that went to Serafina, plus blanks. | new |
| 6 | `check-commercial-side` | Check: the commercial side | quiz | intermediate |  | Seven questions on statements of work, pricing shapes, attribution and margin. | new |
| 7 | `interview-commercial` | Interview Questions: commercial awareness | lesson (Interview) | intermediate |  | Ten Q&A blocks: what you will not promise, how you measure value, what margin means to an engineer, handling a renewal conversation. | new |

**Field Kit scenario (ours):** Field Kit: the Kestrel value report - baseline from week two, result, the method anyone can re-run, attribution caveats stated plainly - and the renewal brief written for Serafina Oyelaran at Ostrava covering what worked, what did not, what the next phase would cost and the margin position. Blanks included.

**Case File candidate:** A large national health IT programme whose contracted deliverables, costs and benefits diverged over several years - REAL; the national audit office reports and the public accounts committee. A procurement and contract case, not a pricing-model case, so it does not collide with a reference pairing.

**Totals:** 7 units, about 1.3 h.

## From Field Fixes to Product (`field-to-product`)

Deciding which client work belongs in the product, avoiding forks, and making a feature request that product teams can act on.

**Chapter: What belongs upstream** (`what-belongs-upstream`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `this-client-or-everyone` | This client's fix, or everyone's feature? | lesson | intermediate |  | A test with four questions: how many clients, how deep in the stack, who maintains it, what it costs to generalise. Applied to three Kestrel changes. | new |
| 2 | `how-a-branch-becomes-a-fork` | How a helpful branch becomes a fork nobody can merge | lesson | advanced |  | The drift pattern, the cost curve, configuration and extension points as the alternative, and the rule Ostrava uses to stop it. | new |

**Chapter: Making the case** (`making-the-case`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `a-request-with-evidence` | A feature request with evidence attached | lesson | intermediate |  | Frequency, hours, money, the clients affected, the workaround and its risk; written for a product manager who has forty of these. | new |

**Chapter: Apply it** (`product-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `case-patches-kept-out-of-tree` | Case File: The patches kept out of tree | lesson (Case File) | advanced |  | A large downstream project that carried its own changes outside the upstream codebase for years, and the long effort to merge them; from the projects' own published records. | new |
| 5 | `kit-product-feedback-brief` | Field Kit: the product feedback brief | task (Field Kit) | intermediate |  | A filled-in brief for Cal Rutherford on the policy-rules editor Kestrel needed, with evidence, and a blank template plus a triage rubric. | new |
| 6 | `check-field-to-product` | Check: field work into the product | quiz | intermediate |  | Seven questions on generalisation tests, forks, extension points and evidence. | new |
| 7 | `interview-field-to-product` | Interview Questions: the field-to-product loop | lesson (Interview) | intermediate |  | Ten Q&A blocks: a custom build you pushed upstream, one you refused, how you work with product, how you handle a client-specific promise. | new |

**Field Kit scenario (ours):** Field Kit: the product feedback brief sent to Cal Rutherford at Ostrava asking for a policy-rules editor in the product - frequency across clients, hours spent, money at stake, the current workaround and its risk, and what Ostrava would stop doing by hand - plus a blank template and the triage rubric a product manager applies to forty of these.

**Case File candidate:** A large downstream project that carried its changes outside the upstream codebase for years, and the long effort to merge them - REAL; the projects' own published records and mailing-list history. FLAG: keep the account general and verify dates; the point is the cost curve of a fork, not the specifics.

**Totals:** 7 units, about 1.3 h.

## Sustaining a Career on Site (`sustaining-field-work`)

Access, travel, go-live weeks, refusing work well, and building a portfolio from work you are not allowed to show.

**Chapter: The practical side** (`the-practical-side`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `on-site-remote-and-between` | On site, remote, and the hours in between | lesson | intermediate |  | Badges, laptops, the access that takes three weeks, time zones, and making a remote week count as much as an on-site one. | new |
| 2 | `surviving-a-go-live-week` | Surviving a go-live week | lesson | intermediate |  | The rota, the sleep plan, the one decision you must not make tired, and the handover note you write every evening. | new |

**Chapter: Lasting** (`lasting`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `three-ways-to-refuse` | Three ways to refuse work and keep the relationship | lesson | intermediate |  | No, not yet, and not by us: the wording for each, who you tell first, and the record you keep. | new |

**Chapter: Apply it** (`sustaining-apply`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `case-rare-input-and-slow-recovery` | Case File: The rare input, the long recovery and the escalation that waited | lesson (Case File) | advanced |  | A national air traffic flow system halted by an unusual but valid input, where recovery depended on a small number of people; from the independent review commissioned by the regulator. | new |
| 5 | `kit-closeout-and-portfolio` | Field Kit: the closeout note and a portfolio entry | task (Field Kit) | intermediate |  | A filled-in Kestrel closeout note and a confidentiality-safe portfolio entry (problem, approach, result, your part), plus blanks and a redaction checklist. | new |
| 6 | `check-sustaining-field-work` | Check: sustaining the work | quiz | intermediate |  | Seven questions on access, go-live weeks, refusing work and confidentiality. | new |
| 7 | `interview-field-life` | Interview Questions: life in the field | lesson (Interview) | intermediate |  | Ten Q&A blocks: travel, a week that went badly, how you say no, what you can show from client work. | new |

**Field Kit scenario (ours):** Field Kit: the Kestrel closeout note (what was delivered, what is open, who owns what now, the thirty-day check date) and a portfolio entry that describes the engagement without naming the client, the data or anything under the contract - plus a redaction checklist and a blank template.

**Case File candidate:** A national air traffic flow system halted by an unusual but valid input, where recovery depended on a small number of people and escalation took hours - REAL; the independent review commissioned by the aviation regulator. Fits on-call, escalation and the human cost of a long incident.

**Totals:** 7 units, about 1.3 h.

## Landing an FDE Role (`fde-interviews`)

What the loop contains, how each round is scored, and a practice set with worked answers for every stage.

**Chapter: The loop, stage by stage** (`the-loop`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `what-the-loop-contains` | What an FDE loop contains, and what each round scores | lesson | intermediate |  | Screen, decomposition, coding, system design, role-play, behavioural and the hiring-manager conversation; the signal each one is looking for. | new |
| 2 | `decomposition-round` | The decomposition round: thinking out loud on a messy brief | lesson | intermediate |  | A worked example on a two-paragraph client brief: clarifying questions, assumptions, slices, risks, and what a strong candidate says in the first three minutes. | new |
| 3 | `scenario-roleplay-round` | The role-play: an unhappy stakeholder and forty minutes | lesson | advanced |  | A worked transcript with Tomasz-style pushback, the four moves that work, and the three that end the interview. | new |

**Chapter: The technical rounds** (`technical-rounds`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `coding-round-observed` | The coding round: small, practical and watched | lesson | intermediate |  | A representative task (parse a messy export, reconcile two sources), how to narrate, and what interviewers mark. | new |
| 5 | `design-round-for-a-client` | Designing an AI system for one client, on a whiteboard | lesson | advanced |  | A worked design for a contact-triage assistant: constraints first, data, retrieval, review, security, cost, and the trade-offs to volunteer. | new |
| 6 | `behavioural-with-evidence` | Behavioural answers with evidence in them | lesson | intermediate |  | Turning engagement stories into answers with numbers and your own part clearly marked; the five stories every FDE candidate needs. | new |

**Chapter: Practice** (`interview-practice`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 7 | `kit-story-bank` | Field Kit: the story bank and a four-week practice plan | task (Field Kit) | intermediate |  | A filled-in story bank with five Kestrel-shaped stories, a blank template, and a four-week schedule covering every round. | new |
| 8 | `check-fde-interviews` | Check: the FDE loop | quiz | intermediate |  | Seven questions on round formats, scoring signals and preparation. | new |
| 9 | `interview-fde-loop` | Interview Questions: the forward deployed loop | lesson (Interview) | intermediate |  | Twelve Q&A blocks drawn from every round, with model answers and what a weak answer sounds like. | new |

**Field Kit scenario (ours):** Field Kit: a story bank with five engagement-shaped stories written out (situation, your part, what you decided, what it cost, the number at the end), a blank template, and a four-week practice plan that covers decomposition, coding, design, role-play and behavioural rounds with a weekly self-check.

**Case File candidate:** None. Module 21 has no Case File (brief, section 2).

**Totals:** 9 units, about 1.6 h.

## Capstone: One Engagement, Start to Finish (`fde-capstone`)

Finish Waterline Assist, produce a client-ready handover pack, and write the engagement up so you can tell it in an interview.

**Chapter: Finishing the build** (`finishing-the-build`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `capstone-brief` | The capstone brief: twelve weeks, one assistant | lesson | advanced |  | What Waterline Assist must do at go-live, the acceptance checks from module 8, and the constraints from modules 12 and 13. | new |
| 2 | `capstone-gap-check` | What is still missing from Waterline Assist | lesson | advanced |  | A gap list against the acceptance checks: work orders, prioritisation, the staff screen, the evals gate and the audit trail. | new |

**Chapter: The pack** (`the-pack`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 3 | `what-a-handover-pack-holds` | What a client-ready handover pack holds | lesson | advanced |  | Runbook, architecture sheet, data and retention note, security answers, eval results, support model, contacts and the open-items list. | new |
| 4 | `writeup-and-pitch` | Writing the engagement up, and telling it in an interview | lesson | intermediate |  | A confidentiality-safe write-up, the numbers you may use, and the six-minute spoken version for a hiring manager. | new |

**Chapter: Deliver** (`capstone-deliver`)

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `build-capstone-waterline` | Build: finish Waterline Assist and ship the handover pack | task (Build) | advanced |  | Add waterline/workorders.py and the go-live check script, complete the staff screen and API, pass the 60-case eval gate and the audit tests, and produce the handover pack. | new |
| 6 | `check-fde-capstone` | Check: engagement readiness | quiz | advanced |  | Eight questions spanning discovery, data, trust, security, delivery and handover. | new |

**Build scenario (ours):** Capstone Build: finish Waterline Assist. Add waterline/workorders.py (create and prioritise field work orders, with safety jobs always reviewed), complete the staff screen and the API, make the 60-case eval set and the audit tests pass, run scripts/golive_check.py, and produce the handover pack from module 17 plus the value report from module 18. Everything runs offline against the scripted model.

**Case File candidate:** None. Module 22 has no Case File (brief, section 2).

**Totals:** 6 units, about 3.2 h.
