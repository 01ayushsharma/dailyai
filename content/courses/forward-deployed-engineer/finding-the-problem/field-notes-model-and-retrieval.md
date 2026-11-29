> **Before you start:** this lesson assumes you have done the shared modules on model calls and retrieval, or know their material from [AI Engineer](#/item/ai-engineer). Nothing here re-teaches a request, a chunk or an embedding. It covers what changes when the same code runs inside a client's network, against documents the client will not let you copy. All Kestrel Water material is **fictional**.

## Why this matters

The shared modules taught you to call a model and to retrieve over documents. Both of those work on your machine in about twenty minutes.

On Wednesday of week one at Kestrel Water, the same code fails in four different ways before lunch. The outbound call is refused by a proxy that rewrites certificates. The provider you wrote the adapter for is not on the list procurement approved, and the list was last changed fourteen months ago. The billing policy you wanted to retrieve over is a PDF on a shared drive that you have been told, politely, you may not take off the estate. And nobody can tell you who would own the index once you build one.

None of that is an engineering problem. All of it is on the critical path, and every item sits in somebody else's queue - which is module 1's point about blockers arriving again in a new costume. The shared modules gave you the technique. This lesson is about the four questions you ask in week one so that the technique is still usable in week six.

## The idea

Four things change when the model call happens inside somebody else's organisation. Ask about all four in the first week, because each one has a different owner and a different lead time.

### The provider is a procurement decision, not a technical one

The **approved provider list** is the set of external suppliers the client's procurement and security functions have already cleared to process their data. It exists before you arrive. It is maintained by people who have never heard of your adapter, and adding to it is a process with a contract at the end of it: a data processing agreement, a published sub-processor list, a security questionnaire, sometimes a supplier review board that meets monthly.

So the first question is never "which model is best for this?" It is "which providers are already approved here, and what did it take to approve the last one?" If the answer is "none yet", you have found the longest-lead item in the engagement, and it is week one, which is the only week when that is good news. If the answer is "two, and here they are", your architecture decision has been made for you, and the correct response is to write an adapter for one of them and move on.

At Kestrel this question goes to Noor Abubakar in IT security and, for anything with a contract attached, to Eleni Marchetti. Expect to be asked what data would be sent before you are told what is allowed. That order is deliberate and it is reasonable.

### What leaves the estate, and in what form

**Egress** is the client's word for data leaving their network. The shared module treats a prompt as a string. Security treats it as an export.

The useful habit is to be able to say, in one sentence per field, exactly what goes into a prompt. For Waterline Assist in week two that sentence is: the body of one customer contact, the account's tariff, the last two bill amounts and periods, and the text of the matching policy rule. It is not: the account holder's name, their address, their phone number, or the whole `accounts` row because selecting every column was easier. **Data minimisation** - sending the smallest set of fields that does the job - is a security argument you will have to make anyway in module 13, and it is much cheaper to make before you have written the code than after.

Two further things to establish while you are there: whether the provider's terms, as the client has signed them, allow the client's data to be used for training (the answer you want is no, and it is usually a contract setting rather than a code setting), and whether there is a residency requirement that pins processing to a region.

### The network you are calling through

A client network is not your network. Outbound traffic typically goes through a proxy, often with TLS inspection, and hostnames are allowed individually rather than by wildcard. That means the provider's API hostname needs an allowlist entry, the proxy's certificate needs to be in your trust store, and your timeout and retry behaviour will not match what you saw at home, because the proxy adds its own latency and its own failure modes.

Test this on day one with the smallest possible call from a machine on the client's network. Not your prototype: one request that proves a connection exists. The point is to discover the firewall rule while it is a week-one access request rather than a week-six demo failure. Module 12 covers the full picture of networks you do not control; what you need now is the ticket raised.

### Retrieval over documents you may not copy

Retrieval is where this gets sharper, because an index is a copy. When you embed Kestrel's billing policy, you have made a second copy of a controlled document, in a store the client did not know existed, with no retention rule and no owner.

Four questions settle it, and they are worth asking in exactly this order.

**Where does the index live?** Inside the client's estate, or in a service you brought with you? The second answer is often fine and always needs saying out loud.

**Who may read what it returns?** Documents inherit permissions; an index usually flattens them. If the corpus contains anything a contact-centre agent is not entitled to see, the index has quietly become a permissions bypass. The cheapest fix at discovery time is to narrow the corpus - at Kestrel, the published billing policy and the standard letters, nothing from HR or legal.

**What happens when the source changes?** `kw-billing-policy-v4.pdf` becomes v5 in March. If nothing re-indexes, your assistant will cite a withdrawn policy with complete confidence. Record the source document and its version alongside every retrieved passage, so a person can check which version answered.

**Who owns it after you leave?** Someone has to re-run the indexing job and hold the deletion rule. If that person does not exist, you have built something that decays the day you leave the site, and the whole course is organised around not doing that.

One decision you can take off the table early: on a twelve-week engagement you almost never fine-tune. The cost is not the training, it is the ownership - a model the client cannot retrain is a dependency on you. Retrieval and clear prompting answer the question nearly every time, and that is a decision you can state in week one rather than a skill you need to acquire here.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing a provider | Pick the model you know best and write the adapter on Monday | Ask Noor which providers are already approved, and what adding one costs in weeks |
| First outbound call | Discover the proxy when the week-three demo times out | Send one trivial request from a client machine on day one, and raise the allowlist ticket that morning |
| Building the prompt | Select every column from `accounts` and pass the row | List the fields that go in the prompt, one line each, and defend the list to yourself before security does |
| Choosing the corpus | Index the whole shared drive, because retrieval likes volume | Index the published billing policy and the standard letters, and write down what you left out |
| A policy document is updated | Nobody notices; the assistant cites the old version | The retrieved passage carries its source file and version, and re-indexing has a named owner |
| Training data in the provider terms | Assume the default is fine | Ask Eleni what the signed terms say, in writing, and keep the answer |
| A provider is not approved yet | Build against it anyway and hope the approval is a formality | Build against the scripted model, raise the approval the same week, keep the adapter thin enough to swap |

The last row is the uncomfortable one, because both columns ship code this week. The difference shows up in week nine: in the bad column the approval was never started, so the thing that works cannot go live.

## Example

This fictional exchange is Tuesday of week one at Kestrel, by email, after a half-hour introduction to IT security.

> **From:** you (Ostrava Analytics)
> **To:** Noor Abubakar, IT Security Lead, Kestrel Water
> **Cc:** Gaurav Lindqvist, Head of Digital
> **Subject:** Two questions before I write any model-calling code
>
> Hi Noor,
>
> Before I build anything I would rather find out what is already allowed than ask you to approve something new.
>
> 1. Which external AI providers are on Kestrel's approved list today, and roughly what did the last addition take? If the answer is "none", I will plan around that rather than assume it is quick.
> 2. If one is approved, is there a written statement of what classes of data may be sent to it? I will work to that rather than ask you to review my judgement case by case.
>
> For context, the smallest useful version sends: the text of one customer contact, the tariff, the last two bill amounts and their periods, and the text of the policy rule that applies. No name, no address, no phone number.
>
> I can build and demo entirely against a scripted local model while this is settled, so nothing is blocked on you this month.
>
> Thanks,
> [you]

> **From:** Noor Abubakar
> **To:** you
> **Cc:** Gaurav Lindqvist
> **Subject:** RE: Two questions before I write any model-calling code
>
> One provider is approved, for a different team, under a contract that may not cover your use. I would not treat it as approved for you until I have checked, and that check is mine to do, not yours.
>
> I am not going to answer question 2 in the abstract. Send me a one-page data flow for the smallest useful version: what is collected, where it goes, who can see it, how long it is kept, and what happens when a customer asks us to delete it. Then I will tell you what is allowed.
>
> The list you gave is a reasonable start. "The text of one customer contact" is the part I will push on, because customers put their bank details in those emails and you are proposing to send them off the estate.

Three things to notice. The email trades a decision for a constraint: it asks what is already true rather than for permission, which is a much faster question to answer. It takes the deadline off Noor's desk by saying the work continues against a scripted model, which is the only reason this exchange stays friendly. And Noor's push-back is the real content of the lesson - the field you assumed was safe, free text written by a member of the public, is the one carrying the risk, and you now know that in week one instead of week six.

## Common mistakes

- **Treating the provider as an architecture decision.** It is a contract. Ask what is approved before you ask what is best, and keep the adapter thin enough that swapping providers is an afternoon.
- **Finding the proxy on demo day.** One trivial outbound call from a client machine on day one tells you whether egress works. Everything else can wait; this cannot.
- **Passing whole rows into prompts.** Enumerate the fields. If you cannot say in one sentence what leaves the estate, security will say it for you, later in the engagement, in front of your sponsor.
- **Indexing everything you can reach.** An index inherits none of the source's permissions. Narrow the corpus to documents the people using the tool are already entitled to read, and record what you excluded.
- **Retrieving without recording the version.** A quoted passage with no source document and version is unverifiable, and the first time the client finds a stale answer, every other answer becomes suspect too.
- **Leaving the index unowned.** If no named person at the client re-runs the indexing job after you leave, retrieval quality decays silently and nobody knows why.
- **Reaching for fine-tuning.** It commits the client to a maintenance task they have no team for. Say so once, early, and spend the time on the corpus instead.

## Try it

Take any model-calling feature you have built or plan to build. Write the site sheet below for it, with no gaps. Where you cannot fill a line, that line is a question for a named person at the client this week.

**Expected result:** the data line is the hard one. Most people find they cannot list the fields in a prompt without going to look, which is the finding: if you cannot enumerate it, you cannot defend it, and you certainly cannot minimise it. The second common finding is an empty index owner line, and an unowned index is a thing that works on the day you leave and degrades quietly afterwards.

### The model-call site sheet

```text
MODEL CALL AND RETRIEVAL - SITE SHEET          <client> - <feature> - <date>
================================================================================
PROVIDER
  Approved providers here       <list, or NONE - and who maintains the list>
  Last addition took            <weeks, and what the process was>
  Owner of the list             <name, role>
  Training on our data?         <what the signed terms say - get it in writing>
  Residency requirement         <region, or none>

WHAT LEAVES THE ESTATE (one line per field, no "etc")
  <field>                       <why it is needed, and why less will not do>
  ...
  Excluded on purpose           <fields you could have sent and did not>

NETWORK
  Egress route                  <direct | proxy | proxy with TLS inspection>
  Hostnames to allowlist        <exact hostnames, no wildcards>
  Proven from a client machine  <date of the first successful trivial call>
  Ticket / owner                <queue, number, name>

RETRIEVAL CORPUS
  Documents in                  <named documents or folders, and their owner>
  Documents deliberately out    <and the reason>
  Index location                <inside their estate | our service - state which>
  Who may read results          <role, and how that is enforced>
  Source + version recorded?    <yes/no - if no, stop and fix this first>
  Re-index trigger              <what event, and who runs it>
  Retention and deletion        <rule, and who holds it>
  Owner after handover          <name, role - if blank, this is unfinished>

WHILE THIS IS BEING ANSWERED
  Work continues against        <scripted local model | fixtures>
```

## Recap

- The provider you call is a procurement and security decision that exists before you arrive; ask what is already approved and what adding one costs in weeks.
- Prove outbound connectivity from a machine on the client's network on day one, with one trivial call, and raise the allowlist ticket the same hour.
- Be able to list, field by field, what goes into a prompt, and leave out everything that does not earn its place.
- An index is a copy of a controlled document: it needs a location, a permissions story, a version recorded with every passage, a re-index trigger and a named owner after you leave.
- Everything about Kestrel Water in this lesson is fictional; the constraints it describes are not.
