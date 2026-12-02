"""Model access for Ask Meridale.

One interface, several implementations. Two offline fakes do the work in every
exercise: ExtractiveModel answers by quoting the best-matching source sentence,
and KeywordJudge grades whether an answer is supported by its evidence. Thin
adapters for three hosted providers read their key from an environment variable.
The design follows the Agentic AI Engineer course's delaydesk.models.
"""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field
from typing import Protocol


class AskMeridaleError(Exception):
    """Base class for every error this package raises."""


class ModelError(AskMeridaleError):
    """Something went wrong while talking to a model."""


class ScriptExhausted(ModelError):
    """A ScriptedModel was called more times than its script allows."""


class MissingApiKey(ModelError):
    """A provider adapter was used without its key in the environment."""


@dataclass(frozen=True)
class ChatMessage:
    """One turn of the conversation sent to a model."""

    role: str  # "system", "user" or "assistant"
    content: str


@dataclass(frozen=True)
class ModelReply:
    """What a model gave back, plus what it cost in tokens."""

    text: str
    model: str
    input_tokens: int = 0
    output_tokens: int = 0
    finish_reason: str = "stop"


class ChatModel(Protocol):
    """Every model Ask Meridale can use looks like this."""

    name: str

    def complete(
        self,
        messages: list[ChatMessage],
        *,
        temperature: float | None = None,
        max_tokens: int = 512,
    ) -> ModelReply:
        """Send the conversation and return one reply."""


def count_tokens_roughly(messages: list[ChatMessage]) -> int:
    """About four characters per token: fine for budgets, not for billing."""
    characters = sum(len(m.role) + len(m.content) for m in messages)
    return max(1, characters // 4)


@dataclass
class ScriptedModel:
    """A fake model that replays a fixed list of replies, in order."""

    script: list[str]
    name: str = "scripted"
    calls: list[list[ChatMessage]] = field(default_factory=list)
    _index: int = field(default=0, init=False, repr=False)

    def complete(self, messages: list[ChatMessage], *, temperature: float | None = None,
                 max_tokens: int = 512) -> ModelReply:
        if self._index >= len(self.script):
            raise ScriptExhausted(
                f"ScriptedModel has {len(self.script)} replies but was called {self._index + 1} times"
            )
        text = self.script[self._index]
        self._index += 1
        self.calls.append(list(messages))
        return ModelReply(text=text, model=self.name, input_tokens=count_tokens_roughly(messages),
                          output_tokens=max(1, len(text) // 4))


# ---------------------------------------------------------------- shared text helpers

REFUSAL = "I don't know. The Meridale documents I can see do not answer that."

STOPWORDS = frozenset("""
a an and are as at be been by can could do does did for from has have how i if in is it its
me my of on or our should so than that the their them then there these they this to us was
we were what when where which who why will with would you your about any into not no
meridale council""".split())

_TAG = re.compile(r"<[^>]+>")
_BLOCK_END = re.compile(r"</(?:p|li|tr|h[1-6]|div|title|table|ul|nav|footer)>|<br\s*/?>", re.IGNORECASE)
_SOURCE = re.compile(r'<source id="([^"]+)">\n(.*?)\n</source>', re.DOTALL)
_CITATION = re.compile(r"\[([a-z0-9][a-z0-9\-]*#\d+)\]")


def strip_tags(text: str) -> str:
    """Drop HTML tags the way a reader's eye does, keeping the words."""
    return re.sub(r"\s+", " ", _TAG.sub(" ", text)).strip()


def content_terms(text: str) -> set[str]:
    """Lower-case words minus stop words, with a crude plural strip."""
    terms = set()
    # Keep "£2,208.22", "6.30pm", "10:00-13:00" and "pk-vis-01" whole; split "Street,P1".
    for word in re.findall(r"[a-z0-9£](?:[a-z0-9£@/-]|,(?=\d)|[.:](?=[a-z0-9]))*", text.lower()):
        word = word.strip("-/")
        if not word or word in STOPWORDS:
            continue
        if len(word) > 4 and word.endswith("s") and not word.endswith("ss"):
            word = word[:-1]
        terms.add(word)
    return terms


def parse_sources(prompt: str) -> list[tuple[str, str]]:
    """Read the (chunk id, text) pairs back out of a prompt built by pipeline.build_prompt."""
    return [(m.group(1), m.group(2)) for m in _SOURCE.finditer(prompt)]


def parse_citations(text: str) -> list[str]:
    """Chunk ids cited as [doc-id#n], in order, without repeats."""
    seen: list[str] = []
    for chunk_id in _CITATION.findall(text):
        if chunk_id not in seen:
            seen.append(chunk_id)
    return seen


# ---------------------------------------------------------------- offline fakes

@dataclass
class ExtractiveModel:
    """An offline stand-in for an LLM that answers from the sources it is given.

    It splits every source into sentences (and table lines), picks the one that
    shares the most content words with the question, and returns it with a
    citation. If nothing overlaps enough it says it does not know. It is
    deterministic and never invents text, so every answer is a quotation: that
    makes it a fair, if blunt, way to test retrieval end to end without a key.
    """

    name: str = "extractive-fake"
    min_overlap: int = 2
    min_coverage: float = 0.4
    calls: int = 0

    def complete(self, messages: list[ChatMessage], *, temperature: float | None = None,
                 max_tokens: int = 512) -> ModelReply:
        self.calls += 1
        prompt = messages[-1].content
        match = re.search(r"^Question: (.*)$", prompt, re.MULTILINE)
        question_terms = content_terms(match.group(1)) if match else set()
        best: tuple[int, str, str] | None = None
        for chunk_id, text in parse_sources(prompt):
            # Read HTML as a person would: blocks and table rows become lines, cells stay together.
            for line in _TAG.sub(" ", _BLOCK_END.sub("\n", text)).splitlines():
                for sentence in re.split(r"(?<=[.!?])\s+", line):
                    sentence = re.sub(r"\s+", " ", sentence).strip()
                    if len(sentence.split()) < 2:
                        continue
                    overlap = len(question_terms & content_terms(sentence))
                    if best is None or overlap > best[0]:
                        best = (overlap, sentence, chunk_id)
        enough = (best is not None and question_terms and best[0] >= self.min_overlap
                  and best[0] / len(question_terms) >= self.min_coverage)
        text = f"{best[1]} [{best[2]}]" if enough else REFUSAL
        return ModelReply(text=text, model=self.name, input_tokens=count_tokens_roughly(messages),
                          output_tokens=max(1, len(text) // 4))


@dataclass
class KeywordJudge:
    """An offline stand-in for an LLM judge of faithfulness.

    Given an answer and the evidence it cites, it replies with JSON. An answer
    is "supported" when every number in it appears in the evidence and at least
    `min_support` of its other content words do. Crude, but deterministic and
    honest about what it checks; module 11 calibrates judges properly.
    """

    name: str = "keyword-judge-fake"
    min_support: float = 0.8
    calls: int = 0

    def complete(self, messages: list[ChatMessage], *, temperature: float | None = None,
                 max_tokens: int = 512) -> ModelReply:
        self.calls += 1
        prompt = messages[-1].content
        answer = prompt.split("Answer:\n", 1)[-1].split("\n\nEvidence:\n", 1)[0]
        evidence = prompt.split("\n\nEvidence:\n", 1)[-1]
        answer_terms = content_terms(_CITATION.sub(" ", answer))
        evidence_terms = content_terms(strip_tags(evidence))
        numbers = {t for t in answer_terms if any(c.isdigit() for c in t)}
        words = answer_terms - numbers
        missing = sorted((numbers - evidence_terms) | (words - evidence_terms))
        word_support = 1.0 if not words else len(words & evidence_terms) / len(words)
        supported = numbers <= evidence_terms and word_support >= self.min_support
        text = json.dumps({"verdict": "supported" if supported else "unsupported", "missing": missing})
        return ModelReply(text=text, model=self.name, input_tokens=count_tokens_roughly(messages),
                          output_tokens=max(1, len(text) // 4))


# ---------------------------------------------------------------- hosted providers

def _require_key(variable: str) -> str:
    key = os.environ.get(variable)
    if not key:
        raise MissingApiKey(f"set {variable} in your environment, or use the offline fakes")
    return key


@dataclass
class OpenAIModel:
    """Adapter for OpenAI's chat completions endpoint. The model id is configuration."""

    name: str = "gpt-6-luna"
    base_url: str = "https://api.openai.com/v1"
    timeout_seconds: float = 30.0

    def complete(self, messages: list[ChatMessage], *, temperature: float | None = None,
                 max_tokens: int = 512) -> ModelReply:
        import httpx

        key = _require_key("OPENAI_API_KEY")
        response = httpx.post(
            f"{self.base_url}/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={
                "model": self.name,
                "messages": [{"role": m.role, "content": m.content} for m in messages],
                "max_completion_tokens": max_tokens,
                **({} if temperature is None else {"temperature": temperature}),
            },
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        body = response.json()
        choice = body["choices"][0]
        usage = body.get("usage", {})
        return ModelReply(text=choice["message"]["content"] or "", model=body.get("model", self.name),
                          input_tokens=usage.get("prompt_tokens", 0),
                          output_tokens=usage.get("completion_tokens", 0),
                          finish_reason=choice.get("finish_reason", "stop"))


@dataclass
class AnthropicModel:
    """Adapter for the Anthropic messages endpoint. The model id is configuration."""

    name: str = "claude-opus-5-5"
    base_url: str = "https://api.anthropic.com/v1"
    timeout_seconds: float = 30.0

    def complete(self, messages: list[ChatMessage], *, temperature: float | None = None,
                 max_tokens: int = 512) -> ModelReply:
        import httpx

        key = _require_key("ANTHROPIC_API_KEY")
        system = "\n\n".join(m.content for m in messages if m.role == "system")
        payload: dict[str, object] = {
            "model": self.name,
            "messages": [{"role": m.role, "content": m.content} for m in messages if m.role != "system"],
            "max_tokens": max_tokens,
        }
        if temperature is not None:
            payload["temperature"] = temperature
        if system:
            payload["system"] = system
        response = httpx.post(f"{self.base_url}/messages",
                              headers={"x-api-key": key, "anthropic-version": "2023-06-01"},
                              json=payload, timeout=self.timeout_seconds)
        response.raise_for_status()
        body = response.json()
        text = "".join(b.get("text", "") for b in body.get("content", []) if b.get("type") == "text")
        usage = body.get("usage", {})
        return ModelReply(text=text, model=body.get("model", self.name),
                          input_tokens=usage.get("input_tokens", 0),
                          output_tokens=usage.get("output_tokens", 0),
                          finish_reason=body.get("stop_reason", "stop"))


@dataclass
class GeminiModel:
    """Adapter for the Gemini generateContent endpoint. The model id is configuration."""

    name: str = "gemini-3.8-flash"
    base_url: str = "https://generativelanguage.googleapis.com/v1beta"
    timeout_seconds: float = 30.0

    def complete(self, messages: list[ChatMessage], *, temperature: float | None = None,
                 max_tokens: int = 512) -> ModelReply:
        import httpx

        key = _require_key("GOOGLE_API_KEY")
        system = "\n\n".join(m.content for m in messages if m.role == "system")
        payload: dict[str, object] = {
            "contents": [
                {"role": "model" if m.role == "assistant" else "user", "parts": [{"text": m.content}]}
                for m in messages if m.role != "system"
            ],
            "generationConfig": {
                "maxOutputTokens": max_tokens,
                **({} if temperature is None else {"temperature": temperature}),
            },
        }
        if system:
            payload["systemInstruction"] = {"parts": [{"text": system}]}
        response = httpx.post(f"{self.base_url}/models/{self.name}:generateContent",
                              headers={"x-goog-api-key": key}, json=payload,
                              timeout=self.timeout_seconds)
        response.raise_for_status()
        body = response.json()
        candidate = body["candidates"][0]
        text = "".join(p.get("text", "") for p in candidate["content"].get("parts", []))
        usage = body.get("usageMetadata", {})
        return ModelReply(text=text, model=self.name,
                          input_tokens=usage.get("promptTokenCount", 0),
                          output_tokens=usage.get("candidatesTokenCount", 0),
                          finish_reason=candidate.get("finishReason", "stop"))


def load_model(name: str | None = None) -> ChatModel:
    """The answering model named by ASKMERIDALE_MODEL (default: the offline extractive fake)."""
    choice = (name or os.environ.get("ASKMERIDALE_MODEL") or "extractive").lower()
    models = {"openai": OpenAIModel, "anthropic": AnthropicModel, "gemini": GeminiModel,
              "extractive": ExtractiveModel}
    if choice not in models:
        raise AskMeridaleError(f"unknown model {choice!r}; choose from {sorted(models)}")
    return models[choice]()
