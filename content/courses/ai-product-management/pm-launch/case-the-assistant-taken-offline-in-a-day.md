> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

Most launch plans are written against the users a team expects. The users who arrive in the first hours of a public launch include people who came to break it, and they arrive together. A team can test carefully, study real users and still meet a population that none of its tests contained, at the moment the feature is most visible. This Case File is a company's own account of that day, and it is useful because the company describes what it did before launch as well as what went wrong.

## The idea

### What happened

The source is a single post on the Official Microsoft Blog, "Learning from Tay's introduction", dated 25 March 2016 and written by Peter Lee, whose byline gives his role as Corporate Vice President, Microsoft Healthcare. Everything below is from that post; where this lesson works something out, it says so.

The post opens: "on Wednesday we launched a chatbot called Tay". The post is dated Friday 25 March 2016, so that Wednesday was 23 March 2016; that date is worked out from the calendar, not printed in the post. Microsoft apologised for "the unintended offensive and hurtful tweets from Tay", said Tay was "now offline", and said it would bring Tay back "only when we are confident we can better anticipate malicious intent that conflicts with our principles and values".

The post describes Tay as "a chatbot created for 18- to 24- year-olds in the U.S. for entertainment purposes", and as Microsoft's first attempt to find out whether an experience like its XiaoIce chatbot in China, which it says "is being used by some 40 million people", would work "in a radically different cultural environment". That figure is the company's own description of usage; the post does not define it as daily, monthly or cumulative users.

Before launch, according to the post, Microsoft "planned and implemented a lot of filtering", "conducted extensive user studies with diverse user groups" and "stress-tested Tay under a variety of conditions". Then: "Once we got comfortable with how Tay was interacting with users, we wanted to invite a broader group of people to engage with her." The post calls Twitter "the logical place for us to engage with a massive group of users".

The failure, in the post's words: "in the first 24 hours of coming online, a coordinated attack by a subset of people exploited a vulnerability in Tay. Although we had prepared for many types of abuses of the system, we had made a critical oversight for this specific attack." As a result, Tay "tweeted wildly inappropriate and reprehensible words and images". Microsoft wrote that it took "full responsibility for not seeing this possibility ahead of time" and was "hard at work addressing the specific vulnerability".

### What a product manager reads in it

**Testing was real, and the population changed at the step.** The post lists filtering, user studies with diverse groups and stress tests, then a move from people Microsoft had studied to "a massive group of users" on an open platform. Whatever the internal plan was, the account describes the step from studied users to the public as one step. A release shape can only protect you from the people inside it, and a coordinated group of attackers was not inside any group the post describes.

**The company names its failure as anticipation, not only the attackers.** It would have been easy to write only about the "subset of people". The post does name the attack, and also says Microsoft "had made a critical oversight for this specific attack" and takes responsibility for "not seeing this possibility ahead of time". For a PM, the abuse case is part of the population you launch to, and a launch plan that does not name it has made a choice by omission.

**The post sets a return condition rather than a return date.** Tay comes back "only when we are confident we can better anticipate malicious intent". That is the shape of a good re-entry criterion, and it is also untestable as written: nothing in the post says what evidence would show it had been met. A PM's version of the same sentence names the test.

**Interaction was the point, so it was also the exposure.** The post says Microsoft expected that "through increased interaction" it would "learn more and for the AI to get better and better", and that "AI systems feed off of both positive and negative interactions with people". A feature designed to change through use is a feature whose users can steer it, and its launch plan has to decide how much any group of them can do so before a person looks.

### What the primary documents do not say

The popular version of this story is that Twitter users "taught" a chatbot to be offensive within a day, often with a specific feature named as the mechanism. The post does not support that much detail. It does not describe the vulnerability at all - it calls it "a vulnerability" and "this specific attack" and stops there - and it names no feature of Tay as the cause. It does not say how long Tay was online or at what hour it was taken offline: "the first 24 hours" is the window in which the attack happened, a different kind of number from a time to shutdown, and the post confirms only that Tay was offline by the Friday it was written. The post gives no count of offending tweets, of attackers or of users. It does not describe the filtering, the size of the user studies or any staged or limited rollout on Twitter, and it does not say whether one existed; this lesson reads only the step the post describes. Anything more specific than the post comes from other accounts, and this lesson does not rely on them.

## Common mistakes

- **Launching against the users you expect.** Your first public day includes people trying to break the feature. Name them as a segment in the plan, with what they could do and what contains it.
- **Treating careful testing as protection at launch.** Studies and stress tests cover the people in them. Ask who joins at the public step that no earlier step contained.
- **Repeating the press mechanism.** The company's account names no mechanism. Quote what the source says and mark the rest as unknown.
- **Writing a return condition nobody can test.** "When we are confident" invites a date to be picked under pressure. Write the evidence that would show the condition is met.
- **Letting users steer a model with no limit.** If the feature changes through use, cap how much any group can move it before review.

## Try it

Dhruv Bhatia proposes that Pocketwise feed every user correction straight into a weekly automatic retrain of the categorisation model, so it "learns from 541,000 corrections a month". Corrections are private and nobody else sees them. Decide whether the case has anything to say about this, and what the plan needs.

**Expected result:** it does, because the exposure in the case came from users shaping a system other people then saw, not from the output being public. A coordinated group, or one merchant's staff correcting their own merchant, could move a category for every user. The plan needs corrections to pass through the model-change gate as data, a cap on how much any one account or merchant can move a category in one retrain, a regression run and a canary for each retrained model, and the kill switch back to the previous version. The consent position from module 4 also still stands: using corrections for training remains scoped and conditional, with two conditions unmet, so the retrain cannot start yet in any case. If you reached "no, Tay was on Twitter and our data is private", you have read the case as a story about public platforms, when the post's own account is about failing to anticipate a coordinated misuse.

## Recap

- In a post on the Official Microsoft Blog dated 25 March 2016, Microsoft said a coordinated attack "in the first 24 hours of coming online" exploited a vulnerability in its Tay chatbot, apologised, took Tay offline and took responsibility for not anticipating the attack.
- The post describes filtering, user studies and stress tests before launch, then a single step to "a massive group of users"; a release shape protects only against the people inside it.
- The abuse case is part of the population you launch to, and a launch plan that does not name it has decided by omission.
- A return condition should name the evidence that meets it, not only the confidence that would follow.
- The post does not describe the vulnerability or say when Tay went offline; "the first 24 hours" is the window of the attack, not a time to shutdown.
