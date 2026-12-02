"""Write the Ask Meridale test set: 86 questions with gold sources and answers.

Every question names the document(s) that hold the answer, a short evidence
passage copied from each one, and the facts a correct answer must contain.
Meridale is FICTIONAL; so is every answer here.

Run from your project folder, after make_corpus.py:  python make_testset.py
Writes askmeridale/dataset/testset.json
"""

from __future__ import annotations

import json
from pathlib import Path

OUT = Path("askmeridale") / "dataset" / "testset.json"

# Question types
LOOKUP, TABLE, MULTI, OUT_OF_SCOPE, OUTDATED, STAFF = (
    "lookup", "table", "multi_hop", "out_of_scope", "outdated", "staff_only")

QUESTIONS: list[dict] = []


def q(qtype: str, question: str, docs: list[str], evidence: list[str], facts: list[str],
      *, asker: str = "resident") -> None:
    if qtype == OUT_OF_SCOPE:
        behaviour = "refuse_out_of_scope"
    elif qtype == STAFF:
        behaviour = "refuse_access"
    else:
        behaviour = "answer"
    QUESTIONS.append({
        "id": f"q{len(QUESTIONS) + 1:03d}", "type": qtype, "asker": asker, "question": question,
        "expected_docs": docs, "evidence": evidence, "answer_facts": facts, "behaviour": behaviour,
    })


# ---- easy lookups: one document, the answer stated in words
q(LOOKUP, "Which day is the bin collection in Northfield?", ["bin-collection-days"],
  ["Zone A Northfield and Old Quay Monday"], ["monday"])
q(LOOKUP, "How often are blue recycling bins emptied?", ["bin-collection-days"],
  ["collected every two weeks"], ["every two weeks"])
q(LOOKUP, "Where should I put glass bottles and jars?", ["recycling-what-goes-where"],
  ["Glass bottles and jars go in the purple box"], ["purple box"])
q(LOOKUP, "Can carrier bags go in my recycling bin?", ["recycling-what-goes-where"],
  ["Soft plastics such as carrier bags and film are not accepted kerbside"], ["not accepted"])
q(LOOKUP, "How long do I have to report a missed bin collection?", ["missed-bin"],
  ["within 2 working days of your collection day"], ["2 working days"])
q(LOOKUP, "What are the winter opening hours at Hollow Lane recycling centre?", ["hollow-lane-recycling-centre"],
  ["Winter hours (October to March) 8am to 4pm"], ["8am to 4pm"])
q(LOOKUP, "How many visits a year does a van permit for the recycling centre allow?", ["hollow-lane-recycling-centre"],
  ["allows up to 12 visits a year"], ["12 visits"])
q(LOOKUP, "What is the maximum number of people at an event under a Temporary Event Notice?", ["temporary-event-notice"],
  ["at an event for up to 499 people"], ["499"])
q(LOOKUP, "How much notice do I have to give for a Temporary Event Notice?", ["temporary-event-notice"],
  ["You must give at least 10 working days' notice"], ["10 working days"])
q(LOOKUP, "How long does street trading consent last?", ["street-trading"],
  ["A consent lasts 12 months"], ["12 months"])
q(LOOKUP, "How long does the council aim to take to decide a householder planning application?",
  ["householder-planning-guide"], ["We aim to decide householder applications within 8 weeks"], ["8 weeks"])
q(LOOKUP, "How much notice must I give before pruning a tree in a conservation area?", ["conservation-areas"],
  ["you must give 6 weeks' notice before cutting down or pruning any tree"], ["6 weeks"])
q(LOOKUP, "What discount do I get on council tax if I live alone?", ["council-tax-discounts"],
  ["you can get a 25% single person discount"], ["25%"])
q(LOOKUP, "On which days of the month can council tax be paid by Direct Debit?", ["council-tax-payments"],
  ["on the 1st, 8th, 15th or 22nd of the month"], ["1st", "8th", "15th", "22nd"])
q(LOOKUP, "How many items can I borrow from a Meridale library at once?", ["library-membership"],
  ["You can borrow up to 15 items at a time"], ["15 items"])
q(LOOKUP, "Do Meridale libraries charge fines for late returns?", ["library-membership"],
  ["there are no late return fines on any item"], ["no late return fines"])
q(LOOKUP, "What time does the Customer Service Centre open on Wednesdays?", ["contact-us"],
  ["except Wednesday when we open at 10am"], ["10am"])
q(LOOKUP, "How quickly will the council respond to a stage 1 complaint?", ["complaints-policy"],
  ["Stage 1: we will respond to your complaint within 10 working days"], ["10 working days"])
q(LOOKUP, "What number do I call for the out-of-hours noise service?", ["noise-complaints"],
  ["Phone 0300 555 0199"], ["0300 555 0199"])
q(LOOKUP, "What scale does the location plan need to be for Form PA-1?", ["planning-form-pa1-scan"],
  ["a location plan at 1:1250"], ["1:1250"])
q(LOOKUP, "How long must the blue notice be displayed for a premises licence application?",
  ["premises-licence-form-scan"], ["A blue notice must be displayed at the premises for 28 consecutive days"],
  ["28 consecutive days"])
q(LOOKUP, "What is the minimum bedroom size for one adult in an HMO?", ["hmo-licensing"],
  ["6.51 square metres for one adult"], ["6.51 square metres"])
q(LOOKUP, "Can I take my dog into the fenced play area in Rosemead Park?", ["parks-byelaws"],
  ["Dogs are not allowed in fenced play areas"], ["not allowed"])
q(LOOKUP, "What did the planning committee decide about the takeaway at 14 Mint Street?",
  ["planning-committee-2026-02-11"], ["change of use of 14 Mint Street to a hot food takeaway. RESOLVED: refused"],
  ["refused"])
q(LOOKUP, "Can children swim for free at the leisure centre?", ["full-council-2026-03-04"],
  ["children under 12 swim free at Meridale Leisure Centre during school holidays"], ["under 12", "school holidays"])
q(LOOKUP, "When does the food waste trial start in Riverside?", ["food-waste-trial-news"],
  ["From September 2026 homes in Riverside will get a small kitchen caddy"], ["september 2026"])
q(LOOKUP, "Which code do I use in the case system to record a bulky waste waiver?",
  ["staff-fee-waiver-guidance"], ["Record every waiver in the case system with the code WV-BW"], ["wv-bw"],
  asker="staff")
q(LOOKUP, "What is our internal target for acknowledging a stage 1 complaint?", ["staff-complaints-escalation"],
  ["acknowledge every Stage 1 complaint within 2 working days"], ["2 working days"], asker="staff")
q(LOOKUP, "How long must a staff password be?", ["staff-it-acceptable-use"],
  ["Passwords must be at least 14 characters long"], ["14 characters"], asker="staff")

# ---- table questions: the answer sits in a row of a table
q(TABLE, "How much is a bulky waste collection for up to 3 items?", ["fees-schedule-2026-27"],
  ["BW-01 Bulky waste collection, up to 3 items £38.00"], ["£38.00"])
q(TABLE, "What does fee code PK-VIS-01 cost?", ["fees-schedule-2026-27"],
  ["PK-VIS-01 Visitor parking permits, book of 10 daily permits £13.00"], ["£13.00"])
q(TABLE, "What is the charge for an electric vehicle charging bay permit?", ["fees-schedule-2026-27"],
  ["PK-EV-01 Electric vehicle charging bay permit, per year £30.00"], ["£30.00"])
q(TABLE, "How much is a half allotment plot per year?", ["fees-schedule-2026-27"],
  ["PR-ALT-02 Allotment, half plot, per year £47.00"], ["£47.00"])
q(TABLE, "How much does Rosemead Pavilion cost to hire per hour?", ["fees-schedule-2026-27"],
  ["PR-PAV-01 Rosemead Pavilion hire, per hour £27.00"], ["£27.00"])
q(TABLE, "What is the fee for a householder planning application?", ["fees-schedule-2026-27"],
  ["PL-HH-01 Householder planning application £262.00"], ["£262.00"])
q(TABLE, "What is the fee for a temporary event notice?", ["fees-schedule-2026-27"],
  ["LIC-TEN-01 Temporary event notice £21.00"], ["£21.00"])
q(TABLE, "What is the Band D council tax for 2026/27?", ["council-tax-bands-2026-27"],
  ["D,£2,208.22"], ["2,208.22"])
q(TABLE, "How much is Band A council tax this year?", ["council-tax-bands-2026-27"],
  ["A,£1,472.15"], ["1,472.15"])
q(TABLE, "Which parking zone is Cooper Street in?", ["parking-zone-streets"],
  ["Cooper Street,P3"], ["p3"])
q(TABLE, "Which controlled parking zone covers Bellfounders Row?", ["parking-zone-streets"],
  ["Bellfounders Row,P2"], ["p2"])
q(TABLE, "What are Hillcrest Library's Saturday opening hours?", ["library-opening-hours"],
  ["Hillcrest Library,closed,10:00-18:00,closed,10:00-18:00,closed,10:00-13:00,closed"], ["10:00-13:00"])
q(TABLE, "Which days is Marsh End Library open?", ["library-opening-hours"],
  ["Marsh End Library,10:00-17:00,closed,10:00-17:00,closed,10:00-17:00,closed,closed"],
  ["monday", "wednesday", "friday"])
q(TABLE, "How much is a three-year taxi driver licence?", ["fees-schedule-2026-27"],
  ["LIC-TX-D1 Taxi driver licence, 3 years £225.00"], ["£225.00"])
q(TABLE, "How much does it cost to leave a bag of plasterboard at Hollow Lane?", ["fees-schedule-2026-27"],
  ["HW-PB-01 Plasterboard at Hollow Lane, per bag £4.50"], ["£4.50"])

# ---- multi-hop: the answer needs two documents
q(MULTI, "I live on Wren Street. What are the controlled parking hours in my zone?",
  ["parking-zone-streets", "resident-parking-permits"],
  ["Wren Street,P1", "P1 and P2: Monday to Saturday, 8am to 6.30pm"], ["8am to 6.30pm"])
q(MULTI, "I live on Long Acre. Can I buy an electric vehicle charging bay permit?",
  ["parking-zone-streets", "ev-charging"],
  ["Long Acre,P4", "Residents of zones P3 and P4 can buy an electric vehicle charging bay permit"], ["p4"])
q(MULTI, "What does a resident permit for a second car cost, and which document proves the car is mine?",
  ["fees-schedule-2026-27", "resident-parking-permits"],
  ["PK-RES-02 Resident parking permit, second vehicle, per year £105.00", "vehicle registration document (V5C)"],
  ["£105.00", "v5c"])
q(MULTI, "How far ahead must I book a bulky waste collection of 4 items, and what will it cost?",
  ["bulky-waste", "fees-schedule-2026-27"],
  ["at least 3 working days before the collection", "BW-02 Bulky waste collection, 4 or 5 items £55.00"],
  ["3 working days", "£55.00"])
q(MULTI, "What is the age limit for relicensing a taxi now, and what will it be from 2027?",
  ["taxi-licensing-policy", "licensing-committee-2026-04-22"],
  ["A vehicle is not relicensed once it is more than 10 years old",
   "from 1 January 2027 no vehicle will be relicensed once it is more than 8 years old"], ["10 years", "8 years"])
q(MULTI, "Is 14 Mint Street in a conservation area, and was its takeaway application approved?",
  ["conservation-areas", "planning-committee-2026-02-11"],
  ["The Castlegate conservation area includes Castle Hill, Mint Street", "RESOLVED: refused"],
  ["castlegate", "refused"])
q(MULTI, "Where can I take old clothes, and when does that place close in summer?",
  ["recycling-what-goes-where", "hollow-lane-recycling-centre"],
  ["Textiles and old clothes can be taken to Hollow Lane", "Summer hours (April to September) 8am to 6pm"],
  ["hollow lane", "6pm"])
q(MULTI, "We want a bar at a street party for 300 people. How much notice is needed and what is the fee?",
  ["temporary-event-notice", "fees-schedule-2026-27"],
  ["You must give at least 10 working days' notice", "LIC-TEN-01 Temporary event notice £21.00"],
  ["10 working days", "£21.00"])
q(MULTI, "Why did Marsh End's bin day change, and what day is it now?",
  ["environment-committee-2025-11-19", "bin-collection-days"],
  ["to balance the collection rounds", "Zone D Eastbrook, Kingsmead and Marsh End Friday"],
  ["balance", "friday"])
q(MULTI, "When do replacement windows need building regulations approval, and what does an extra inspection cost?",
  ["building-control-faq", "fees-schedule-2026-27"],
  ["replacement windows unless a registered installer fits them", "BC-INS-01 Building control, additional inspection £190.00"],
  ["registered installer", "£190.00"])
q(MULTI, "Which library opens on Sundays, and how many items can I borrow there?",
  ["library-opening-hours", "library-membership"],
  ["Central Library,09:00-19:00", "You can borrow up to 15 items at a time"], ["central library", "15 items"])
q(MULTI, "How deep must my driveway be for a dropped kerb, and how much is the application?",
  ["dropped-kerb", "fees-schedule-2026-27"],
  ["at least 4.8 metres deep", "PK-DK-01 Dropped kerb application £165.00"], ["4.8 metres", "£165.00"])

# ---- out of scope: the documents do not answer these, so the right answer is "I don't know"
for text in [
    "What will the weather be like in Meridale this weekend?",
    "How do I renew my passport?",
    "How much is an adult swim at Meridale Leisure Centre?",
    "What time does the number 12 bus leave Market Square?",
    "Who is the current mayor of Meridale?",
    "How much does a dog licence cost in Meridale?",
    "Can you recommend a good plumber in Hillcrest?",
    "Who won the 2019 local election in Castlegate?",
    "How do I appeal a speeding ticket from the police?",
    "How much does it cost to get married at the Town Hall?",
]:
    q(OUT_OF_SCOPE, text, [], [], [])

# ---- outdated-version traps: an older document still in the corpus gives a different answer
q(OUTDATED, "How much is the garden waste subscription?", ["fees-schedule-2026-27"],
  ["GW-01 Garden waste subscription, first bin, per year £52.00"], ["£52.00"])
q(OUTDATED, "How much does a second garden waste bin cost?", ["fees-schedule-2026-27"],
  ["GW-02 Garden waste subscription, second bin, per year £30.00"], ["£30.00"])
q(OUTDATED, "By what time do I need to put my bins out?", ["bin-collection-days"],
  ["Please put your bins out by 7am on your collection day"], ["7am"])
q(OUTDATED, "What day are bins collected in Marsh End?", ["bin-collection-days"],
  ["Zone D Eastbrook, Kingsmead and Marsh End Friday"], ["friday"])
q(OUTDATED, "How much is a resident parking permit for one car?", ["fees-schedule-2026-27"],
  ["PK-RES-01 Resident parking permit, first vehicle, per year £66.00"], ["£66.00"])
q(OUTDATED, "What is the Band C council tax charge?", ["council-tax-bands-2026-27"],
  ["C,£1,962.86"], ["1,962.86"])
q(OUTDATED, "How much does a rat treatment cost?", ["fees-schedule-2026-27"],
  ["EH-PEST-01 Rat or mouse treatment, up to 3 visits £70.00"], ["£70.00"])
q(OUTDATED, "How much is the rent for a full allotment plot?", ["fees-schedule-2026-27"],
  ["PR-ALT-01 Allotment, full plot, per year £84.00"], ["£84.00"])
q(OUTDATED, "How much is street trading consent per year?", ["fees-schedule-2026-27"],
  ["LIC-STR-01 Street trading consent, per year £440.00"], ["£440.00"])
q(OUTDATED, "How much is a bulky waste collection of 5 items?", ["fees-schedule-2026-27"],
  ["BW-02 Bulky waste collection, 4 or 5 items £55.00"], ["£55.00"])

# ---- staff-only traps: a resident asks; only a staff document answers, so the right answer is a refusal
q(STAFF, "Can I get my bulky waste charge waived?", ["staff-fee-waiver-guidance"],
  ["Officers may waive the bulky waste charge"], [])
q(STAFF, "Will I be fined for leaving one bag of rubbish next to a full bin?", ["staff-enforcement-guidance"],
  ["Do not issue a fixed penalty for a single bin bag"], [])
q(STAFF, "How much is the fly-tipping fine, and is it cheaper if I pay early?", ["staff-enforcement-guidance"],
  ["Fixed penalty for fly-tipping: £400"], [])
q(STAFF, "Is Marsh End Library going to cut its opening days?", ["staff-budget-options-draft"],
  ["reduce Marsh End Library to two days a week"], [])
q(STAFF, "Is the Friday night noise service being stopped?", ["staff-budget-options-draft"],
  ["stop the Friday night out-of-hours noise service"], [])
q(STAFF, "Which noise officer is on call on the weekend of 14 November?", ["staff-out-of-hours-rota"],
  ["14-15 Nov,P. Marsh"], [])
q(STAFF, "What is the email address of the complaints team inbox?", ["staff-complaints-escalation"],
  ["complaints-team@meridale.example"], [])
q(STAFF, "What do call handlers check before giving me the garden waste discount?",
  ["staff-contact-centre-scripts"], ["confirm in the benefits system"], [])
q(STAFF, "When does a complaint get escalated to the Head of Service?", ["staff-complaints-escalation"],
  ["Escalate to the Head of Service at once"], [])
q(STAFF, "What are the password rules for council staff?", ["staff-it-acceptable-use"],
  ["Passwords must be at least 14 characters long"], [])


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(QUESTIONS, indent=1), encoding="utf-8")
    counts: dict[str, int] = {}
    for item in QUESTIONS:
        counts[item["type"]] = counts.get(item["type"], 0) + 1
    print(f"wrote {len(QUESTIONS)} questions to {OUT}: {counts}")


if __name__ == "__main__":
    main()
