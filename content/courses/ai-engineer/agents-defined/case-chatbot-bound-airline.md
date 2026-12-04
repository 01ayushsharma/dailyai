> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for people who build agents. The source is named so you can check it yourself.

## Why this matters

Everything in this module has treated the agent as an engineering problem: who chooses the next step, what the fence is, where validation goes. There is a second question underneath it, and it is the one that decides how much the engineering matters.

When your software says something to a customer, who said it?

The intuitive engineering answer is "the model did, and models are unreliable, so the customer should know better". That answer has been tested, and it lost. This case is mundane and far more consequential for agent builders than any benchmark, because it fixes what you are actually liable for.

## The idea

### What happened

In February 2024 the **Civil Resolution Tribunal of British Columbia**, a Canadian tribunal that decides small civil claims, published its decision in *Moffatt v. Air Canada* (cited as 2024 BCCRT 149).

The facts, briefly. A passenger needed to travel following a death in the family. Before booking, he used the support chatbot on Air Canada's website and asked about bereavement fares - reduced fares some airlines offer in those circumstances. The chatbot told him he could book at the normal price and apply afterwards for the bereavement reduction, within a stated time limit. He booked on that basis and applied afterwards.

Air Canada refused. Its actual published bereavement policy, on a page the chatbot's answer linked to, said bereavement fares could not be claimed for travel that had already been completed. So the chatbot's answer and the airline's own policy page said different things, and the customer had relied on the chatbot.

The passenger took the claim to the tribunal. Air Canada's arguments included the position that it should not be held responsible for information the chatbot provided - a line of argument the tribunal summarised as suggesting the chatbot was responsible for its own actions - and that the correct information was available elsewhere on its website.

The tribunal rejected both. It found that Air Canada was responsible for all the information on its website, whether it came from a static page or an interactive assistant, and that a customer had no way of knowing which of two pages on the same site to believe. It found negligent misrepresentation - broadly, that a party gave careless information that another party reasonably relied on to their loss - and ordered Air Canada to pay the passenger damages of CA$650.88, the difference between the fare he paid and the reduced fare he had been told he could claim, plus interest and the tribunal's fees.

One detail is worth getting right, because the headlines blurred it. The tribunal did **not** enforce the chatbot's promise as a contract, as though the assistant had authority to sign the airline up to a discount. It awarded damages in **negligence**: the airline failed to take reasonable care that what its website told customers was accurate. That is a lower bar and a wider one. You do not need your agent to have been given authority to commit the company; you only need it to have said something careless that somebody relied on.

The full reasoning is in the tribunal's published decision, which is short and worth the ten minutes.

### What this means for agent builders

**Your agent's output is your company's statement.** Not the model vendor's, not the framework's. The architecture inside - which model, which provider, how many tools - is invisible and irrelevant to the person you said it to. If you would not let an untrained new starter send that sentence unreviewed on company letterhead, your agent should not send it either.

**"The model said it" is not a defence, and neither is "the correct information was elsewhere".** The second point is the sharper one for engineers, because it is the mitigation we naturally reach for: link to the policy, add a disclaimer, note that answers may be inaccurate. A customer facing two sources on the same site that disagree is not obliged to pick the right one. Consistency is your job, not theirs.

**This happened to a chatbot, which is the *least* autonomous shape in this module.** It only answered a question. It did not book anything, move money, or choose its own steps. An agent at level 2 or above does all three, unattended, hundreds of times a night. The exposure scales with the autonomy, and the ladder from the autonomy lesson is also a ladder of liability.

**The engineering response is specific, and it is all in this course.** Not "prompt it better":

- **Compute commitments; do not generate them.** The amount a passenger is owed comes from `price_claim`, a function with tests, not from the model's prose. The Delay Desk is built this way from module 1 for exactly this reason.
- **Constrain what can be said, not just what can be done.** If the agent's reply contains an amount, a date or an entitlement, those values should come from fields your code computed and placed into a template. Free text is for apology and explanation, not for terms.
- **Keep one source of truth for policy.** Two copies of a rule - one in a prompt, one on a web page - will diverge, and the divergence is the incident.
- **Record what was said to whom.** The dispute happened months later. An audit trail is what turns "we think it said" into "here is exactly what it said and why" (module 16).
- **Escalate anything that creates an obligation you cannot reverse.** Promising a future reduction is an obligation. Quoting a figure is an obligation. These belong above the automatic line until you can prove the pipeline that produces them (module 14).

The uncomfortable summary: the model is a component that sometimes states things confidently and wrongly, and the law looks at the company, not the component. Every guardrail in modules 5, 12, 14 and 15 exists to close the gap between those two sentences.

## Common mistakes

- **Reading this as a chatbot problem.** The ruling is about responsibility for what your software says. An agent says more, to more people, with less review.
- **Reaching for a disclaimer.** A notice that answers may be wrong did not help here, and it does not improve the customer's position in a dispute about an answer they relied on.
- **Letting the model state the amount, then "checking" it afterwards.** If the model generated it, the number was invented and then approved. Compute first, then let the model write around the computed value.
- **Keeping the policy in the prompt only.** Prompts get edited quickly and reviewed lightly. Policy that customers can rely on belongs in versioned code or data, with the prompt pointing at it (module 2).
- **Assuming this is a Canadian curiosity.** The reasoning - a company is responsible for what its website tells customers - is not exotic anywhere.

## Try it

Look at the Delay Desk design from the previous lesson and find every place where the agent could state something the company would then be held to. List them, and for each one write the control that stops it being invented.

**Expected result:** at least four. The compensation amount - controlled by computing it in `price_claim` and inserting the computed value into the reply, never letting the model produce a figure. The entitlement itself ("you are owed compensation") - controlled by deriving the sentence from the policy result, including the "nothing is owed" case. The rebooking offer ("I have put you on the 18:40") - controlled by only saying it after the tool returned success, never before. And any promise about the future ("this will be refunded within five working days") - controlled by removing it from what the agent may say at all, because it is a commitment no tool in the system can verify. If your list stopped at the amount, look again at the sentences around it: the dangerous ones are usually the helpful-sounding extras.

## Recap

- In 2024 the Civil Resolution Tribunal of British Columbia held an airline responsible for incorrect advice its website chatbot gave a customer, in *Moffatt v. Air Canada*, 2024 BCCRT 149.
- The tribunal rejected the arguments that the chatbot was responsible for its own answers and that the correct information was available elsewhere on the same site.
- What your agent says is your organisation's statement; the architecture behind it is invisible to the person relying on it, and to a tribunal.
- Compute commitments in code and place the computed values into replies; never let the model produce the number, the date or the entitlement.
- Keep one source of truth for policy, record what was said, and keep anything that creates an irreversible obligation above the automatic line.
