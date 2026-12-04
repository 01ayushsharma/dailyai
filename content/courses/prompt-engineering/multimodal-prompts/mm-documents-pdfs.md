## Why this matters

A lot of useful information lives in documents: contracts, reports, invoices, manuals, forms. They arrive as PDFs, Word files and scans. Before a model can answer questions about them, you must decide how to get the content in: as extracted text, as page images, or as a file the API reads for you. That choice affects accuracy, cost and what can go wrong.

## The idea

A PDF can hold two very different things:

- **Digital PDFs** contain real text (exported from Word, a website or a billing system). You can **extract the text** directly, which is cheap and exact.
- **Scanned PDFs** are just pictures of pages. Text extraction returns nothing or garbage. You need **OCR** (optical character recognition) or a vision model reading page images.

Three ways to send documents to a model:

| Approach | How | Best for | Watch out for |
|---|---|---|---|
| Extract text | A library such as `pypdf` pulls the text out; you send it as a normal prompt. | Digital PDFs, long text, low cost. | Tables lose their layout; headers and footers repeat on every page. |
| Page images | Render each page to an image and send it to a vision model. | Scans, forms, complex layouts, charts. | More tokens per page; small print needs high detail. |
| File input | Some providers accept a PDF file directly and handle both text and images. | Convenience. | Provider-specific; check limits and data handling. |

Prompting habits for documents:

1. **Label pages.** Wrap each page as `<page number="3">...</page>` so the model can cite page numbers and you can check them.
2. **Only send relevant pages.** For a 200-page manual, search or chunk first (as in the grounding lesson), then send the few pages that matter.
3. **Clean extracted text.** Remove repeated headers, footers and page numbers that waste tokens and confuse the model.
4. **Ask for page citations.** "After each fact, write the page number in brackets."
5. **Name the document type and the goal.** "This is a residential rental agreement. Extract the notice period and the deposit amount."
6. **Handle tables carefully.** Extracted tables often come out as jumbled lines. If the answer is in a table, a page image is usually more reliable.

## Example

Extract text from a PDF with page labels, detect pages with no text (likely scanned), and ask grounded questions. Setup: `pip install "openai==1.*" "pypdf==5.*"`. Use any digital PDF, saved as `document.pdf`.

```python
# pdf_questions.py
import os
import re
from pypdf import PdfReader
from openai import OpenAI

client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-4o-mini")

reader = PdfReader("document.pdf")
pages, scanned = [], []
for number, page in enumerate(reader.pages, start=1):
    text = (page.extract_text() or "").strip()
    if len(text) < 20:
        scanned.append(number)  # little or no text: probably an image of a page
        continue
    text = re.sub(r"\n\s*\d+\s*$", "", text)  # drop a trailing page number line
    pages.append((number, text))

print(f"{len(reader.pages)} pages, {len(pages)} with text, possibly scanned: {scanned or 'none'}")

document = "\n".join(f'<page number="{n}">\n{t}\n</page>' for n, t in pages)

question = "What are the three most important dates or deadlines in this document?"
prompt = f"""The document below was extracted from a PDF, one <page> per page.
Answer the question using only the document. After each fact, write the page number like (p. 3).
If the document does not answer it, say so.

<document>
{document}
</document>

Question: {question}"""

reply = client.chat.completions.create(
    model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0
)
answer = reply.choices[0].message.content
print(answer)

cited = {int(p) for p in re.findall(r"\(p\. (\d+)\)", answer)}
valid = {n for n, _ in pages}
print("Cited pages:", sorted(cited), "| invalid:", sorted(cited - valid) or "none")
print("Input tokens:", reply.usage.prompt_tokens)
```

Expected output for a short digital PDF (content depends on your file):

```text
4 pages, 4 with text, possibly scanned: none
1. Applications close on 15 May 2026 (p. 1).
2. Interviews take place in the week of 8 June (p. 2).
3. Successful candidates start on 1 September (p. 4).
Cited pages: [1, 2, 4] | invalid: none
Input tokens: 2875
```

Two checks happen in code: pages without text are listed, so you know when to switch to page images, and every cited page number is checked against the pages actually sent.

For scanned pages, render them to images and use the vision approach from the previous lesson. One way is the PyMuPDF library (`pip install "pymupdf==1.24.*"`):

```python
import base64
import fitz  # PyMuPDF

doc = fitz.open("scan.pdf")
png = doc[0].get_pixmap(dpi=150).tobytes("png")  # page 1 as a PNG image
data_url = "data:image/png;base64," + base64.b64encode(png).decode("ascii")
# send {"type": "image_url", "image_url": {"url": data_url, "detail": "high"}} with your question
```

## Common mistakes

- **Assuming every PDF has text.** Scans extract as empty strings; detect them and switch to images.
- **Sending a whole long document for one question.** Retrieve the relevant pages first.
- **Losing page numbers.** Without page labels you cannot check where an answer came from.
- **Trusting extracted tables.** Columns can merge or reorder. Check table answers against a page image.
- **Ignoring repeated headers and footers.** They add tokens on every page and can look like content.

## Try it

Run the script on a PDF you have (a bill, a ticket, a course syllabus). Change the question to "List every amount of money in the document with what it is for."

Expected result: each amount is listed with its purpose and a page number, every cited page passes the validity check, and when you open the PDF the amounts match. If an amount came from a table and looks wrong, render that page as an image and ask the same question with the vision model to compare.

## Recap

- Digital PDFs have extractable text; scanned PDFs need OCR or a vision model.
- Choose between extracted text, page images or provider file input based on the document.
- Label pages, send only relevant pages, and remove repeated headers and footers.
- Ask for page citations and check them in code.
- Be careful with tables in extracted text; page images are often more reliable.
