# Course pipeline: Forward Deployed Engineer

> Start with: *"Run FDE_COURSE_PIPELINE.md."*
> Resume with: *"Continue the course pipeline for forward-deployed-engineer."*

This brief adds a **course design** to the generic pipeline in `COURSE_PIPELINE_PROMPT.md`. Follow that file for the
mechanics (orchestrator, fresh subagent per unit of work, writer + independent reviewer per module, max 2 fix attempts,
state file `docs/content/forward-deployed-engineer-pipeline.json`, a commit after every stage, resume from the state
file, final report) and its safety rules. Where this file is more specific, this file wins.
`COURSE = forward-deployed-engineer`. Also read `AGENTIC_COURSE_PIPELINE.md` sections 3 and 4: the originality checks,
unit types and quality rules there apply here too, with the changes below.

## 1. What we are building
An **intermediate-to-advanced course** that turns a capable engineer into someone who can deliver AI inside a client
organisation: find the real problem, build on the client's data and systems, pass their security review, win over
their people, hand it over so it runs without you, and feed what was learned back to the product. Half engineering,
half the field skills that no other course on our site teaches. It must be **better than both reference courses**:
the full engineering depth of one, the full field practice of the other, real templates learners can reuse at work,
a running engagement, true case files, and interview preparation for FDE roles, which neither reference has.

### Reference material (coverage checklist and blocklist only)
- Reference A (AIdemy): `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\curriculum.json`, handbook
  "Forward Deployed Engineer Handbook" (LLM foundations, Python and APIs, RAG, fine-tuning, agents, deployment,
  client delivery).
- Reference C: `C:\Users\SharmaAy.AP\OneDrive - Unisys\Desktop\fetch course\reference-c-fde.json` (engineering floor,
  speed of delivery, discovery, client data, LLM work, integration, security, domain, communication, stakeholders,
  delivery, commercial, product feedback, field life, professional practice).

We only have their titles; never imitate or reconstruct their lessons. **Never reuse** their titles or close
paraphrases, module order, company or character names (Larkfield, Harbourline, Joan, Viktor, Rafael), lab names, or
the incident each pairs with a module. Never copy the references into the repo.

## 2. Our course design (fixed; do not rename)

**Running engagement, our own:** *Ostrava Analytics at Kestrel Water.* You are a forward deployed engineer at Ostrava
Analytics (a fictional AI vendor), placed for twelve weeks at Kestrel Water, a fictional regional water utility. Kestrel
is drowning in customer contacts about high bills, meter disputes and leaks, and its field crews get work orders late.
Together you build **Waterline Assist**: an assistant that reads incoming customer emails and web forms (untrusted
text), pulls the account, meter readings and billing history, drafts a reply and a dispute decision within policy, and
creates prioritised field work orders, with a human approving refunds above a limit and anything touching safety.
Kestrel's people (invent our own names and roles, e.g. head of customer operations, IT security lead, field operations
manager, finance controller, a sceptical senior agent) appear throughout, and the plot includes a champion who leaves
mid-engagement, a security review, a data problem, a scope dispute and a go-live. Module 1 defines the shared data
inline (accounts, meter readings, bills, contacts, work orders, policy rules). All data and organisations are fictional
and labelled as such.

**Code:** one Python package, `waterline/`, grows across the Builds. Every Build runs offline with the scripted fake
model pattern used in the Agentic course (provider interface + fake model + adapters reading keys from environment
variables). Use SQLite for the client's systems, FastAPI for the service, a minimal Streamlit or plain HTML screen for
staff, and `pytest`-style tests.

**Unit types per module:** Lessons, one **Case File**, one **Build** (engineering modules) or one **Field Kit**
(field-skill modules: a filled-in, reusable template such as a discovery interview guide, scope document, data request,
security questionnaire answer set, stakeholder map, status report, RAID log, change request, handover runbook, value
report, product feedback brief; `type: task`, title starts with `Field Kit:`), a **Check** quiz and **Interview
Questions**. Field-skill lessons include a short realistic dialogue or email exchange from the engagement and a
"what good looks like / what bad looks like" comparison.

**Modules (ids and titles fixed; chapters and lessons are designed by the outline subagent):**

| # | id | Title | Type | Must cover |
|---|---|---|---|---|
| 0 | `fde-placement` | Is the Field Role Right for You? | placement | Placement quiz across engineering and field skills, mapping to modules 2-8 |
| 1 | `fde-role` | Inside the Forward Deployed Role | field | What FDEs do; how the role differs from solutions engineer, consultant, product engineer and support; embedded vs project models; a week in the role; setup (local, Colab, provider, fake model); the engagement and shared data |
| 2 | `fde-toolkit` | The Field Engineer's Toolkit | engineering | The full-stack minimum on site: Python, SQL, HTTP/REST, a small backend, a staff screen, git, environments, containers and cloud basics, secrets; the `waterline/` skeleton end to end |
| 3 | `fde-llm-apis` | Model Calls for Client Work | shared | `sharedFrom: ai-engineer/gen-ai-with-python` |
| 4 | `fde-rag-basics` | Retrieval over Client Documents | shared | `sharedFrom: ai-engineer/rag-with-plain-python` |
| 5 | `fde-fastapi` | Service APIs with FastAPI | shared | `sharedFrom: ai-engineer/fastapi-mastery` |
| 6 | `fde-operating-llm-apps` | Keeping LLM Apps Healthy | shared | `sharedFrom: ai-engineer/llmops` |
| 7 | `fde-agents` | Agents in Client Systems | shared | `sharedFrom: agentic-ai-engineer/agent-loop` |
| 8 | `finding-the-problem` | Finding the Real Problem | field | Observing the work before building; interviews and shadowing; separating the ask from the need; success metrics and baselines; scope with acceptance criteria; measuring the right thing |
| 9 | `rapid-prototypes` | Prototypes in Days, Not Months | engineering | Time-boxed slices; demo-able prototypes; labelling limits honestly; prototype vs production; when to throw code away |
| 10 | `client-data` | Working with the Client's Data | engineering | Requesting and getting access; exports and connectors; profiling and cleaning; data quality checks; lineage; PII handling, minimisation and retention; defending numbers to the client |
| 11 | `trusted-ai-features` | AI Features Clients Can Trust | engineering | Triage and extraction on untrusted text; prompt injection from customer input; evals built with the client's experts; human review; deploying inside their environment; cost and latency |
| 12 | `fitting-their-systems` | Fitting into Their Systems | engineering | Identity and SSO, roles and permissions; networks you do not control (proxies, firewalls, VPC/on-prem); mapping dependent systems (CRM, billing, ERP, ticketing); change management gates; key and credential rotation |
| 13 | `security-review` | Passing Security Review | engineering | Threat modelling one request end to end; security questionnaires answered honestly; compliance basics (GDPR, India's DPDP Act, SOC 2, ISO 27001, HIPAA as an example of sector rules) at the level an engineer needs; supply-chain risk; audit logs |
| 14 | `client-business` | Learning the Client's Business Fast | field | How the client makes and loses money; glossary and domain model; business rules as tested code; edge cases from front-line staff |
| 15 | `communication` | Writing, Demos and Hard Conversations | field | Status updates people act on; demos; delivering bad news early; handling hard questions; listening for what was not said; escalation |
| 16 | `people-decisions` | Navigating People and Decisions | field | Stakeholder maps; sponsors, champions and blockers; conflicting requests; keeping commitments; when a champion leaves |
| 17 | `delivery-handover` | Steering Delivery to Handover | field | Kickoff, cadence, RAID log, change requests, go-live plans, training, runbooks, handover and the check after you leave |
| 18 | `commercial-side` | The Commercial Side of Delivery | field | Statements of work, pricing models, what not to promise, measuring value, case studies, renewals and expansion, margin awareness |
| 19 | `field-to-product` | From Field Fixes to Product | field | Which custom work belongs in the product; avoiding forks; evidence-based feature requests; working with product and engineering teams |
| 20 | `sustaining-field-work` | Sustaining a Career on Site | field | Working on site and remotely; travel and access; go-live weeks; saying no and not yet; avoiding burnout; building a portfolio from client work without breaking confidentiality |
| 21 | `fde-interviews` | Landing an FDE Role | career | Interview formats: problem decomposition, customer scenario role-play, coding, AI system design, behavioural; worked examples and practice sets |
| 22 | `fde-capstone` | Capstone: One Engagement, Start to Finish | capstone | Finish Waterline Assist end to end; a client-ready handover pack; an engagement write-up; how to present it in interviews |

Replace the module list in `content/courses/forward-deployed-engineer/course.json` with these. Shared modules (3-7)
keep the `sharedFrom` mechanism: no new lesson files, but add a short **Field Notes** lesson to each in a small own
chapter only if the shared-module feature supports mixing (check `docs/CONTENT_GUIDE.md`; if not, add a separate
`fde-field-notes` chapter at the start of module 8 instead and record the decision). Update `title` (keep "Forward
Deployed Engineer"), `level: "Intermediate"`, `tagline`, `tags`, `outcomes` (5-6), and prerequisites (AI Engineer
recommended; Agentic AI Engineer helpful). Do not reteach what the shared modules cover; link to them.

**Size:** 3-5 Lessons per own module + 1 Case File + 1 Build or Field Kit + Check + Interview Questions (module 0:
placement quiz only; modules 21-22: no Case File required). Roughly 120-140 own units plus the shared modules.

## 3. Changes to the rules taken from `AGENTIC_COURSE_PIPELINE.md`
- Originality: run `node scripts/check-originality.js --fuzzy "<reference A>" "<reference C>" forward-deployed-engineer`
  (add the agentic reference B too, so our FDE titles do not echo it either). Every flagged title is renamed.
- Code checks: same rules. `fastapi`, `pydantic`, `httpx`, `sqlite3` and `streamlit` code that is installed is run;
  anything else is parse-checked and listed. Do not install packages.
- **Case Files** must be true, publicly reported incidents with the source type named and no invented numbers, names
  or quotes; otherwise use a clearly labelled hypothetical. Choose cases that fit field work (failed rollouts, data
  leaks through spreadsheets, rushed launches, mis-measured goals, credential leaks, unreviewed changes, warnings that
  never reached decision makers), and do not use the specific incident a reference pairs with the same topic.
- **Compliance accuracy:** describe laws and standards at a high level, name the official source, avoid legal advice
  wording, and add "check with the client's legal team" where a real decision is involved.
- **Field skills are taught as concretely as code:** every field lesson ends with a checklist or template the learner
  can reuse, and every Field Kit is a complete, filled-in example for the Kestrel engagement plus a blank version.
- Lesson length: 900-1500 words; Builds 1200-2000; Field Kits 800-1500 plus the template.

## 4. Other files to update
- `content/roadmap-topics.json`: link topics of the Forward Deployed Engineer roadmap to the new modules and lessons;
  replace links to the old FDE module ids. Check `content/roadmaps.json` still validates.
- Database rows referencing old FDE module ids (for example `waitlist` topics) are mapped to the new ids, never deleted.
- Old module URLs redirect to the closest new module.

## 5. Final report additions
In `docs/content/forward-deployed-engineer-REPORT.md` also include: the coverage checklist (every topic from both
references -> where we cover it, or why we left it out), what our course has that the references lack, the originality
check output, Case Files with sources, the list of Field Kits, and code blocks to check on a machine with the missing
packages installed.
