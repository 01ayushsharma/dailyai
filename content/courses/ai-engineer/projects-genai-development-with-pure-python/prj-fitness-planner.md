Your first project turns a short form into a personalised weekly training and eating plan. It is a single-model app: collect structured inputs, shape them into a prompt, stream the answer back and let the user download it.

## Goal and what you will build

A Streamlit app where the user enters age, height, weight, goal, training days, equipment and diet. It returns a 7-day Markdown plan with workouts, a meal outline and progression tips.

- **The prompt does the structuring.** Inputs go into a delimited profile block and the system prompt fixes the output sections, so every plan has the same shape.
- **Guardrails live in the prompt and the UI.** The model avoids extreme calorie targets and suggests a professional for injuries or conditions.

## File layout and requirements

```text
fitness-planner/
  app.py
  requirements.txt         # streamlit>=1.36, openai>=1.40 (one per line)
  .streamlit/secrets.toml  # local only, never commit
```

## The code

```python
import os
import streamlit as st
from openai import OpenAI

MODEL = "gpt-4o-mini"
SYSTEM = """You are a certified personal trainer and nutrition coach.
Write a safe, realistic 7-day plan in Markdown with these sections:
## Summary, ## Weekly schedule (a table: day, focus, exercises, sets x reps),
## Nutrition outline, ## Progression and recovery.
Never suggest fewer than 1,500 kcal a day or rapid weight loss.
If the profile mentions injuries or medical conditions, keep exercises gentle
and advise checking with a doctor or physiotherapist first."""

def api_key():
    try:
        return st.secrets["OPENAI_API_KEY"]
    except Exception:
        return os.getenv("OPENAI_API_KEY")

st.title("Health and fitness plan generator")
st.caption("General guidance only - not medical advice.")

with st.form("profile"):
    c1, c2 = st.columns(2)
    age = c1.number_input("Age", 16, 90, 30)
    height = c1.number_input("Height (cm)", 120, 220, 170)
    weight = c1.number_input("Weight (kg)", 35, 250, 70)
    goal = c2.selectbox("Goal", ["Lose fat", "Build muscle", "Improve stamina", "General health"])
    days = c2.slider("Training days per week", 2, 6, 4)
    kit = c2.multiselect("Equipment", ["None", "Dumbbells", "Gym", "Resistance bands"], ["None"])
    diet = st.text_input("Dietary preferences", "Vegetarian")
    notes = st.text_area("Injuries or conditions (optional)")
    submitted = st.form_submit_button("Generate plan")

if submitted:
    profile = (f"Age: {age}\nHeight: {height} cm\nWeight: {weight} kg\nGoal: {goal}\n"
               f"Days per week: {days}\nEquipment: {', '.join(kit)}\n"
               f"Diet: {diet}\nInjuries/conditions: {notes or 'none'}")
    client = OpenAI(api_key=api_key())
    stream = client.chat.completions.create(
        model=MODEL,
        temperature=0.6,
        stream=True,
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": f"Create my plan.\n<profile>\n{profile}\n</profile>"},
        ],
    )
    plan = st.write_stream(stream)
    st.download_button("Download plan", plan, file_name="fitness-plan.md")
```

- `st.form` stops reruns on every widget change, so you pay for one API call per submission.
- `<profile>` tags separate user data from instructions.
- `st.write_stream` accepts the OpenAI stream and returns the full text for the download button.

## Run it locally

Put `OPENAI_API_KEY = "sk-..."` in `.streamlit/secrets.toml` (or set the environment variable), then:

```powershell
pip install -r requirements.txt
streamlit run app.py
```

## Deploy to Streamlit Community Cloud

1. Add `.streamlit/secrets.toml` to `.gitignore`, then push the folder to GitHub.
2. At share.streamlit.io choose **Create app** and pick the repository, branch and `app.py`.
3. Under **Advanced settings - Secrets**, paste `OPENAI_API_KEY = "sk-..."` and deploy. The `api_key()` helper reads it through `st.secrets`.

## Extend it

- Ask for JSON output instead of Markdown and render the schedule with `st.dataframe` and a calorie chart.
- Add a "regenerate week 2" button that sends the previous plan plus the user's feedback as context.
- Store plans in a small SQLite table so users can compare progress across weeks.

## Key takeaways

- A clear system prompt with fixed sections gives consistent, comparable output.
- Delimiting user data with tags keeps it separate from your instructions.
- Forms plus streaming make a cheap, responsive single-call app.
- Safety rules belong in both the prompt and the interface.
