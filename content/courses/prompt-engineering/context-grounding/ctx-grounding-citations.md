## Why this matters

A model answering from its training data can be out of date, can know nothing about your company's documents, and can **hallucinate**: produce fluent, confident statements that are false. **Grounding** means making the model answer from sources you supply, and **citations** let you and your users check every claim. This is the core idea behind **retrieval-augmented generation (RAG)**, the most common way to build assistants over private documents.

## The idea

RAG has three steps:

```text
documents -> split into chunks -> (index)
question  -> RETRIEVE the most relevant chunks -> AUGMENT the prompt with them -> GENERATE a cited answer
```

1. **Chunk**: split documents into small passages (a paragraph or a few hundred tokens), each with an id such as `refund-policy#2`.
2. **Retrieve**: for each question, find the chunks most likely to contain the answer. Production systems use **embeddings** (numeric vectors that capture meaning) and a vector database; keyword search also works and is easy to start with. Good systems often combine both.
3. **Generate**: put the retrieved chunks in the prompt with their ids, and instruct the model to answer **only** from them, citing ids.

The prompt does the grounding. A good grounded-answer prompt:

- Says to use **only** the provided sources.
- Requires a **citation** after each claim, in a fixed format like `[refund-policy#2]`.
- Gives an explicit **way out**: "If the sources do not contain the answer, reply exactly: I can't find that in the documents."
- Wraps each source in tags with its id.

Then **check in code**: every cited id must be one you actually sent. A citation to a chunk that does not exist is a sure sign of a made-up answer.

Grounding greatly reduces hallucination but does not eliminate it. A model can still cite a real chunk for a claim that chunk does not support. For high-stakes uses, add a self-check step (module 4) that verifies each sentence against its cited chunk.

## Example

A minimal RAG pipeline in plain Python with keyword retrieval:

```python
# grounded_answers.py
import os
import re
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

DOCS = {
    "returns": "Items can be returned within 30 days of delivery. Sale items can only be exchanged, "
               "not refunded. Refunds go back to the original payment method within 5 to 7 working days.",
    "shipping": "Standard delivery takes 3 to 5 working days. Express delivery takes 1 to 2 working days "
                "and costs Rs 150. Orders over Rs 1,500 get free standard delivery.",
    "warranty": "Electronics have a 1-year warranty covering manufacturing defects. "
                "Accidental damage and water damage are not covered.",
}


def chunks() -> dict[str, str]:
    out = {}
    for name, text in DOCS.items():
        for i, sentence in enumerate(re.split(r"(?<=\.)\s+", text), start=1):
            out[f"{name}#{i}"] = sentence
    return out


CHUNKS = chunks()
STOP = {"the", "a", "an", "is", "are", "do", "does", "how", "what", "can", "i", "my", "of", "to", "for", "it",
        "you", "have", "in", "and"}


def retrieve(question: str, k: int = 3) -> dict[str, str]:
    q = set(re.findall(r"[a-z]+", question.lower())) - STOP
    scored = sorted(CHUNKS.items(), key=lambda kv: -len(q & set(re.findall(r"[a-z]+", kv[1].lower()))))
    return {cid: text for cid, text in scored[:k] if q & set(re.findall(r"[a-z]+", text.lower()))}


NOT_FOUND = "I can't find that in the documents."


def answer(question: str) -> str:
    sources = retrieve(question)
    if not sources:
        return NOT_FOUND
    source_block = "\n".join(f'<source id="{cid}">{text}</source>' for cid, text in sources.items())
    prompt = f"""Answer the question using ONLY the sources below.
After every sentence, cite the source id in square brackets, e.g. [returns#1].
If the sources do not contain the answer, reply exactly: {NOT_FOUND}

<sources>
{source_block}
</sources>

Question: {question}"""
    reply = client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0
    ).choices[0].message.content.strip()

    cited = set(re.findall(r"\[([a-z]+#\d+)\]", reply))
    unknown = cited - sources.keys()
    if unknown:
        return f"[rejected: cited unknown sources {sorted(unknown)}]"
    if reply != NOT_FOUND and not cited:
        return "[rejected: no citations]"
    return reply


for q in [
    "Can I get a refund on a sale item?",
    "How much is express delivery and how long does it take?",
    "Is water damage covered by the warranty?",
    "Do you have a shop in Pune?",
]:
    print(f"Q: {q}\nA: {answer(q)}\n")
```

Expected output (wording varies):

```text
Q: Can I get a refund on a sale item?
A: No. Sale items can only be exchanged, not refunded [returns#2].

Q: How much is express delivery and how long does it take?
A: Express delivery costs Rs 150 and takes 1 to 2 working days [shipping#2].

Q: Is water damage covered by the warranty?
A: No, accidental damage and water damage are not covered [warranty#2].

Q: Do you have a shop in Pune?
A: I can't find that in the documents.
```

The last question shows the way out working: nothing about shops was retrieved, so the code answers without even calling the model. If a weak keyword match had pulled in an unrelated chunk, the prompt's exact fallback sentence would still give the model an honest reply.

## Common mistakes

- **"Use the documents" without "only".** The model mixes in training knowledge, which you cannot check.
- **No way out.** Without a fallback sentence, the model stretches the sources to answer anything.
- **Citations not checked in code.** Verify every cited id was actually provided.
- **Chunks without ids or with huge sizes.** Small, labelled chunks make citations precise.
- **Blaming the prompt for retrieval failures.** If the right chunk was never retrieved, no prompt can fix the answer. Print what was retrieved first.

## Try it

Add a document `"payments"` with two sentences: "We accept UPI, cards and net banking. Cash on delivery is available for orders under Rs 5,000." Ask "Can I pay cash for a Rs 3,000 order?" and "Can I pay cash for a Rs 8,000 order?"

Expected result: both answers cite `[payments#2]`; the first says yes, the second says no. Then ask "Do you accept PayPal?" The answer should say PayPal is not listed (citing `[payments#1]`) or use the fallback, and must not claim that PayPal is accepted.

## Recap

- Grounding makes the model answer from sources you provide; RAG retrieves those sources per question.
- Chunk documents with ids, retrieve the most relevant few, and wrap each in a tagged source block.
- Require citations and an exact fallback sentence, and say "only".
- Check citations in code; reject unknown ids and uncited answers.
- Debug retrieval before blaming the prompt.
