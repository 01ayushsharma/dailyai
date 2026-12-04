> **Before you start:** read "One page for the executive, and the hype that arrives with it" first. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

A PM pastes six interview transcripts into a chat assistant, asks for "the key themes", and gets five tidy bullets in thirty seconds. Two of them are right. One merges two participants who said opposite things. One is a theme nobody said, phrased in the assistant's own confident voice. And the transcripts, which contained users' card names and salaries, have now been sent to a service the company has no agreement with. The tool saved the PM an afternoon and cost the team a wrong decision and a compliance question. Using AI in your own work is a product decision about yourself, and it needs the same discipline as the ones you make for users.

## The idea

Use an AI tool where you can check its output faster than you could have produced it, and where nothing you give it is someone else's to give. Everywhere else, it costs you more than it saves.

### Where it helps

Three jobs in a PM's week pass both tests most of the time.

- **First drafts of documents you will rewrite.** A first-draft spec section, a list of edge cases to consider, a meeting agenda. You know the product better than the tool, so checking is fast, and a draft you rewrite is still faster than a blank page. The draft is a prompt for your thinking, not a record of it.
- **Research synthesis, with the evidence attached.** Asking for themes is weak; asking for every quotation that supports a theme, with the participant code, is checkable. You read the quotations against the transcript, and the tool has done the searching, not the judging.
- **Pre-labelling for evaluation.** A model can suggest a category for each row of a new sample so a human confirms or corrects instead of starting from nothing. The human's label is the one that counts. The quality bar is the PM's statement about which users count (module 1), and a sample labelled by a model is that model's opinion of itself; how model-assisted judging is done properly belongs to module 8.

### Where it wastes your week

- **Anything you cannot check.** A market size, a regulation's wording, a competitor's pricing. A fluent wrong answer here costs more than no answer, because it survives into a document someone else trusts. Go to the primary source.
- **Decisions dressed as drafts.** "Which feature should we build next?" returns an answer with no stake in being right. The seven PM decisions stay yours.
- **Rewriting your own judgement into generic prose.** A spec run through a tool for "polish" often loses the one specific sentence that mattered and gains three that could sit in any spec.
- **Anything containing user data, unless the company has approved the tool for it.** Transcripts, tickets and transactions are users' data. At Pocketwise, Shalini decides which tools may see them, and today the answer for interview transcripts is none, so participants stay coded and their words stay inside the company.

### Learning from people who do this job

Most of what makes an AI PM good is learnt from other AI PMs, and almost none of it is published. A routine that fits in a real week:

- **One conversation a month** with someone a stage ahead of you, with a specific question you have this month - "how did you set your first quality bar?" - rather than "can I pick your brain?". People answer specific questions.
- **Write one thing a quarter** about something you did and what it taught you, with your company's permission and no confidential figures. Being known for something comes from evidence of work, not from opinions about the industry.
- **Read primary sources over commentary.** A company's own postmortem, a regulator's decision, a paper. This course's Case Files model the habit.
- **Keep a decisions log** - what you decided, what you expected, what happened. It is the raw material for the writing, for interviews and for your own judgement.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Synthesising interviews | "Summarise the key themes." | "List every quotation for each theme, with its R-code." |
| Drafting a spec | Paste the tool's draft in as written. | Use it as a checklist of cases; write the decisions yourself. |
| Labelling a new eval sample | Let the model label; spot-check ten. | Model suggests; the analysts confirm every row. |
| Ticket text in hand | Paste it into a public assistant. | Ask Shalini which tool is approved first. |
| A tool gives a market figure | Put it in the business case. | Find the source it came from, or cut it. |
| Meeting a senior AI PM | "Can I pick your brain?" | "How did you set your first bar, and what would you change?" |

Labelling is where both columns look defensible: spot-checking ten rows of a model's labels is a real quality step and many teams do it. It is still the weaker column for an evaluation sample. A model's labels pass a spot check exactly where the model is right, and the sample exists to find where it is wrong; confirming every row is the only way the sample stays a measurement rather than an echo.

## Example

This fictional exchange is the week after the second round of interviews, with Felix Noronha, the product designer.

> **You:** I'd like to run the new interview notes through an assistant to pull out themes. It'd save us both a day.
>
> **Felix Noronha:** What happens to the bits that don't fit a theme?
>
> **You:** They'd be left out of the summary, I suppose.
>
> **Felix:** Then it'll lose R2 again. The business-and-personal-cards problem fitted no theme last time, and it was the most valuable thing we heard.
>
> **You:** Fair. What if it lists quotations per theme and we read the leftovers ourselves?
>
> **Felix:** Better. But these notes have people's employers and card names in them. Has Shalini approved the tool?
>
> **You:** No. I'll ask her this afternoon, and until she answers we synthesise by hand.
>
> **Felix:** And if she says yes, we still read the transcripts in full before we write anything.

Felix opened with the failure state - what the tool drops - and named the concrete case it had dropped before. That changed the method from "themes" to "quotations plus leftovers". His second push stopped the plan altogether until compliance answered, which was the right outcome, and cost a day rather than a breach.

## Common mistakes

- **Asking for conclusions instead of evidence.** A themed summary hides what it dropped. Ask for quotations with codes, and read the leftovers.
- **Trusting fluent figures.** A number in a confident sentence is still unsourced. Find the primary source or cut it.
- **Putting user data into an unapproved tool.** It is not yours to send. Ask the compliance owner first and record the answer.
- **Letting a model label the sample that judges it.** Pre-labelling saves time; the human confirmation is what makes it a measurement.
- **Networking without a question.** Vague requests get vague answers. Bring this month's real problem.

## Try it

You have the 6,610 November tickets and want to know which of the ten themes mention Plus by name. An approved, company-hosted model is now available for ticket text. Decide how you use it.

**Expected result:** use it to search and pre-sort, then check. Have it return the ticket ids that mention Plus under each theme, read a sample from each group yourself, and check its count for at least one theme by hand against the 240 tickets already themed Plus billing. The tool does the finding; you do the judging. If you asked it "what are users unhappy about with Plus?" and pasted the answer into a document, you have a conclusion you cannot check, built on text you did not read.

### The tool-use ledger

```text
                                                      <task>, <date>
TASK         <what you want done>
CHECK        Can I check the output faster than I could produce it?
             no = do it yourself or find the primary source
DATA         Does the input contain anyone else's data?
             yes = approved tool? <yes/no, approved by whom, when>
EVIDENCE     Output must carry: <quotations, ids, sources>
HUMAN STEP   What I read or confirm myself: <every row / sample / leftovers>
KEEP         What goes into a document under my name: <only checked parts>
```

## Recap

- Use AI tools where you can check the output faster than you could produce it and where the input is yours to share.
- They help with first drafts, evidence-backed synthesis and pre-labelling; they waste your week on uncheckable facts, decisions and polish.
- User data goes into a tool only with the compliance owner's approval, recorded.
- Learn from peers with specific questions, write about real work, read primary sources and keep a decisions log.
- The Pocketwise figures are illustrative.
