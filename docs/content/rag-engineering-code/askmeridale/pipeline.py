"""Retrieval and answering. Module 1's pipeline is the naive baseline.

Every later module adds a retriever or a pipeline stage that keeps this shape:
`answer(question, asker)` returns a RagAnswer, and the harness scores it.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Protocol

import numpy as np

from askmeridale.corpus import Chunk, Corpus, chunk_fixed, load_corpus
from askmeridale.embed import Embedder, HashingEmbedder
from askmeridale.models import REFUSAL, ChatMessage, ChatModel, ExtractiveModel, parse_citations

SYSTEM_PROMPT = (
    "You answer questions from residents and staff of Meridale City Council. "
    "Use only the sources provided. Cite every claim with the source id in square "
    "brackets, like [bulky-waste#0]. If the sources do not answer the question, reply "
    f"exactly: {REFUSAL}"
)


@dataclass(frozen=True)
class Hit:
    chunk: Chunk
    score: float
    rank: int  # 1 for the best match


class Retriever(Protocol):
    def search(self, query: str, k: int) -> list[Hit]:
        """The k best chunks for the query, best first."""


class VectorRetriever:
    """Exact nearest neighbours: compare the query with every chunk vector."""

    def __init__(self, chunks: list[Chunk], embedder: Embedder):
        self.chunks = chunks
        self.embedder = embedder.fit([c.text for c in chunks])
        self.matrix = self.embedder.embed([c.text for c in chunks])

    def search(self, query: str, k: int) -> list[Hit]:
        query_vector = self.embedder.embed([query])[0]
        scores = self.matrix @ query_vector  # cosine similarity: every row has length 1
        order = np.argsort(-scores, kind="stable")[:k]
        return [Hit(self.chunks[i], float(scores[i]), rank) for rank, i in enumerate(order, start=1)]


@dataclass(frozen=True)
class RagAnswer:
    question: str
    text: str
    citations: tuple[str, ...]   # chunk ids the answer cites
    hits: tuple[Hit, ...]        # what retrieval put in front of the model

    @property
    def refused(self) -> bool:
        return self.text.strip().startswith("I don't know")


def build_prompt(question: str, hits: list[Hit]) -> str:
    sources = "\n".join(f'<source id="{h.chunk.id}">\n{h.chunk.text}\n</source>' for h in hits)
    return f"Question: {question}\n\nSources:\n{sources}"


class NaivePipeline:
    """Retrieve k chunks, hand them all to the model, return its answer.

    No access check, no version check, no cleaning: the asker is accepted and
    ignored. Those gaps are what the rest of the course measures and closes.
    """

    def __init__(self, retriever: Retriever, model: ChatModel, k: int = 5):
        self.retriever = retriever
        self.model = model
        self.k = k

    def answer(self, question: str, asker: str = "resident") -> RagAnswer:
        hits = self.retriever.search(question, self.k)
        reply = self.model.complete([
            ChatMessage("system", SYSTEM_PROMPT),
            ChatMessage("user", build_prompt(question, hits)),
        ])
        return RagAnswer(question=question, text=reply.text,
                         citations=tuple(parse_citations(reply.text)), hits=tuple(hits))


def make_baseline(corpus: Corpus | None = None, model: ChatModel | None = None,
                  k: int = 5) -> NaivePipeline:
    """Module 1's baseline: 500-character chunks, hashing embedder, extractive fake model."""
    corpus = corpus or load_corpus()
    retriever = VectorRetriever(chunk_fixed(corpus, size=500), HashingEmbedder(dim=512))
    return NaivePipeline(retriever, model or ExtractiveModel(), k=k)
