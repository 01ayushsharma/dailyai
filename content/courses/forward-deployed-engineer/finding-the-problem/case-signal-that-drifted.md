> **Case File.** A real, publicly documented incident, told briefly and factually, then read for what it means for someone building software inside a client's organisation. The sources are named so you can check them yourself. Unlike the rest of this module, nothing here is fictional.

## Why this matters

The previous lesson told you to agree one primary measure, write down how it is computed, and get a named person to accept it. That advice carries a silent assumption: that a measure, once agreed and computed the same way, keeps meaning the same thing.

This case is what happens when it does not. A widely admired health indicator kept running exactly as designed for years while the thing it estimated and the thing it actually measured came apart. The published analysis found two causes. Only one is the kind of mistake an engineer usually worries about; the other is why this case is in a course about working inside somebody else's organisation.

## The idea

### What happened

Google launched **Google Flu Trends** in November 2008, announcing it on the company's own official blog. It was a service that estimated the prevalence of influenza-like illness in the United States from the volume of related search queries. Its target was not influenza itself: it was built to predict the influenza-like illness reports published by the **United States Centers for Disease Control and Prevention**, the federal public health agency, whose surveillance data was treated as the ground truth. The original method was published in the journal **Nature** in 2009.

The attraction was speed. The agency's reports arrive with a lag; search queries arrive immediately, so an indicator that tracked the official figures but appeared days earlier would be genuinely useful.

In **February 2013**, **Nature** reported that the service was predicting more than double the proportion of doctor visits for influenza-like illness that the agency recorded.

In **March 2014**, the journal **Science**, the peer-reviewed journal published by the American Association for the Advancement of Science, carried a policy forum analysis by four researchers titled "The Parable of Google Flu: Traps in Big Data Analysis". It examined the service's performance against the agency's data over several years and asked what had gone wrong. What follows is drawn from that published analysis rather than from the press coverage of it.

### What the analysis found

**The initial version was fitted, not understood.** The published analysis describes the method as finding the best matches among 50 million search terms against 1152 data points. With that ratio, terms that track influenza without being related to it are easy to find by chance. The developers reported weeding out seasonal search terms that correlated with the agency's data but had nothing to do with influenza - the analysis gives searches about high school basketball as an example. The authors' summary of the result is that the initial version was part flu detector, part winter detector. That ad hoc filtering failed when the service completely missed the non-seasonal 2009 influenza A-H1N1 pandemic.

**After revision it was wrong in a consistent direction.** The algorithm was updated in 2009, with further changes announced in October 2013, and the revised version persistently overestimated. The analysis reports that it missed by a very large margin in the 2011-2012 season and missed high for 100 out of 108 weeks starting in August 2011. The errors were not random: last week's error predicted this week's, and the size and direction of the error varied with the time of year. Even three-week-old data from the agency projected current prevalence better.

**The first named cause: big data hubris.** The analysis defines this as the often implicit assumption that big data are a substitute for, rather than a supplement to, traditional data collection and analysis. Quantity does not remove the need to ask whether the instrument measures the thing you think it measures, and whether it will keep doing so.

**The second named cause: algorithm dynamics.** This is the half that is usually dropped when the story is retold, and it is the half that matters most on an engagement. The analysis defines algorithm dynamics as the changes made by engineers to improve the commercial service and by consumers in using that service. Google's search algorithm is not a static instrument: the analysis cites the company's own search blog reporting 86 changes in June and July 2012 alone. Features such as recommended searches increase the relative frequency of particular queries. Because the indicator used the relative prevalence of search terms, improvements to search could degrade the estimate. The authors name this pattern blue team dynamics - the organisation that produces the data modifies it in line with its own business model - and distinguish it from red team dynamics, where the people being measured deliberately manipulate the signal.

**Nobody outside could check it.** The analysis also records that the 45 search terms were never documented, that the supporting materials did not meet emerging community standards for replication, and that even with access to the data the original analysis could not be reproduced from what had been published.

The common thread is a correlation nobody owned. The agency's surveillance has a method you can read, a population and a definition. The search-derived indicator had a fitted relationship to that method, and the instrument underneath it was being redesigned continuously by people with different and perfectly legitimate goals.

### What the popular version gets wrong

The story is usually retold as proof that big data does not work, or that the service was nothing more than a badly fitted model. The published analysis says neither. It reports that greater value could be obtained by combining the search-derived estimate with other near-real-time health data and with lagged agency data, and by recalibrating it dynamically: the signal carried real information and the failure was in how it was treated. Dropping the second half of the finding leaves you with "the model was overfitted", which engineers already know how to fix, and removes "the instrument changed underneath the measurement", which is the thing that will catch you.

## Common mistakes

- **Treating a proxy as the measure once it has been right for a while.** A correlation that has held for two years feels like a definition. Nothing is obliged to maintain it.
- **Measuring against a system somebody else is improving.** If your number is derived from a product, a process or a form that another team actively changes, their roadmap is an input to your measurement.
- **Having no owner for the relationship.** Somebody must be accountable for re-checking that the proxy still tracks the real thing, on a stated schedule.
- **Dropping half of a published finding.** When a report names two causes, quoting the comfortable one is how an organisation learns the wrong lesson from an expensive event.
- **Confusing precision with validity.** An estimate can be timely, granular and consistent and still be measuring the weather.
- **Making the measure unreproducible.** If nobody outside your team can recompute it, its errors survive, because the only people who could find them cannot see it.

## Try it

Waterline Assist's primary measure counts repeat contacts on billing disputes. Suppose the query that computes it relies on `contacts.triage_label`, which agents type while working, under time pressure. Now notice what the pilot does: once agents start approving drafted replies, their handling of a contact changes, and so does when and how they set that label.

Write the five-line drift note you would add to the baseline card: name the proxy, name the real thing it stands for, name the specific mechanism by which the pilot itself could change the proxy, name the check that would detect the drift, and name the person who runs that check and when.

**Expected result:** the mechanism line should say something close to "the intervention changes the behaviour that produces the data", and the detection line should involve a measurement that does not depend on the label at all - for instance, Priya's team hand-labelling a sample of contacts in the final week and comparing the two counts. If your detection line also depends on the label, you have built a check that cannot fail. A common wrong answer is "monitor the label distribution for changes": that tells you something moved, not whether the measure still means what it meant.

## Recap

- Google Flu Trends estimated influenza-like illness from search volume and drifted away from the official surveillance it was built to predict; the analysis used here is the 2014 policy forum in the peer-reviewed journal Science, which reports it missing high for 100 out of 108 weeks from August 2011.
- The analysis names two causes, not one: big data hubris, the assumption that big data substitutes for traditional measurement, and algorithm dynamics, the continuous modification of the instrument by the service provider and its users.
- The popular retelling - that big data failed - is not the published finding; the authors proposed combining the signal with lagged official data and recalibrating it, which means the signal was real and its treatment was wrong.
- On an engagement, any measure derived from a system another team is actively improving has that team's roadmap as a hidden input.
- Declare a proxy as a proxy, name the mechanism by which it could drift, give the re-check a named owner and a date, and make sure somebody outside your team can recompute it: a measure only you can reproduce can only be corrected by you.
