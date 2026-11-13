In this project you will turn a RAG chain into a working document chatbot with a Streamlit chat interface, then build a small evaluation script that checks whether answers are correct and grounded in the retrieved text. The result is a tool you could hand to colleagues and improve with evidence rather than guesswork.

## Project layout

Create a folder with a `docs/` directory of markdown files to search, plus three modules: `rag.py` for indexing and answering, `app.py` for the chat UI and `eval.py` for checks. The UI and evaluation share `rag.py`, so you test exactly what users run.

```bash
pip install streamlit langchain-core langchain-community langchain-openai langchain-text-splitters faiss-cpu
```

Set `OPENAI_API_KEY` in your environment before running anything.

## The RAG module

The prompt asks for citations and an explicit "do not know", which makes both the UI and the evaluation more honest. `answer` returns the retrieved documents as well as the reply so callers can show or check them.

```python
from langchain_community.document_loaders import DirectoryLoader, TextLoader
from langchain_community.vectorstores import FAISS
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

CHAT_MODEL, EMBED_MODEL = "gpt-4o-mini", "text-embedding-3-small"
PROMPT = ChatPromptTemplate.from_messages([
    ("system", "Answer only from the context and cite sources in [brackets]. If the context "
               "does not contain the answer, say you do not know.\n\nContext:\n{context}"),
    MessagesPlaceholder("history"), ("human", "{question}")])

def build_retriever(folder: str = "docs"):
    loader = DirectoryLoader(folder, glob="**/*.md", loader_cls=TextLoader, loader_kwargs={"encoding": "utf-8"})
    chunks = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100).split_documents(loader.load())
    return FAISS.from_documents(chunks, OpenAIEmbeddings(model=EMBED_MODEL)).as_retriever(search_kwargs={"k": 4})

def answer(retriever, question: str, history: list):
    found = retriever.invoke(question)
    context = "\n\n".join(f"[{d.metadata['source']}] {d.page_content}" for d in found)
    chain = PROMPT | ChatOpenAI(model=CHAT_MODEL, temperature=0) | StrOutputParser()
    return chain.invoke({"context": context, "question": question, "history": history}), found
```

## The Streamlit interface

Streamlit reruns the whole script on every interaction. Two tools make that workable: `st.cache_resource` builds the index once per server, and `st.session_state` keeps the conversation between reruns.

```python
import streamlit as st
from rag import answer, build_retriever

st.title("Handbook assistant")
retriever = st.cache_resource(build_retriever)()
st.session_state.setdefault("history", [])
for role, text in st.session_state.history:
    st.chat_message("user" if role == "human" else "assistant").write(text)
if question := st.chat_input("Ask about the handbook"):
    st.chat_message("user").write(question)
    reply, _ = answer(retriever, question, st.session_state.history[-6:])
    st.chat_message("assistant").write(reply)
    st.session_state.history += [("human", question), ("ai", reply)]
```

Run it with `streamlit run app.py`. Only the last six messages are sent as history, which keeps prompts short and costs predictable.

## Evaluating the chatbot

A chatbot that "seems fine" in a demo can still be wrong. Start with a small, hand-written question set covering normal questions, tricky wording and at least one question the documents cannot answer. Check two things:

- **Correctness:** does the reply contain the expected fact? A simple substring check is crude but catches regressions.
- **Groundedness:** is every claim supported by the retrieved chunks? A second model call acts as a judge.

```python
from langchain_openai import ChatOpenAI
from rag import CHAT_MODEL, answer, build_retriever

CASES = [("How many days of annual leave do staff get?", "25"),
         ("Who approves expenses over 500 pounds?", "finance director"),
         ("What is the office wifi password?", "do not know")]
judge, retriever = ChatOpenAI(model=CHAT_MODEL, temperature=0), build_retriever()
for question, expected in CASES:
    reply, found = answer(retriever, question, [])
    context = "\n".join(d.page_content for d in found)
    verdict = judge.invoke(f"Context:\n{context}\n\nAnswer:\n{reply}\n\nIs every claim in the "
                           "answer supported by the context? Reply only YES or NO.").content
    print(f"{question[:40]:42} correct={expected in reply.lower()} grounded={verdict.strip().startswith('YES')}")
```

Edit `CASES` to match your own documents. Run `python eval.py` after every change to chunk size, k, prompt or model, and keep the results so you can compare. A judge model can be wrong too, so spot-check its verdicts by hand, and grow the set whenever a user reports a bad answer.

## Extend it

- Show the retrieved sources under each answer with `st.expander`, using the documents `answer` already returns.
- Add a question-rewriting step so follow-ups like "and for part-time staff?" retrieve well, then add follow-up cases to the evaluation.
- Save the FAISS index with `save_local` and load it at start-up so restarts do not re-embed every file.

## Key takeaways

- Share one RAG module between the UI and the evaluation so you test what users actually run.
- In Streamlit, cache expensive resources with `st.cache_resource` and keep chat state in `st.session_state`.
- Evaluate with a small fixed question set that includes unanswerable questions.
- Check both correctness and groundedness, and rerun the checks after every change.
