> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

Most of this module is about what an answer costs and what to charge for it. This case is about the sentence on the pricing page that tells people what they are paying for. A consumer AI service sold subscriptions on the promise that its chatbot could stand in for a lawyer, and a regulator's complaint describes, exhibit by exhibit, the words it used and the testing it did not do. Nothing in the case turns on a model being bad at law. It turns on the gap between what the marketing said and what the company could show, and that gap is something a product manager either closes or signs off.

## The idea

### What happened

The sources are documents the United States Federal Trade Commission (FTC) published under FTC File No. 232-3042, In the Matter of DoNotPay, Inc.: an administrative complaint and a Decision and Order, both on the Commission's case page, and two FTC press releases, of 25 September 2024 and 11 February 2025. The complaint was announced in September 2024 as part of a sweep the FTC called Operation AI Comply, together with a proposed consent order. After a public comment period that drew five comments, the Commission voted 5-0 on 16 January 2025 to approve the final order, according to the February 2025 release.

According to the complaint, DoNotPay offered a subscription service, through an app and the website donotpay.com, that it advertised as "the world's first robot lawyer". The complaint quotes a General Membership price of $36 every two months, and $49.99 a month for a Small Business Protection Plan, "at times relevant to this Complaint" (US dollars). Its exhibits are screen captures of the company's website, app store listings and social media posts, mostly from 2023. The service offered law-related features including demand letters, small-claims filings, defamation cease-and-desist letters and standardised legal documents, alongside consumer features such as claiming rebates and finding discounts.

The complaint charged two counts: false or unsubstantiated claims that the service operated like a human lawyer, and false claims about a website-checking feature and about features a membership included. DoNotPay settled without admitting or denying the allegations, except as the Decision and Order itself states.

### The finding is about evidence, not the model

**The charge is that the claims were unsubstantiated.** Count I says the "operates like a human lawyer" representations were "false or misleading or were not substantiated at the time the representations were made". Paragraph 20 sets out why: DoNotPay "did not test whether the Service's law-related features operated like a human lawyer"; its employees "have not tested the quality and accuracy" of the documents and advice from most law-related features; and it "has not employed attorneys and has not retained attorneys" to test them. The same paragraph says the service was built on technologies including a language-processing model, chatbot software and an API with OpenAI's ChatGPT, none of them trained on a comprehensive and current body of US law. Read those together. The complaint does not stop at "the technology was weak"; its central point is that nobody checked, and the advertising claimed a result that only checking could support.

**The product's inputs could not support its claim.** Paragraph 19 describes the assault-claim flow: the chatbot asked only for a "short phrase" about the incident, answered any further question with the same unrelated message about saving personal details, and produced a half-page demand letter. Paragraph 21 says subscribers complained that the service did not ask for information relevant to their claims and produced documents "not fit for use". A claim of tailored legal work, attached to a flow that collected a phrase, is a mismatch a product review could have found without any legal expertise.

**Some claims were not about AI quality at all.** Count II covers a website diagnostic said to check a small business's site "for hundreds of federal and state law violations based solely on the consumer's email address", which the complaint says it did not do, and membership features advertised as included when they were not available. Those are claims about what the product contained, and they sit in the same order as the AI claims.

**The company had already been warned about the phrase.** Paragraphs 25-27 say the State Bar of California opened an investigation in November 2021; that DoNotPay's chief executive promised the Bar in January 2022 it would stop calling the service the world's first robot lawyer; and that after a June 2023 cease-and-desist notice the company affirmed it had removed the phrase, yet captures from later in 2023 still showed it. These are allegations in the FTC's complaint, settled without admission.

**The order regulates claims, across every professional service.** Provision I bars representations that the service operates like a human lawyer, or about any covered product's performance or effectiveness, unless DoNotPay has "competent and reliable evidence" at the time: tests or analyses by qualified people, evaluated objectively, of a kind the profession accepts. The order's definition of Professional Services is wide and names, among others, "accounting, bookkeeping, or payroll services". Provision III requires $193,000 of monetary relief, which Provision IV allows the Commission to use for consumer redress; Provision VI requires notices to people who subscribed between 1 January 2021 and 31 December 2023, in the wording of Attachment A. The order runs for 20 years.

### What the primary documents do not say

The popular version is "the regulator stopped an AI lawyer". The order contains no provision that prohibits DoNotPay from offering AI legal tools; its eleven provisions restrict representations, require payment, notices, records and compliance reports, and set the order's term. It permits performance claims that are backed by competent and reliable evidence.

The $193,000 is often called a fine. The order files it under "Monetary Relief" and allows it to be spent on redress to consumers; it is an agreed settlement amount, not a finding of how much harm was done, and it was agreed without admission.

The complaint does not blame the underlying model. It names ChatGPT as one technology in the stack and makes its case on testing, inputs and advertising. A reading that the case shows "large language models cannot do legal work" is not supported by these documents, which do not test that question.

## Common mistakes

- **Treating marketing copy as someone else's problem.** In this case the claim was the product risk. A PM who owns the feature owns whether its pricing page can be substantiated.
- **Reading "settled" as "found guilty".** DoNotPay settled without admitting or denying the allegations. Quote the complaint as allegations and the order as what was agreed.
- **Calling the payment a fine and comparing it to harm.** The order calls it monetary relief that may fund redress. It measures a settlement, not damage.
- **Concluding that AI must stay out of professional work.** The order allows performance claims with competent and reliable evidence. The lesson is to have the evidence before the claim.
- **Assuming a disclaimer elsewhere fixes a headline.** The complaint is built from headlines, app store listings and social posts, captured as users saw them. Review the claim where it is read.

## Try it

Dhruv Bhatia drafts the Plus upgrade screen for when smart categorisation launches: "Pocketwise Plus - like having a personal accountant who sorts every rupee, for ₹149 a month." Using this case, decide whether the line can ship, and write what you would need before any version of "like an accountant" could.

**Expected result:** it cannot ship as written. "Like having a personal accountant" is a claim that the product performs a professional service like a professional, and the order in this case names accounting and bookkeeping in the same definition as legal advice. Pocketwise's evidence is a baseline of 362 right of 500 hand-labelled transactions for the rules it is replacing, and no model is live yet; nothing measures it against an accountant. Before any comparative line, you would need an evaluation designed with someone qualified in that profession, on a defined task, reported with its sample and date, and signed off by Shalini Iyer. The shippable line describes the product: "Plus sorts your transactions into categories you can change in one tap." If you reached "fine, it is only a figure of speech", the complaint was built from exactly such headlines. If you reached "never mention AI on the pricing page", you over-learned the case: the order allows claims that evidence supports.

## Recap

- In FTC File No. 232-3042 the FTC's complaint alleged that DoNotPay advertised "the world's first robot lawyer" without testing whether it performed like one; the final order, approved 5-0 on 16 January 2025, was settled without admission.
- The complaint's core is substantiation: no testing of most law-related features, no attorneys retained to test them, and an input flow that could not support a claim of tailored legal work.
- The order bars unsupported performance claims for any professional service, including accounting and bookkeeping, requires $193,000 of monetary relief that may fund redress, and requires notices to 2021-2023 subscribers.
- The documents do not ban AI legal tools and do not blame the model; they require competent and reliable evidence before a performance claim.
- For your product: every claim on a pricing or upgrade screen is a product requirement with an evidence line, reviewed where users read it.
