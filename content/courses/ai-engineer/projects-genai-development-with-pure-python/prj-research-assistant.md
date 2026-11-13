A research assistant is only useful if you can check its claims. In this project the app fetches real sources first, then asks the model to answer strictly from them and to cite each statement. It is a tiny retrieval-augmented generation pipeline with no framework and no paid search key.

## Goal and what you will build

The user types a question. The app searches Wikipedia, numbers the top article introductions as sources and asks the model for a concise answer with citations such as `[2]`, followed by linked sources.

| Step | Tool | Output |
| --- | --- | --- |
| Search and fetch | MediaWiki API via `requests` | Titles, URLs, plain-text extracts |
| Ground | Numbered source block in the prompt | Context the model must stay within |
| Answer | Chat completion | Summary with `[n]` citations |

Wikipedia's API needs no key, but it asks for a descriptive `User-Agent` header.

## File layout and requirements

```text
research-assistant/
  app.py
  requirements.txt         # streamlit>=1.36, openai>=1.40, requests>=2.31 (one per line)
  .streamlit/secrets.toml  # local only, never commit
```

## The code

```python
import os
import requests
import streamlit as st
from openai import OpenAI

MODEL = "gpt-4o-mini"
WIKI = "https://en.wikipedia.org/w/api.php"
HEADERS = {"User-Agent": "ResearchAssistantDemo/1.0 (learning project)"}
SYSTEM = """You are a careful research assistant. Answer ONLY from the numbered
sources provided. Cite every factual sentence with [n]. If the sources do not
contain the answer, say so plainly. Finish with a one-line 'Confidence:' note."""

def api_key():
    try:
        return st.secrets["OPENAI_API_KEY"]
    except Exception:
        return os.getenv("OPENAI_API_KEY")

@st.cache_data(ttl=3600)
def fetch_sources(query: str, k: int) -> list[dict]:
    params = {"action": "query", "format": "json", "generator": "search",
              "gsrsearch": query, "gsrlimit": k, "prop": "extracts|info",
              "exintro": 1, "explaintext": 1, "inprop": "url"}
    r = requests.get(WIKI, params=params, headers=HEADERS, timeout=15)
    r.raise_for_status()
    pages = r.json().get("query", {}).get("pages", {}).values()
    pages = sorted(pages, key=lambda p: p.get("index", 0))
    return [{"title": p["title"], "url": p["fullurl"], "text": p.get("extract", "")[:3000]}
            for p in pages if p.get("extract")]

st.title("Research assistant")
question = st.text_input("What do you want to know?")
k = st.slider("Number of sources", 2, 6, 4)

if st.button("Research") and question:
    with st.spinner("Searching Wikipedia..."):
        sources = fetch_sources(question, k)
    if not sources:
        st.warning("No sources found. Try different keywords.")
        st.stop()
    context = "\n\n".join(f"[{i}] {s['title']}\n{s['text']}" for i, s in enumerate(sources, 1))
    client = OpenAI(api_key=api_key())
    stream = client.chat.completions.create(
        model=MODEL, temperature=0.2, stream=True,
        messages=[{"role": "system", "content": SYSTEM},
                  {"role": "user", "content": f"<sources>\n{context}\n</sources>\n\nQuestion: {question}"}],
    )
    st.write_stream(stream)
    st.subheader("Sources")
    for i, s in enumerate(sources, 1):
        st.markdown(f"[{i}] [{s['title']}]({s['url']})")
```

- `generator=search` with `prop=extracts|info` returns hits, plain-text intros and URLs in one request.
- `@st.cache_data` avoids refetching for a repeated question.
- Low temperature plus the "only from the sources" rule reduces invented facts.

## Run it locally

Add `OPENAI_API_KEY = "sk-..."` to `.streamlit/secrets.toml`, then:

```powershell
pip install -r requirements.txt
streamlit run app.py
```

## Deploy to Streamlit Community Cloud

Push to GitHub (with `secrets.toml` ignored), create an app at share.streamlit.io pointing at `app.py` and paste the key into **Advanced settings - Secrets**. Wikipedia needs no credentials.

## Extend it

- Chunk full article text and rank chunks by keyword overlap or embeddings before prompting.
- Let the model rewrite a vague question into two or three search queries and merge the results.
- Add a button that exports the answer and sources as a Markdown report.

## Key takeaways

- Retrieval first, generation second: the model summarises evidence instead of recalling it.
- Numbered sources plus a strict citation rule make answers verifiable.
- Free public APIs are enough to prototype a grounded assistant.
- Always show the sources, not just the answer.
