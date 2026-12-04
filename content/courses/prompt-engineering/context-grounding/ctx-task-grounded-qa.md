## Goal

Build a small question-answering bot over a folder of your own text notes. It chunks the notes, retrieves the most relevant chunks within a token budget, orders them sensibly, answers only from them with citations, and checks those citations in code. It must say so honestly when the notes do not contain the answer.

## Scenario

You keep plain-text notes for a club, a course or a project: meeting minutes, rules, a FAQ. People keep asking you the same questions. You want a bot that answers from the notes and shows where each answer came from, so anyone can check it.

## Starter code

Setup: `pip install "openai==1.*" "tiktoken==0.8.*"`. Set `OPENAI_API_KEY` (plus `OPENAI_BASE_URL` and `MODEL` for other OpenAI-compatible providers). Create a folder `notes/` with at least three `.txt` files of your own (or use the samples below). Save the code as `notes_bot.py`.

Sample notes if you need them:

```text
notes/club-rules.txt
The badminton club meets on Tuesdays and Thursdays from 7pm to 9pm.
Members must bring their own racket. Shuttlecocks are provided.
Guests can play twice before they must join. The guest fee is Rs 150 per session.

notes/fees.txt
Annual membership costs Rs 3,000. Students pay Rs 1,800 with a valid ID.
Fees are due by 31 January. Members who pay late lose court booking priority for one month.

notes/minutes-march.txt
On 4 March the committee agreed to start a beginners' session on Saturdays from 10am.
Priya will coach the beginners' session. The first session is on 22 March.
```

```python
# notes_bot.py
import os
import re
from pathlib import Path

import tiktoken
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")
enc = tiktoken.get_encoding("o200k_base")

NOTES_DIR = Path("notes")
SOURCE_BUDGET = 600  # tokens for retrieved chunks
NOT_FOUND = "I can't find that in the notes."
STOP = {"the", "a", "an", "is", "are", "do", "does", "how", "what", "when", "who", "can", "i", "of", "to", "for", "on", "in", "much"}


def load_chunks() -> dict[str, str]:
    # TODO: for each .txt file, split into non-empty lines; id = "<file stem>#<line number>"
    raise NotImplementedError


def words(text: str) -> set[str]:
    return set(re.findall(r"[a-z0-9']+", text.lower())) - STOP


def retrieve(question: str, chunks: dict[str, str]) -> list[tuple[str, str]]:
    # TODO: score chunks by word overlap with the question; drop zero scores;
    # sort best first; keep adding chunks while the total stays within SOURCE_BUDGET tokens.
    raise NotImplementedError


def build_prompt(question: str, sources: list[tuple[str, str]]) -> str:
    # TODO: task and rules at the top, sources in <source id="..."> tags (best first),
    # then the question again at the end with a reminder about citations and the fallback.
    raise NotImplementedError


def answer(question: str, chunks: dict[str, str]) -> str:
    sources = retrieve(question, chunks)
    if not sources:
        return NOT_FOUND
    reply = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": build_prompt(question, sources)}],
        temperature=0,
    ).choices[0].message.content.strip()
    # TODO: check citations: every [id] must be in sources; non-fallback answers need at least one.
    return reply


if __name__ == "__main__":
    chunks = load_chunks()
    print(f"Loaded {len(chunks)} chunks")
    for q in [
        "How much is the guest fee?",
        "When is the beginners' session and who coaches it?",
        "What happens if I pay my fees late?",
        "Is there parking at the hall?",
    ]:
        print(f"\nQ: {q}\nA: {answer(q, chunks)}")
```

## Steps

1. **Implement `load_chunks()`.** Read each `.txt` file with UTF-8, split into lines, skip blank lines, and number lines from 1, giving ids like `club-rules#3`.
2. **Implement `retrieve()`.** Score each chunk by the size of `words(question) & words(chunk)`. Keep positive scores, sort best first, and add chunks until the next one would exceed `SOURCE_BUDGET` tokens (count with `enc.encode`).
3. **Implement `build_prompt()`.** Top: "Answer using ONLY the sources. Cite the source id in square brackets after every sentence." Middle: tagged sources. End: the question again, plus "If the sources do not answer it, reply exactly: I can't find that in the notes."
4. **Check citations in `answer()`.** Extract ids with `re.findall(r"\[([\w-]+#\d+)\]", reply)`. If any id was not in `sources`, return `[rejected: unknown citation]`. If the reply is not the fallback and has no citations, return `[rejected: no citations]`.
5. **Run it** and read each answer against the notes yourself.
6. **Print the retrieved ids** for each question (temporarily) to confirm the right chunks were found. If an answer is wrong, decide whether retrieval or the prompt is to blame.

## Expected output

With the sample notes (wording varies):

```text
Loaded 7 chunks

Q: How much is the guest fee?
A: The guest fee is Rs 150 per session [club-rules#3].

Q: When is the beginners' session and who coaches it?
A: The beginners' session runs on Saturdays from 10am [minutes-march#1]. Priya coaches it, and the first session is on 22 March [minutes-march#2].

Q: What happens if I pay my fees late?
A: Members who pay late lose court booking priority for one month [fees#2].

Q: Is there parking at the hall?
A: I can't find that in the notes.
```

## Self-check

- [ ] Chunk ids are stable and human-readable (`file#line`).
- [ ] Retrieval respects the token budget, counted with a tokenizer.
- [ ] The most relevant source comes first, and the question is repeated after the sources.
- [ ] The prompt says "ONLY", requires citations and gives an exact fallback sentence.
- [ ] Unknown citations and uncited answers are rejected in code.
- [ ] The parking question gets the fallback, not an invented answer.
- [ ] You checked retrieval output before changing the prompt when something was wrong.

## Stretch goal

Add a follow-up memory: keep the last question and answer, and if a new question contains "it", "that" or "they", rewrite it into a standalone question with one model call before retrieval (for example "Who coaches it?" becomes "Who coaches the beginners' session?"). Expected result: asking "When is the beginners' session?" and then "Who coaches it?" retrieves `minutes-march#2` and answers "Priya" with a citation.
