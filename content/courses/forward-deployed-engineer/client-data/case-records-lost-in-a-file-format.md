> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for someone building software inside a client's organisation. The sources are named so you can check them yourself. Unlike the rest of this module, nothing here is fictional.

## Why this matters

You have just written a set of nightly checks, and the one you are most likely to leave out is the dullest: did today's file arrive, and is it the size it should be. In October 2020 a national public health agency lost nearly sixteen thousand positive test results inside an automated file transfer, for eight days, because the files carrying them were larger than the process could take. The dashboards kept updating and the contact tracers kept working, from a set of records that was quietly short.

## The idea

### What happened

Two government documents are the primary sources, and both are published on GOV.UK. The first is a statement by **Public Health England**, then the executive agency of the United Kingdom's Department of Health and Social Care responsible for the national COVID-19 case data, first published on 4 October 2020 and later updated. The second is an **oral statement to the House of Commons** by the Secretary of State for Health and Social Care, delivered and published on 5 October 2020.

Public Health England's statement says that 15,841 cases between 25 September and 2 October were not included in the reported daily COVID-19 cases, and that over 75 per cent of them, 11,968, relate to cases that should have been reported between 30 September and 2 October. A table in the statement's background section gives the figures day by day; the largest are 4,786 for 1 October 2020 and 4,133 for 30 September 2020.

On the cause, the two documents say slightly different things at different levels of detail. The agency's statement attributes it to the automated process that loads positive laboratory results into the central reporting systems, saying that some files containing positive test results exceeded the maximum file size before they were loaded. The ministerial statement describes it more broadly as "a failure in the automated transfer of files from the labs, to PHE's data systems". Both accounts place the fault in the transfer and load step, between the laboratories producing results and the systems that report and act on them.

The consequence was in two parts, and the second is the one that mattered. The cases were missing from the published daily figures, and they were also not passed to the contact tracing system, so the contacts of those people were not being traced while the problem was undetected. The agency's statement says the issue was first identified overnight on Friday 2 October, that every one of the affected people had received their own test result in the normal way, and that all outstanding cases were transferred to the contact tracing system by 1am on 3 October.

Three remedies are named. A rapid mitigation that splits large files, applied immediately. An increase in the number of call attempts made to each case, from 10 to 15 over 96 hours. And, in the agency's own words, "a full end to end review of all systems has also been instigated to mitigate the risk of this happening again". The ministerial statement adds that contact tracing of the affected cases began first thing on the Saturday, that 6,500 hours of extra contact tracing were brought in over the weekend, that as of 9am on 5 October 51 per cent of the cases had been contacted a second time for contact tracing purposes, and that the Chief Medical Officer's overall assessment of the epidemic had not substantially changed.

### What the official statements say, and what they do not

**The limit was in the carrier, not in the data.** The records existed, were correct, and had already been delivered to the person tested. What failed was a container with a maximum size, between one system and the next. Almost nobody who builds one of those treats it as a component with a capacity that can be reached.

**Nothing in the described failure announced itself.** Both statements describe a transfer and load process that did not deliver everything it was given, over eight days, until the problem was identified overnight on 2 October. A process that is silently short is harder to notice than one that stops, because every downstream consumer sees a plausible, complete-looking, smaller number.

**The reporting failure and the operational failure were the same failure.** This is the part worth carrying into any client engagement. The same missing rows produced a wrong published figure and a set of people whose contacts were not traced, because the dashboard and the operational system were fed from the same load. When you build one pipe into two consumers, a defect in the pipe is a defect in both, and the one that shows up first is usually the harmless one.

**The fixes named are of three different kinds, and only one is engineering.** Splitting large files removes the specific limit. Raising call attempts from 10 to 15 over 96 hours is an operational response to the backlog. The end-to-end review of all systems addresses the class of problem rather than the instance. A client who asks you only for the first should be told what the other two are.

**The popular version is more specific than the sources are.** This incident is usually retold as an old spreadsheet file format running out of rows. Neither of the two government statements cited here names a spreadsheet application or a row limit; the agency's statement describes files exceeding a maximum file size in the automated loading process, and the ministerial statement describes a failure in the automated transfer. The popular version may be right about the mechanism, but it is not what these documents say, and the distinction matters: told as a spreadsheet story, the lesson is "do not use spreadsheets", which is comfortable and narrow. Told as the sources tell it, the lesson is that a transfer step between two systems has a capacity, and nothing downstream was checking whether everything sent had arrived.

The common thread is a counting problem that nobody owned. There was a number of results produced by the laboratories and a number of cases that reached the reporting and tracing systems, and for eight days nothing compared the two. Every one of the remedies named in the statements is downstream of that gap.

## Common mistakes

- **Treating the transfer step as plumbing rather than as a component.** A file hand-off between two organisations has a format, a capacity and a failure mode, and it deserves the same scrutiny as the code on either side of it.
- **Checking the data you received and not the data you were sent.** Every check in the previous lesson runs on rows that arrived. The one that would have caught this compares a count at the source with a count at the destination, and somebody has to own both ends of it.
- **Assuming a partial load will announce itself.** A process that delivers most of a file produces output that looks entirely normal. Silence is not evidence that the transfer worked.
- **Fixing the instance and calling it a class.** Splitting large files removed this limit. It did not answer the question of what else in the estate has a capacity nobody has reached yet, which is why the statements also name a review of all systems.
- **Retelling the incident as the headline rather than as the sources describe it.** "A spreadsheet ran out of rows" is the version everyone knows and it is more specific than the published statements, which say a maximum file size in an automated transfer and load.

## Try it

Draw the whole path a Kestrel meter reading takes from the laboratory of its own equivalent - the meter-reading feed - to the row your code reads, and mark every step where the data changes container: out of the source system, into the nightly file, across the landing folder, into your staging database. For each step, write down the capacity limit you know about and the capacity limit you have never asked about. Then write the one check that compares a count at the start of the path with a count at the end, and name the person at Kestrel who would answer it when it fails.

**Expected result:** you will find three or four container changes and you will know the limit for none of them. The honest output is two lines in the data request: a question to Maja Thornbury asking what the export job does when a file exceeds whatever size the landing process accepts, and a request for the source-side row count to be written into the file or a small sidecar beside it. The count at the source is the only thing that makes the end-to-end check possible, and asking for it in week four costs one line of SQL while asking in week ten is a change to a job you do not own.

## Recap

- In October 2020 Public Health England's published statement recorded that 15,841 COVID-19 cases between 25 September and 2 October were not included in the reported daily figures, with over 75 per cent of them, 11,968, falling between 30 September and 2 October; an oral statement to the House of Commons on 5 October 2020 gave the same total.
- The agency's statement attributes the fault to files of positive results exceeding the maximum file size in the automated loading process; the ministerial statement describes a failure in the automated transfer of files from the laboratories to the agency's data systems. Neither names a spreadsheet application or a row limit.
- The missing records were absent from the published figures and from the contact tracing system, because both were fed by the same load; the people affected had received their own results normally.
- Three remedies are named in the sources: splitting large files, raising contact attempts from 10 to 15 over 96 hours, and a full end-to-end review of all systems.
- On an engagement: a transfer step is a component with a capacity, a partial load does not announce itself, and the check worth most is the one comparing a count at the source with a count at the destination, owned by somebody at the client.
