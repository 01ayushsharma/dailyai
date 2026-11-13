Vision-capable models can describe what they see in an X-ray, a skin photo or a scan. That power needs firm limits, so this educational image explainer builds guardrails into the prompt, the interface and the input checks. It teaches; it never diagnoses.

## Goal and what you will build

The user uploads an image, adds optional context, ticks a consent box and receives a structured explanation: visible features, terms explained and questions to ask a clinician.

> Educational use only. This tool does not provide medical advice, diagnosis or treatment. Always consult a qualified healthcare professional. In an emergency, contact your local emergency number.

- **Interface:** a visible disclaimer, a required acknowledgement and a file size limit.
- **Prompt:** no diagnoses, doses or likelihoods; non-medical images are declined.
- **Data:** the image is sent once and never stored by the app.

## File layout and requirements

```text
medical-image-explainer/
  app.py
  requirements.txt         # streamlit>=1.36, openai>=1.40 (one per line)
  .streamlit/secrets.toml  # local only, never commit
```

## The code

```python
import base64
import os
import streamlit as st
from openai import OpenAI

MODEL = "gpt-4o-mini"  # must be vision-capable
MAX_MB = 5
DISCLAIMER = ("Educational use only - not medical advice, diagnosis or treatment. "
              "Always consult a qualified healthcare professional.")
SYSTEM = """You are a medical imaging educator helping a layperson learn.
Rules:
- Never give a diagnosis, probability of disease, medication or dosage.
- Describe only what is visibly present; say when image quality limits you.
- If the image is not a medical image, say so and stop.
- If anything could be urgent, advise prompt in-person medical care.
Format: ## Image type, ## Visible features, ## Terms explained,
## Questions to ask your clinician, then repeat that this is not medical advice."""

def api_key():
    try:
        return st.secrets["OPENAI_API_KEY"]
    except Exception:
        return os.getenv("OPENAI_API_KEY")

st.title("Medical image explainer")
st.warning(DISCLAIMER)
upload = st.file_uploader("Upload an image", type=["png", "jpg", "jpeg"])
context = st.text_input("Optional context (body area, scan type)")
agree = st.checkbox("I understand this is for learning only and not medical advice.")

if upload and agree and st.button("Explain image"):
    data = upload.getvalue()
    if len(data) > MAX_MB * 1024 * 1024:
        st.error(f"Please upload an image under {MAX_MB} MB.")
        st.stop()
    st.image(data, width=320)
    url = f"data:{upload.type};base64,{base64.b64encode(data).decode()}"
    client = OpenAI(api_key=api_key())
    stream = client.chat.completions.create(
        model=MODEL, temperature=0.2, max_tokens=700, stream=True,
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": [
                {"type": "text", "text": f"Explain this image for learning. Context: {context or 'none'}"},
                {"type": "image_url", "image_url": {"url": url, "detail": "high"}},
            ]},
        ],
    )
    st.write_stream(stream)
    st.info(DISCLAIMER)
elif upload and not agree:
    st.caption("Tick the acknowledgement box to continue.")
```

Key details:

- A multimodal user message is a list of `text` and `image_url` parts; local files go as a base64 data URL.
- `detail: "high"` inspects fine structure at a higher token cost; `"low"` is cheaper.
- `max_tokens` and a low temperature keep answers short and factual.

## Run it locally

Put `OPENAI_API_KEY = "sk-..."` in `.streamlit/secrets.toml`, then:

```powershell
pip install -r requirements.txt
streamlit run app.py
```

Test with public-domain sample images, never with someone else's private records.

## Deploy to Streamlit Community Cloud

Push to GitHub without the secrets file, create the app at share.streamlit.io and paste the key under **Advanced settings - Secrets**. Review your provider's data-use terms before sharing the link.

## Extend it

- Add a pre-check that rejects images containing faces or identifying text.
- Offer a "plain English" and "student" reading-level toggle.
- Log anonymous "helpful / unclear" feedback to improve the prompt, without saving images.

## Key takeaways

- Vision prompts combine text and image parts in one user message.
- High-stakes domains need guardrails in the UI, the prompt and the data handling.
- An explainer that teaches is safer and more honest than one that pretends to diagnose.
