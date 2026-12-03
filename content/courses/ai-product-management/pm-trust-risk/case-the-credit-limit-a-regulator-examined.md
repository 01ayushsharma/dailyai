> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

This module has argued that fairness is a slice you can count, that a safety review is a meeting with an agenda, and that the rules ask about what a system is used for rather than what it is built from. All three sound like advice for large, careful organisations. This Case File is about a large, careful organisation that a regulator found had broken all three, in a system that sorted applications for money into "risky" and "not risky".

The sources are two English-language statements published by the Dutch Data Protection Authority (Autoriteit Persoonsgegevens, the AP): one dated 17 July 2020, announcing the findings of its investigation into how the Dutch Tax Administration processed the nationality of childcare benefit applicants, and one dated 7 December 2021, announcing a fine. Both sit on the AP's own website. The full investigation report and the fine decision are in Dutch; this unit names them but quotes only the AP's English statements, so every claim below can be checked against those two pages.

## The idea

### What happened

The Netherlands pays a childcare benefit to parents who meet the conditions. According to the AP's July 2020 statement, the Tax Administration held the dual nationality of applicants in its systems for years after it should have stopped. That data should have been deleted in January 2014. In May 2018, some 1.4 million people were still registered as dual nationals. Read that number carefully: it is a count of people whose records held the data, not a count of applicants harmed or of decisions affected. The AP's page does not offer a number of either.

The statement then describes two uses. Nationality was used to combat organised fraud. And nationality, recorded as Dutch or not Dutch, was used "as an indicator in a system that automatically designated certain applications as risky". The AP's finding on both is short: the data was not necessary for either purpose. Entitlement to the benefit depends on lawful residence in the Netherlands, not on nationality, so a field that could not change anyone's entitlement had no business shaping which applications were looked at harder.

The AP called the processing unlawful, and discriminatory. Its chair, Aleid Wolfsen, submitted the report to the State Secretary for Finance, Alexandra van Huffelen. The statement framed the investigation as a first step, with a decision on a sanction to follow.

That decision is the second page. On 7 December 2021 the AP announced a fine of €2.75 million, imposed on the Minister of Finance as the party responsible for the processing. The chair's quoted summary is the sentence a product manager should keep: "unlawful processing by means of an algorithm led to a violation of the right to equality and non-discrimination". The same statement records what had changed by then. Nationality had not been used in the risk system since October 2018, nor for organised fraud work since February 2019, and the dual nationalities were fully deleted in summer 2020. The page also notes that the Tax Administration can lodge an objection, and that the fine does not stop people who were affected from claiming compensation.

Set the dates side by side. The data should have gone in 2014. It was used as a risk indicator until 2018. It was fully deleted in 2020. The fine came in 2021. No single one of those steps needed a new technology. Each needed someone to ask whether a field was necessary for the purpose, and to own the answer.

### What the primary documents do not say

Absences are claims, so here they are, each checked against the two pages.

The July 2020 statement says plainly that the specific consequences for individual applicants were beyond the scope of the investigation. So neither page says how many applications the risk indicator changed, how many families were flagged because of it, or what happened to any one of them.

Neither page attributes the wider Dutch childcare benefits affair, which was the subject of parliamentary inquiry and political consequence in the Netherlands, to this risk indicator. That affair had many parts. The AP's findings are about one: the unlawful and discriminatory processing of nationality data. Telling this story as "an algorithm caused the scandal" says more than the regulator said.

Neither page describes the risk system's design: what model it was, what other indicators it used, how heavily nationality counted. The finding does not depend on any of that. It rests on necessity: the field should not have been there at all.

The December 2021 page describes a fine imposed, with an objection possible. It does not say the fine is final, and nor should we.

And the 1.4 million is registrations. It is a large number, and it is not a count of victims.

## Common mistakes

| Moment | Bad | Good |
|---|---|---|
| Choosing model inputs | "Add every field we hold; the model will work out what matters." | "For each field: is it necessary for this purpose? Write the answer and who gave it." |
| A fairness slice comes back fine | "The flag rate by nationality is even, so the input is harmless." | "Even rates do not make an unnecessary field lawful. Necessity is a separate test." |
| Data past its retention date | "It's still in the warehouse, but nothing reads it." | "If it should be gone, it goes. Retention is a ticket with a date, not an intention." |
| Retelling a case like this one | "An algorithm wrecked thousands of families." | "The regulator found one input unlawful and discriminatory, and left individual harm out of scope." |
| After the fix | "We stopped using it in 2018, so we're done." | "Stopping use, deleting the data and answering the regulator are three tasks with three owners." |

## Try it

Dhruv Bhatia, who leads growth at Pocketwise, brings a proposal to the Tuesday review. The insight engine sends nudges like "you spent 38 per cent above your three-month average on dining", and he wants to add two inputs to decide who gets a "you may be overspending" nudge first: the language the app is set to, and the user's city.

"Both fields are sitting in the profile table already," Dhruv says. "Free signal."

Before you read on, write the three questions you would ask, in the order you would ask them.

Here is one answer.

First, necessity: what does each field do for this purpose that spending history does not? The nudge is about a user's own spending against their own average. Neither app language nor city changes whether that is true. If Dhruv cannot name what they add, they do not go in, and the conversation can stop there.

Second, if he can name something, the slice: run the nudge rate by language and by city with the slice sheet from earlier in this module, and look for a gap the purpose cannot explain. A ranking that nudges Tamil-language users first because they historically opened more nudges is a ranking by language, whatever the dashboard calls it.

Third, the notice and consent position from module 4, which is still open: the scoped, conditional consent has two conditions unmet, and a new use of profile fields is exactly what the missing notice sentence would have to cover. Adding inputs does not get to wait for that to be settled; it makes the gap wider.

Shalini Iyer from compliance will ask the first question anyway. It is better that the PM asked it before the meeting.

## Recap

- A regulator found that the Dutch Tax Administration used nationality, not necessary for the purpose, as an indicator in a system that designated childcare benefit applications as risky, and called the processing unlawful and discriminatory.
- The fine of €2.75 million was imposed on the Minister of Finance in December 2021, with an objection possible.
- The regulator left individual consequences out of scope; 1.4 million is a count of registrations, not of victims.
- Necessity is its own test. Even outcome rates do not make an unnecessary input acceptable.
- For every model input, write down what it is for, who agreed, and when it is deleted.
