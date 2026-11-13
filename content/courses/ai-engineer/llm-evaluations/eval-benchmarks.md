A model can top a public leaderboard and still let your users down every day. In this lesson you will learn why general benchmarks such as MMLU and BLEU say little about whether your product works, and how to define reliability in terms of your own users and tasks.

## What benchmarks actually measure

Public benchmarks are standardised tests for models. They help compare models in general, but each measures something narrow:

- **MMLU** asks thousands of multiple-choice questions across academic subjects. It measures broad knowledge and picking the right letter.
- **BLEU** and **ROUGE** count overlapping words between generated text and a reference. They were built for translation and summarisation research.
- **HumanEval** checks whether generated functions pass fixed unit tests.

None of these knows your customers, documents, tone or edge cases. A high MMLU score says the model is generally capable. It does not say whether it will misquote your refund policy, invent a product code, or break your JSON schema once in fifty calls.

## Why the gap exists

1. **Different task.** Your product is rarely "answer an exam question". It is "summarise this ticket in our format" or "extract the invoice total".
2. **Different inputs.** Real users write typos, paste half a PDF and ask things no benchmark author imagined.
3. **The whole system matters.** Your product includes a system prompt, retrieval, tools and post-processing. A strong model behind poor retrieval still gives wrong answers.
4. **Contamination.** Benchmark questions leak into training data, so scores can reflect memorisation.

Similarity metrics have an extra flaw: two answers can share few words and both be right, or share most words and differ on the one fact that matters.

```python
from nltk.translate.bleu_score import sentence_bleu, SmoothingFunction

ref = "Your refund will arrive within 5 working days".split()
good = "You will get the money back in five business days".split()
bad = "Your refund will arrive within 50 working days".split()
sm = SmoothingFunction().method1
print(round(sentence_bleu([ref], good, smoothing_function=sm), 2))  # 0.03
print(round(sentence_bleu([ref], bad, smoothing_function=sm), 2))   # 0.59
```

The correct paraphrase scores near zero while the dangerously wrong answer scores highly.

## Evaluate the product, not the model

A product evaluation asks: for the inputs our users actually send, does the whole system produce outputs we would ship?

| Question | Model benchmark | Product eval |
|---|---|---|
| Inputs | Fixed public dataset | Real or realistic traffic |
| Unit under test | The model alone | Prompt, retrieval, tools and model |
| Pass criteria | Generic accuracy or overlap | Your business rules and failure modes |
| Who defines "good" | Benchmark authors | Your team and domain experts |

Use public benchmarks to shortlist models, then your own evals to choose between them and to protect quality as prompts and code change.

## Common mistakes

- Choosing a model because it leads a leaderboard and never testing it on your data.
- Reporting one average. A 95% pass rate can hide a 40% failure rate on a small but critical category such as billing.
- Measuring with BLEU or embedding similarity because it is easy, not because it reflects what users care about.

**Interview tip:** asked how you would evaluate an LLM feature, start with "I would read real traces and find out how it fails" rather than naming a benchmark.

## Practice

Write `has_number(answer, n)` that returns `True` only if the exact number `n` appears as a whole token, and test it on "within 5 days" and "within 50 days".

**Solution**

```python
import re

def has_number(answer: str, n: str) -> bool:
    return n in re.findall(r"\d+", answer)

print(has_number("within 5 days", "5"), has_number("within 50 days", "5"))  # True False
```

## Key takeaways

- Benchmarks such as MMLU and BLEU measure general ability or word overlap, not product reliability.
- Your product is a system, so evaluate the whole system on realistic inputs.
- Similarity metrics can reward wrong answers and punish correct paraphrases.
- Use leaderboards to shortlist and your own evals to decide.
