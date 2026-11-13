An "agent" does not need a framework. Here three role prompts - planner, budget checker and itinerary writer - pass work to each other through ordinary Python functions, which keeps every step easy to control and debug.

## Goal and what you will build

The user enters a destination, days, budget, style and interests. The agents then collaborate:

| Agent | Job | Output |
| --- | --- | --- |
| Planner | Draft day-by-day activities with costs | Plain-text draft |
| Budget checker | Total the costs against the budget | JSON verdict |
| Writer | Polish the approved draft | Markdown itinerary |

If the checker rejects a draft, its feedback goes back to the planner for a bounded number of revisions - the core loop of most multi-agent systems.

## File layout and requirements

```text
travel-planner/
  app.py
  requirements.txt         # streamlit>=1.36, openai>=1.40 (one per line)
  .streamlit/secrets.toml  # local only, never commit
```

## The code

```python
import json
import os
import streamlit as st
from openai import OpenAI

MODEL = "gpt-4o-mini"
MAX_ROUNDS = 3
ROLES = {
    "planner": "You are a travel planner. Draft a day-by-day plan with activities, "
               "food and local transport. Give an estimated cost in USD for every item.",
    "checker": "You are a strict budget checker. Add up all costs in the draft. Reply in JSON: "
               '{"total": number, "within_budget": true/false, "feedback": "what to change"}',
    "writer": "You are a travel writer. Turn the approved plan into a friendly Markdown "
              "itinerary with a heading per day, timings, costs and a final budget table.",
}

def api_key():
    try:
        return st.secrets["OPENAI_API_KEY"]
    except Exception:
        return os.getenv("OPENAI_API_KEY")

client = OpenAI(api_key=api_key())

def agent(role: str, task: str, json_mode: bool = False) -> str:
    resp = client.chat.completions.create(
        model=MODEL, temperature=0.2 if json_mode else 0.7,
        response_format={"type": "json_object" if json_mode else "text"},
        messages=[{"role": "system", "content": ROLES[role]}, {"role": "user", "content": task}],
    )
    return resp.choices[0].message.content

st.title("Multi-agent travel planner")
dest = st.text_input("Destination", "Lisbon")
days, budget = st.slider("Days", 1, 10, 3), st.number_input("Budget excl. flights (USD)", 100, 20000, 800)
style, likes = st.selectbox("Style", ["Budget", "Comfort", "Luxury"]), st.text_input("Interests", "food, history")

if st.button("Plan my trip"):
    brief = f"Destination: {dest}\nDays: {days}\nBudget: {budget} USD\nStyle: {style}\nInterests: {likes}"
    draft, feedback = "", ""
    for rnd in range(1, MAX_ROUNDS + 1):
        with st.status(f"Round {rnd}: planner and budget checker"):
            draft = agent("planner", f"<brief>\n{brief}\n</brief>\n{feedback}")
            verdict = json.loads(agent("checker", f"Budget: {budget} USD\n<draft>\n{draft}\n</draft>", True))
            st.json(verdict)
        if verdict.get("within_budget"):
            break
        feedback = (f"<previous_draft>\n{draft}\n</previous_draft>\n"
                    f"Revise it. Budget checker says: {verdict.get('feedback')}")
    else:
        st.warning("Could not fit the budget after several rounds; showing the closest plan.")
    st.markdown(agent("writer", f"<brief>\n{brief}\n</brief>\n<plan>\n{draft}\n</plan>"))
```

- `agent()` is the only API call; roles differ just by system prompt and settings.
- JSON mode lets Python branch on `within_budget` instead of parsing prose.
- The `for ... else` loop bounds revisions, capping cost.
- `st.status` shows each verdict, which makes debugging easy.

## Run it locally

Add `OPENAI_API_KEY = "sk-..."` to `.streamlit/secrets.toml`, then:

```powershell
pip install -r requirements.txt
streamlit run app.py
```

## Deploy to Streamlit Community Cloud

Push to GitHub with the secrets file ignored, create the app at share.streamlit.io and paste the key into **Advanced settings - Secrets**. One click can trigger up to seven API calls, so consider a per-session usage limit.

## Extend it

- Add a weather agent that calls a free forecast API so the planner can swap outdoor activities on rainy days.
- Have the checker return per-category totals and chart them.
- Generate two drafts in different styles and add a judge agent that picks the better one.

## Key takeaways

- A multi-agent system can be just role prompts plus a Python loop.
- Give each agent one narrow job; pass structured JSON so code makes the decisions.
- Always bound loops to control cost and failure modes.
