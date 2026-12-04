## Why this matters

Meetings, lectures, interviews, voice notes and support calls hold a lot of information, but nobody wants to listen to an hour of audio to find one decision. The common pattern is two steps: **transcribe** the audio to text with a speech-to-text model, then **prompt** a language model over the transcript. Each step has its own failure modes, and good prompts account for the mistakes the first step makes.

## The idea

**Speech-to-text** (also called **automatic speech recognition**, ASR) turns audio into text. OpenAI-compatible APIs often expose it as an audio transcription endpoint, for example `client.audio.transcriptions.create(...)` with a model such as `whisper-1`. Some newer models accept audio directly in a chat request, but the transcribe-then-prompt pattern works everywhere and is easier to check.

What transcripts get wrong:

- **Names, jargon and acronyms**: "Kubernetes" might become "communities", "Priyanka" might become "Pre Anka".
- **Speakers**: a basic transcript is one block of text with no indication of who said what. Some services add **diarization** (speaker labels), but not all.
- **Overlaps and noise**: crosstalk and background sound cause dropped or garbled words.
- **Punctuation and numbers**: "fifteen" vs "50", "two to three weeks" vs "2-3 weeks".

How to handle these:

1. **Give the transcriber hints.** Whisper-style APIs accept a `prompt` parameter: a short text with expected names and terms, which improves their spelling.
2. **Tell the language model it is reading a transcript.** "This is an automatic transcript and may contain errors in names and numbers." The model will then treat odd words more carefully.
3. **Provide a glossary.** List correct spellings of people, products and terms so the model can fix obvious mistranscriptions.
4. **Keep timestamps.** Ask for segment timestamps and include them in the prompt, so answers can point to the moment in the recording, and people can listen to check.
5. **Do not invent speakers.** If there are no speaker labels, tell the model not to attribute statements to named people unless the transcript makes it clear ("Priya: I'll do it" or "Thanks Priya, you take that").
6. **Long audio**: split it into parts (many APIs have file size limits), transcribe each, and summarise per part before combining (the map-then-combine chain from module 4).

## Example

Transcribe a meeting recording with hints and timestamps, then extract decisions and actions. Setup: `pip install "openai==1.*"`. Use a short recording of your own, `meeting.mp3`.

```python
# audio_meeting.py
import os
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")
GLOSSARY = ["Priyanka", "Tomasz", "DailyAI", "Kubernetes", "Q3 roadmap"]

with open("meeting.mp3", "rb") as audio:
    transcript = client.audio.transcriptions.create(
        model="whisper-1",
        file=audio,
        prompt="Meeting with " + ", ".join(GLOSSARY),  # spelling hints
        response_format="verbose_json",               # includes timestamped segments
    )

lines = [f"[{int(s.start // 60):02d}:{int(s.start % 60):02d}] {s.text.strip()}" for s in transcript.segments]
timed_text = "\n".join(lines)
print(timed_text[:500], "...\n")

prompt = f"""Below is an automatic transcript of a team meeting, with [MM:SS] timestamps.
It may contain transcription errors, especially in names and numbers.
Correct spellings for names and terms: {", ".join(GLOSSARY)}.
There are no speaker labels: only name the person responsible for an action if the transcript
makes it clear (for example "Priyanka, can you..." or "I'll do it, Tomasz here").
Otherwise write "unassigned".

Return Markdown with two sections:
## Decisions
- decision [MM:SS]
## Action items
- owner: task (due date or "no date") [MM:SS]

If a number or date sounds uncertain, add "(check recording)".

<transcript>
{timed_text}
</transcript>"""

reply = client.chat.completions.create(
    model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0
)
print(reply.choices[0].message.content)
```

Example output (depends on your recording):

```text
## Decisions
- Move the DailyAI launch to the second week of July [03:12]
- Keep the Q3 roadmap as planned [07:45]
## Action items
- Priyanka: update the Kubernetes deployment guide (Friday) [04:30]
- unassigned: send the revised timeline to the client (no date) [06:02]
- Tomasz: check the hosting budget, around 15,000 (check recording) [08:10]
```

The timestamps make every line checkable, "unassigned" avoids inventing owners, and "(check recording)" flags numbers that may have been misheard. The glossary helps both the transcriber (via its `prompt`) and the language model.

If your provider's transcription model does not support `verbose_json` or segments, use the plain text transcript and drop the timestamp parts of the prompt.

## Common mistakes

- **Treating the transcript as perfect.** Names and numbers are often wrong; say so in the prompt and flag uncertain values.
- **Asking "who said what" without speaker labels.** The model will guess. Ask only for attributions the text supports.
- **No glossary.** Domain words come out garbled and the summary repeats the errors.
- **Dropping timestamps.** Without them, nobody can verify a summary line quickly.
- **Uploading recordings without consent.** Get permission from everyone recorded and follow your data rules.

## Try it

Record a one-minute voice note on your phone in which you mention two tasks, a deadline and one unusual name (a person or product). Transcribe it without the glossary `prompt`, then with it.

Expected result: without hints the unusual name is more likely to be misspelt; with hints it is spelt correctly. The action-item prompt should list both tasks with the deadline, and mark them "unassigned" unless you said who would do them.

## Recap

- Transcribe audio with a speech-to-text model, then prompt a language model over the transcript.
- Transcripts make mistakes with names, numbers and speakers; tell the model and give a glossary.
- Keep timestamps so every summary line can be checked against the recording.
- Do not let the model invent speakers or owners; allow "unassigned".
- Split long audio, summarise per part, then combine.
