Retrieval-augmented generation (RAG) lets a chatbot answer from your documents instead of from memory. In this lesson you will build a RAG chain with LangChain: load and split documents, index them in a vector store, write a grounded prompt, compose the pieces with LCEL and carry chat history between turns.

## The RAG pipeline

RAG has two phases:

- **Indexing (once):** load documents, split them into chunks, embed each chunk and store the vectors.
- **Answering (per question):** embed the question, retrieve the closest chunks, put them in the prompt and ask the model to answer only from them.

LangChain splits these across packages: loaders and vector stores in `langchain_community`, splitters in `langchain_text_splitters`, OpenAI models in `langchain_openai`, and prompts and runnables in `langchain_core`.

```bash
pip install langchain-core langchain-community langchain-openai langchain-text-splitters faiss-cpu
```

## Building the chain

The code expects `OPENAI_API_KEY` in the environment and a `handbook.txt` file to search.

```python
from operator import itemgetter
from langchain_community.document_loaders import TextLoader
from langchain_community.vectorstores import FAISS
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

CHAT_MODEL, EMBED_MODEL = "gpt-4o-mini", "text-embedding-3-small"

docs = TextLoader("handbook.txt", encoding="utf-8").load()
chunks = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100).split_documents(docs)
retriever = FAISS.from_documents(chunks, OpenAIEmbeddings(model=EMBED_MODEL)).as_retriever(search_kwargs={"k": 4})

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer only from the context. If it is not there, say you do not know.\n\nContext:\n{context}"),
    MessagesPlaceholder("history"),
    ("human", "{question}"),
])

def format_docs(found):
    return "\n\n".join(d.page_content for d in found)

chain = (
    {"context": itemgetter("question") | retriever | format_docs,
     "question": itemgetter("question"), "history": itemgetter("history")}
    | prompt | ChatOpenAI(model=CHAT_MODEL, temperature=0) | StrOutputParser()
)

history = []
for q in ["How many days of annual leave do I get?", "Can I carry unused leave over?"]:
    answer = chain.invoke({"question": q, "history": history})
    history += [("human", q), ("ai", answer)]
    print(answer)
```

### What LCEL is doing

The `|` operator connects runnables: each step's output becomes the next step's input. The leading dictionary runs its branches on the same input. Every chain built this way also supports `.stream()` and `.batch()` for free.

## Chunking and history choices

- **Chunk size** trades precision for context. Start around 500-1,000 characters with 10-20% overlap.
- **k** controls how many chunks reach the prompt. Too many adds noise and cost.
- **History** is passed to the model, but here retrieval only sees the latest question. A follow-up like "Can I carry them over?" retrieves poorly. The fix is to have the model rewrite it as a standalone question before retrieving.

## Common mistakes

- Omitting the "say you do not know" instruction, which invites confident guesses.
- Re-embedding every document on each start-up. Save the index with `save_local` and reload it.

## Practice

Print the source of each chunk retrieved for a question.

**Solution**

```python
for d in retriever.invoke("How many days of annual leave do I get?"):
    print(d.metadata["source"], d.page_content[:80])
```

## Key takeaways

- RAG separates indexing (load, split, embed, store) from answering (retrieve, prompt, generate).
- Use the split packages: `langchain_core`, `langchain_community`, `langchain_openai`, `langchain_text_splitters`.
- LCEL pipes runnables together with `|` and gives streaming and batching for free.
- Ground the prompt, tune chunk size and k, and make retrieval aware of chat history.
