"""Embedders turn text into vectors. Swap one for another behind one interface.

Module 1 ships one offline embedder that needs no download. Module 4 adds a
TF-IDF + SVD embedder and an optional adapter for a real embedding model.
"""

from __future__ import annotations

import re
import zlib
from typing import Protocol

import numpy as np


class Embedder(Protocol):
    """Anything that maps a list of texts to a (len(texts), dim) array of unit vectors."""

    name: str

    def fit(self, texts: list[str]) -> "Embedder":
        """Learn from the corpus if the method needs to; return self."""

    def embed(self, texts: list[str]) -> np.ndarray:
        """Return one L2-normalised row per text."""


class HashingEmbedder:
    """Bag of words hashed into a fixed number of buckets.

    Each lower-case word is mapped to a bucket with CRC32 (stable across runs,
    unlike Python's hash()) and a sign, counts are dampened with log(1 + n), and
    every row is scaled to length 1. No vocabulary, no training, no download.
    It knows nothing about meaning: "bin" and "rubbish" are unrelated to it.
    """

    def __init__(self, dim: int = 512):
        self.dim = dim
        self.name = f"hashing-{dim}"

    def fit(self, texts: list[str]) -> "HashingEmbedder":
        return self

    def embed(self, texts: list[str]) -> np.ndarray:
        matrix = np.zeros((len(texts), self.dim), dtype=np.float32)
        for row, text in enumerate(texts):
            for word in re.findall(r"[a-z0-9]+", text.lower()):
                h = zlib.crc32(word.encode("utf-8"))
                matrix[row, h % self.dim] += 1.0 if (h >> 16) & 1 else -1.0
        matrix = np.sign(matrix) * np.log1p(np.abs(matrix))
        norms = np.linalg.norm(matrix, axis=1, keepdims=True)
        return matrix / np.where(norms == 0, 1.0, norms)
