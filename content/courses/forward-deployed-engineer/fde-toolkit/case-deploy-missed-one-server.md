> **Case File.** A real, publicly documented incident, told briefly and factually and then read for what it means for someone deploying software inside a client's organisation. The source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure is ours.

## Why this matters

The previous lessons asked you to take environments, configuration and releases seriously in week two, when a release is one person copying files. That is easy to agree with and easy to postpone.

This case is the argument against postponing it: a deployment that reached seven of eight servers, in a firm with real money and real oversight. No attacker, no clever bug, no unknown technology - a release did not finish, nobody noticed, and the system had no way to be stopped once it started. It is not an AI incident, deliberately: this module is about the engineering floor, and this is the clearest public record of what a partial deployment costs.

## The idea

### What happened

On **1 August 2012**, **Knight Capital Americas LLC**, a United States broker-dealer, experienced a failure in **SMARS**, its automated high-speed order router. While processing **212 small retail orders** received from its customers, SMARS sent millions of orders into the market over approximately **45 minutes**, obtaining **over 4 million executions in 154 stocks for more than 397 million shares**. Knight ended with an unintended net long position of approximately **$3.5 billion** in 80 stocks and a net short position of approximately **$3.15 billion** in 74 stocks, and **lost over $460 million**.

The source for every figure above and everything that follows is the **U.S. Securities and Exchange Commission's administrative and cease-and-desist proceeding** against Knight Capital Americas LLC (Securities Exchange Act Release No. 70694, 16 October 2013). It is settled: Knight submitted an offer of settlement and consented without admitting or denying the findings, was censured, and agreed to pay a **$12,000,000** civil money penalty. The findings below come from that public order, not from news coverage.

### The deployment

Knight was preparing for the New York Stock Exchange's Retail Liquidity Program, scheduled to commence on 1 August 2012, and had written new code for SMARS. It was intended to replace unused code in the same part of the router - functionality called **"Power Peg"**, which Knight had **discontinued using many years earlier** but which, the order records, **remained present and callable**. The new code also **repurposed a flag that had formerly been used to activate Power Peg**.

One detail from the order explains why that mattered. When Power Peg was in use, a cumulative quantity function counted the shares executed against a parent order and told the code to stop sending child orders once the parent order was filled. **In 2005 Knight moved that function to an earlier point in the SMARS code sequence, and did not retest Power Peg afterwards** to see whether it would still work if called.

Beginning on **27 July 2012**, Knight deployed the new code in stages, placing it on a limited number of SMARS servers on successive days. The order's finding is one sentence:

> During the deployment of the new code, however, one of Knight's technicians did not copy the new code to one of the eight SMARS computer servers.

And the three sentences that follow it matter as much. **Knight did not have a second technician review this deployment.** No one realised that Power Peg had not been removed from the eighth server, nor the new code added. **Knight had no written procedures that required such a review.**

On 1 August the seven servers with the new code processed orders correctly. Orders reaching the eighth carried the repurposed flag, which triggered the Power Peg code still sitting there - code whose stop condition had been moved away seven years earlier. That server sent child orders continuously, for each incoming parent order, without regard to how many shares had already been executed.

### What the order found about the controls around it

The failing deployment was the trigger. The order's findings are mostly about what did not catch it.

**The warnings were sent and were not alerts.** From approximately 8:01 a.m. ET an internal system generated automated e-mail messages - "BNET rejects" - referencing SMARS and identifying an error described as "Power Peg disabled". It sent **97 of these messages to a group of Knight personnel before the 9:30 a.m. market open**. The order records that Knight **did not design these types of messages to be system alerts** and that personnel **generally did not review them**; they were caused by the deployment failure, and were not acted upon before the open or used to diagnose the problem afterwards.

**There was no way to stop it.** The order finds Knight did not have sufficient controls to monitor SMARS's output - such as a control comparing the orders leaving it with those that entered - and **did not have procedures in place to halt SMARS's operations in response to its own aberrant activity**. Its position-monitoring tool was post-execution, **relied entirely on human monitoring**, raised no automated alerts about exposure, did not display the applicable limits, and was delayed by exactly the kind of high-volume event under way.

**The response made it worse.** Knight had no supervisory procedures for incident response. Its system continued sending orders while staff looked for the problem, and in one attempt to address it **Knight uninstalled the new code from the seven servers where it had been deployed correctly** - which caused orders on those servers to activate Power Peg too.

The Commission found that Knight violated Rule 15c3-5, the market access rule, in six respects, and it is worth having all six rather than only the quotable one. Five are not what this module teaches: controls against erroneous orders at one router, firm-wide capital thresholds, an inadequate written description of its controls, an insufficient review of its own effectiveness, and a defective 2012 CEO certification. The sixth is the engineering half - Knight **did not have technology governance controls and supervisory procedures sufficient to ensure the orderly deployment of new code, or to prevent the activation of code no longer intended for use but left on its servers that were accessing the market**, nor procedures to guide employees' responses to significant technological incidents. The order separately found violations of Rules 200(g) and 203(b) of Regulation SHO.

<figure class="diagram">
<svg viewBox="0 0 760 212" role="img" aria-labelledby="kc-t kc-d">
<title id="kc-t">Five controls, none of which held</title><desc id="kc-d">A staged deployment reached seven of eight servers. No second technician reviewed it and no written procedure required one. Dormant code left on the eighth server was still callable, and the flag that activated it had been reused. Ninety-seven automated error e-mails were sent before the market opened but were not designed as alerts and were not reviewed. There was no procedure to halt the router in response to its own activity, and the incident response removed the correct code from the seven good servers, spreading the fault.</desc>
<text class="d-label" x="20" y="18">EACH BOX IS A CONTROL THAT WOULD HAVE STOPPED IT</text>
<rect class="d-box warn" x="20" y="32" width="140" height="62" rx="8"/><text class="d-txt" x="90" y="54">7 of 8</text><text class="d-sub" x="90" y="71">no second review,</text><text class="d-sub" x="90" y="86">no procedure for one</text>
<rect class="d-box warn" x="174" y="32" width="140" height="62" rx="8"/><text class="d-txt" x="244" y="54">dormant code</text><text class="d-sub" x="244" y="71">still present and</text><text class="d-sub" x="244" y="86">callable, untested</text>
<rect class="d-box warn" x="328" y="32" width="140" height="62" rx="8"/><text class="d-txt" x="398" y="54">reused flag</text><text class="d-sub" x="398" y="71">one switch, two</text><text class="d-sub" x="398" y="86">different meanings</text>
<rect class="d-box warn" x="482" y="32" width="140" height="62" rx="8"/><text class="d-txt" x="552" y="54">97 e-mails</text><text class="d-sub" x="552" y="71">sent before the open,</text><text class="d-sub" x="552" y="86">not alerts, not read</text>
<rect class="d-box warn" x="636" y="32" width="104" height="62" rx="8"/><text class="d-txt" x="688" y="54">no halt</text><text class="d-sub" x="688" y="71">no way to stop</text><text class="d-sub" x="688" y="86">its own output</text>
<rect class="d-box alt" x="20" y="110" width="720" height="36" rx="8"/><text class="d-txt" x="380" y="133">the response uninstalled the correct code from the seven good servers, spreading the fault</text>
<rect class="d-box" x="20" y="162" width="720" height="38" rx="8"/><text class="d-txt" x="380" y="186">a release is not finished when the last file is copied; it is finished when every instance is checked</text>
</svg>
</figure>

### What this means for a forward deployed engineer

**Count the instances; do not assume them.** The finishing move of any deployment is a check that every instance reports the same build and that the number answering is the number you expected.

**Never give a flag a second meaning.** A new value for a new behaviour is cheap; reusing the one everybody recognises means the two can never be told apart in a log, in a config, or in a half-finished rollout.

**Dormant code on a production machine is live code.** "Nobody calls that any more" is a statement about intent, not reachability, and client estates are full of it. Delete it or prove it unreachable, and never reuse an old switch while the old thing it switched is still installed.

**Messages nobody is paid to read are not warnings.** Ninety-seven went out before the market opened. If your system emits something that matters, somebody is named as its reader and not reading it is visible - module 1's Case File finding, reached from the opposite direction.

**Ship the stop before the start, and rehearse the rollback.** Kestrel's staff - not you - must be able to halt anything that sends, and it is the thing you demonstrate rather than describe. Under pressure at Knight the reasonable-sounding move made it worse, so the time to find out what a partial rollback does is a Tuesday morning with nothing at stake.

## Common mistakes

- **Reading this as a story about one technician.** The order's findings are the absent second review, the absent procedure requiring it, the dormant code, the reused flag, the unread messages and the missing halt. Only the first is about a person; all are things you can design.
- **Assuming a staged rollout is safer than a single one.** It is - but only if the stages are counted. Staging is what created a seven-of-eight state.
- **Treating "we get emails about that" as monitoring.** An alert nobody is accountable for reading is a log line with ambition.
- **Deploying with no tested way to stop the system.** Not a restart - a way to stop the *behaviour*, usable by the client's own staff.
- **Improvising the incident response.** Write down what you do first, what you never do, and who decides, before the first release.

## Try it

Write the release checklist you would hand Kestrel Water's operations team for the first Waterline Assist deployment. Five lines at most, each one something they can observe rather than something they must believe.

**Expected result:** something close to - (1) every instance answers `/health` with the expected digest and environment, and the number answering equals the expected count; (2) each instance's printed configuration matches the agreed list; (3) a named Kestrel person has the stop command and has run it once in staging today; (4) the previous digest is still in the registry and the rollback command is written down; (5) one named person watches for the first hour and knows which signal would make them stop. If a line starts with "we have checked that..." without saying who observed it and how, rewrite it - that is the line the eighth server lives behind.

## Recap

- On 1 August 2012 Knight Capital Americas LLC lost over $460 million in approximately 45 minutes after new SMARS code was not copied to one of eight servers.
- The source is the **U.S. Securities and Exchange Commission's** settled administrative and cease-and-desist proceeding (Securities Exchange Act Release No. 70694, 16 October 2013), which censured Knight and imposed a $12,000,000 civil money penalty.
- Its findings: no second technician review and no written procedure requiring one; dormant code still present and callable; a flag repurposed while the old behaviour was still installed; 97 automated error e-mails before the open that were not designed as alerts and were not reviewed; no procedure to halt the router's own activity; and an incident response that removed the correct code from the seven correct servers.
- For your engagements: count the instances, delete or prove-unreachable dormant code, never give a flag a second meaning, name a reader for every warning, and ship the stop path before the send path.
