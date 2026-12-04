## Why this matters

Many real inputs are pictures: a photo of a whiteboard, a screenshot of an error, a product photo, a chart in a report. **Vision-capable models** can read images alongside text, which opens up tasks that used to need custom computer-vision code. Prompting them well follows the same rules as text prompting, plus a few image-specific habits that decide whether you get a precise answer or a vague description.

## The idea

A **multimodal** model accepts more than one kind of input, such as text and images. In OpenAI-compatible chat APIs, a user message's `content` can be a **list of parts** instead of a single string:

```python
{"role": "user", "content": [
    {"type": "text", "text": "What is written on this sign?"},
    {"type": "image_url", "image_url": {"url": "https://example.com/sign.jpg"}},
]}
```

The image can be a public URL or a **data URL**: the file encoded as base64 text, like `data:image/jpeg;base64,...`. Use data URLs for local files and anything private. Some APIs also accept a `detail` setting (`"low"` or `"high"`): low is cheaper and faster but sees less fine detail. Images are converted into tokens too, so large or high-detail images cost more. Not every model accepts images; check that your model supports vision.

Habits that make image prompts work:

1. **Say what the image is.** "This is a photo of a handwritten shopping list" helps the model interpret it.
2. **Ask a specific question.** "Describe this image" gets a generic paragraph. "List every item and quantity on this list" gets data.
3. **Ask for structure.** JSON or a table for extracted information, exactly as in module 3.
4. **Give a way out.** "If a word is unreadable, write `[unreadable]`. Do not guess." Vision models will otherwise fill gaps with plausible words.
5. **Text first, then image** is a common order and works well; for several images, label each one in the text ("Image 1 is the before photo, image 2 is the after photo").
6. **Crop to what matters.** A tight crop of the relevant area often beats a full photo, especially for small text.

## Example

Read a photo of a handwritten to-do list into JSON. Setup: `pip install "openai==1.*"`. Use any photo or screenshot you have, saved as `todo.jpg`.

```python
# image_prompt.py
import base64
import json
import mimetypes
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("VISION_MODEL", "gpt-4o-mini")  # must support image input


def image_part(path: str, detail: str = "high") -> dict:
    mime = mimetypes.guess_type(path)[0] or "image/jpeg"
    with open(path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    return {"type": "image_url", "image_url": {"url": f"data:{mime};base64,{b64}", "detail": detail}}


instructions = """This is a photo of a handwritten to-do list.
Extract every task in order. Return only JSON:
{"tasks": [{"text": string, "done": true if crossed out or ticked, else false}],
 "unreadable_count": number of words you could not read}
Copy words exactly as written. If a word is unreadable, write [unreadable] in its place. Do not guess."""

response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": [
        {"type": "text", "text": instructions},
        image_part("todo.jpg"),
    ]}],
    response_format={"type": "json_object"},
    temperature=0,
)
data = json.loads(response.choices[0].message.content)
for task in data["tasks"]:
    print("[x]" if task["done"] else "[ ]", task["text"])
print("Unreadable words:", data["unreadable_count"])
print("Input tokens (text + image):", response.usage.prompt_tokens)
```

Example output for a clear photo:

```text
[x] buy milk
[ ] call plumber about [unreadable] tap
[ ] book train tickets for Sat
Unreadable words: 1
Input tokens (text + image): 1210
```

The `[unreadable]` marker is the important part. Without that instruction, the model would probably write a plausible word such as "kitchen" and you would never know it guessed.

Try running the same image with `detail="low"`: the token count drops sharply, and small handwriting may become less accurate. For a big clear sign, low detail is plenty; for a dense receipt, use high.

To compare two images, send two image parts and say which is which:

```python
content = [
    {"type": "text", "text": "Image 1 is the room before cleaning, image 2 is after. List three visible differences."},
    image_part("before.jpg", "low"),
    image_part("after.jpg", "low"),
]
```

## Common mistakes

- **"What's in this image?"** when you need specific data. Ask the exact question.
- **No unreadable fallback.** The model guesses blurry text confidently.
- **Huge photos at high detail for simple questions.** Resize or use low detail to save tokens.
- **Unlabelled multiple images.** The model may mix them up. Number them in the text.
- **Sending private images to an API without thinking.** Photos can contain faces, addresses and documents. Follow your data rules.
- **Using a text-only model.** The request fails or the image is ignored. Check vision support.

## Try it

Take a screenshot of an error message from any program on your computer. Ask the model: "This is a screenshot of an error. Return JSON with `program`, `error_message` (copied exactly) and `likely_cause` (one sentence, or null if you cannot tell)."

Expected result: `error_message` matches the text in your screenshot word for word (check it yourself), and `likely_cause` is either a sensible one-sentence guess or `null`. If the exact text is wrong, crop the screenshot to just the error and run again.

## Recap

- Vision models take a list of content parts: text plus images as URLs or base64 data URLs.
- Say what the image is, ask a specific question and request structured output.
- Tell the model to mark unreadable parts instead of guessing.
- Image detail and size affect token cost; crop and choose detail to fit the task.
- Label multiple images, and treat images as data that may be private.
