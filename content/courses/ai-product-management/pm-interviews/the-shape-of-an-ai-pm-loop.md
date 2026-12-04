> **Before you start:** this module assumes you have worked through most of the course, because every good interview answer here points back to a decision you have already made. Pocketwise, its team and every figure here are **fictional and illustrative**.

## Why this matters

Most candidates who fail an AI product manager loop do not fail for lack of knowledge. They fail because they answered the question they prepared rather than the one in front of them: a metrics interviewer hears ten minutes of model architecture, a product sense interviewer hears a precision and recall lecture before anyone has named a user. Each interviewer writes up one signal, and a loop is a set of those write-ups read side by side by people who were not in the room. A brilliant answer to the wrong round scores as a miss. Knowing what each round is listening for is worth more than another week of memorised frameworks.

## The idea

An **interview loop** is the set of separate interviews a company runs for one role, each owned by a different interviewer who scores a different signal. For AI product roles the loop usually has six rounds, though companies merge and rename them. The labels vary; the signals do not.

### The six rounds and their signals

**Product sense.** The interviewer gives you a product and a vague goal and watches whether you find a user, a problem worth solving and a reason to build. The signal is judgement about what to build. In an AI loop the extra test is whether you ask if the problem needs a model at all (module 3). The failing move is designing a solution before naming whose problem it is.

**AI judgement.** Sometimes called the technical round. The interviewer asks how you would know a feature is good enough, what data it needs, what happens when it is wrong. The signal is whether you can work with a data scientist without pretending to be one: you own the sample and the bar, they own the method (module 1). The failing move is either vocabulary without decisions, or no vocabulary at all.

**Metrics.** "How would you measure this?" The signal is whether you can choose one number that says the feature works, name the guardrail that says it is not hurting anything, and say what you would do if each moved (module 10). The failing move is a list of twelve metrics with no ranking.

**Execution.** Something has gone wrong after launch, or two teams disagree about a date. The signal is whether you diagnose before you act and whether you can make a call with partial information. For AI the classic version is a quality drop after a model update (module 9). The failing move is a fix proposed before the cause is known.

**Strategy.** Where should this product be in two years, and what should it not do. The signal is whether you can connect a market, a cost and a moat, and say no to something attractive (modules 11 and 14). The failing move is a vision with no economics in it.

**Behavioural.** Stories from your own work: a disagreement, a failure, a time you changed your mind. The signal is how you behave when nobody reports to you, which for an AI PM includes holding a quality bar under pressure (module 13). The failing move is a story where you were right all along and nobody else had a view.

### Reading which round you are in

The round's name on the schedule is a hint. The question itself is better evidence. A **round signal** is the word or shape in a question that tells you which of the six it is testing, whatever the calendar says. "Design", "improve" or "for whom" point to product sense. "Good enough", "trust", "data" or "wrong" point to AI judgement. "Measure", "success" or "dashboard" point to metrics. "Dropped", "delayed" or "disagree" point to execution. "Two years", "compete" or "should we" point to strategy. "Tell me about a time" is behavioural every time.

When a question carries two signals, answer the one the interviewer owns first and touch the other in a sentence. A product sense interviewer who asks you to design an AI feature wants the user first; your evaluation thinking earns a minute near the end, not the opening.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| The first thirty seconds | Start talking about which model you would use | "Before I design anything, can I check who the user is and what they are trying to get done?" |
| An AI judgement question | "I'd look at accuracy, precision, recall and F1" | "I'd want accuracy on what - which cases, and which wrong answer costs most" |
| A metrics question | Twelve metrics on an imaginary dashboard | One success metric, one guardrail, and what you would do if each moved |
| An execution question | "I'd roll back immediately" | "First I'd check whether the drop is in the model or in what we're feeding it, then decide" |
| A strategy question | "AI will transform the category" | "The moat is the corrections we collect, and only if users consent to that use" |
| A behavioural story | A disagreement you won | A disagreement where the other person was partly right and you changed something |
| Asked about a feature you would refuse | "I'd ship it with a disclaimer" | "I'd refuse it in that form and say what would have to be true to revisit" |

The rollback row is the uncomfortable one. Rolling back is often what you do in the end, and an interviewer who has run production systems may even prefer the instinct. It sits in the bad column because the interviewer is scoring diagnosis, and "immediately" skips it: if the drop came from a changed input upstream, rolling back the model fixes nothing. The honest answer names the check that takes five minutes and then the rollback if it fails.

## Example

This fictional exchange is February 2027 at Pocketwise. Rukmini has approved a second product manager role, and you are drafting the interview loop with Arjun Velayudhan, the engineering lead.

> **Arjun Velayudhan:** Six rounds is too many. Make the technical round a coding exercise and cut the rest to three.
>
> **You:** The person won't write code here. I'd rather test whether they can sit with Tara and agree a bar.
>
> **Arjun:** Then how do I know they won't nod along to anything a data scientist says?
>
> **You:** Fair. What would convince you?
>
> **Arjun:** Give them our eval sheet. 362 right out of 500, 45 wrong, 93 with nothing. Ask what they'd do with it.
>
> **You:** That's better than what I had. A good candidate asks which 45 are wrong before saying anything about 72.4 per cent.
>
> **Arjun:** And a weak one says "72 per cent, we need 90" without asking 72 per cent of what. I'll run that round. But I still want it shorter.
>
> **You:** Then merge strategy into product sense for this level, and keep behavioural separate. That's where we find out whether they can hold a bar when Dhruv wants to ship.
>
> **Arjun:** Five rounds. Fine.

Two moves did the work. You asked Arjun what would convince him instead of defending six rounds, and his answer was a better test than yours: a real table with a denominator, scored on the first question the candidate asks. And you conceded the round that mattered least for this level while protecting the one that tests the job's hardest moment. Seen from the candidate's side, this is what an AI judgement round is: a table, and whether you ask what the number is out of.

## Common mistakes

- **Preparing frameworks, not stories.** A memorised structure helps in product sense and nowhere else. Spend half your preparation on six to eight stories from real work, each with a number in it.
- **Treating the technical round as a quiz.** Defining F1 correctly scores little. Saying which error you would rather have, and why, at what cost, scores well.
- **Answering every question with the same example.** Interviewers compare notes. One product across six rounds reads as depth only if each round shows a different decision about it.
- **Skipping the "should we" step in product sense.** In an AI loop, naming a case where a rule beats a model is often the strongest thing you can say in that round.
- **Talking about the model instead of what you would do.** "The model would learn the pattern" is not an answer. "I would check whether the pattern table already covers it" is.
- **Leaving behavioural to improvisation.** It is the round most candidates under-prepare and the one hiring managers weight most when the others are close.

## Try it

You are given this question in a round labelled "Product": *"Our expense app's users say the monthly summary is confusing. How would you use AI to fix it?"* Decide which round signal dominates, and write your first two sentences.

**Expected result:** the dominant signal is product sense, despite the word "AI": the question names users and a problem ("confusing") and asks you to fix it. Your first two sentences should establish who finds it confusing and what they are trying to do with the summary, and leave open whether AI is the fix. Something like: "Before choosing a fix, I'd want to know which users find it confusing and what they open the summary to decide. Some confusion is a layout problem a model can't help with." If you opened with a model, a data pipeline or an evaluation plan, you answered an AI judgement question nobody asked; those belong in the last third of this answer. If you refused to consider AI at all, you also missed: the interviewer wants to see you decide, not dodge.

### The round-reading card

```text
                                                 Any interview, any round
In the first 30 seconds, before answering:
  1. Which signal words are in the question? Design/improve, good enough/wrong,
     measure, dropped/disagree, two years/compete, tell me about a time.
  2. Which round owns this interviewer's write-up? Answer that one first.
  3. What is the one decision this answer must end in?
  4. Where does the second signal go? One sentence, last third of the answer.
  5. Which of my stories, with which number, proves I have made this call?
If I cannot answer 3, I ask a clarifying question before I start.
```

## Recap

- An AI PM loop usually has six rounds - product sense, AI judgement, metrics, execution, strategy, behavioural - and each interviewer scores one signal.
- The words in the question tell you which round you are in more reliably than the schedule does; answer the owning round first.
- Each round has a characteristic failing move, and most of them are answering a different round's question well.
- The AI judgement round tests whether you ask what a number is out of, not whether you can define it.
- Pocketwise figures quoted here are illustrative.
