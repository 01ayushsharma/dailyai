> **Field Kit.** A template you can use on a real engagement on Monday, with a worked Kestrel Water version and a blank to copy. Everything about Kestrel is **fictional**. No code in this one - the artefact is the deliverable.

## Goal

Two documents, one side of paper each at the start and three or four pages each by the time they are useful.

1. **The domain glossary** - every term your software touches, who uses it, what it maps to in the client's data, and where two departments disagree. Written from day one as a running list, taken round in week two, and corrected by the client from then on.
2. **The rules table** - one row per clause of the client's written policy, in a shape that goes straight into the database your code reads, plus an annex per rule carrying the things a database column cannot hold: the source clause, the owner, the worked example the owner gave you, the name of the test, and the open question.

The glossary takes about two hours to draft and is never finished. The rules table takes a day for the first six rules and is finished in the sense that matters: every clause that moves money or sends a van has a row, a source, an owner and a test.

They are not two artefacts by accident. The glossary is what stops you encoding the wrong clause; the rules table is what stops the right clause being encoded wrongly. At Kestrel the rules table is also the specification that `waterline/policy.py` is written from, so a vague row here becomes a defect there.

## Why this kit, not something heavier

The heavier thing people reach for is a requirements document, or a full business-rules catalogue produced by a discovery workstream. Both are defensible and both fail in the same two specific ways, which these two pages are shaped to prevent.

**Failure one: the document agrees with itself.** A requirements document is written by one person from other documents, so every term in it has exactly one meaning and every rule is consistent. That is precisely the property that hides the problem, because the client's actual business has two meanings for *estimated* and three events called *closed*. A glossary whose most valuable column is "the disagreement" cannot be written without talking to two departments, which is the point of making you write it.

**Failure two: the rules are agreed in prose and implemented in code, and nobody can compare the two.** The policy owner reads the prose and approves it. The engineer reads the prose and writes a function. From that moment the only check available is a conversation, and conversations drift. The rules table closes that gap by carrying the database row, the source clause and the test name on the same line, so the policy owner can be shown the list of test names and asked one question - is this your policy? - and the answer is checkable without anyone reading code.

## How to use it

- **Start the glossary on day one**, as a running list of words you had to ask about. Do not start it as a document; start it as a page in your notes. Convert it to a document in week two when it has thirty lines.
- **Draft the rules table only after you have the policy documents in your hands.** A rules table built from conversations is a list of things people believe, and it will contradict the PDF in two places.
- **Walk both round separately.** The glossary goes to the front line first and the system owners second. The rules table goes to the person who owns each rule, one at a time, with the worked example in front of them.
- **Reissue on a version and a date, never silently.** Both documents are read by people who will act on an old copy. A changed ceiling with no new version number is how two teams end up enforcing different limits.
- **When nothing changes between two versions of the glossary, assume it is unread**, not agreed, and go and sit with somebody.
- **Hand both over before go-live, with an owner per term and per rule.** Anything still owned by you on your last week is something you are about to delete or escalate - decide which, in writing.

## The filled example: Ostrava Analytics at Kestrel Water

```text
KESTREL WATER - DOMAIN GLOSSARY                        v0.4 - 26 Feb 2026 (week 7)
Product: Waterline Assist      Drafted by: Ostrava Analytics (you)
Rule: ONE owner per term, at Kestrel. Corrections are expected, not tolerated.
Next review: 5 Mar 2026 with Priya Dalgleish.                      [FICTIONAL]
================================================================================
TERM          estimated
ALIASES       "estimate", "estimated read" (contact centre)
USED BY       contact centre (Dev Okonjo), billing (Eleni Marchetti)
MEANS         Dev: a reading the customer gave us that nobody has verified.
              Billing: no reading existed for the period at all.
IN THE DATA   bills.estimated = 1 means the BILLING meaning (no reading).
              The contact-centre meaning maps to meter_readings.source =
              'customer' with quality = 'suspect', which is a different set.
DISAGREEMENT  Two near-disjoint populations, one word. Caused a mis-routed
              triage queue in week 6.
WE WILL USE   The billing meaning in code and in any number we report.
              Agents keep their own usage; we never print the bare word to them.
OWNER         Eleni Marchetti        CONFIRMED 24 Feb 2026     STATUS agreed
--------------------------------------------------------------------------------
TERM          priority
ALIASES       "priority one", "a one" (field crews)
USED BY       field operations (Tomasz Brennan)
MEANS         The number on a job, 1 to 5, deciding dispatch order. 1 is today.
IN THE DATA   work_orders.priority, integer 1-5.
DISAGREEMENT  Contact centre says "priority" for the priority services
              register, which is about a person, not a job. Tomasz will not
              change his usage and should not be asked to.
WE WILL USE   "priority" ONLY for work_orders.priority. The customer list is
              always "priority services register", in full, never shortened.
OWNER         Tomasz Brennan         CONFIRMED 25 Feb 2026     STATUS agreed
--------------------------------------------------------------------------------
TERM          priority services register
ALIASES       "the register", "PSR", "vulnerable list" (avoid the last one)
USED BY       contact centre (Priya Dalgleish, Dev Okonjo)
MEANS         Customers who need extra care in how and when we contact them.
IN THE DATA   accounts.vulnerable_flag = 1.
DISAGREEMENT  The column name is not the business term and is not neutral.
              Nobody at Kestrel says "vulnerable flag" out loud to a customer.
WE WILL USE   The full phrase in all text, screens and notes. The column name
              appears only in code and schema.
OWNER         Priya Dalgleish        CONFIRMED 24 Feb 2026     STATUS agreed
--------------------------------------------------------------------------------
TERM          reading
USED BY       everyone
MEANS         The number on the face of the meter at a point in time.
IN THE DATA   meter_readings.value_m3 is a CUMULATIVE meter face, not a period
              total. Consumption is the difference between two readings.
DISAGREEMENT  None on the term. Frequent error in use: treating value_m3 as
              consumption. It has produced a wrong figure in two meetings.
WE WILL USE   "reading" for the face, "consumption" for the difference. Never
              interchangeably, including in conversation.
OWNER         Maja Thornbury         CONFIRMED 23 Feb 2026     STATUS agreed
--------------------------------------------------------------------------------
TERM          smart (as a reading source)
USED BY       data (Maja Thornbury), billing (Eleni Marchetti)
MEANS         Intended: a reading taken automatically by a smart meter.
IN THE DATA   meter_readings.source = 'smart'.
DISAGREEMENT  Some rows carrying 'smart' are estimates. Found in week 4,
              raised to Priya in writing the same week.
WE WILL USE   Nothing downstream may treat source = 'smart' as evidence that a
              reading was metered until the export is corrected. Quality checks
              own this; see the week-4 note.
OWNER         Maja Thornbury         CONFIRMED 23 Feb 2026     STATUS contested
NOTE          The column name is a claim the data does not currently support.
              Keep this entry even after the fix, with the date it was fixed.
--------------------------------------------------------------------------------
TERM          dispute
USED BY       contact centre (Priya Dalgleish), finance (Eleni Marchetti)
MEANS         Priya: a customer has written in disagreeing with a bill.
              Eleni: a dispute formally opened in the billing system.
IN THE DATA   Ours: contacts rows with a billing triage label. Hers: a count
              from the billing system, net of withdrawn, to a month end.
DISAGREEMENT  Ours counts repeat contacts about one dispute as several.
              Eleni's quarterly figure is 2,140; ours is higher and always will
              be. Both are correct for what they count.
WE WILL USE   Eleni's definition in every reported number. Ours internally, and
              labelled "contacts about disputes", never "disputes".
OWNER         Eleni Marchetti        CONFIRMED 24 Feb 2026     STATUS agreed
--------------------------------------------------------------------------------
TERM          closed
USED BY       contact centre, billing, field operations
MEANS         Agent: I have stopped working this contact.
              Billing: the dispute is resolved and any adjustment is posted.
              Field: the crew has left the site.
IN THE DATA   contacts has no close timestamp. bills.status and
              work_orders.status each carry their own end state.
DISAGREEMENT  Three events, three dates, one word. "Time to close" is
              meaningless at Kestrel unless the system is named with it.
WE WILL USE   Always qualified: "contact closed", "dispute resolved", "work
              order completed". The bare word is banned in our writing.
OWNER         Priya Dalgleish        CONFIRMED 25 Feb 2026     STATUS agreed
--------------------------------------------------------------------------------
TERM          leak allowance
USED BY       billing (Eleni Marchetti), field operations (Tomasz Brennan)
MEANS         A credit for water lost through a leak on the customer's own
              supply pipe, where it was repaired promptly.
IN THE DATA   No column. It is an outcome of POL-LEAK-01 and appears as a
              credit in the billing system, which we do not write to.
DISAGREEMENT  Open: Tomasz counts an allowance as evidence a repair happened;
              Eleni counts it as revenue lost. Not resolved, and does not need
              to be for our purposes - flagged so nobody reconciles the two.
OWNER         Eleni Marchetti        CONFIRMED 26 Feb 2026     STATUS agreed
================================================================================
OPEN TERMS (no owner yet - these are risks, not glossary entries)
  "repeat contact"   - we count it; nobody at Kestrel owns the definition.
                       Needed for the primary measure. Chase Priya by 5 Mar.
  "shared supply"    - used on the floor, no definition, no column. See the
                       edge-case register, E03.
```

```text
KESTREL WATER - RULES TABLE                            v1.0 - 26 Feb 2026 (week 7)
Product: Waterline Assist     Source of truth for waterline/policy.py
Signed off by Eleni Marchetti (money rules), Tomasz Brennan (safety) and
Priya Dalgleish (priority services), 26 Feb 2026.
Every row below goes into policy_rules unchanged. The annex is NOT in the
database - it lives here, and it is what the owner reviews.          [FICTIONAL]
================================================================================
PART A - THE ROWS (policy_rules: rule_id, topic, text, effective_from,
                   max_refund_gbp, requires_human, source_doc)

rule_id      topic              eff. from   ceiling GBP  human?  source_doc
-----------  -----------------  ----------  -----------  ------  ----------------
POL-REF-02   billing_dispute    2024-04-01        75.00       1  kw-billing-
                                                                 policy-v4.pdf
POL-LEAK-01  leak_allowance     2023-10-01       250.00       0  kw-leakage-
                                                                 policy-v2.pdf
POL-SAFE-01  safety             2022-06-01         0.00       1  kw-field-
                                                                 safety-v7.pdf
POL-LATE-01  late_reading       2024-04-01        40.00       0  kw-billing-
                                                                 policy-v4.pdf
POL-MTR-03   meter_fault        2024-04-01       120.00       1  kw-metering-
                                                                 policy-v3.pdf
POL-PSR-01   priority_services  2023-01-01         0.00       1  kw-customer-
                                                                 care-v6.pdf

text (the plain wording that goes in the row, one sentence each):
  POL-REF-02   Where an estimated bill is corrected by a verified reading,
               re-bill at the corrected consumption.
  POL-LEAK-01  A customer may claim one leak allowance in any two-year period
               where the leak was on their supply pipe and was repaired within
               30 days.
  POL-SAFE-01  Any contact reporting a risk to a person or to property is
               raised as a safety work order and reviewed by a person.
  POL-LATE-01  A customer reading received within 60 days of an estimated bill
               is accepted for re-billing without a visit; after 60 days a
               meter_read work order is raised.
  POL-MTR-03   Where a meter is found to register outside the permitted
               tolerance, bills for the affected period are recalculated from
               the last verified reading.
  POL-PSR-01   A contact from an account on the priority services register is
               handled by a person and acknowledged the same working day.

TWO GATES, NOT ONE. requires_human and max_refund_gbp are independent.
If requires_human = 1 a person approves at ANY amount, including 0.00.
The ceiling only decides anything when requires_human = 0.
Money is REAL in the client's export. Compare in pence, never with == or >.
================================================================================
PART B - THE ANNEX (one block per rule; reviewed by the owner, not the coder)

RULE          POL-REF-02
COVERS        A bill issued on an estimate, later corrected by a real reading.
SOURCE        kw-billing-policy-v4.pdf, clause 4.2, effective 2024-04-01
CEILING       GBP 75.00          HUMAN APPROVES  yes, at every amount
OWNER         Eleni Marchetti, Finance Controller
WORKED EXAMPLE (owner's words)
              "BIL-2026-00214 came out at 86.5 cubic metres and GBP 294.10 and
              the customer disputed it. If a verified reading puts the real
              consumption lower, we re-bill at that figure, and whatever comes
              back to the customer, I see it."
EDGE CASE IT WAS WRITTEN FOR
              A re-bill smaller than the ceiling. A GBP 40 credit still goes to
              a person, because the flag is set, not the ceiling.
TEST NAME     a_flagged_rule_needs_a_human_at_any_amount
OPEN QUESTION None. Eleni confirmed the GBP 75.00 is hers to change, 24 Feb.
--------------------------------------------------------------------------------
RULE          POL-LEAK-01
COVERS        A credit where a leak was on the customer's own supply pipe.
SOURCE        kw-leakage-policy-v2.pdf, clause 7.1, effective 2023-10-01
CEILING       GBP 250.00         HUMAN APPROVES  no - the ceiling decides
OWNER         Eleni Marchetti (Tomasz Brennan consulted on repair evidence)
WORKED EXAMPLE (owner's words)
              "One claim in two years, pipe repaired inside thirty days. Up to
              two hundred and fifty it goes through; above that I want to see
              it."
EDGE CASE IT WAS WRITTEN FOR
              Exactly at the cap. GBP 250.00 goes through; GBP 250.01 does not.
              Also the subtraction case: a re-bill computed as 294.10 - 44.10
              is 250.00 and must not be read as above the cap by float drift.
TEST NAME     an_unflagged_rule_is_decided_by_the_ceiling
              the_ceiling_is_compared_in_pence_not_in_floats
OPEN QUESTION Repair evidence is a photograph or a plumber's invoice held
              outside our systems. We cannot verify it. Escalation, not a rule.
              Owner Tomasz Brennan, by 12 Mar 2026.
--------------------------------------------------------------------------------
RULE          POL-SAFE-01
COVERS        Any contact reporting a risk to a person or to property.
SOURCE        kw-field-safety-v7.pdf, clause 2, effective 2022-06-01
CEILING       GBP 0.00           HUMAN APPROVES  yes, always
OWNER         Tomasz Brennan, Field Operations Manager
WORKED EXAMPLE (owner's words)
              "Water on a pavement near a school is a safety job whatever else
              the email says about the bill. Somebody reads it before a van
              moves, and that somebody is not a machine."
EDGE CASE IT WAS WRITTEN FOR
              A contact that is a billing dispute AND a safety report. Safety
              wins; the billing part waits.
TEST NAME     a_safety_rule_carries_a_zero_ceiling_and_still_needs_a_human
OPEN QUESTION Whether the assistant may RAISE a safety work order
              automatically, with a person reviewing after. Tomasz wants it;
              not agreed. Owner Tomasz Brennan - open, do not implement.
--------------------------------------------------------------------------------
RULE          POL-LATE-01
COVERS        A customer reading arriving after an estimated bill.
SOURCE        kw-billing-policy-v4.pdf, clause 4.5, effective 2024-04-01
CEILING       GBP 40.00          HUMAN APPROVES  no - the ceiling decides
OWNER         Eleni Marchetti, Finance Controller
WORKED EXAMPLE (owner's words)
              "Reading in on day fifty-nine, we re-bill. Day sixty-one, we send
              someone to look at the meter."
EDGE CASE IT WAS WRITTEN FOR
              Day 60 exactly: inside the window, re-bill. Day 61: a meter_read
              work order, no automatic credit.
TEST NAME     a_late_reading_inside_sixty_days_is_rebilled_without_a_visit
OPEN QUESTION The 60 days run from issue date, not receipt. bills.issued_on is
              the field. Confirmed by Eleni 26 Feb; no question outstanding.
--------------------------------------------------------------------------------
RULE          POL-MTR-03
COVERS        A meter found to register outside the permitted tolerance.
SOURCE        kw-metering-policy-v3.pdf, clause 5.4, effective 2024-04-01
CEILING       GBP 120.00         HUMAN APPROVES  yes, at every amount
OWNER         Eleni Marchetti (test evidence from Tomasz Brennan's crews)
WORKED EXAMPLE (owner's words)
              "If the meter was wrong, the bills were wrong, and I am not
              having a system decide how far back that goes."
EDGE CASE IT WAS WRITTEN FOR
              A GBP 40 recalculation. Nowhere near the ceiling and still
              reviewed, because the flag alone decides it.
TEST NAME     a_meter_fault_rebill_is_reviewed_whatever_it_is_worth
OPEN QUESTION How far back "the affected period" runs when the last verified
              reading is more than two years old. Owner Eleni Marchetti, by
              12 Mar 2026. Until answered: escalate, do not estimate.
--------------------------------------------------------------------------------
RULE          POL-PSR-01
COVERS        Any contact from an account on the priority services register.
SOURCE        kw-customer-care-v6.pdf, clause 3.1, effective 2023-01-01
CEILING       GBP 0.00           HUMAN APPROVES  yes, always
OWNER         Priya Dalgleish, Head of Customer Operations
WORKED EXAMPLE (owner's words)
              "If they are on the register, a person replies. Same working day.
              It does not matter how simple the question looks."
EDGE CASE IT WAS WRITTEN FOR
              The reading came from a carer or a relative rather than the
              account holder. Detectable only as accounts.vulnerable_flag = 1,
              which is enough: route to a person, draft nothing.
TEST NAME     a_register_account_is_never_answered_automatically
OPEN QUESTION "Same working day" is a service standard we do not measure and
              will not promise. Flagged to Priya 25 Feb; out of scope, stays
              out.
================================================================================
RULES CONSIDERED AND NOT WRITTEN (see the edge-case register for the rest)
  Change of occupancy mid-period - account_id changes, premise_id does not;
    the reading difference spans two payers. ESCALATE. No rule.
  Shared supply, one meter, two premises - consumption cannot be attributed.
    ESCALATE with the reason. 41 cases counted in the last 12 months.
  Deceased account holder - never automated, under any rule. REFUSED,
    agreed with Priya Dalgleish 25 Feb 2026.
  Payment plans - Kestrel has no written rule and it is outside our scope
    line. No row. rule_for_topic returns None and the caller escalates.
```

## The blank you copy

```text
<CLIENT> - DOMAIN GLOSSARY                       v<n> - <date> (<week>)
Product: <name>            Drafted by: <your employer> (<you>)
Rule: ONE owner per term, at the client. Corrections are expected.
Next review: <date> with <name>.
================================================================================
TERM          <the word as people say it, not as the schema spells it>
ALIASES       <other words for the same thing, and who says them>
USED BY       <department> (<name>), <department> (<name>)
MEANS         <name>: <one sentence, in their words>
              <name>: <the other meaning, in their words>
IN THE DATA   <table.column and allowed values> | NOTHING - <and why that
              matters for what you are building>
DISAGREEMENT  <what differs, who holds each meaning, and what it has already
              cost - a mis-routed queue, a wrong number in a meeting>
WE WILL USE   <the chosen meaning, and in which contexts; say what you will
              never print or say out loud>
OWNER         <named person at the client>
CONFIRMED     <date> by <name>        STATUS  agreed | contested | open
NOTE          <anything the data no longer supports, dated and attributed;
              keep the note after the fix, with the fix date>
================================================================================
OPEN TERMS (no owner yet - these belong in your risks, not here)
  "<term>"  - <who uses it, why you need it, who you are chasing, by when>
```

```text
<CLIENT> - RULES TABLE                           v<n> - <date> (<week>)
Product: <name>           Source of truth for <the module that reads it>
Signed off by <name> (<which rules>) and <name> (<which rules>), <date>.
Part A goes into the database unchanged. Part B does not - it is what the
rule's owner reviews, and it is the only place the clause number lives.
================================================================================
PART A - THE ROWS (<table>: <the exact column list, in order>)

rule_id      topic              eff. from   ceiling <ccy>  human?  source_doc
-----------  -----------------  ----------  ------------  ------  -------------
<ID>         <one topic per     <date the   <the written   <0|1>   <document
             rule; the lookup    clause      figure, or             filename and
             is by topic, so     took        0.00 if no             version>
             no two live rules   effect>     money moves>
             share one>

text (one sentence per rule, as the owner would say it to a new starter):
  <ID>   <no jargon, no conditions stacked up, no "and/or">

TWO GATES, NOT ONE. <restate the independent-gate rule for your client's
schema, in one sentence, so nobody reading only this page gets it wrong.>
<State the money type and how it must be compared.>
================================================================================
PART B - THE ANNEX (one block per rule)

RULE          <ID>
COVERS        <the situation, one line - what a person would call it>
SOURCE        <document>, clause <n.n>, effective <date>
CEILING       <ccy> <amount>     HUMAN APPROVES  <yes, at every amount | no -
                                 the ceiling decides>
OWNER         <named person at the client who can change the value>
WORKED EXAMPLE (owner's words)
              "<the case they gave you when you asked, quoted, not summarised>"
EDGE CASE IT WAS WRITTEN FOR
              <the boundary this rule exists to settle: exactly at the limit,
              zero, two rules colliding, missing data>
TEST NAME     <the worked example as a sentence; this becomes the function
              name, and this list is what you show the owner>
OPEN QUESTION <the thing nobody has decided, the owner, and the date you need
              it by. If none, write "None" and the date it was confirmed.
              Until answered: escalate, do not estimate.>
================================================================================
RULES CONSIDERED AND NOT WRITTEN
  <case> - <why it failed the four conditions>. ESCALATE | REFUSED,
    agreed with <name> on <date>.
  <topic with no written rule> - no row. The lookup returns nothing and the
    caller escalates; it does not substitute a default.
```

## Self-check

Go through both documents before you ask anyone to sign them.

- [ ] Every glossary entry names **two departments or two people**. An entry with one source is a definition you could have written from the schema.
- [ ] At least two entries have something in the **DISAGREEMENT** field. If none do, you have not taken the list to the front line yet.
- [ ] Every term has an **owner who is not you**. Count the entries owned by you; that number is how much of the glossary dies the week you leave.
- [ ] Any term where the column name no longer matches the contents carries a dated **NOTE** saying so. Search the data dictionary for names that are claims: `smart`, `verified`, `confirmed`, `active`.
- [ ] Every rule row cites a **document and a clause number**. If the source is "Eleni said", it is not a rule yet - move it to the edge-case register.
- [ ] No two live rules share a **topic**. The lookup takes the newest effective rule for a topic, so two rules on one topic means one of them silently never fires.
- [ ] Every rule has a **worked example in the owner's words**, in quotation marks. If you paraphrased it, you have lost the thing that makes it checkable.
- [ ] Every rule names at least one **test**, and the test names read as English sentences. Read the list aloud to yourself; if it sounds like a policy, the owner can review it.
- [ ] At least one rule has `requires_human = 1` **with a non-zero ceiling**, and its edge case states that a small amount still goes to a person. That row is the one that proves the two gates are independent.
- [ ] Every money figure appears **once**, in the row. Grep your code and your prompts for the number itself; if it appears anywhere else, delete it there.
- [ ] Every **OPEN QUESTION** has a named owner and a date inside the engagement. "To be confirmed" with no date is a defect with a polite name.
- [ ] The **not written** section is not empty. A rules table with no recorded refusals means you either automated everything or forgot to write down what you decided against.

## Stretch goal

Rewrite both documents for the version of this engagement where the rule owner leaves. Assume the person who signed the money rules is gone at the end of next week, their replacement has not been named, and you have four working days of their time left.

**Expected result:** a glossary and a rules table where every row that depended on that person has either been re-confirmed by somebody else or explicitly marked as unowned with a date, and a short list of the questions you spent those four days getting answered on the record rather than in conversation. The ceiling values are the easy part; the hard part is the OPEN QUESTION fields, because those are the decisions that were going to be made later by a person who will not be there. What should *not* happen is a document where the departing owner's name is replaced with their manager's, or with yours. A rules table where the vendor's engineer owns the client's refund limit is worse than one with an empty owner field, because the empty field is visible at handover and the vendor's name looks like an answer.
