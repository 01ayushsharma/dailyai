> **Case File.** A real, publicly documented event, told briefly and factually, then read for what it means for a product manager whose product guesses. Every source is named so you can check it yourself. Unlike the rest of this module, nothing here is fictional and no figure here is illustrative.

## Why this matters

A launch demo is the most persuasive document your company will ever publish about a feature, and it is usually written by the people least responsible for the feature's limits. Whatever it shows becomes, in the reader's mind, what the product does and how it behaves. Whatever it postpones becomes a question other people will answer for you. This case is one company's launch materials for an AI system that made phone calls, read for exactly that: what the materials committed to in detail, and what they left for later.

## The idea

### What happened

The sources are two posts Google published on 8 May 2018, the day it announced the technology at its I/O developer conference. The first is a post on Google's research blog, "Google Duplex: An AI System for Accomplishing Real-World Tasks Over the Phone", by Yaniv Leviathan, principal engineer, and Yossi Matias, vice president of engineering. The second is a post on Google's company blog, "The future of the Google Assistant: Helping you get things done to give you time back", by Scott Huffman, vice president of engineering for the Google Assistant. Both were still published on Google's own sites when this lesson was written; the research post has moved host once since 2018, so find them by title, author and date rather than by address.

The research post announced Google Duplex as "a new technology for conducting natural conversations to carry out 'real world' tasks over the phone", and included recordings of the system calling a hair salon and a restaurant, described as "conversations between a fully automatic computer system and real businesses". The company post said that "this summer" Google would "start testing" a capability in the Google Assistant to make restaurant reservations, schedule hair salon appointments and get holiday hours, with the Assistant calling the business when the business has no online booking.

Nothing else is used here. Public reaction to the demonstration, and anything Google said about it after 8 May 2018, are outside these two documents and are not relied on.

### What the documents committed to in detail

**Sounding human was specified; saying who was calling was not.** The research post describes the naturalness work with mechanisms. The system adds "speech disfluencies (e.g. 'hmm's and 'uh's)", because "in user studies, we found that conversations using these disfluencies sound more familiar and natural". It manages timing so that, in some situations, response latency is "less than 100ms", and sometimes adds latency on purpose "to make the conversation feel more natural". The same post's one paragraph on the other side of the call reads: "It's important to us that users and businesses have a good experience with this service, and transparency is a key part of that. We want to be clear about the intent of the call so businesses understand the context. We'll be experimenting with the right approach over the coming months." Naturalness had a design. Transparency had a commitment to find one.

**"The intent of the call" is a promise about purpose, not about identity.** The company post repeats the commitment in one sentence: "Even though the calls will sound very natural, the Assistant will be clear about the intent of the call so businesses understand the context." Read literally, that promises the business will know what the call is for - a booking, a question about hours. Neither document says the call will tell the business that it is talking to an automated system. A reader who heard "clear about the intent" as "will say it is a machine" filled the gap themselves, which is precisely what a launch that postpones a decision invites.

**The limits were in the documents, mostly in the less-read one.** The research post states that Duplex was constrained "to closed domains", "can only carry out natural conversations after being deeply trained in such domains" and "cannot carry out general conversations". It says the system completes "the majority of its tasks fully autonomously", recognises tasks it cannot complete, and "signals to a human operator, who can complete the task". The company post names three tasks and a summer test. A recording of a fluent call carries none of those limits with it; the scoping sentences only reach readers who open the research post.

**Two numbers, of two different kinds.** "The majority of its tasks" is a share with no denominator: neither the number of calls nor the period is given, so it says more than half and nothing else. The company post's "our research shows that 60 percent of small businesses who rely on customer bookings don't have an online booking system" is a figure from Google's own research, offered as the size of the need; its sample, country and method are not stated in the post. Neither is an accuracy figure for Duplex, and neither should be quoted as one.

### What the primary documents do not say

The popular version of this story is that a demo fooled people, drew criticism, and Google then promised its calls would identify themselves. **These two documents contain none of that.** They record no reaction, because they were published the same day. They contain no promise to identify the caller as automated; searched in full, neither contains the words "disclose" or "identify", and the only transparency commitment is the "experimenting with the right approach" sentence above. They do not claim the system passed any test of being indistinguishable from a person; the word "Turing" appears in neither. Whatever Google later said about disclosure is outside these sources, so this lesson does not state it. What the documents do show is narrower and more useful: on launch day, the design question of telling the other party was explicitly open, while the design of sounding natural was explicitly closed.

## Common mistakes

- **Letting the demo define the product.** A recorded success shows one case the team chose. Publish the scope limits in the same place as the demo, not in a document fewer people read.
- **Promising a property you have not designed.** "We will be transparent" with no mechanism is a commitment to decide later, under worse conditions. Decide the behaviour before the launch, or say plainly that it is undecided.
- **Wording a commitment so that readers hear a stronger one.** "Clear about the intent" and "will say it is automated" are different promises. Write the one you mean, and check how it reads to someone who wants the stronger one.
- **Quoting a share with no denominator.** "The majority of tasks" cannot be compared with anything. Give the count and the base, or do not give the share.
- **Forgetting the person on the other side.** Duplex had two users: the person asking and the business answering. A demo built for the first can make promises to, and about, the second.

## Try it

Dhruv wants a launch video for spending insights: a user opens the app and sees three sharp, correct insights about her month. Tara can pick a demo account where the rules and the model both perform well. Felix's failure-state screens are designed but would not appear. Shalini has not yet ruled on whether one of the three insight wordings counts as advice. Decide what the video may show, and what must be published beside it.

**Expected result:** the video may show the three insights only if each is one the shipped product produces for that account and Shalini has cleared all three wordings before it is filmed - not "experimenting with the right approach" after launch. Beside it, in the same place, publish the scope: insights are generated from categories, categories are sometimes wrong (on the eval sheet the rules leave 93 of 500 rows uncategorised, 18.6 per cent), and a user can correct one in a tap. One failure state - the uncategorised transaction - belongs in the video itself. If you decided "a launch video is marketing, so a curated account is fine", look at what the Duplex materials did: the curation was not the problem; leaving the open question out of sight while the polished behaviour was on screen was.

## Recap

- On 8 May 2018 Google announced Duplex in two posts - a research-blog post by Yaniv Leviathan and Yossi Matias and a company-blog post by Scott Huffman - with recordings of automated calls to real businesses.
- The posts specified how the system would sound natural, down to added "hmm"s and timing, and left how it would be transparent to "the coming months".
- "Clear about the intent of the call" promises purpose, not identity; neither post says the call will announce it is automated, and neither records any reaction or later commitment.
- A launch demo promises on your behalf: decide every behaviour it implies before you publish it, and put the limits where the demo is.
