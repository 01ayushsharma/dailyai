# Forward Deployed Engineer: outline decisions, engagement bible and coverage check

Stage 1 (outline) of the pipeline in `FDE_COURSE_PIPELINE.md`. The outline was auto-approved by the orchestrator;
this file records every decision so the owner can review it afterwards, and it is the **binding reference for all
18 writer subagents**. Sections 2 to 5 fix names, data and plot that every module must match.

---

## 1. Decisions

- **Fixed by the brief, not chosen here:** the 23 module ids, titles and order; the running engagement (Ostrava
  Analytics at Kestrel Water); the unit types; the size rules. Everything else - chapters, unit titles, ids, levels,
  one-line plans, Build and Field Kit scenarios, Case File candidates, and everything in sections 2 to 5 - is ours.
- **Shared-module mixing is not supported, so Field Notes moved.** `docs/CONTENT_GUIDE.md` is explicit: a shared
  module "reads the same chapters and files from the source course" and only `title` and `description` can be
  overridden. Adding an own chapter to modules 3-7 would either be ignored by the loader or write lessons into the
  source course, which the safety rules forbid. **Decision:** modules 3-7 carry only `id`, `title`, `description`
  and `sharedFrom` - no chapters, no lesson files. The three **Field Notes** lessons instead open module 8
  (`finding-the-problem`) in a chapter with id `fde-field-notes`, covering what model calls and retrieval, a service
  and its health, and agent autonomy mean inside someone else's organisation. This is why module 8 is the largest
  own module (12 units).
- **`sharedFrom` targets verified** against the source courses: `ai-engineer/gen-ai-with-python`,
  `ai-engineer/rag-with-plain-python`, `ai-engineer/fastapi-mastery`, `ai-engineer/llmops` and
  `agentic-ai-engineer/agent-loop` all exist. The agentic source module is still being written; a planned lesson with
  no file is a valid target and shows "coming soon". Left as is, deliberately.
- **Course header.** `level` is `Intermediate` (as the brief requires) although most units are tagged
  `advanced` - the course is intermediate-to-advanced and the level badge is the entry bar, not the ceiling. New
  tagline, six tags, six outcomes, and a `prerequisites` line naming AI Engineer as recommended, Agentic AI Engineer
  as helpful, and the module 0 placement check as the alternative. `order: 3` and the title are unchanged.
- **Level per unit.** Field and foundational units are `intermediate`; the engineering depth in modules 11, 12, 13,
  the capstone and all Case Files attached to engineering topics are `advanced`.
- **Size.** 142 own units over 18 own modules, plus five shared modules. The brief asks for "roughly 120-140"; the
  two extra units are the second and third **Field Notes** lessons that modules 3-7 cannot carry themselves.
  Module 0 is the placement quiz alone; modules 21 and 22 have no Case File; module 22 has no Interview lesson
  because module 21 is entirely interview preparation.
- **Chapters.** Two to four per own module, the last always "Apply it" holding the Case File, the Build or Field Kit,
  the Check and the Interview Questions lesson.
- **Only three optional deep dives** - `containers-and-cloud-floor` (module 2), `cost-and-latency-on-site`
  (module 11) and `your-dependencies-their-risk` (module 13). Deep dives do not count towards the certificate, so
  nothing a later Build depends on could be marked optional.
- **Lesson ids** are descriptive and prefix-free, unique across the whole course (the generator asserts it). The
  module ids `fde-role`, `fde-interviews` and `fde-capstone` are kept from the old skeleton, so the roadmap topics
  that already point at them keep working.
- **No reteaching.** Link-outs noted in the plans: the Python language to `python-for-ai`
  (`python-sql-http-floor`), the FastAPI framework to the shared module 5 (`service-and-staff-screen`), model-call
  mechanics to shared module 3 (Field Notes), retrieval to shared module 4, the prompt-injection catalogue to
  `prompt-engineering` (`injection-from-customers`), the agent loop to shared module 7.
- **Every source is `new`.** There is no existing forward-deployed text in the repo to adapt or replace, so the
  review sheet's `source` column is `new` throughout.

### Deviations from the brief

| Deviation | Why |
|---|---|
| Field Notes are a chapter in module 8, not lessons inside modules 3-7 | The shared-module feature does not support mixing (`docs/CONTENT_GUIDE.md`); the brief, section 2, names this as the fallback. |
| 142 own units rather than 120-140 | The three Field Notes lessons the shared modules cannot hold. Two units over the top of the range. |
| Module 22 has no Interview Questions lesson | Module 21 is nine units of interview preparation, including an Interview Questions lesson drawn from every round; a second one in the capstone would duplicate it. |
| Module 21 gets a Field Kit rather than a Build | It is a career module, not an engineering one; the story bank is a reusable filled-in template, which is what a Field Kit is. |

### Titles renamed for originality

The first fuzzy run flagged two lesson titles. Both were renamed; nothing else matched, and **no module title was
flagged**, so none of the fixed titles had to be touched.

| original draft | renamed to | flagged against |
|---|---|---|
| Configuration, environments and secrets you never commit | Three environments, one settings object, zero committed secrets | "environments configuration and secrets" (0.60 word overlap) |
| GDPR, DPDP, SOC 2, ISO 27001 and sector rules, at engineer depth | Privacy laws and security standards, at the depth an engineer needs | shares four words in a row with "introduction to soc 2 and iso 27001" |

A further set of drafts was rewritten **before** the first run, because they were close paraphrases of titles in the
reference files: a lesson on refusing work ("saying no, saying not yet, and saying it early"), a lesson on hearing
what a meeting did not say, a lesson on drawing the map of who decides, a lesson on answering a named person's
questionnaire, a lesson on how a client makes, loses and argues about money, and a lesson on mapping the systems a
tool leans on. The versions in the outline are ours.

---

## 2. Engagement bible: the cast

All organisations, people and data below are **fictional** and must be labelled as such wherever they appear.
Writers use these names exactly; do not invent new ones without adding them here.

**Vendor:** Ostrava Analytics - a mid-sized AI vendor, about 180 people, sells an assistant platform to utilities
and councils.
**Client:** Kestrel Water - a fictional regional water utility, about 1.1 million household accounts (a fictional
figure; never present it as a real statistic).
**Product:** Waterline Assist. **Python package:** `waterline/`. **Client database:** `kestrel.db` (SQLite).
**Blocklisted names (never use):** Larkfield, Harbourline, Joan, Viktor, Rafael.

### Kestrel Water

| Name | Pronouns | Role | One line |
|---|---|---|---|
| Priya Dalgleish | she/her | Head of Customer Operations | The project sponsor from week five. Runs the contact centre, counts repeat contacts, will back you if the numbers are hers to check. |
| Gaurav Lindqvist | he/him | Head of Digital | The champion who brought Ostrava in - and **resigns in week five** for another utility, taking the mandate with him. |
| Noor Abubakar | they/them | IT Security Lead | Polite, unhurried, immovable. Asks for evidence rather than assurances and reads every answer you write twice. |
| Tomasz Brennan | he/him | Field Operations Manager | Runs the crews and the work-order queue. Distrusts anything that adds radio chatter; wants safety jobs raised automatically. |
| Eleni Marchetti | she/her | Finance Controller | Owns the refund limit and the monthly figures. Will ask where any number came from and has a different one. |
| Dev Okonjo | they/them | Senior contact-centre agent, 14 years on the phones | Openly sceptical at the start; becomes the best source of edge cases and the strongest voice at go-live. |
| Maja Thornbury | she/her | Data engineer, part-time on the project | Owns the nightly exports. Overloaded, helpful, and the only person who knows why the `source` column lies. |
| Ifeoma Vasquez | they/them | Head of IT Operations and Change | Chairs the change advisory board, owns the release calendar and the freeze windows. Not hostile, just booked: the question is never "may we?" but "which Thursday?". Added by the orchestrator after module 1; nobody owned change management or go-live mechanics, which modules 12, 13, 17 and 22 all need. |

### Ostrava Analytics

| Name | Pronouns | Role | One line |
|---|---|---|---|
| Serafina Oyelaran | she/her | Account and engagement lead | Protects margin, hates surprises, will defend you to the client if she hears bad news first. |
| Cal Rutherford | they/them | Product manager, Ostrava HQ | Receives the product feedback briefs, has forty of them, and says no kindly. |
| *(the learner)* | - | Forward deployed engineer | Written as "you" throughout. |

---

## 3. Engagement bible: the shared data model

Module 1 (`engagement-data-model`) defines these inline; every later module uses them unchanged. SQLite, loaded by
`waterline/db.py` from fictional seed files in `waterline/data/`. Money is in GBP.

```
accounts(account_id TEXT PK, premise_id TEXT, holder_name TEXT, address TEXT, postcode TEXT,
         tariff TEXT, meter_id TEXT, vulnerable_flag INTEGER, opened_on DATE, status TEXT)

meter_readings(reading_id INTEGER PK, meter_id TEXT, read_on DATE, value_m3 REAL,
               source TEXT CHECK (source IN ('customer','smart','visit','estimate')),
               quality TEXT)            -- 'ok' | 'suspect' | 'rejected'

bills(bill_id TEXT PK, account_id TEXT, period_start DATE, period_end DATE,
      consumption_m3 REAL, amount_gbp REAL, estimated INTEGER, issued_on DATE, status TEXT)

contacts(contact_id TEXT PK, account_id TEXT, received_at TIMESTAMP,
         channel TEXT CHECK (channel IN ('email','webform','phone_note')),
         subject TEXT, body TEXT, language TEXT, triage_label TEXT, priority INTEGER)

work_orders(order_id TEXT PK, account_id TEXT, premise_id TEXT,
            kind TEXT CHECK (kind IN ('leak','meter_read','meter_swap','pressure','safety')),
            priority INTEGER, raised_at TIMESTAMP, due_by DATE, crew TEXT, status TEXT, notes TEXT)

policy_rules(rule_id TEXT PK, topic TEXT, text TEXT, effective_from DATE,
             max_refund_gbp REAL, requires_human INTEGER, source_doc TEXT)
```

Two tables are **added later** and must not appear before their module:

```
decisions(decision_id TEXT PK, contact_id TEXT, outcome TEXT, refund_gbp REAL, rule_ids TEXT,
          confidence REAL, model_version TEXT, prompt_version TEXT, created_at TIMESTAMP,
          reviewed_by TEXT, review_state TEXT)              -- added in module 11

audit_log(event_id INTEGER PK, at TIMESTAMP, actor TEXT, action TEXT, subject_type TEXT,
          subject_id TEXT, detail_json TEXT, prev_hash TEXT, hash TEXT)   -- added in module 13
```

Fixed facts writers must not contradict: refunds above **£75** need a human approver (Eleni's limit, set in module
11 and disputed in module 17); anything with `kind='safety'` is always reviewed by a person; the dirty export used
from module 10 onwards records **estimated** readings with `source='smart'`, which is the week-four data problem.

---

## 4. Engagement bible: `waterline/` and the Build plan

```
waterline/
  __init__.py
  config.py        settings from environment variables                     (module 2)
  models.py        ChatModel protocol, ScriptedModel, provider adapters    (module 2)
  data/            fictional Kestrel seed files (JSON/CSV)                 (module 2)
  db.py            SQLite schema, seeds, connection                        (module 2)
  api.py           FastAPI service, grown module by module                 (module 2)
  screen/          plain HTML staff pages                                  (module 2)
  intake.py        email and web form into a Contact record                (module 9)
  draft.py         draft a reply from account, bill and rule               (module 9)
  profile.py       table profiling                                         (module 10)
  quality.py       named nightly assertions with thresholds                (module 10)
  triage.py        label and extract from untrusted text                   (module 11)
  policy.py        the rules table as tested code                          (module 11, from module 14's kit)
  decide.py        dispute outcome, refund, confidence, rule ids           (module 11)
  review.py        the human review queue and approvals                    (module 11)
  evals/           60 labelled contacts + runner, 8 injection fixtures     (module 11)
  identity.py      staff, roles, deny-by-default permission checks         (module 12)
  deps.py          dependency sheet for the client's four systems          (module 12)
  audit.py         hash-chained audit entries                              (module 13)
  workorders.py    create and prioritise field work orders                 (module 12)
tests/             pytest-style tests that also run as plain scripts
docs/              data-request.md (10), threat-sheet.md + security-answers.md (13),
                   runbook.md + handover pack (17)
scripts/           demo_draft.py (9), check_export.py (10), golive_check.py (22)
```

**The provider pattern, mirroring `delaydesk.models` in the Agentic course:** `models.py` defines a `ChatModel`
protocol with one method; `ScriptedModel` replays a fixed list of responses deterministically and is what every test
and every Build uses; thin `OpenAIAdapter` / `AnthropicAdapter` classes read their key from an environment variable
and are never exercised in a test. **Everything in this course runs offline.** No key is ever written in a lesson,
real or fake-looking. SQLite for the client's systems, FastAPI for the service, a minimal Streamlit or plain HTML
screen for staff, `pytest`-style asserts that also run as plain scripts.

**Which Build adds what:** module 2 the skeleton; 9 intake and draft; 10 profiling, quality checks and the data
request; 11 triage, policy, decide, review and the eval set; 12 identity, roles, the dependency sheet and work orders
written into the client's field system; 13 the audit trail, the threat sheet and the security answer set; 22 the
go-live check and the handover pack.
Field-module kits feed the Builds rather than adding code: module 14's rules table is the input to `policy.py`,
module 17's runbook is `docs/runbook.md`, module 8's scope note supplies the acceptance checks the capstone is
graded against.

---

## 4b. Engagement bible: change control (added after module 8)

Facts introduced by module 8 and now canonical. Modules 12, 13, 17 and 22 reuse these and invent no others.

- **Ifeoma Vasquez's change board sits on Tuesdays.** A change needs **ten working days** from a complete
  submission to the board's decision.
- **Change freeze: 23 March 2026 to the end of the financial year (31 March 2026).**
- **"The week of the pressure incident", December 2025** - an unusual week deliberately left inside the baseline
  period, named in `baselines-before-metrics`. Coherent with `work_orders.kind = 'pressure'`. No further detail:
  later modules may refer to it but must not invent its story.

### Who wires the draft behind an endpoint (added after module 9)

Module 9's Build deliberately leaves `waterline/api.py` unchanged and puts the endpoint wiring in its Stretch goal,
which keeps module 10 a clean base. That means **no module owned the wiring**. It is now **module 11's**: module 11
introduces the human review queue, which needs an HTTP surface anyway, so module 11's Build wires `draft` and the
review queue behind endpoints in `api.py`. Module 10 touches no HTTP surface.

### The go-live/freeze collision is deliberate, not a mistake

Week 11 of the engagement is **23-27 March 2026**, which is exactly when the freeze starts. Do not "fix" this by
moving either date. It is the course's best worked example of a change-management gate, and modules 17 and 22 teach
it as such: go-live needs a **freeze exemption**, submitted to the Tuesday board ten working days ahead (so by
**Tuesday 10 March**, which is week 9), with a named rollback owner and a back-out window. The exemption is granted
with conditions. An engineer who discovers the freeze in week 11 has already missed the submission date - that is
the lesson. Module 12 introduces the board and the ten-day rule; module 17 runs the exemption; module 22's go-live
check verifies it was approved before the release.

---

## 5. Engagement bible: the twelve-week plot

| Week | Beat | Module that carries it |
|---|---|---|
| 1 | Arrival, access requests, meeting the cast, the data you are handed | 1 |
| 1-2 | Two days on the contact-centre floor; the ask is a chatbot, the need is fewer repeat contacts | 8 |
| 3 | The four-day slice demoed to Gaurav and Priya, with its limits label | 9 |
| 4 | **The data problem:** estimated readings recorded as smart readings; the bad-news note to Priya | 10, and the note is module 15's Field Kit |
| 5 | **The champion leaves:** Gaurav Lindqvist resigns; Priya inherits the project | 16 |
| 6 | Identity, roles and a network you do not control | 12 |
| 6-7 | **The security review** with Noor Abubakar: threat sheet, questionnaire, audit trail | 13 |
| 7-8 | The business learned properly: glossary, policy as code, Dev Okonjo's edge cases | 14 |
| 8 | **The scope dispute:** Tomasz wants automatic safety work orders, Eleni wants everything capped; a change request | 17, with the commercial reading in 18 |
| 9-10 | Evals with two senior agents, the review queue, the money limit | 11 |
| 11 | **Go-live**, phased to one contact-centre team, with a rollback | 17 |
| 12 | Training, runbook, handover, the value report, the product feedback brief, closeout | 17, 18, 19, 20 |
| +30 days | The check after you left | 17 |

---

## 6. Field Kits and Case File candidates

### Field Kits (one per field module)

| Module | Field Kit | Artefacts |
|---|---|---|
| 1 `fde-role` | Engagement one-pager and first-week plan | Filled-in Kestrel one-pager, week-one meeting and access list, blanks |
| 8 `finding-the-problem` | Discovery interview guide and scope note | Guide with consent wording, scope note with baseline, acceptance checks, non-goals, blanks |
| 14 `client-business` | Domain glossary and rules table | Kestrel glossary, machine-readable rules table (input to `policy.py`), blanks |
| 15 `communication` | Weekly status report and bad-news note | Week-four report, the estimated-reading note to Priya, good/bad comparison, blanks |
| 16 `people-decisions` | Stakeholder map and champion-handover plan | Map at week one and week six, the 48-hour plan, new-sponsor questions, blanks |
| 17 `delivery-handover` | RAID log, change request and handover runbook | Week-eight RAID, the safety-work-order change request, the runbook, go-live checklist, blanks |
| 18 `commercial-side` | Value report and renewal brief | Baseline-to-result report with caveats, the brief for Serafina, blanks |
| 19 `field-to-product` | Product feedback brief | Filled-in brief to Cal Rutherford with evidence, triage rubric, blank |
| 20 `sustaining-field-work` | Closeout note and portfolio entry | Kestrel closeout, confidentiality-safe portfolio entry, redaction checklist, blanks |
| 21 `fde-interviews` | Story bank and four-week practice plan | Five written stories, blank template, weekly schedule |

The brief's two remaining candidates are carried by **Builds**, because they belong to engineering modules: the
**data request** is `docs/data-request.md` in module 10, and the **security questionnaire answer set** is
`docs/security-answers.md` in module 13.

### Case File candidates

Every one must be re-verified by the writer against the named source before a word is written. No invented numbers,
names, quotes or dates. Where a writer cannot confirm the facts, they use a **clearly labelled hypothetical**
instead - this is always allowed and never a failure.

| Module | Candidate | Source type | Confidence |
|---|---|---|---|
| 1 | A statewide emergency alert sent in error during a drill | National communications regulator's published investigation; the state agency's own review | High |
| 2 | A trading firm's release that reached seven servers of eight | Securities regulator's published administrative proceeding | High |
| 8 | A search-derived health indicator that drifted from reality | Peer-reviewed analysis in a scientific journal | High |
| 9 | An algorithmic home-buying programme scaled then wound down | The company's own published quarterly results and statement | High |
| 10 | Case records truncated by a legacy spreadsheet file format | Government statements and the subsequent public review | Medium - **FLAG:** a reference pairs a different spreadsheet incident with its data module. Verify, or use the hypothetical. |
| 11 | A public-sector business assistant giving unlawful advice | Investigative reporting plus the authority's own public response | Medium - **FLAG:** verify from the authority's statement; fallback hypothetical is a utility assistant approving a forbidden refund. |
| 12 | A global outage where internal tools and building access shared the failed network | The company's own engineering postmortem | High |
| 13 | A credit bureau breach from a known unpatched component | National audit office report; the company's own disclosures | High (alternative: the Orion build compromise, from the national cyber agency's advisories - **FLAG**, possible overlap with a reference) |
| 14 | A bank's risk model transcribed wrongly into a spreadsheet | Public legislative subcommittee report | High |
| 15 | A flight-control behaviour not explained to operators or fully disclosed | Legislative committee report; regulator-commissioned technical review | High |
| 16 | Concerns that lost to schedule and cost on an offshore rig | Presidential commission report | High |
| 17 | An airport's automated baggage system commissioned against a fixed opening date | National audit office report | High |
| 18 | A national health IT programme whose contracts unravelled | National audit office reports; public accounts committee | High |
| 19 | A downstream project that carried out-of-tree patches for years | The projects' own published records and mailing-list history | Medium - **FLAG:** keep it general, verify dates, or use the hypothetical. |
| 20 | An air traffic flow system halted by a rare valid input, with slow escalation | Independent review commissioned by the aviation regulator | High |
| 21, 22 | None - the brief says no Case File is required | - | - |

Two canonical spaceflight cases were **deliberately not used** for communication or stakeholders: the reference
courses pair warning-never-delivered incidents with exactly those modules, and the brief forbids reusing the
incident a reference pairs with the same topic.

---

## 7. Coverage check

### Reference C (the other forward-deployed course)

| Their area | Where we cover it |
|---|---|
| Introduction, setup, the engagement, shared data | Module 1 (`workbench-setup` folded into `fde-toolkit`; `kestrel-water-brief`, `engagement-data-model`) |
| Engineering floor: toolkit, backend, staff screen, infrastructure, service skeleton | Module 2 entirely, plus shared module 5 for FastAPI depth |
| Speed of delivery: prototype, labelling it, vague request to prototype | Module 9 |
| Discovery and problem framing | Module 8 (`observe-before-you-build`, `interviews-and-shadowing`, `ask-need-and-the-gap`, `baselines-before-metrics`, `scope-with-non-goals`) |
| Their data: getting it, cleaning it, defending it | Module 10 |
| AI and LLM application work: untrusted email, deployment, trust | Module 11, plus shared modules 3, 4, 6 |
| Enterprise integration: identity, networks, dependent systems, gates | Module 12 |
| Security and compliance: baseline, questionnaire, review | Module 13 |
| Domain immersion: money, language, rules as code | Module 14 |
| Communication: writing, demos, bad news, listening | Module 15 |
| Stakeholders and politics: the map, conflicting promises, a departure | Module 16 |
| Delivery management: kickoff to handover | Module 17 |
| Commercial awareness: before and after the contract | Module 18 |
| Product feedback loop: what belongs upstream, forks | Module 19 |
| Operating in the field: access, travel, go-live weeks | Module 20 |
| Professional practice: saying no, what you take away | Module 20 (`three-ways-to-refuse`, `kit-closeout-and-portfolio`) |

Nothing from reference C is deliberately omitted.

### Reference A (the AIdemy forward-deployed handbook)

Reference A is mostly a full AI-engineering curriculum with five client-facing courses at the end. The
engineering two-thirds is already ours in other courses, which is what the shared modules and link-outs are for.

| Their area | Where we cover it |
|---|---|
| LLM foundations, transformers, prompting, structured output | `ai-engineer` and `prompt-engineering`; shared module 3; link-outs noted in the plans |
| Python, project structure, HTTP/REST, FastAPI, async | `python-for-ai` and `ai-engineer`; shared module 5; module 2's floor lesson |
| RAG: retrieval, embeddings, chunking, vector stores, evaluation, advanced and agentic RAG | `rag-engineering`; shared module 4 |
| Fine-tuning, PEFT, training infrastructure, local inference | **Left out on purpose.** A forward deployed engineer almost never trains a model on a twelve-week engagement, and `ai-engineer` already covers when to fine-tune versus retrieve. Module 8's Field Notes name it as a decision, not a skill to learn here. |
| Agents, tools, MCP, LangGraph, CrewAI, memory, agent safety | `agentic-ai-engineer`; shared module 7; Field Notes on autonomy |
| Deployment, Docker, CI/CD, AWS, observability | **Partly left out.** `containers-and-cloud-floor` (deep dive) and shared module 6 cover what a client asks. Cloud-provider-specific deployment is not a forward-deployed skill - you deploy into the client's estate, which is modules 12 and 13. |
| Client discovery, consulting, scoping, requirements, acceptance, baselines | Module 8 |
| Enterprise data access: legacy schemas, lineage, entity resolution, quality, PII, connectors, OAuth, rate limits | Module 10, with OAuth/service accounts and rate limits in module 12 (`sso-and-who-the-user-is`, `systems-you-now-depend-on`) |
| Enterprise deployment and architecture: on-premises, VPC, air-gapped, IAM, SSO, RBAC, multi-tenancy, hosting choice, capacity, ADRs | Module 12; capacity and cost in `cost-and-latency-on-site`. **Multi-tenancy is light on purpose** - it is a product concern, and an FDE deploys into one tenant. |
| Compliance, security, human loop: privacy law, audit logging, retention, SOC 2, ISO 27001, threat modelling, prompt injection, least privilege, human approval, incident response | Module 13, plus `injection-from-customers` and `who-approves-what` in module 11 and `personal-data-smallest-set` in module 10 |
| Stakeholder consulting, architecture defence, handover, runbooks, adoption, pilot to production | Modules 15, 16 and 17 |
| Capstone: end-to-end enterprise solution | Module 22 |

### What this course has that neither reference has

1. **A placement check** that routes a learner into one of modules 1-8 across both engineering and field skills.
2. **Interview Questions in every module** and a whole module (21) on the forward deployed loop - formats, worked
   transcripts, a story bank and a four-week practice plan. Neither reference prepares for the job interview.
3. **Field Kits as the deliverable**: ten filled-in, reusable templates plus blanks, so a learner leaves with
   artefacts they can use at work on Monday, not just an understanding.
4. **Case Files held to a factual standard**: real, publicly reported incidents with the source type named, no
   invented numbers or quotes, and a labelled hypothetical whenever the facts cannot be confirmed.
5. **Shared modules** that reuse the AI Engineer and Agentic AI Engineer material instead of re-teaching it, with
   three Field Notes lessons that translate each one onto a client site.
6. **One package across the whole course** - `waterline/` - that runs entirely offline against a deterministic
   scripted model, with an explicit module-by-module file plan so nothing is hand-waved.
7. **Compliance written for engineers**, naming the official source for each framework and sending every real
   decision to the client's legal team.

---

## 8. Roadmap repointing

`content/roadmap-topics.json` only. Topic ids, titles and levels are unchanged; links were added or repointed.

**Repointed** (the old module ids no longer exist):

| Topic | Was | Now |
|---|---|---|
| `fde-interviews` | `forward-deployed-engineer/client-discovery` | module `finding-the-problem` |
| `fde-sources` | `forward-deployed-engineer/enterprise-data-access` | module `client-data` |
| `fde-refarch` | `forward-deployed-engineer/enterprise-architecture` | module `fitting-their-systems` |
| `fde-threat` | `forward-deployed-engineer/security-compliance` | module `security-review` |
| `fde-demo` | `forward-deployed-engineer/stakeholder-handover` | module `communication` |
| `fdi-loop` | `forward-deployed-engineer/fde-interview-prep` | module `fde-interviews` |

`fde-role` and `fdc-brief` already pointed at module ids that survive (`fde-role`, `fde-capstone`); both were kept
and given a lesson link as well.

**Added** lesson or module links for the topics the new outline now covers: `fde-process`, `fde-usecase`,
`fde-success`, `fde-scope`, `fde-risk`, `fde-pilot`, `fde-etl`, `fde-legacy`, `fde-sso`, `fde-permsync`,
`fde-network`, `fde-observe`, `fde-pii`, `fde-audit`, `fde-frameworks`, `fde-vendor`, `fde-llmrisk`, `fde-status`,
`fde-adoption`, `fde-feedback`, `fde-conflict`, `fde-docs`, `fde-runbook`, `fde-training`, `fde-support`,
`fdi-case`, `fdi-roleplay`, `fdi-story`, `fdc-build`, `fdc-present`, `work-comm`, `work-scope`, `work-decisions`,
`sec-inject`, `sec-agency`, `sec-leak`. Topics with no honest home in this course (`fde-feasible`,
`fde-buyvsbuild`, `fde-gateway`, `fde-hosting`, `fde-tenancy`, `fde-scale`, `fde-residency`, `fde-estimate`) were
left alone rather than linked loosely.

**`content/roadmaps.json` had to be edited after all.** Four of the Forward Deployed roadmap's *stage milestones*
pointed at module ids that no longer exist, and the server refuses to start on an unresolvable link. Only the
`link.ref` values changed; stage titles, milestone titles, groups and topic lists are untouched:

| Stage | Was | Now |
|---|---|---|
| Client Discovery and Scoping | `client-discovery` | `finding-the-problem` |
| Integration and Enterprise Architecture | `enterprise-architecture` | `fitting-their-systems` |
| Security, Privacy and Compliance | `security-compliance` | `security-review` |
| Deployment and Handover | `stakeholder-handover` | `delivery-handover` |

The Capstone stage already pointed at `fde-capstone`, which survives.

**Two tests had to be updated**, because they assert the real course content rather than a fixture:
`test/courses.test.js` and `test/round4-catalogue.test.js` both listed the FDE shared modules as exactly four
modules from AI Engineer. Module 7 (`fde-agents`, shared from `agentic-ai-engineer/agent-loop`) is new in the
brief, so both assertions now expect five. No app code was touched.

---

## 9. Checks run

- `node scripts/check-originality.js --fuzzy <reference A> <reference B> <reference C> forward-deployed-engineer`
  -> **No matching titles.** (Two titles were renamed to get there; see section 1.)
- `npm test` -> **157 pass, 0 fail**, after the two content assertions above were updated.
- `node scripts/content-status.js` -> rewrote `content/CONTENT_PROGRESS.md`.
- Server started locally on a spare port. `content/roadmaps.json` and `content/roadmap-topics.json` validated at
  startup. `/courses/forward-deployed-engineer` returned 200 and the catalogue showed 23 modules: 142 own lesson
  entries, all "coming soon", plus 30 entries pulled in from the five shared modules (20 of them already written in
  the AI Engineer course, 10 still coming soon in the Agentic course). `/roadmaps/forward-deployed-engineer`
  returned 200. The server was stopped.

---

## 10. For the orchestrator

1. **142 own units, two over the brief's range.** Cut one Field Notes lesson and one more Lesson if the range is
   hard; the obvious candidates are `field-notes-agents-on-site` and `embedded-or-project` (already folded into
   `role-boundaries`).
2. **Three Case File candidates are flagged medium confidence** (modules 10, 11, 19). Writers must verify them
   against the named source or use a labelled hypothetical. The reviewer should challenge every factual claim.
3. **The agentic source module `agent-loop` is still being written.** Module 7 will show "coming soon" lessons
   until that course's stage 2 finishes. Expected; no action.
4. **Old FDE module URLs** (`client-discovery`, `enterprise-data-access`, `enterprise-architecture`,
   `security-compliance`, `stakeholder-handover`, `fde-interview-prep`) now 404. The brief, section 4, asks for
   redirects to the closest new module and for database rows referencing the old ids to be mapped. **Neither was
   done in stage 1** - redirects live in app code, which the outline stage may not touch, and the database is out of
   bounds. The mapping to use is the table in section 8.
5. **`waterline/policy.py` is written in module 11 but its content comes from module 14's Field Kit.** Module 11's
   writer must define the rules table inline and module 14's writer must match it. The data model in section 3 is
   the contract between them.
