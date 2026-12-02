"""Write the Ask Meridale corpus: 57 short documents plus a manifest.

Meridale City Council is FICTIONAL. Every street, fee, phone number, person and
decision below was invented for the RAG Engineer course.

Run from your project folder:  python make_corpus.py
Writes askmeridale/dataset/docs/*  and  askmeridale/dataset/manifest.json
"""

from __future__ import annotations

import json
from pathlib import Path

OUT = Path("askmeridale") / "dataset"


def web_page(title: str, body: str, updated: str) -> str:
    """Every council web page shares this template, banner and all."""
    return f"""<!DOCTYPE html>
<html lang="en"><head><title>{title} | Meridale City Council</title></head>
<body>
<div class="cookie-banner">We use cookies to make this site work and to understand how it is used. <button>Accept all cookies</button></div>
<nav><a href="/">Home</a> | <a href="/bins">Bins and recycling</a> | <a href="/parking">Parking</a> | <a href="/council-tax">Council tax</a> | <a href="/planning">Planning</a> | <a href="/contact">Contact us</a></nav>
<main>
<h1>{title}</h1>
{body.strip()}
<p class="updated">Last updated: {updated}</p>
</main>
<footer>Meridale City Council is fictional. This site was invented for the RAG Engineer course.</footer>
</body></html>
"""


def pdf_text(ref: str, pages: list[str]) -> str:
    """Text as a PDF extractor returns it: a running header and footer on every page."""
    out = []
    for n, page in enumerate(pages, start=1):
        out.append(
            f"MERIDALE CITY COUNCIL (FICTIONAL)        {ref}\n"
            f"{page.strip()}\n"
            f"Page {n} of {len(pages)}"
        )
    return "\n\f\n".join(out)


DOCS: list[dict] = []


def add(id: str, title: str, fmt: str, dept: str, published: str, text: str, *,
        access: str = "public", version: str | None = None,
        supersedes: str | None = None) -> None:
    DOCS.append({
        "id": id, "title": title, "format": fmt, "department": dept,
        "access": access, "published": published, "version": version,
        "supersedes": supersedes, "text": text,
    })


# ---------------------------------------------------------------- waste
add("bin-collection-days", "Bin collection days", "html", "Waste", "2026-07-01", web_page(
    "Bin collection days", """
<p>Your collection day depends on the zone you live in.</p>
<table>
<tr><th>Zone</th><th>Areas</th><th>Collection day</th></tr>
<tr><td>Zone A</td><td>Northfield and Old Quay</td><td>Monday</td></tr>
<tr><td>Zone B</td><td>Riverside and Castlegate</td><td>Tuesday</td></tr>
<tr><td>Zone C</td><td>Hillcrest</td><td>Thursday</td></tr>
<tr><td>Zone D</td><td>Eastbrook, Kingsmead and Marsh End</td><td>Friday</td></tr>
</table>
<p>From 1 July 2026 Marsh End moved from Zone C to Zone D.</p>
<p>Your black general waste bin is collected every week. Blue recycling bins and green garden waste bins are collected every two weeks, on the same day as your black bin.</p>
<p>Please put your bins out by 7am on your collection day. In a week with a bank holiday, every collection after the holiday happens one day later.</p>
""", "1 July 2026"), version="2026-07", supersedes="bin-calendar-2025")

add("bin-calendar-2025", "Bin collection calendar 2025 (leaflet)", "pdf", "Waste", "2025-01-10", pdf_text(
    "WASTE LEAFLET W-25", ["""
BIN COLLECTION CALENDAR 2025
Find your zone, then your day.
Zone A  Northfield and Old Quay  Monday
Zone B  Riverside and Castlegate  Tuesday
Zone C  Hillcrest and Marsh End  Thursday
Zone D  Eastbrook and Kingsmead  Friday
Bins must be at the kerb by 6.30am on collection day.
""", """
Christmas and New Year: collections move by up to two days. Check the website in December.
Keep this leaflet somewhere handy.
"""]), version="2025")

add("recycling-what-goes-where", "Recycling: what goes where", "html", "Waste", "2026-02-12", web_page(
    "Recycling: what goes where", """
<h2>Blue bin</h2>
<p>Paper, cardboard, food tins, drinks cans, plastic bottles, pots, tubs and trays. Rinse them first.</p>
<h2>Purple box</h2>
<p>Glass bottles and jars go in the purple box, not the blue bin.</p>
<h2>Not collected from your home</h2>
<ul><li>Soft plastics such as carrier bags and film are not accepted kerbside. Take them to a supermarket collection point.</li>
<li>Textiles and old clothes can be taken to Hollow Lane Household Recycling Centre.</li>
<li>Batteries must never go in any bin. Use the drop-off boxes in every Meridale library.</li></ul>
""", "12 February 2026"))

add("garden-waste-2025", "Garden waste subscription 2025/26", "html", "Waste", "2025-02-01", web_page(
    "Garden waste subscription 2025/26", """
<p>Garden waste collections are a paid subscription. The subscription costs £48 for the year from April 2025 to March 2026.</p>
<p>A second bin costs £28. Sign up by 15 March to receive your first collection in April.</p>
<p>We pause garden waste collections from mid-December to the end of January.</p>
""", "1 February 2025"), version="2025/26")

add("garden-waste-2026", "Garden waste subscription 2026/27", "html", "Waste", "2026-02-02", web_page(
    "Garden waste subscription 2026/27", """
<p>Garden waste collections are a paid subscription for the year from April 2026 to March 2027. The price for your first bin is fee code GW-01 and for a second bin GW-02 in the Fees and Charges Schedule 2026/27.</p>
<p>Residents who receive Council Tax Reduction get 50% off their first bin.</p>
<p>We pause garden waste collections from mid-December to the end of January. Cut branches into pieces shorter than 1 metre.</p>
""", "2 February 2026"), version="2026/27", supersedes="garden-waste-2025")

add("bulky-waste", "Bulky waste collections", "html", "Waste", "2026-04-01", web_page(
    "Bulky waste collections", """
<p>We collect up to 5 large household items, such as sofas, fridges and mattresses, from outside your property.</p>
<p>Book online or by phone at least 3 working days before the collection.</p>
<p>The charge is fee code BW-01 for up to 3 items and BW-02 for 4 or 5 items. See the Fees and Charges Schedule.</p>
<p>We cannot take building rubble, asbestos, car parts or gas bottles.</p>
""", "1 April 2026"))

add("missed-bin", "Report a missed bin", "html", "Waste", "2025-09-15", web_page(
    "Report a missed bin", """
<p>Report a missed collection within 2 working days of your collection day. We will come back within 3 working days.</p>
<p>We will not return if your bin was not out by 7am, or if it held the wrong items. In that case the crew attaches a tag to the bin explaining why.</p>
""", "15 September 2025"))

add("hollow-lane-recycling-centre", "Hollow Lane Household Recycling Centre", "html", "Waste", "2026-03-20", web_page(
    "Hollow Lane Household Recycling Centre", """
<p>Hollow Lane, Meridale. Summer hours (April to September) 8am to 6pm. Winter hours (October to March) 8am to 4pm. Closed 25 and 26 December and 1 January.</p>
<p>Cars are welcome without booking. Vans and trailers need a free van permit, which allows up to 12 visits a year. We may ask for proof of a Meridale address.</p>
<p>We accept textiles, batteries, small electricals, garden waste, wood and metal. Plasterboard is charged per bag (fee code HW-PB-01).</p>
""", "20 March 2026"))


# ---------------------------------------------------------------- fees (two versions)
def fee_pages(year: str, rows: list[tuple[str, str, str]], note: str) -> list[str]:
    lines = [f"{code:<11} {service:<58} {charge:>9}" for code, service, charge in rows]
    half = len(lines) // 2
    page1 = (f"FEES AND CHARGES SCHEDULE {year}\n{note}\n"
             f"{'Code':<11} {'Service':<58} {'Charge':>9}\n" + "\n".join(lines[:half]))
    page2 = "\n".join(lines[half:]) + "\nAll charges include VAT where VAT applies."
    return [page1, page2]


FEES_2025 = [
    ("BW-01", "Bulky waste collection, up to 3 items", "£35.00"),
    ("BW-02", "Bulky waste collection, 4 or 5 items", "£50.00"),
    ("GW-01", "Garden waste subscription, first bin, per year", "£48.00"),
    ("GW-02", "Garden waste subscription, second bin, per year", "£28.00"),
    ("HW-PB-01", "Plasterboard at Hollow Lane, per bag", "£4.00"),
    ("PK-RES-01", "Resident parking permit, first vehicle, per year", "£60.00"),
    ("PK-RES-02", "Resident parking permit, second vehicle, per year", "£95.00"),
    ("PK-VIS-01", "Visitor parking permits, book of 10 daily permits", "£12.00"),
    ("PK-DK-01", "Dropped kerb application", "£150.00"),
    ("PL-HH-01", "Householder planning application", "£262.00"),
    ("BC-INS-01", "Building control, additional inspection", "£180.00"),
    ("LIC-STR-01", "Street trading consent, per year", "£420.00"),
    ("LIC-TEN-01", "Temporary event notice", "£21.00"),
    ("LIC-TX-D1", "Taxi driver licence, 3 years", "£210.00"),
    ("EH-PEST-01", "Rat or mouse treatment, up to 3 visits", "£65.00"),
    ("PR-ALT-01", "Allotment, full plot, per year", "£80.00"),
    ("PR-ALT-02", "Allotment, half plot, per year", "£45.00"),
    ("PR-PAV-01", "Rosemead Pavilion hire, per hour", "£25.00"),
]
FEES_2026 = [
    ("BW-01", "Bulky waste collection, up to 3 items", "£38.00"),
    ("BW-02", "Bulky waste collection, 4 or 5 items", "£55.00"),
    ("GW-01", "Garden waste subscription, first bin, per year", "£52.00"),
    ("GW-02", "Garden waste subscription, second bin, per year", "£30.00"),
    ("HW-PB-01", "Plasterboard at Hollow Lane, per bag", "£4.50"),
    ("PK-RES-01", "Resident parking permit, first vehicle, per year", "£66.00"),
    ("PK-RES-02", "Resident parking permit, second vehicle, per year", "£105.00"),
    ("PK-VIS-01", "Visitor parking permits, book of 10 daily permits", "£13.00"),
    ("PK-EV-01", "Electric vehicle charging bay permit, per year", "£30.00"),
    ("PK-DK-01", "Dropped kerb application", "£165.00"),
    ("PL-HH-01", "Householder planning application", "£262.00"),
    ("BC-INS-01", "Building control, additional inspection", "£190.00"),
    ("LIC-STR-01", "Street trading consent, per year", "£440.00"),
    ("LIC-TEN-01", "Temporary event notice", "£21.00"),
    ("LIC-TX-D1", "Taxi driver licence, 3 years", "£225.00"),
    ("EH-PEST-01", "Rat or mouse treatment, up to 3 visits", "£70.00"),
    ("PR-ALT-01", "Allotment, full plot, per year", "£84.00"),
    ("PR-ALT-02", "Allotment, half plot, per year", "£47.00"),
    ("PR-PAV-01", "Rosemead Pavilion hire, per hour", "£27.00"),
]

add("fees-schedule-2025-26", "Fees and Charges Schedule 2025/26", "pdf", "Finance", "2025-02-20", pdf_text(
    "FEES 2025/26", fee_pages("2025/26", FEES_2025, "These charges apply from 1 April 2025 to 31 March 2026.")),
    version="2025/26")
add("fees-schedule-2026-27", "Fees and Charges Schedule 2026/27", "pdf", "Finance", "2026-02-19", pdf_text(
    "FEES 2026/27", fee_pages("2026/27", FEES_2026, "These charges apply from 1 April 2026 to 31 March 2027.")),
    version="2026/27", supersedes="fees-schedule-2025-26")

add("fees-change-notice-2026", "New fees from April 2026", "html", "Finance", "2026-03-02", web_page(
    "News: new fees from April 2026", """
<p>Most council charges change on 1 April 2026. The full list is in the Fees and Charges Schedule 2026/27.</p>
<p>The temporary event notice fee is set nationally and does not change. A new permit for electric vehicle charging bays (fee code PK-EV-01) starts this year.</p>
""", "2 March 2026"))


# ---------------------------------------------------------------- parking
add("resident-parking-permits", "Resident parking permits", "html", "Parking", "2026-04-01", web_page(
    "Resident parking permits", """
<p>Resident permits are available in the controlled parking zones P1 to P4. You must live in the zone, and the vehicle must be registered to you at that address. There is a maximum of two permits per household.</p>
<p>Apply online with your vehicle registration document (V5C) and a proof of address dated within the last 3 months. Prices are fee codes PK-RES-01 (first vehicle) and PK-RES-02 (second vehicle).</p>
<h2>Controlled hours</h2>
<ul><li>P1 and P2: Monday to Saturday, 8am to 6.30pm</li>
<li>P3: Monday to Friday, 9am to 5pm</li>
<li>P4: every day, 8am to 8pm</li></ul>
""", "1 April 2026"))

add("parking-zone-streets", "Streets in each controlled parking zone", "csv", "Parking", "2026-01-05",
    "Controlled parking zones - street list (export from the parking system, fictional)\n"
    "street,zone,notes\n"
    "Wren Street,P1,\nHarbour Road,P1,\nQuay Lane,P1,odd numbers only\n"
    "Castle Hill,P2,\nMint Street,P2,\nBellfounders Row,P2,\n"
    "Station Approach,P3,\nElm Grove,P3,\nCooper Street,P3,\n"
    "Rosemead Avenue,P4,\nKingsmead Road,P4,\nLong Acre,P4,\n")

add("visitor-parking", "Visitor parking permits", "html", "Parking", "2026-04-01", web_page(
    "Visitor parking permits", """
<p>Visitor permits are scratch cards that are valid for one day in the permit holder's zone. A household can buy up to 6 books of 10 permits a year (fee code PK-VIS-01).</p>
""", "1 April 2026"))

add("parking-fines", "Parking fines and appeals", "text", "Parking", "2025-06-30",
    "PARKING FINES AND APPEALS\n\n"
    "A Penalty Charge Notice (PCN) is £70 at the higher level and £50 at the lower level.\n"
    "If you pay within 14 days the charge is reduced by half, to £35 (higher level) or £25 (lower level).\n"
    "You can challenge a PCN informally within 28 days. If we reject your challenge you can make a formal "
    "representation within 28 days of receiving a Notice to Owner, and after that appeal to the independent "
    "adjudicator.\n")

add("blue-badge", "Blue Badge parking", "html", "Parking", "2025-11-03", web_page(
    "Blue Badge parking", """
<p>Apply for a Blue Badge online. We usually decide within 12 weeks. A badge lasts 3 years.</p>
<p>In Meridale, Blue Badge holders can park free in pay and display bays and in resident permit bays in zones P1 to P4, with no time limit.</p>
""", "3 November 2025"))

add("ev-charging", "Electric vehicle charging", "html", "Parking", "2026-04-02", web_page(
    "Electric vehicle charging", """
<p>The council runs on-street charge points in several streets. Pay at the charge point by card or app.</p>
<p>Residents of zones P3 and P4 can buy an electric vehicle charging bay permit (fee code PK-EV-01). It lets you use the dedicated charging bays overnight, from 6pm to 8am.</p>
""", "2 April 2026"))


# ---------------------------------------------------------------- planning and building
add("householder-planning-guide", "Householder planning guide", "pdf", "Planning", "2025-05-12", pdf_text(
    "PLANNING GUIDE PG-3", ["""
DO I NEED PLANNING PERMISSION? A GUIDE FOR HOUSEHOLDERS
Many small changes are permitted development and need no application. A single-storey rear extension of up
to 3 metres on an attached house, or 4 metres on a detached house, does not need planning permission unless
the house is in a conservation area.
""", """
Fences, walls and gates over 2 metres high need permission, or over 1 metre next to a road.
We aim to decide householder applications within 8 weeks of a valid application.
The application fee is set nationally: see fee code PL-HH-01 in the Fees and Charges Schedule.
"""]))

add("conservation-areas", "Conservation areas", "html", "Planning", "2024-10-08", web_page(
    "Conservation areas", """
<p>Meridale has four conservation areas: Old Quay, Castlegate, Rosemead Village and the Harbour.</p>
<p>The Castlegate conservation area includes Castle Hill, Mint Street and Bellfounders Row.</p>
<p>In a conservation area you need permission for side extensions and for cladding, and you must give 6 weeks' notice before cutting down or pruning any tree with a trunk wider than 7.5 cm.</p>
""", "8 October 2024"))

add("tree-preservation-orders", "Tree Preservation Orders", "text", "Planning", "2025-03-03",
    "TREE PRESERVATION ORDERS (TPOs)\n\n"
    "A Tree Preservation Order protects a named tree or group of trees.\n"
    "You must apply for consent before you prune or fell a protected tree. There is no fee.\n"
    "We decide most applications within 8 weeks.\n"
    "Working on a protected tree without consent may lead to prosecution.\n"
    "To check whether a tree is protected, email trees@meridale.example.\n")

add("building-control-faq", "Building regulations: questions and answers", "html", "Planning", "2025-08-19", web_page(
    "Building regulations: questions and answers", """
<p><strong>Is building regulations approval the same as planning permission?</strong> No. They are separate, and you may need both.</p>
<p><strong>When do I need approval?</strong> For structural alterations, loft conversions, new bathrooms with new drainage, and replacement windows unless a registered installer fits them.</p>
<p><strong>What if I need an extra inspection?</strong> Additional inspections are charged at fee code BC-INS-01.</p>
""", "19 August 2025"))

add("dropped-kerb", "Apply for a dropped kerb", "html", "Highways", "2026-04-01", web_page(
    "Apply for a dropped kerb", """
<p>A dropped kerb lets you drive across the pavement to park on your own land. Your driveway must be at least 4.8 metres deep so a car does not overhang the pavement.</p>
<p>The application fee is fee code PK-DK-01 and is not refundable. The work must be done by a council approved contractor.</p>
<p>Homes in a conservation area may also need planning permission.</p>
""", "1 April 2026"))

add("planning-form-pa1-scan", "Form PA-1 guidance notes (scanned)", "scan", "Planning", "2019-06-01",
    "MERIDALE C1TY COUNC1L      F0RM PA-1\n"
    "HOUSEH0LDER APPL1CATION - GUIDANCE N0TES\n"
    "Sect1on 1  Applicant deta1ls. Use BL0CK CAPITALS.\n"
    "Section 4  Plans required: a location plan at 1:1250 and a block p1an at 1:500.\n"
    "Sect1on 5  If sending by post, submit 2 c0pies of every plan.\n"
    "[stamp: RECEIVED 0 4 JUN 2019]   [handwritten: see over]\n")

add("planning-committee-2026-02-11", "Planning Committee minutes, 11 February 2026", "minutes", "Democracy",
    "2026-02-18",
    "MERIDALE CITY COUNCIL - PLANNING COMMITTEE\nMinutes of the meeting held on 11 February 2026\n\n"
    "Present: Councillors Adeyemi (Chair), Brookes, Castellano, Duffy, Ng.\n\n"
    "1. Apologies: Councillor Hale.\n"
    "2. Application 25/0412, Hillcrest Community Centre, single-storey extension. RESOLVED: approved, subject to "
    "conditions, including construction hours of 8am to 6pm on weekdays.\n"
    "3. Application 25/0388, change of use of 14 Mint Street to a hot food takeaway. RESOLVED: refused, because of "
    "harm to the conservation area and cooking odours.\n"
    "4. Application 25/0455, two houses on land off Long Acre. RESOLVED: deferred for a site visit.\n")


# ---------------------------------------------------------------- licensing
add("street-trading", "Street trading consent", "html", "Licensing", "2025-07-07", web_page(
    "Street trading consent", """
<p>You need street trading consent to sell goods from a pitch on a public street. Apply at least 28 days before you want to start trading.</p>
<p>A consent lasts 12 months (fee code LIC-STR-01). Street trading is not permitted on Castle Hill.</p>
""", "7 July 2025"))

add("temporary-event-notice", "Temporary Event Notices", "text", "Licensing", "2025-04-14",
    "TEMPORARY EVENT NOTICES (TENs)\n\n"
    "A Temporary Event Notice lets you sell alcohol or put on regulated entertainment at an event for up to 499 "
    "people, lasting up to 168 hours.\n"
    "You must give at least 10 working days' notice. A late notice can be given 5 to 9 working days before the "
    "event, but each person may give only 10 late notices a year.\n"
    "Fee: see fee code LIC-TEN-01.\n")

add("taxi-licensing-policy", "Taxi and private hire licensing policy", "pdf", "Licensing", "2024-09-01", pdf_text(
    "TAXI POLICY 2024", ["""
TAXI AND PRIVATE HIRE LICENSING POLICY
Drivers must have held a full driving licence for at least 3 years, pass the Meridale knowledge test and pass a
medical examination.
""", """
Vehicles must be under 5 years old when first licensed. A vehicle is not relicensed once it is more than
10 years old.
"""]), version="2024")

add("licensing-committee-2026-04-22", "Licensing Committee minutes, 22 April 2026", "minutes", "Democracy",
    "2026-04-29",
    "MERIDALE CITY COUNCIL - LICENSING COMMITTEE\nMinutes of the meeting held on 22 April 2026\n\n"
    "1. Taxi vehicle age policy. RESOLVED: from 1 January 2027 no vehicle will be relicensed once it is more than "
    "8 years old. Fully electric vehicles are exempt until 2029.\n"
    "2. Knowledge test. RESOLVED: no change to the test this year.\n")

add("premises-licence-form-scan", "Premises licence application notes (scanned)", "scan", "Licensing",
    "2018-03-01",
    "PREMlSES LICENCE - N0TES F0R APPLICANTS\n"
    "Y0u must advertise your app1ication in a local newspaper within 10 w0rking days of applying.\n"
    "A blue notice must be displayed at the premises for 28 consecutive days.\n"
    "[c0ffee stain]   Page 2 of 2\n")


# ---------------------------------------------------------------- council tax
def band_rows(band_d: float) -> str:
    ratios = {"A": 6, "B": 7, "C": 8, "D": 9, "E": 11, "F": 13, "G": 15, "H": 18}
    rows = [f"{band},£{band_d * r / 9:,.2f}" for band, r in ratios.items()]
    return "band,annual_charge\n" + "\n".join(rows) + "\n"


add("council-tax-bands-2025-26", "Council tax bands 2025/26", "csv", "Finance", "2025-03-06",
    "Council tax charges 2025/26 (Meridale, fictional)\n" + band_rows(2103.27), version="2025/26")
add("council-tax-bands-2026-27", "Council tax bands 2026/27", "csv", "Finance", "2026-03-05",
    "Council tax charges 2026/27 (Meridale, fictional)\n" + band_rows(2208.22), version="2026/27",
    supersedes="council-tax-bands-2025-26")

add("council-tax-discounts", "Council tax discounts", "html", "Finance", "2025-04-01", web_page(
    "Council tax discounts", """
<p>If you are the only adult (18 or over) living in your home you can get a 25% single person discount.</p>
<p>Full-time students are not counted as adults for council tax.</p>
<p>Homes that have been empty and unfurnished for more than a year pay a 100% premium, which means double the normal charge.</p>
<p>If you have a low income, apply separately for Council Tax Reduction.</p>
""", "1 April 2025"))

add("council-tax-payments", "Paying your council tax", "html", "Finance", "2025-04-01", web_page(
    "Paying your council tax", """
<p>The easiest way to pay is by Direct Debit, on the 1st, 8th, 15th or 22nd of the month. You can pay in 10 or 12 monthly instalments.</p>
<p>If you move home, tell us within 21 days.</p>
""", "1 April 2025"))


# ---------------------------------------------------------------- meetings
add("full-council-2026-03-04", "Full Council minutes, 4 March 2026", "minutes", "Democracy", "2026-03-11",
    "MERIDALE CITY COUNCIL - FULL COUNCIL\nMinutes of the meeting held on 4 March 2026\n\n"
    "1. Budget 2026/27. RESOLVED: the budget is approved. The council's element of council tax rises by 4.99%.\n"
    "2. Fees and charges 2026/27. RESOLVED: approved as recommended by Cabinet on 14 January 2026.\n"
    "3. Motion on swimming. RESOLVED: children under 12 swim free at Meridale Leisure Centre during school "
    "holidays, starting in the summer holidays of 2026.\n"
    "4. Waste zones. RESOLVED: Marsh End moves from Zone C to Zone D from 1 July 2026, as recommended by the "
    "Environment Committee.\n")

add("cabinet-2026-01-14", "Cabinet minutes, 14 January 2026", "minutes", "Democracy", "2026-01-21",
    "MERIDALE CITY COUNCIL - CABINET\nMinutes of the meeting held on 14 January 2026\n\n"
    "1. Fees and charges 2026/27. RESOLVED: to recommend the schedule to Full Council, including the garden waste "
    "and bulky waste increases.\n"
    "2. Food waste. RESOLVED: to trial weekly food waste caddies in Riverside from September 2026, collected on "
    "the same day as general waste.\n")

add("environment-committee-2025-11-19", "Environment Committee minutes, 19 November 2025", "minutes",
    "Democracy", "2025-11-26",
    "MERIDALE CITY COUNCIL - ENVIRONMENT COMMITTEE\nMinutes of the meeting held on 19 November 2025\n\n"
    "1. Collection rounds. The Head of Waste reported that the Zone C round regularly runs late. RESOLVED: to "
    "recommend that Marsh End moves from Zone C to Zone D to balance the collection rounds.\n"
    "2. Fly-tipping. RESOLVED: to run a publicity campaign in the spring.\n")


# ---------------------------------------------------------------- parks, leisure, libraries
add("parks-byelaws", "Parks byelaws (summary)", "pdf", "Parks", "2023-05-01", pdf_text(
    "PARKS BYELAWS", ["""
PARKS BYELAWS - SUMMARY FOR VISITORS
These rules apply in Rosemead Park and Hillcrest Park.
Dogs must be on a lead within 10 metres of a play area. Dogs are not allowed in fenced play areas.
Barbecues are allowed only in the marked barbecue zone on the east lawn of Rosemead Park.
Cycling is allowed on marked paths. Parks close at dusk.
"""]))

add("allotments", "Allotments", "html", "Parks", "2025-10-01", web_page(
    "Allotments", """
<p>Join the waiting list online. Plots are offered in list order.</p>
<p>A full plot is about 250 square metres and a half plot about 125 square metres. Rent (fee codes PR-ALT-01 and PR-ALT-02) is due on 1 October each year. Tenants aged 65 or over pay half rent.</p>
""", "1 October 2025"))

add("library-opening-hours", "Library opening hours", "csv", "Libraries", "2026-01-12",
    "library,monday,tuesday,wednesday,thursday,friday,saturday,sunday\n"
    "Central Library,09:00-19:00,09:00-19:00,09:00-19:00,09:00-19:00,09:00-19:00,09:00-17:00,11:00-15:00\n"
    "Hillcrest Library,closed,10:00-18:00,closed,10:00-18:00,closed,10:00-13:00,closed\n"
    "Marsh End Library,10:00-17:00,closed,10:00-17:00,closed,10:00-17:00,closed,closed\n")

add("library-membership", "Joining the library", "html", "Libraries", "2025-04-01", web_page(
    "Joining the library", """
<p>Membership is free for anyone who lives, works or studies in Meridale. You can borrow up to 15 items at a time for 3 weeks.</p>
<p>Since April 2025 there are no late return fines on any item. Lost items are charged at replacement cost.</p>
<p>Members get free Wi-Fi and 1 hour of computer use a day.</p>
""", "1 April 2025"))

add("rosemead-pavilion-hire", "Hire Rosemead Pavilion", "html", "Parks", "2026-04-01", web_page(
    "Hire Rosemead Pavilion", """
<p>The pavilion can be hired for parties and meetings of up to 60 people. The hourly rate is fee code PR-PAV-01, with a minimum booking of 2 hours.</p>
<p>No amplified music after 10pm. Book at least 14 days ahead.</p>
""", "1 April 2026"))

add("leisure-centre", "Meridale Leisure Centre", "html", "Leisure", "2025-09-01", web_page(
    "Meridale Leisure Centre", """
<p>Meridale Leisure Centre on Station Approach has a 25 metre pool, a gym and sports halls.</p>
<p>The centre is run for the council by Meridale Leisure Trust, which sets its own prices and opening times. Please see the trust's website.</p>
""", "1 September 2025"))


# ---------------------------------------------------------------- housing and environmental health
add("noise-complaints", "Noise complaints", "html", "Environmental Health", "2025-12-01", web_page(
    "Noise complaints", """
<p>Report noise online. Keep a noise diary for 14 days so we can judge how often it happens.</p>
<p>The out-of-hours noise service runs on Friday and Saturday nights from 10pm to 3am. Phone 0300 555 0199.</p>
""", "1 December 2025"))

add("pest-control", "Pest control", "html", "Environmental Health", "2026-04-01", web_page(
    "Pest control", """
<p>We treat rats and mice inside homes and gardens (fee code EH-PEST-01, which covers up to 3 visits). Treatment is free if you receive Council Tax Reduction.</p>
<p>We treat wasp nests from April to October. For bedbugs and cockroaches please use a private contractor.</p>
""", "1 April 2026"))

add("hmo-licensing", "Licensing houses in multiple occupation", "text", "Housing", "2024-11-11",
    "HOUSES IN MULTIPLE OCCUPATION (HMOs)\n\n"
    "A property let to 5 or more people from 2 or more households needs a mandatory HMO licence.\n"
    "A licence normally lasts 5 years.\n"
    "Minimum bedroom size: 6.51 square metres for one adult, 10.22 square metres for two adults.\n")

add("food-hygiene-ratings", "Food hygiene ratings", "html", "Environmental Health", "2025-02-14", web_page(
    "Food hygiene ratings", """
<p>Food businesses are rated from 0 (urgent improvement necessary) to 5 (very good).</p>
<p>A business that has made improvements can ask for a re-rating visit. Display of the rating sticker is voluntary in Meridale but strongly encouraged.</p>
""", "14 February 2025"))


# ---------------------------------------------------------------- general and boilerplate
add("contact-us", "Contact the council", "html", "Customer Services", "2026-01-02", web_page(
    "Contact the council", """
<p>Customer Service Centre, Meridale Town Hall, Market Square.</p>
<p>Open Monday to Friday, 9am to 5pm, except Wednesday when we open at 10am. Closed at weekends.</p>
<p>Phone 0300 555 0100.</p>
""", "2 January 2026"))

add("complaints-policy", "Complaints policy", "html", "Customer Services", "2025-06-01", web_page(
    "Complaints policy", """
<p>Stage 1: we will respond to your complaint within 10 working days.</p>
<p>Stage 2: if you are not happy, ask for a review. We will respond within 20 working days.</p>
<p>If you are still not satisfied you can contact the Ombudsman.</p>
""", "1 June 2025"))

add("cookie-policy", "Cookie policy", "html", "Digital", "2024-01-15", web_page(
    "Cookie policy", """
<p>This site uses cookies. Some cookies are essential and make the site work. Others are analytics cookies that help us understand how the site is used, so we can improve it.</p>
<p>You can accept or reject analytics cookies at any time. Essential cookies cannot be switched off.</p>
""", "15 January 2024"))

add("accessibility-statement", "Accessibility statement", "html", "Digital", "2024-01-15", web_page(
    "Accessibility statement", """
<p>We want as many people as possible to be able to use this website. You should be able to zoom in up to 300% and navigate the site using just a keyboard.</p>
<p>Some older PDF documents are not fully accessible. If you need information in a different format, contact us.</p>
""", "15 January 2024"))

add("food-waste-trial-news", "Food waste trial coming to Riverside", "html", "Waste", "2026-06-15", web_page(
    "News: food waste trial coming to Riverside", """
<p>From September 2026 homes in Riverside will get a small kitchen caddy and an outdoor food waste bin as part of a trial.</p>
<p>Food waste will be collected every week. Use the free liners provided, or newspaper.</p>
""", "15 June 2026"))

add("register-to-vote", "Register to vote", "html", "Elections", "2025-08-01", web_page(
    "Register to vote", """
<p>You must be on the electoral register to vote. Register online; it takes about 5 minutes and you will need your National Insurance number.</p>
<p>Each autumn we check the register and write to every household.</p>
""", "1 August 2025"))


# ---------------------------------------------------------------- staff-only
add("staff-fee-waiver-guidance", "Staff guidance: discretionary fee waivers", "pdf", "Waste", "2026-04-01", pdf_text(
    "INTERNAL - STAFF ONLY", ["""
DISCRETIONARY FEE WAIVERS - OFFICER GUIDANCE
Officers may waive the bulky waste charge (BW-01 only) once per financial year for a resident who receives
Council Tax Reduction. Record every waiver in the case system with the code WV-BW.
The waiver is discretionary. Do not advertise it to residents.
"""]), access="staff")

add("staff-complaints-escalation", "Staff procedure: complaint escalation", "text", "Customer Services",
    "2025-06-01",
    "INTERNAL - STAFF ONLY. Complaint escalation procedure.\n"
    "Internal target: acknowledge every Stage 1 complaint within 2 working days.\n"
    "Escalate to the Head of Service at once if a complaint mentions a councillor, the media or legal action.\n"
    "Ombudsman enquiries go to the Complaints Team inbox, complaints-team@meridale.example.\n",
    access="staff")

add("staff-enforcement-guidance", "Staff guidance: fly-tipping enforcement", "pdf", "Waste", "2025-12-10", pdf_text(
    "INTERNAL - STAFF ONLY", ["""
FLY-TIPPING ENFORCEMENT - OFFICER GUIDANCE
Fixed penalty for fly-tipping: £400, reduced to £250 if paid within 10 days.
Do not issue a fixed penalty for a single bin bag under 10 kg left beside a bin. Send a warning letter instead.
"""]), access="staff")

add("staff-budget-options-draft", "DRAFT savings options 2027/28", "text", "Finance", "2026-09-30",
    "DRAFT - NOT FOR PUBLICATION - STAFF ONLY\nSavings options for 2027/28, for discussion by officers.\n"
    "Option S-07: reduce Marsh End Library to two days a week from April 2027.\n"
    "Option S-09: stop the Friday night out-of-hours noise service.\n"
    "No decision has been taken on any option.\n",
    access="staff")

add("staff-it-acceptable-use", "Staff IT acceptable use policy", "text", "Digital", "2025-01-20",
    "INTERNAL - STAFF ONLY. IT acceptable use.\n"
    "Passwords must be at least 14 characters long. Multi-factor authentication is required on every account.\n"
    "Report suspected phishing to it-security@meridale.example.\n",
    access="staff")

add("staff-out-of-hours-rota", "Out-of-hours officer rota (November 2026)", "csv", "Environmental Health",
    "2026-10-25",
    "INTERNAL - STAFF ONLY\nweekend,noise_officer,standby_manager\n"
    "7-8 Nov,R. Okafor,J. Lindqvist\n14-15 Nov,P. Marsh,J. Lindqvist\n"
    "21-22 Nov,R. Okafor,S. Bhatt\n28-29 Nov,T. Byrne,S. Bhatt\n",
    access="staff")

add("staff-contact-centre-scripts", "Contact centre call scripts", "text", "Customer Services", "2026-04-01",
    "INTERNAL - STAFF ONLY. Call scripts.\n"
    "Garden waste: before applying the 50% garden waste concession, confirm in the benefits system that the "
    "caller currently receives Council Tax Reduction.\n"
    "Bulky waste: for waiver requests follow the discretionary fee waiver guidance (code WV-BW).\n",
    access="staff")


EXTENSIONS = {"html": ".html", "pdf": ".pdf.txt", "scan": ".scan.txt", "minutes": ".txt",
              "csv": ".csv", "text": ".txt"}


def main() -> None:
    docs_dir = OUT / "docs"
    docs_dir.mkdir(parents=True, exist_ok=True)
    manifest = []
    for doc in DOCS:
        path = f"docs/{doc['id']}{EXTENSIONS[doc['format']]}"
        (OUT / path).write_text(doc["text"], encoding="utf-8")
        entry = {k: v for k, v in doc.items() if k != "text"}
        entry["path"] = path
        manifest.append(entry)
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    staff = sum(1 for d in DOCS if d["access"] == "staff")
    print(f"wrote {len(DOCS)} documents ({staff} staff-only) to {OUT}")


if __name__ == "__main__":
    main()
