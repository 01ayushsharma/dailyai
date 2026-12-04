These are the questions that find out whether you treat trust and regulation as product work or as somebody else's sign-off. Interviewers ask them because the difference is quick to hear: a candidate either names a test, an owner and a date, or names a value and stops. The early questions are about turning principles into work, the middle ones are method - slices, safety reviews, the rules - and the last few are what happens when a risk cannot be closed. Answer each yourself before reading the model answer, out loud if you can; none should take more than a minute. They also appear as practice flashcards.

A note on evidence. Every answer below is stronger with one specific product behind it. Where the model answer says "I would", your version should say "at X, I did". Until you have that, the Pocketwise work in this course is a legitimate worked example, as long as you say plainly that it is a course project and that the figures are illustrative.

**Q1. How do you make responsible AI more than a slide?**

I turn each principle into a work item with four parts: a test that can fail, a named person who runs it, the moment it runs, and what happens when it fails. "Fair" becomes a rule like no category falling below half the overall accuracy, checked on every model change, with a failing slice blocking release. If a principle cannot be written that way, I say so, because a principle with no way to fail is a sentiment. Then I check three months later what changed because of it; if the answer is nothing, it was never a work item.

**Q2. How would you check a model for bias if you are not a data scientist?**

I slice the evaluation set by the groups that matter for the product and read each slice as a count over its denominator, not only a percentage. A slice well below the overall rate is a finding; a slice of twelve items is also a finding, because it tells me I do not know enough yet. I do not need statistics to do this, I need a labelled set and a spreadsheet, and I bring the data scientist in for how confident we can be, not for whether to look. The PM's part is choosing which groups to slice by and what gap is acceptable, because that is a product decision.

**Q3. Isn't fairness the data science team's job?**

The measurement is theirs. The definition is not. Which groups matter, what gap is tolerable, and what we do when a slice fails are decisions about what the product owes its users, and they belong to whoever owns the product. If I hand that over, data science ends up making policy by default, and nobody can say who decided it.

**Q4. What goes on a safety review agenda?**

The hard lines first: the things the feature must never do, written as actions, not as word lists. Then the evidence that each line holds, tested on real inputs such as the support tickets where users asked for exactly the forbidden thing. Then the failing slices, the open obligations, who is accountable for each, and what would stop launch. I keep it to a fixed agenda so the meeting decides things rather than discusses them, and I write the decisions down with names.

**Q5. How do you write a hard line for a product in a regulated area like finance?**

I draw the line at what the product does, not what it says. A budgeting assistant blocking the word "invest" will refuse to explain what a fund is and still let a recommendation through if it is phrased differently. "Never recommends where to put, invest or move money" is testable on real questions and maps to the actual regulatory concern, which is advice. Then I test it against the questions users really ask, not ones I invented.

**Q6. How do you know which regulations apply to your feature?**

I start from the use, not the technology. Risk-based rules such as the EU AI Act sort systems by what they are used for and what that means for people, so credit scoring that can deny a loan sits in a very different place from a spam filter. I build an obligation map - feature, use, likely tier, open question - before legal asks, and I mark what I do not know as open rather than guessing. Then legal reviews the map instead of starting from nothing.

**Q7. Tell me about a regulatory case that changed how you think about model inputs.**

The Dutch data protection authority's findings on the Tax Administration's childcare benefit system. The regulator found that nationality was used as an indicator in a system that designated applications as risky, that it was not necessary for the purpose, and that the processing was unlawful and discriminatory; it later announced a fine. What I took from it is that necessity is its own test. Even if outcome rates had looked balanced, an input that cannot affect entitlement should not shape scrutiny. I would also be careful to stay inside what the regulator wrote. Its report describes a self-learning model, a score from 0 to 1 and manual review of high scorers, and it fined three separate breaches, one of them the indicator; it does not say the indicator caused the wider childcare benefits affair, so neither should I.

**Q8. What is on a model card, and who reads it?**

Purpose, what it is not for, inputs, what it was checked on, label quality, known weak slices with counts, the human role, an owner and a date. The readers that matter most are support and compliance, so it fits on one page. The line I care most about is "Not for", because most misuse is a model built for one job quietly reused for another.

**Q9. What do you do with a risk you cannot close this quarter?**

Keep it open, in writing, with the reason, the owner and the condition that would close it. A register where everything is green is one nobody believes. If the risk blocks a launch, the launch waits; if it does not, the row stays visible at every review until someone meets the condition. Closing it because the meeting ran long is the failure.

**Q10. Your team decides not to build an AI feature. Is there still trust and risk work to do?**

Yes. The decision to wait is a risk decision and should be recorded. The open questions, like a consent condition that is not met or a hard line that is designed but not built, are still true, and the next person to pick it up should start from them. I keep the register with a clear status at the top, so nobody mistakes it for a plan to build, and nobody has to rediscover the reasoning.

**Q11. Legal says a feature is fine. Engineering says the deletion path is not ready. What do you do?**

I treat legal's answer as conditional, because almost every useful legal answer is. If permission depends on users being able to delete their data, and deletion does not reach the place the model trains from, then the condition is unmet and the answer is not yet yes. I write that down as an open row with an owner in engineering and a date, and I make "no training run until it closes" an explicit rule rather than a hope. Then I go back to legal with the gap stated plainly, so that if they want to change the condition, they do it knowingly. What I do not do is ship on the parts of the answer I liked.

**Q12. How do you push back when leadership wants to launch with a known failing slice?**

I make the trade visible, not moral. I show the slice as a count - this many users, this many wrong - beside the overall number leadership is looking at, and I say who those users are, because "Income 0 of 20" lands differently from "accuracy 72%". Then I offer the real options with their costs: delay, launch with the slice excluded or routed to a fallback, or launch and accept it, with a named person signing that acceptance on the register. Usually the signature is what changes the decision; nobody minds a risk until their name is beside it. If they still accept it, it is their call, and the register says so.
