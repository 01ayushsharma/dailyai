"""Load the Meridale documents and cut them into chunks.

Module 1 keeps this deliberately naive: documents are read exactly as stored
(raw HTML, PDF text with running headers, OCR noise and all) and cut into
fixed-size character windows. Module 3 replaces both steps and measures the gain.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from pathlib import Path

DATASET = Path(__file__).parent / "dataset"


@dataclass(frozen=True)
class Document:
    """One council document as published. All of them are fictional."""

    id: str
    title: str
    format: str          # html, pdf, scan, minutes, csv or text
    department: str
    access: str          # "public" or "staff"
    published: str       # ISO date
    version: str | None
    supersedes: str | None
    path: str
    text: str
    superseded_by: str | None = None

    @property
    def is_current(self) -> bool:
        return self.superseded_by is None


@dataclass(frozen=True)
class Chunk:
    """A piece of one document: the unit we embed, retrieve and cite."""

    id: str              # "<doc id>#<n>", the form citations use
    doc_id: str
    text: str
    start: int           # character offset in the document text
    metadata: dict = field(default_factory=dict, compare=False)


class Corpus:
    """All documents, looked up by id."""

    def __init__(self, documents: list[Document]):
        self.documents = {d.id: d for d in documents}

    def __len__(self) -> int:
        return len(self.documents)

    def __iter__(self):
        return iter(self.documents.values())

    def get(self, doc_id: str) -> Document:
        return self.documents[doc_id]


def load_corpus(root: Path | None = None) -> Corpus:
    """Read manifest.json and every document it lists; link superseded versions."""
    root = Path(root) if root else DATASET
    manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
    newer = {e["supersedes"]: e["id"] for e in manifest if e.get("supersedes")}
    documents = []
    for entry in manifest:
        text = (root / entry["path"]).read_text(encoding="utf-8")
        documents.append(Document(text=text, superseded_by=newer.get(entry["id"]), **entry))
    return Corpus(documents)


def chunk_fixed(corpus: Corpus, size: int = 500, overlap: int = 0) -> list[Chunk]:
    """Cut every document into windows of `size` characters, ignoring structure."""
    if not 0 <= overlap < size:
        raise ValueError("overlap must be at least 0 and smaller than size")
    chunks = []
    for doc in corpus:
        step = size - overlap
        for n, start in enumerate(range(0, max(len(doc.text) - overlap, 1), step)):
            chunks.append(Chunk(id=f"{doc.id}#{n}", doc_id=doc.id,
                                text=doc.text[start:start + size], start=start))
    return chunks


def normalise(text: str) -> str:
    """Lower case, tags removed, whitespace collapsed: the form we compare text in."""
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip().lower()
