> **Before you start:** you should have read the previous lesson. This one is about *what shape* your work takes on a client site, not about FastAPI itself - module 5, which is shared, covers the framework properly. All Kestrel Water data is **fictional**.

## Why this matters

In week two at Kestrel Water you will have something worth showing. The question that decides whether it survives is not how good it is. It is what you show it *in*.

A notebook is the natural answer and the wrong one. Dev Okonjo has been answering Kestrel's phones for fourteen years and is openly sceptical about all of this. They are not going to install Python. They are not going to run cells in the right order. And when your demo works, the next question is "can we use it on Monday?" - at which point a notebook has to be rewritten, re-reviewed and re-deployed as something else, by you, in the weeks you were going to spend on the actual problem.

So you skip that step. From the first week the work lives behind **one service** with **one screen** in front of it, even when the service does almost nothing. Not because the first version needs a web interface, but because the shape you choose in week two is the shape the client reviews, deploys and inherits.

## The idea

### The service is where the client's rules live

A service is not "a way to call my function over HTTP". It is the single place where the things that must always happen, happen: the request is authenticated, the inputs are checked, the policy gate is applied, the model is called through one interface, the result is recorded, and the whole thing has a timeout.

Put any of that in the screen instead and you have two problems. The first is that a second caller - a batch job, a colleague's script, their integration team in month four - arrives and does not go through your checks. The second is that at the security review in week six, "where is the refund limit enforced?" needs a single answer with a file name and a test, not a tour.

One concrete rule for the whole engagement: **the screen renders, the service decides.** If a page is computing an outcome, that outcome has escaped the place where it can be tested and audited.

### The screen is the thing they judge you by

Plain, server-rendered HTML. One process, one port, no build step, no package manager on their network, nothing to compile. A page that opens on a locked-down 2017 laptop over a VPN, which is the actual device your sceptic will use.

That choice is unfashionable and it is correct here, for reasons that are about the client rather than about taste:

- **Security review.** One Python process with a handful of pinned dependencies is a short conversation. A JavaScript toolchain is a long one, and in week six you want short conversations.
- **Their network.** You may not be able to reach a public package registry at all from the machine the thing will run on.
- **Handover.** Somebody has to keep this alive after you leave. A template string and a stylesheet can be edited by the client's one web-capable developer. A front-end build cannot.
- **Speed.** You will change this screen three times in the first fortnight, in front of people. Server-rendered pages change in seconds.

Streamlit is a reasonable tool and it is installed for this course, but it earns its place in a different slot: a twenty-minute exploration you run on your own laptop while someone watches. The moment the client will open it without you in the room, it needs to be the thing you are willing to hand over - and that is the service and the page.

### What a sceptical senior agent needs to see

Dev Okonjo will not tell you the screen is bad. They will keep doing it the old way, and your adoption number will quietly be zero. Three things change that:

1. **The evidence sits beside the suggestion.** Not "refund £86.90" but the two bills, the two meter readings, the rule that applies, and *then* the suggestion. An agent who can check your reasoning in four seconds will use your screen; one who has to trust it will not.
2. **Disagreeing is one click and is not a complaint.** The fastest route to a good system is making the expert's correction cheaper than their workaround.
3. **Uncertainty is shown, not hidden.** A screen that is confident about everything is a screen that gets believed once.

There is a fourth thing that is yours rather than theirs: **this release is read-only**. In week two the screen shows the record and nothing else. Nothing is sent, nothing is raised, nothing is decided. That is a deliberate position you can state out loud in a demo, and it buys you the right to be wrong in public for a fortnight.

### The boundary nobody sees until it bites

`contacts.body` is text typed by a member of the public into Kestrel's web form. Your page takes that text and turns it into HTML. That is a boundary, and it is the first one in this engagement: every value that reaches the page goes through `html.escape` on the way in - not just the ones you think are risky.

Escape at the point of rendering, every time, on every value. It costs nothing and it means that six weeks from now, when the body of a contact becomes something you did not anticipate, the page is still only a page.

<figure class="diagram">
<svg viewBox="0 0 760 184" role="img" aria-labelledby="ss-t ss-d">
<title id="ss-t">Where each responsibility sits</title><desc id="ss-d">Untrusted customer text and the client's six tables both feed one service. The service holds authentication, input checks, the policy gate, the single model interface and the timeout. It passes already-decided results to a plain HTML screen, which only renders, escaping every value. A second caller such as a batch job enters through the same service, so it cannot bypass the checks.</desc>
<text class="d-label" x="20" y="18">THE SCREEN RENDERS. THE SERVICE DECIDES.</text>
<rect class="d-box warn" x="20" y="32" width="150" height="46" rx="8"/><text class="d-txt" x="95" y="52">contacts.body</text><text class="d-sub" x="95" y="69">untrusted public text</text>
<rect class="d-box" x="20" y="92" width="150" height="46" rx="8"/><text class="d-txt" x="95" y="112">the six tables</text><text class="d-sub" x="95" y="129">read-only credential</text>
<rect class="d-box good" x="226" y="52" width="250" height="78" rx="8"/><text class="d-txt" x="351" y="76">the service</text><text class="d-sub" x="351" y="95">auth, input checks, policy gate,</text><text class="d-sub" x="351" y="111">one model interface, timeouts</text>
<rect class="d-box alt" x="532" y="32" width="208" height="46" rx="8"/><text class="d-txt" x="636" y="52">plain HTML screen</text><text class="d-sub" x="636" y="69">renders only, escapes everything</text>
<rect class="d-box" x="532" y="104" width="208" height="46" rx="8"/><text class="d-txt" x="636" y="124">their batch job, month four</text><text class="d-sub" x="636" y="141">same door, same checks</text>
<path class="d-line" d="M170 58H224"/><path class="d-line" d="M170 112H224"/><path class="d-line" d="M476 80L530 58"/><path class="d-line" d="M530 126L478 104"/>
</svg>
</figure>

## Example

The smallest honest version: a health endpoint, a list page and a detail page, driven in-process with FastAPI's test client so no port is opened and nothing runs in the background.

```python
"""The smallest honest staff screen: one service, one server-rendered page, no
build step. Python 3.11 with fastapi and httpx installed. Runs offline; no
server is started. Kestrel data is fictional."""
from html import escape

from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastapi.testclient import TestClient

# Two fictional contacts. The second was typed by a member of the public and
# contains characters that mean something to a browser.
CONTACTS = {
    "CNT-20260112-0831": {
        "account_id": "KW-100417", "received_at": "2026-01-12 08:31",
        "subject": "This bill cannot be right",
        "body": "My last bill was sixty pounds and this one is nearly three hundred.",
    },
    "CNT-20260112-0948": {
        "account_id": "KW-101330", "received_at": "2026-01-12 09:48",
        "subject": "Meter reading query",
        "body": "You charged me for 18.5 m3 <- not what my meter says. Mine reads 94 & has for a fortnight.",
    },
}
BILLS = {"KW-100417": [("BIL-2025-00881", 18.0, 61.20, 1), ("BIL-2026-00214", 86.5, 294.10, 0)],
         "KW-101330": [("BIL-2026-00251", 18.5, 63.75, 0)]}

app = FastAPI(title="Waterline Assist")


def page(title: str, body: str) -> HTMLResponse:
    """One skeleton, one stylesheet, no JavaScript. It opens on their laptops."""
    return HTMLResponse(
        "<!doctype html><html lang='en'><head><meta charset='utf-8'>"
        "<meta name='viewport' content='width=device-width, initial-scale=1'>"
        f"<title>{escape(title)}</title></head><body>{body}</body></html>"
    )


@app.get("/health")
def health() -> dict:
    """The first thing their operations team will ask you for."""
    return {"status": "ok", "contacts": len(CONTACTS)}


@app.get("/", response_class=HTMLResponse)
def index() -> HTMLResponse:
    rows = "".join(
        f"<li><a href='/contacts/{escape(cid)}'>{escape(c['subject'])}</a>"
        f" <small>{escape(c['received_at'])}</small></li>"
        for cid, c in CONTACTS.items()
    )
    return page("Contacts waiting", f"<h1>Contacts waiting</h1><ul>{rows}</ul>")


@app.get("/contacts/{contact_id}", response_class=HTMLResponse)
def detail(contact_id: str) -> HTMLResponse:
    contact = CONTACTS.get(contact_id)
    if contact is None:
        return page("Not found", "<h1>404</h1><p>No such contact.</p>")
    # escape() is the boundary where public text stops being able to mean
    # anything to a browser. It is applied to every value, not to the risky ones.
    bills = "".join(
        f"<tr><td>{escape(b)}</td><td>{m:.1f} m3</td><td>&pound;{a:.2f}</td>"
        f"<td>{'estimated' if e else 'measured'}</td></tr>"
        for b, m, a, e in BILLS[contact["account_id"]]
    )
    return page(
        contact["subject"],
        f"<h1>{escape(contact['subject'])}</h1>"
        f"<p><em>{escape(contact_id)} - {escape(contact['received_at'])}</em></p>"
        f"<blockquote>{escape(contact['body'])}</blockquote>"
        f"<h2>What the records say</h2><table>{bills}</table>",
    )


# Drive it in-process. No port is opened, so this runs anywhere, including CI.
client = TestClient(app)

print("health:", client.get("/health").json())

listing = client.get("/")
print("list:", listing.status_code, listing.headers["content-type"])
print("has both subjects:", all(
    s in listing.text for s in ("This bill cannot be right", "Meter reading query")))

detail_page = client.get("/contacts/CNT-20260112-0948").text
print("escaped:", "18.5 m3 &lt;- not what my meter says" in detail_page)
print("raw angle bracket survived:", "m3 <- not" in detail_page)
print("evidence beside the message:", "&pound;63.75" in detail_page)

print("missing contact:", client.get("/contacts/CNT-19990101-0000").status_code,
      "- the page still renders for a human")
```

Output:

```text
health: {'status': 'ok', 'contacts': 2}
list: 200 text/html; charset=utf-8
has both subjects: True
escaped: True
raw angle bracket survived: False
evidence beside the message: True
missing contact: 200 - the page still renders for a human
```

Two details earn their place. `TestClient` drives the app without a port, which means this is testable from the first day and runs on a build server that is not allowed to listen on anything. And the detail page shows the customer's own words next to the bills that provoked them - the evidence, before any suggestion exists.

## Common mistakes

- **Demoing from a notebook and promising to "productionise it later".** Later is the twelve weeks you needed for the problem.
- **Putting a decision in the page.** The screen renders. A second caller will arrive, and they will not go through your template.
- **Escaping only the fields that look dangerous.** Escape every value at render time. The field that bites you is the one you reclassified as safe.
- **A build step on a client site.** Every tool that needs a registry is a change request, a security question and a thing the client cannot rebuild after you leave.
- **A screen with no uncertainty on it.** Confidence that is always total is information-free, and the first wrong answer costs you the room.
- **No health endpoint.** It is the first thing the client's operations team asks for and it takes four lines.
- **Shipping a write action in the first release.** Read-only for a fortnight is a position you can defend; an accidental send is not.

## Try it

Take the Example and add a route `GET /api/contacts` that returns the same contacts as JSON. Then answer, without writing more code: what belongs in the JSON that does not belong on the HTML page, and what belongs on the page that does not belong in the JSON?

**Expected result:** the JSON should carry the raw, unescaped `body` and the ids, because escaping is a property of the HTML boundary and a JSON consumer has its own; it should *not* carry anything you only computed for display, such as the "estimated"/"measured" wording. The page should carry the human framing - the wording, the ordering, the note that `value_m3` is cumulative - and should not carry anything a caller would need to make a decision, because decisions do not live in the screen. If you found yourself wanting to put the refund amount in both, that is the signal that it belongs in the service and is sent to both.

## Recap

- From week two the work lives as one service with one screen, because that is the shape the client reviews, deploys and inherits - a notebook is a thing you will have to build twice.
- The service holds authentication, input checks, the policy gate, the single model interface and the timeouts; the screen only renders.
- Plain server-rendered HTML wins on a client site for four unglamorous reasons: the security review, their network, the handover and the speed of changing it in front of people.
- A sceptical senior agent needs the evidence beside the suggestion, a one-click way to disagree, and visible uncertainty - and the first release can honestly be read-only.
- `contacts.body` is untrusted public text, so every value is escaped at render time, not just the risky-looking ones.
