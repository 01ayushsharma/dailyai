> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for someone building software inside a client's organisation. The sources are named so you can check them yourself. Unlike the rest of this module, nothing here is fictional.

## Why this matters

You are about to turn a client's written policy into rows and functions. The previous two lessons do not protect you from the failure where the transcription is wrong, the artefact holding it cannot be reviewed, and the number it produces is the number everybody wanted to see. In 2012 one of the largest banks in the world ran a risk model that way, and reported a portfolio dramatically less risky days after it breached its limits.

## The idea

### What happened

In 2012 the Chief Investment Office of JPMorgan Chase & Co lost at least $6.2 billion on a set of synthetic credit derivatives known internally as the Synthetic Credit Portfolio. Two primary sources document it: the majority and minority staff report of the **Permanent Subcommittee on Investigations** of the **United States Senate Committee on Homeland Security and Governmental Affairs**, *JPMorgan Chase Whale Trades: A Case History of Derivatives Risks and Abuses*, released in March 2013; and the bank's own *Report of JPMorgan Chase & Co. Management Task Force Regarding 2012 CIO Losses*, of January 2013, whose Appendix A deals with **Value at Risk** - a single number estimating how much a portfolio could lose over a given period at a given confidence level, and the number against which the bank set its limits.

In January 2012 that office exceeded its Value at Risk limit at several points between 16 and 26 January, with the portfolio the primary driver of each breach, which pushed the bank through its firm-wide limit too, and a temporary increase was requested. A new Value at Risk model for the portfolio took effect on 27 January 2012, was authorised by the bank's Model Review Group on 30 January and formally approved on 1 February. The Senate staff report records that the office's reported Value at Risk fell by 50 per cent, from $132 million to $66 million, and the Task Force Report notes that once it was in use the firm-wide limit was no longer exceeded.

The model that produced that halving was not a production system: according to the Task Force Report it "operated through a series of Excel spreadsheets, which had to be completed manually, by a process of copying and pasting data from one spreadsheet to another". The Model Review Group recorded that the calculation was therefore "error prone" and "not easily scalable", and approved it with an action plan requiring automation. Neither that plan nor a second one was completed, and nobody checked.

The bank stopped using the new model in early May 2012 and reverted to its predecessor. Only afterwards was an arithmetic error found. In calculating relative changes in certain rates, the Task Force Report says, "after subtracting the old rate from the new rate, the spreadsheet divided by their sum instead of their average", which "likely had the effect of muting volatility by a factor of two and of lowering the VaR". The same report says it is not clear by how much the figure was lowered, nor when the error was introduced.

### What the investigations found

The Subcommittee made **seven findings of fact**, and the spreadsheet is a strand within one of them, not the headline. In substance, in the report's order: the bank increased risk without notice to its regulators; mischaracterised high-risk trading as hedging; hid massive losses, the finding putting the figure at over $660 million; disregarded risk; dodged oversight by the Office of the Comptroller of the Currency, the federal regulator of national banks in the United States; regulatory oversight itself failed; and the portfolio was mischaracterised, in that after the trades became public the bank misinformed investors, regulators, policymakers and the public. Anyone citing this case for a single cause is citing a seventh of it.

**The finding an engineer can act on is the fourth.** It states that in the first three months of 2012, when the Chief Investment Office breached all five of the major risk limits on the portfolio, the bank disregarded the warning signals and downplayed the risk by allowing that office to raise the limits, change its risk evaluation models and continue trading. The model change is named there as one of three responses to a breach, alongside raising the limit itself. The control was not overridden; it was re-specified, and the new specification was the one that let the activity continue.

**The approval process knew about the weakness and approved anyway.** This comes from the bank's own report, which is what makes it hard to argue with. Reviewers wrote down that the calculation was manual and error-prone, attached a requirement to automate it, let the model go live before that requirement was met, and did not follow up.

**Both errors were found by accident, and one was dismissed.** The sum-versus-average error surfaced only after the model had been abandoned. An earlier one is also documented: the Value at Risk reported for 10 April 2012 failed to reflect a $400 million loss in the portfolio that day, and the Task Force records that it was viewed as a one-off and did not trigger further inquiry.

**The regulator did not question the change either.** One of five criticisms in the sixth finding is that the Office of the Comptroller of the Currency failed to question a new Value at Risk model that dramatically lowered the portfolio's risk profile. A supervisory letter from that regulator of 6 November 2012, quoted in the Senate staff report, concluded that the bank's Value at Risk model risk management was weak and constituted an unsafe and unsound banking practice.

**The popular version is wrong in a specific way.** It is usually told as "an Excel error cost a bank six billion dollars". Neither source supports that. The losses came from the positions themselves and from how they were valued and reported; the model affected what the bank's own risk number said while those positions were being built, and the bank's investigation declines to quantify its contribution. That version flatters engineers, because it implies the fix is better tooling.

The common thread is a control weakened through a legitimate-looking change process, by people who had written down in advance that it was weak. Every step was defensible on its own. Missing was anyone whose job was to ask why the new specification produced the answer that removed the problem.

## Common mistakes

- **Treating a rule change as a technical change.** When a re-specification also removes a breach, a limit or an alert, it is a business decision with a beneficiary. Route it to whoever owns the control.
- **Approving with an action plan and no date or owner.** "Automate this later" with nothing attached ships the weakness permanently; the bank's own report found both plans uncompleted.
- **Letting the artefact be unreviewable.** A calculation spread across hand-maintained spreadsheets cannot be checked by the person responsible for the policy, and neither can a function with the number buried in it.
- **Reading one error as a one-off, and being reassured by the result.** After a transcription error, ask what else came out of the same process rather than whether this one is fixed, and give a new rule that moves a number the way everyone wanted the most sceptical check you have.
- **Citing the headline rather than the findings.** Use all seven; the spreadsheet version is corrected by the first person in the room who has read the report.

## Try it

Audit the Kestrel rules table you are building in this module, on one page. For each rule write down three things: which document and clause the value came from, who at Kestrel can change it, and what would have to be true for the rule to settle things materially more cheaply than current manual practice. Then flag every rule where the third answer is "it already does" and the first is less precise than a document and a clause number.

**Expected result:** most rows are clean, because they came from `kw-billing-policy-v4.pdf` and Eleni Marchetti signed them. One or two will not be: the ones you derived from a conversation, such as a ceiling somebody told you verbally or an exception Dev Okonjo described, and until those have a source and an owner they belong in the edge-case register rather than in `policy_rules`. The third question is the harder one, because a rule that settles things more cheaply is the point of the engagement and is also the rule where a transcription error is mistaken for success. Those rows need a named Kestrel reviewer other than you.

## Recap

- In 2012 the Chief Investment Office of JPMorgan Chase & Co lost at least $6.2 billion on its Synthetic Credit Portfolio, documented in the United States Senate Permanent Subcommittee on Investigations staff report *JPMorgan Chase Whale Trades* and in the bank's own Management Task Force Report of January 2013.
- A new Value at Risk model, effective 27 January 2012, halved the office's reported risk from $132 million to $66 million days after the portfolio breached its limits, and ran on Excel spreadsheets filled in by copying and pasting.
- Reviewers recorded in advance that the process was error-prone and approved it anyway, with an action plan nobody checked; the model was withdrawn in May 2012 and the error, dividing by a sum rather than an average, was found afterwards and never quantified.
- The Subcommittee made seven findings and the spreadsheet belongs to one of them, so cite all seven or none.
- On an engagement: a rule change that removes a breach is a business decision, an action plan without a date is a permanent weakness, and any rule that improves the client's numbers needs an independent reviewer and a counted first month.
